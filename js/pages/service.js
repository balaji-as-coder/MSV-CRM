/* MSV CRM — Service Module (Vol 06) */
function renderService(container) {
    const tickets = DB.get('serviceTickets');
    container.innerHTML = `
        <div class="page-header"><div class="page-header-left"><h1><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg> Service & Support</h1><div class="page-breadcrumb"><a href="#" onclick="navigateTo('dashboard')">Dashboard</a> / <span>Service</span></div></div></div>
        <div class="stats-grid" style="margin-bottom:var(--space-6)">
            <div class="stat-card"><div class="stat-info"><span class="stat-label">Total Tickets</span><span class="stat-value">${tickets.length}</span></div><div class="stat-icon" style="background:var(--gradient-ocean)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg></div></div>
            <div class="stat-card"><div class="stat-info"><span class="stat-label">Open</span><span class="stat-value">${tickets.filter(t=>t.status==='open').length}</span><span class="stat-change negative">Needs attention</span></div><div class="stat-icon" style="background:var(--gradient-sunset)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg></div></div>
            <div class="stat-card"><div class="stat-info"><span class="stat-label">In Progress</span><span class="stat-value">${tickets.filter(t=>t.status==='in-progress').length}</span></div><div class="stat-icon" style="background:var(--gradient-solar)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></div></div>
            <div class="stat-card"><div class="stat-info"><span class="stat-label">Closed</span><span class="stat-value">${tickets.filter(t=>t.status==='closed').length}</span></div><div class="stat-icon" style="background:var(--gradient-emerald)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg></div></div>
        </div>
        <div id="service-table"></div>`;

    renderDataTable('service-table', { id: 'service-table', data: tickets, searchPlaceholder: 'Search tickets...',
        addLabel: 'New Ticket',
        onAdd: () => {
            const customers = DB.get('customers');
            const custField = { key: 'customerId', label: 'Customer', type: 'select', required: true, options: customers.map(c => ({value:c.id,label:c.name})) };
            openModal('Create Service Ticket', renderForm({ fields: [custField, ...SERVICE_FORM_FIELDS] }), `
                <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
                <button class="btn btn-primary" onclick="saveServiceTicket()">Create Ticket</button>`);
        },
        onRowClick: (id) => { const t = DB.getById('serviceTickets', id); if(t) openModal(`Ticket — ${t.id}`, `
            <div class="info-grid" style="margin-bottom:var(--space-4)">
                <div class="info-item"><span class="info-label">Customer</span><span class="info-value" style="font-weight:700">${t.customerName}</span></div>
                <div class="info-item"><span class="info-label">Type</span><span class="info-value">${t.type}</span></div>
                <div class="info-item"><span class="info-label">Priority</span><span class="info-value"><span class="priority-badge ${t.priority}">${t.priority}</span></span></div>
                <div class="info-item"><span class="info-label">Status</span><span class="info-value"><span class="status-badge ${getStatusClass(t.status)}">${t.status}</span></span></div>
                <div class="info-item"><span class="info-label">Created</span><span class="info-value">${formatDate(t.createdAt)}</span></div>
                <div class="info-item"><span class="info-label">Resolved</span><span class="info-value">${formatDate(t.resolvedAt)}</span></div>
            </div>
            <div class="info-item"><span class="info-label">Description</span><div style="margin-top:var(--space-2);padding:var(--space-4);background:var(--bg-tertiary);border-radius:var(--radius-md);font-size:var(--text-sm);color:var(--text-secondary)">${t.description}</div></div>`,
            `<button class="btn btn-secondary" onclick="closeModal()">Close</button>
            ${t.status !== 'closed' ? `<button class="btn btn-success" onclick="resolveTicket('${t.id}')">Mark Resolved</button>` : ''}`); },
        filters: [
            { key: 'status', label: 'All Status', options: STANDARDS.serviceStatuses.map(s=>({value:s.value,label:s.label})) },
            { key: 'priority', label: 'All Priority', options: STANDARDS.priorities.map(p=>({value:p.value,label:p.label})) }
        ],
        columns: [
            { key: 'id', label: 'Ticket ID', render: v => `<span style="font-weight:600;color:var(--solar-amber)">${v}</span>` },
            { key: 'customerName', label: 'Customer', render: (v,r) => `<div class="cell-name"><div class="cell-avatar" style="background:${getGradient(v)}">${getInitials(v)}</div><span class="cell-name-primary">${v}</span></div>` },
            { key: 'type', label: 'Type' },
            { key: 'priority', label: 'Priority', render: v => `<span class="priority-badge ${v}">${v}</span>` },
            { key: 'status', label: 'Status', render: v => `<span class="status-badge ${getStatusClass(v)}">${v}</span>` },
            { key: 'createdAt', label: 'Created', render: v => formatDate(v) }
        ]
    });
}

function saveServiceTicket() {
    const customers = DB.get('customers');
    const allFields = [{ key: 'customerId', label: 'Customer', required: true }, ...SERVICE_FORM_FIELDS];
    if (!validateForm(allFields)) { showToast('Please fill required fields', 'error'); return; }
    const data = getFormData(allFields);
    const cust = customers.find(c => c.id === data.customerId);
    DB.add('serviceTickets', { id: DB.generateId('SRV'), ...data, customerName: cust ? cust.name : 'Unknown', status: 'open', assignedTo: '', createdAt: new Date().toISOString().split('T')[0], resolvedAt: null });
    closeModal(); showToast('Service ticket created!', 'success');
    renderService(document.getElementById('page-content'));
}

function resolveTicket(id) {
    DB.update('serviceTickets', id, { status: 'closed', resolvedAt: new Date().toISOString().split('T')[0] });
    closeModal(); showToast('Ticket marked as resolved', 'success');
    renderService(document.getElementById('page-content'));
}
