/* MSV CRM — Stock Requests Module */

function renderStockRequests(container) {
    const user = getCurrentUser();
    let requests = DB.get('stock_requests');

    if (user.role === 'dealer') {
        requests = requests.filter(r => r.requesterId === user.dealerId);
    } else if (user.role === 'distributor') {
        requests = requests.filter(r => r.providerId === user.distributorId || r.requesterId === user.distributorId);
    }

    container.innerHTML = `
        <div class="page-header"><div class="page-header-left"><h1><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16c0 1.1.9 2 2 2h12a2 2 0 0 0 2-2V8l-6-6z"/><path d="M14 3v5h5M16 13H8M16 17H8M10 9H8"/></svg> Stock Requests</h1><div class="page-breadcrumb"><a href="#" onclick="navigateTo('dashboard')">Dashboard</a> / <span>Stock Requests</span></div></div></div>
        
        <div class="card">
            <div class="table-toolbar">
                <div class="table-search">
                    <input type="text" placeholder="Search requests..." oninput="debounce(() => renderStockRequestsTable(this.value), 300)()">
                </div>
            </div>
            <div id="stock-requests-table-container"></div>
        </div>
    `;

    renderStockRequestsTable('');
}

function renderStockRequestsTable(searchQuery = '') {
    const container = document.getElementById('stock-requests-table-container');
    if (!container) return;

    let requests = DB.get('stock_requests') || [];
    const user = getCurrentUser();

    if (user.role === 'dealer') {
        requests = requests.filter(r => r.requesterId === user.dealerId);
    } else if (user.role === 'distributor') {
        requests = requests.filter(r => r.providerId === user.distributorId || r.requesterId === user.distributorId);
    }

    if (searchQuery) {
        requests = requests.filter(r => r.reqId.toLowerCase().includes(searchQuery.toLowerCase()));
    }

    const columns = [
        { key: 'reqId', label: 'Request ID', sortable: true },
        { key: 'date', label: 'Date', render: val => formatDate(val) },
        { key: 'requesterId', label: 'Requester' },
        { key: 'providerId', label: 'Provider' },
        { key: 'itemId', label: 'Item', render: val => DB.getById('inventory_master', val)?.itemName || val },
        { key: 'qty', label: 'Quantity' },
        { key: 'status', label: 'Status', render: val => `<span class="status-badge ${val === 'APPROVED' || val === 'DELIVERED' ? 'green' : val === 'PENDING' ? 'yellow' : 'red'}">${val}</span>` }
    ];

    if (user.role === 'main_admin' || user.role === 'distributor') {
        columns.push({
            key: 'actions', label: 'Actions', render: (val, row) => row.status === 'PENDING' ? `
                <button class="btn btn-primary btn-sm" onclick="approveStockRequest('${row.reqId}')">Approve</button>
                <button class="btn btn-outline btn-sm" onclick="rejectStockRequest('${row.reqId}')">Reject</button>
            ` : ''
        });
    }

    container.innerHTML = createTable(columns, requests, 'No stock requests found.');
}

function openRequestModal(itemId) {
    const item = DB.getById('inventory_master', itemId);
    if (!item) return;

    openModal(`Request Stock: ${item.itemName}`, `
        <div class="form-group">
            <label>Request Quantity</label>
            <input type="number" id="req-qty" class="input" placeholder="Enter quantity...">
        </div>
        <div class="form-group">
            <label>Remarks</label>
            <input type="text" id="req-remarks" class="input" placeholder="Optional notes...">
        </div>
        <div style="display:flex;justify-content:flex-end;gap:var(--space-3);margin-top:var(--space-5)">
            <button class="btn btn-outline" onclick="closeModal()">Cancel</button>
            <button class="btn btn-primary" onclick="submitStockRequest('${itemId}')">Submit Request</button>
        </div>
    `);
}

function submitStockRequest(itemId) {
    const qty = parseInt(document.getElementById('req-qty').value);
    const remarks = document.getElementById('req-remarks').value;

    if (!qty || qty <= 0) return showToast('Invalid quantity.', 'error');

    const user = getCurrentUser();
    let providerId = 'adminWarehouse';
    if (user.role === 'dealer') {
        const dealer = DB.getById('dealers', user.dealerId);
        if (dealer && dealer.distributorId) providerId = dealer.distributorId;
    }

    DB.add('stock_requests', {
        reqId: DB.generateId('REQ'),
        date: new Date().toISOString(),
        requesterId: user.role === 'dealer' ? user.dealerId : user.distributorId,
        providerId: providerId,
        itemId: itemId,
        qty: qty,
        status: 'PENDING',
        remarks: remarks
    });

    showToast('Stock request submitted successfully.', 'success');
    closeModal();
    if(window.location.hash.includes('stock_requests')) renderStockRequestsTable();
}

function approveStockRequest(reqId) {
    const request = DB.getById('stock_requests', reqId, 'reqId');
    if (!request) return;

    const item = DB.getById('inventory_master', request.itemId);
    const user = getCurrentUser();

    // Deduct from provider
    if (user.role === 'main_admin') {
        if(item.adminWarehouse < request.qty) return showToast('Insufficient stock in Admin Warehouse', 'error');
        item.adminWarehouse -= request.qty;
    } else if (user.role === 'distributor') {
        if((item.distributorStock[user.distributorId] || 0) < request.qty) return showToast('Insufficient stock', 'error');
        item.distributorStock[user.distributorId] -= request.qty;
    }

    // Add to requester
    if (request.requesterId.startsWith('DST-')) {
        item.distributorStock[request.requesterId] = (item.distributorStock[request.requesterId] || 0) + request.qty;
    } else if (request.requesterId.startsWith('DLR-')) {
        item.dealerStock[request.requesterId] = (item.dealerStock[request.requesterId] || 0) + request.qty;
    }

    DB.update('inventory_master', item.id, item);
    
    request.status = 'APPROVED';
    DB.update('stock_requests', request.reqId, request, 'reqId');

    // Audit
    DB.add('inventory_transactions', {
        txId: DB.generateId('TX'),
        date: new Date().toISOString(),
        type: 'TRANSFER (REQ APPROVED)',
        id: item.id,
        qty: request.qty,
        location: request.providerId,
        reference: request.requesterId,
        remarks: 'Stock Request Approved',
        user: user.id
    });

    showToast('Request approved and stock transferred.', 'success');
    renderStockRequestsTable();
}

function rejectStockRequest(reqId) {
    const request = DB.getById('stock_requests', reqId, 'reqId');
    if (!request) return;

    request.status = 'REJECTED';
    DB.update('stock_requests', request.reqId, request, 'reqId');
    showToast('Request rejected.', 'success');
    renderStockRequestsTable();
}
