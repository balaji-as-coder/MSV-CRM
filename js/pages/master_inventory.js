/* =============================================
   MSV Enterprise CRM v2.0 — Inventory & Warehouse Module
   ============================================= */

function renderMasterInventory(container) {
    const user = getCurrentUser();
    const role = DB.get('roles')[user.role];
    const isAdmin = role.permissions.includes('all') || user.role === 'employee';
    
    // Calculate global stats
    const inventory = DB.get('inventory_master');
    const totalGlobalValue = inventory.reduce((sum, item) => sum + (item.globalStock * item.purchasePrice), 0);
    const lowStockItems = inventory.filter(item => item.globalStock <= item.minStock).length;

    container.innerHTML = `
        <div class="page-header">
            <div class="page-header-left">
                <h1>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>
                    Enterprise Inventory & Warehouse
                </h1>
                <div class="page-breadcrumb">
                    <a href="#" onclick="navigateTo('dashboard')">Dashboard</a> / <span>Master Inventory</span>
                </div>
            </div>
            ${isAdmin ? `
            <div class="page-header-right">
                <button class="btn btn-primary" onclick="showToast('Restock Form Opened', 'info')">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                    Add / Purchase Stock
                </button>
            </div>` : ''}
        </div>
        
        ${isAdmin ? `
        <div class="stats-grid" style="margin-bottom:var(--space-6)">
            <div class="stat-card"><div class="stat-info"><span class="stat-label">Total Global Value</span><span class="stat-value">${formatCurrency(totalGlobalValue)}</span></div></div>
            <div class="stat-card"><div class="stat-info"><span class="stat-label">Low Stock Alerts</span><span class="stat-value" style="color:var(--status-error)">${lowStockItems}</span></div></div>
            <div class="stat-card"><div class="stat-info"><span class="stat-label">Admin Warehouse Stock</span><span class="stat-value">${inventory.reduce((sum, item) => sum + item.adminWarehouse, 0)} Units</span></div></div>
            <div class="stat-card"><div class="stat-info"><span class="stat-label">Total Items Tracked</span><span class="stat-value">${inventory.length}</span></div></div>
        </div>` : `
        <div class="alert info" style="margin-bottom:var(--space-6)">
            <strong>Notice:</strong> This is your local inventory view. Material is automatically deducted from your stock when installations are completed.
        </div>`}

        <div class="card" style="margin-bottom:var(--space-6)">
            <div class="table-toolbar">
                <div class="table-search">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                    <input type="text" placeholder="Search inventory by name or code..." oninput="debounce(() => renderMasterInventoryTable({ search: this.value }), 300)()">
                </div>
                <div style="display:flex;gap:var(--space-3)">
                    ${isAdmin || user.role === 'distributor' ? `<button class="btn btn-primary" onclick="openBulkTransferModal()">Bulk Transfer</button>` : ''}
                    <button class="btn btn-outline" onclick="showToast('Exporting to Excel...', 'success')">Export Excel</button>
                </div>
            </div>
            <div id="master-inventory-table-container"></div>
        </div>
    `;

    renderMasterInventoryTable();
}

function renderMasterInventoryTable(filters = {}) {
    const container = document.getElementById('master-inventory-table-container');
    if (!container) return;

    let data = DB.get('inventory_master');
    const user = getCurrentUser();
    const role = DB.get('roles')[user.role];
    const isAdmin = role.permissions.includes('all') || user.role === 'employee';

    if (filters.search) {
        const s = filters.search.toLowerCase();
        data = data.filter(d => d.itemName.toLowerCase().includes(s) || d.id.toLowerCase().includes(s));
    }

    const columns = [
        { key: 'id', label: 'Item Code', sortable: true, render: (val) => `<span class="id-link">${val}</span>` },
        { key: 'itemName', label: 'Item & Details', sortable: true, render: (val, row) => `<div style="font-weight:600">${val}</div><div style="font-size:12px;color:var(--text-secondary)">${row.brand} · ${row.category}</div>` },
    ];

    if (isAdmin) {
        columns.push(
            { key: 'globalStock', label: 'Global Stock', sortable: true, render: (val, row) => `<span style="font-weight:bold; font-size: 14px; color: ${val <= row.minStock ? 'var(--status-error)' : 'var(--text-primary)'}">${val} ${row.unit}</span>` },
            { key: 'adminWarehouse', label: 'Admin WH', sortable: true, render: val => `<span style="color:var(--text-secondary)">${val}</span>` },
            { key: 'distributorStock', label: 'Distributor Stock', render: (val) => `<span style="color:var(--text-secondary)">${Object.values(val).reduce((a,b)=>a+b, 0)}</span>` },
            { key: 'dealerStock', label: 'Dealer Stock', render: (val) => `<span style="color:var(--text-secondary)">${Object.values(val).reduce((a,b)=>a+b, 0)}</span>` },
            { key: 'purchasePrice', label: 'Base Value', sortable: true, render: val => formatCurrency(val) },
            { key: 'actions', label: 'Transfer', render: (val, row) => `<button class="btn btn-outline btn-sm" onclick="openTransferModal('${row.id}')">Transfer</button>` }
        );
    } else if (user.role === 'distributor') {
        columns.push(
            { key: 'distributorStock', label: 'My Stock (Distributor)', sortable: true, render: (val, row) => `<span style="font-weight:bold; font-size: 16px">${val[user.distributorId] || 0} ${row.unit}</span>` },
            { key: 'dealerStock', label: 'With Sub-Dealers', render: (val) => {
                const myDealers = DB.get('dealers').filter(d => d.distributorId === user.distributorId).map(d => d.id);
                let sum = 0;
                myDealers.forEach(dId => { if (val[dId]) sum += val[dId]; });
                return sum;
            }},
            { key: 'actions', label: 'Action', render: (val, row) => `<button class="btn btn-outline btn-sm" onclick="openTransferModal('${row.id}')">Transfer to Dealer</button>` }
        );
    } else if (user.role === 'dealer') {
        columns.push(
            { key: 'dealerStock', label: 'My Warehouse Stock', sortable: true, render: (val, row) => `<span style="font-weight:bold; font-size: 16px; color:var(--text-primary)">${val[user.dealerId] || 0} ${row.unit}</span>` },
            { key: 'actions', label: 'Action', render: (val, row) => `<button class="btn btn-outline btn-sm" onclick="openRequestModal('${row.id}')">Request Stock</button>` }
        );
    } else {
        columns.push(
            { key: 'globalStock', label: 'Availability', render: (val) => val > 0 ? '<span style="color:var(--status-success)">Available</span>' : '<span style="color:var(--status-error)">Out of Stock</span>' }
        );
    }

    container.innerHTML = createTable(columns, data, 'No inventory items found.');
}

function openTransferModal(itemId) {
    const item = DB.getById('inventory_master', itemId);
    if (!item) return;
    const user = getCurrentUser();
    let maxTransfer = 0;
    
    if (user.role === 'main_admin') maxTransfer = item.adminWarehouse;
    else if (user.role === 'distributor') maxTransfer = item.distributorStock[user.distributorId] || 0;

    let targetOptions = '';
    if (user.role === 'main_admin') {
        targetOptions = DB.get('distributors').map(d => `<option value="${d.id}">${d.name} (Distributor)</option>`).join('');
    } else if (user.role === 'distributor') {
        targetOptions = DB.get('dealers').filter(d => d.distributorId === user.distributorId).map(d => `<option value="${d.id}">${d.name} (Dealer)</option>`).join('');
    }

    openModal(`Stock Transfer: ${item.itemName}`, `
        <div class="form-group">
            <label>Available to Transfer</label>
            <input type="text" class="input" value="${maxTransfer} ${item.unit}" disabled>
        </div>
        <div class="form-group">
            <label>Transfer Quantity</label>
            <input type="number" id="transfer-qty" class="input" placeholder="Enter quantity..." max="${maxTransfer}">
        </div>
        <div class="form-group">
            <label>Destination</label>
            <select id="transfer-destination" class="input">
                <option value="">Select Destination...</option>
                ${targetOptions}
            </select>
        </div>
        <div class="form-group">
            <label>Remarks / Vehicle / Waybill</label>
            <input type="text" id="transfer-remarks" class="input" placeholder="Optional notes...">
        </div>
        <div style="display:flex;justify-content:flex-end;gap:var(--space-3);margin-top:var(--space-5)">
            <button class="btn btn-outline" onclick="closeModal()">Cancel</button>
            <button class="btn btn-primary" onclick="executeStockTransfer('${itemId}', ${maxTransfer})">Execute Transfer</button>
        </div>
    `);
}

function executeStockTransfer(itemId, maxTransfer) {
    const qty = parseInt(document.getElementById('transfer-qty').value);
    const dest = document.getElementById('transfer-destination').value;
    const remarks = document.getElementById('transfer-remarks').value;

    if (!qty || qty <= 0 || qty > maxTransfer) return showToast('Invalid quantity.', 'error');
    if (!dest) return showToast('Select a destination.', 'error');

    const item = DB.getById('inventory_master', itemId);
    const user = getCurrentUser();

    // Deduct
    if (user.role === 'main_admin') item.adminWarehouse -= qty;
    else if (user.role === 'distributor') item.distributorStock[user.distributorId] -= qty;

    // Add to dest
    if (dest.startsWith('DST-')) {
        item.distributorStock[dest] = (item.distributorStock[dest] || 0) + qty;
    } else if (dest.startsWith('DLR-')) {
        item.dealerStock[dest] = (item.dealerStock[dest] || 0) + qty;
    }

    DB.update('inventory_master', itemId, item);
    
    // Log Transaction & Audit
    DB.add('inventory_transactions', {
        id: DB.generateId('TX'),
        date: new Date().toISOString(),
        type: 'TRANSFER',
        itemId: itemId,
        qty: qty,
        location: user.role === 'main_admin' ? 'adminWarehouse' : user.distributorId,
        reference: dest,
        remarks: remarks,
        user: user.id
    });

    DB.add('audit_logs', {
        id: DB.generateId('LOG'),
        user: user.id,
        role: user.role,
        date: new Date().toISOString(),
        ipAddress: 'System',
        action: 'STOCK_TRANSFER',
        details: `Transferred ${qty} of ${itemId} to ${dest}`
    });

    showToast('Transfer completed successfully.', 'success');
    closeModal();
    renderMasterInventoryTable();
}

function openBulkTransferModal() {
    const user = getCurrentUser();
    const inventory = DB.get('inventory_master');
    
    let targetOptions = '';
    if (user.role === 'main_admin' || user.role === 'employee') {
        targetOptions = DB.get('distributors').map(d => `<option value="${d.id}">${d.name} (Distributor)</option>`).join('');
    } else if (user.role === 'distributor') {
        targetOptions = DB.get('dealers').filter(d => d.distributorId === user.distributorId).map(d => `<option value="${d.id}">${d.name} (Dealer)</option>`).join('');
    }

    let html = `
        <div class="form-group" style="margin-bottom:var(--space-4)">
            <label>Select Destination</label>
            <select id="bulk-transfer-destination" class="input">
                <option value="">-- Choose Destination --</option>
                ${targetOptions}
            </select>
        </div>
        <div class="form-group" style="margin-bottom:var(--space-4)">
            <label>Remarks / Waybill</label>
            <input type="text" id="bulk-transfer-remarks" class="input" placeholder="Optional notes...">
        </div>
        <div style="max-height: 400px; overflow-y: auto;">
            <table class="table" style="margin-bottom: var(--space-4)">
                <thead><tr><th>Material</th><th>Available to Transfer</th><th>Transfer Qty</th></tr></thead>
                <tbody>
    `;
    
    inventory.forEach(item => {
        let maxTransfer = 0;
        if (user.role === 'main_admin' || user.role === 'employee') maxTransfer = item.adminWarehouse;
        else if (user.role === 'distributor') maxTransfer = item.distributorStock[user.distributorId] || 0;

        html += `
            <tr>
                <td>${item.itemName}</td>
                <td>${maxTransfer} ${item.unit}</td>
                <td>
                    <input type="number" class="input bulk-transfer-qty" 
                           data-itemid="${item.id}" data-max="${maxTransfer}" 
                           value="0" min="0" style="width:100px">
                </td>
            </tr>
        `;
    });
    
    html += `</tbody></table></div>
        <div style="display:flex;justify-content:flex-end;gap:var(--space-3);margin-top:var(--space-5)">
            <button class="btn btn-outline" onclick="closeModal()">Cancel</button>
            <button class="btn btn-primary" onclick="executeBulkTransfer()">Execute Bulk Transfer</button>
        </div>
    `;

    openModal(`Bulk Stock Transfer`, html);
}

function executeBulkTransfer() {
    const dest = document.getElementById('bulk-transfer-destination').value;
    const remarks = document.getElementById('bulk-transfer-remarks').value;
    if (!dest) return showToast('Select a destination.', 'error');

    const inputs = document.querySelectorAll('.bulk-transfer-qty');
    const user = getCurrentUser();
    const inventory = DB.get('inventory_master');
    const transfers = {};
    let hasError = false;

    inputs.forEach(input => {
        const qty = parseInt(input.value) || 0;
        if (qty > 0) {
            const max = parseInt(input.dataset.max) || 0;
            if (qty > max) {
                hasError = true;
                input.style.border = '1px solid var(--status-error)';
            } else {
                input.style.border = '';
                transfers[input.dataset.itemid] = qty;
            }
        }
    });

    if (hasError) return showToast('Cannot transfer more than available stock.', 'error');
    if (Object.keys(transfers).length === 0) return showToast('No items selected for transfer.', 'error');

    Object.keys(transfers).forEach(itemId => {
        const qty = transfers[itemId];
        const item = inventory.find(i => i.id === itemId);
        
        if (user.role === 'main_admin' || user.role === 'employee') item.adminWarehouse -= qty;
        else if (user.role === 'distributor') item.distributorStock[user.distributorId] -= qty;

        if (dest.startsWith('DST-')) item.distributorStock[dest] = (item.distributorStock[dest] || 0) + qty;
        else if (dest.startsWith('DLR-')) item.dealerStock[dest] = (item.dealerStock[dest] || 0) + qty;

        DB.update('inventory_master', item.id, item);

        DB.add('inventory_transactions', {
            txId: DB.generateId('TX'),
            date: new Date().toISOString(),
            type: 'TRANSFER (BULK)',
            id: item.id,
            qty: qty,
            location: user.role === 'distributor' ? user.distributorId : 'adminWarehouse',
            reference: dest,
            remarks: remarks || 'Bulk Transfer',
            user: user.id
        });
    });

    DB.add('audit_logs', {
        logId: DB.generateId('LOG'),
        user: user.id,
        role: user.role,
        date: new Date().toISOString(),
        ipAddress: 'System',
        action: 'BULK_STOCK_TRANSFER',
        details: `Transferred ${Object.keys(transfers).length} items to ${dest}`
    });

    showToast('Bulk transfer completed successfully.', 'success');
    closeModal();
    renderMasterInventoryTable();
}
