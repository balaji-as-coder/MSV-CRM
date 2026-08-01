/* =============================================
   MSV CRM — Customers Module
   Volume 06: CRM Module — Customers
   ============================================= */

function renderCustomers(container) {
    const customers = DB.get('customers');

    container.innerHTML = `
        <div class="page-header">
            <div class="page-header-left">
                <h1><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg> Customer Management</h1>
                <div class="page-breadcrumb"><a href="#" onclick="navigateTo('dashboard')">Dashboard</a> / <span>Customers</span></div>
            </div>
        </div>

        <div class="stats-grid" style="margin-bottom: var(--space-6)">
            <div class="stat-card"><div class="stat-info"><span class="stat-label">Total Customers</span><span class="stat-value">${customers.length}</span></div><div class="stat-icon" style="background:var(--gradient-solar)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg></div></div>
            <div class="stat-card"><div class="stat-info"><span class="stat-label">Active</span><span class="stat-value">${customers.filter(c => c.status === 'active').length}</span></div><div class="stat-icon" style="background:var(--gradient-emerald)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg></div></div>
            <div class="stat-card"><div class="stat-info"><span class="stat-label">Total Revenue</span><span class="stat-value">${formatCurrency(customers.reduce((s,c) => s + c.totalValue, 0))}</span></div><div class="stat-icon" style="background:var(--gradient-premium)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg></div></div>
            <div class="stat-card"><div class="stat-info"><span class="stat-label">Outstanding</span><span class="stat-value">${formatCurrency(customers.reduce((s,c) => s + (c.totalValue - c.paidAmount), 0))}</span></div><div class="stat-icon" style="background:var(--gradient-sunset)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg></div></div>
        </div>

        <div id="customers-table"></div>
    `;

    renderDataTable('customers-table', {
        id: 'customers-table',
        data: customers,
        searchPlaceholder: 'Search customers...',
        addLabel: 'Add Customer',
        onAdd: () => {
            openModal('Add Customer', renderForm({ fields: CUSTOMER_FORM_FIELDS }), `
                <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
                <button class="btn btn-primary" onclick="saveNewCustomer()">Save Customer</button>`);
        },
        onRowClick: (id) => openCustomerDetail(id),
        filters: [
            { key: 'status', label: 'All Status', options: [{value:'active',label:'Active'},{value:'inactive',label:'Inactive'}] },
            { key: 'systemType', label: 'All Types', options: STANDARDS.systemTypes.map(s => ({value:s,label:s})) }
        ],
        columns: [
            { key: 'name', label: 'Customer', render: (v, r) => `<div class="cell-name"><div class="cell-avatar" style="background:${getGradient(r.name)}">${getInitials(r.name)}</div><div class="cell-name-text"><span class="cell-name-primary">${r.name}</span><span class="cell-name-secondary">${r.email}</span></div></div>` },
            { key: 'phone', label: 'Phone' },
            { key: 'city', label: 'City' },
            { key: 'systemSize', label: 'System' },
            { key: 'systemType', label: 'Type' },
            { key: 'status', label: 'Status', render: v => `<span class="status-badge ${v}">${v}</span>` },
            { key: 'totalValue', label: 'Value', render: v => `<span style="font-weight:600">${formatCurrency(v)}</span>` }
        ]
    });
}

function saveNewCustomer() {
    if (!validateForm(CUSTOMER_FORM_FIELDS)) { showToast('Please fill required fields', 'error'); return; }
    const data = getFormData(CUSTOMER_FORM_FIELDS);
    DB.add('customers', { id: DB.generateId('CUS'), ...data, status: 'active', totalValue: 0, paidAmount: 0, createdAt: new Date().toISOString().split('T')[0], documentsVerified: false });
    closeModal(); showToast(`Customer "${data.name}" added!`, 'success');
    renderCustomers(document.getElementById('page-content'));
}

function openCustomerDetail(id) {
    const cust = DB.getById('customers', id);
    if (!cust) return;
    const project = DB.getById('projects', cust.projectId);

    openModal(`Customer — ${cust.id}`, `
        <div class="detail-header" style="border:none;padding:0;margin-bottom:var(--space-6)">
            <div class="detail-avatar" style="background:${getGradient(cust.name)}">${getInitials(cust.name)}</div>
            <div class="detail-info">
                <div class="detail-name">${cust.name}</div>
                <div class="detail-subtitle">${cust.email} · ${cust.phone}</div>
                <div class="detail-meta">
                    <div class="detail-meta-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>${cust.city}, ${cust.state}</div>
                    <div class="detail-meta-item">${cust.systemSize} ${cust.systemType}</div>
                </div>
            </div>
            <span class="status-badge ${cust.status}">${cust.status}</span>
        </div>
        <div class="info-grid" style="margin-bottom:var(--space-6)">
            <div class="info-item"><span class="info-label">Total Value</span><span class="info-value" style="font-weight:700;color:var(--solar-amber)">${formatCurrency(cust.totalValue)}</span></div>
            <div class="info-item"><span class="info-label">Paid Amount</span><span class="info-value" style="color:var(--status-success)">${formatCurrency(cust.paidAmount)}</span></div>
            <div class="info-item"><span class="info-label">Outstanding</span><span class="info-value" style="color:${cust.totalValue - cust.paidAmount > 0 ? 'var(--status-error)' : 'var(--status-success)'}">${formatCurrency(cust.totalValue - cust.paidAmount)}</span></div>
            <div class="info-item"><span class="info-label">Documents</span><span class="info-value">${cust.documentsVerified ? '✅ Verified' : '⏳ Pending'}</span></div>
            <div class="info-item"><span class="info-label">Project</span><span class="info-value">${cust.projectId || '—'}</span></div>
            <div class="info-item"><span class="info-label">Customer Since</span><span class="info-value">${formatDate(cust.createdAt)}</span></div>
        </div>
        ${project ? `<h4 style="margin-bottom:var(--space-3)">Project Progress</h4>
        <div class="progress-bar" style="margin-bottom:var(--space-2)"><div class="progress-fill solar" style="width:${project.progress}%"></div></div>
        <div style="font-size:var(--text-xs);color:var(--text-tertiary)">${project.progress}% complete · ${project.status}</div>` : ''}
    `, '<button class="btn btn-secondary" onclick="closeModal()">Close</button>');
}
