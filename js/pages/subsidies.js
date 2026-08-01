/* MSV CRM — Subsidies Module (Vol 06) */
function renderSubsidies(container) {
    const subsidies = DB.get('subsidies');
    const totalSubsidy = subsidies.reduce((s,sub) => s + sub.subsidyAmount, 0);
    const approved = subsidies.filter(s => s.status === 'approved' || s.status === 'disbursed');

    container.innerHTML = `
        <div class="page-header"><div class="page-header-left"><h1><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg> Subsidy Tracking</h1><div class="page-breadcrumb"><a href="#" onclick="navigateTo('dashboard')">Dashboard</a> / <span>Subsidies</span></div></div></div>
        <div class="stats-grid" style="margin-bottom:var(--space-6)">
            <div class="stat-card"><div class="stat-info"><span class="stat-label">Total Applications</span><span class="stat-value">${subsidies.length}</span></div><div class="stat-icon" style="background:var(--gradient-ocean)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg></div></div>
            <div class="stat-card"><div class="stat-info"><span class="stat-label">Total Amount</span><span class="stat-value">${formatCurrency(totalSubsidy)}</span></div><div class="stat-icon" style="background:var(--gradient-solar)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg></div></div>
            <div class="stat-card"><div class="stat-info"><span class="stat-label">Approved</span><span class="stat-value">${approved.length}</span></div><div class="stat-icon" style="background:var(--gradient-emerald)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg></div></div>
            <div class="stat-card"><div class="stat-info"><span class="stat-label">Pending</span><span class="stat-value">${subsidies.filter(s=>s.status==='pending').length}</span></div><div class="stat-icon" style="background:var(--gradient-premium)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></div></div>
        </div>
        <div id="subsidies-table"></div>`;

    renderDataTable('subsidies-table', { id: 'subsidies-table', data: subsidies, searchPlaceholder: 'Search subsidies...',
        filters: [{ key: 'status', label: 'All Status', options: STANDARDS.subsidyStatuses.map(s=>({value:s.value,label:s.label})) }],
        onRowClick: (id) => { const s = DB.getById('subsidies', id); if(s) openModal(`Subsidy — ${s.id}`, `
            <div class="info-grid">
                <div class="info-item"><span class="info-label">Customer</span><span class="info-value" style="font-weight:700">${s.customerName}</span></div>
                <div class="info-item"><span class="info-label">Project</span><span class="info-value">${s.projectId}</span></div>
                <div class="info-item"><span class="info-label">Scheme</span><span class="info-value" style="color:var(--solar-amber)">${s.scheme}</span></div>
                <div class="info-item"><span class="info-label">System Size</span><span class="info-value">${s.systemSize}</span></div>
                <div class="info-item"><span class="info-label">Amount</span><span class="info-value" style="font-weight:700;color:var(--status-success)">${formatCurrency(s.subsidyAmount)}</span></div>
                <div class="info-item"><span class="info-label">Status</span><span class="info-value"><span class="status-badge ${getStatusClass(s.status)}">${s.status}</span></span></div>
                <div class="info-item"><span class="info-label">Applied</span><span class="info-value">${formatDate(s.applicationDate)}</span></div>
                <div class="info-item"><span class="info-label">Approved</span><span class="info-value">${formatDate(s.approvalDate)}</span></div>
                <div class="info-item"><span class="info-label">Disbursed</span><span class="info-value">${formatDate(s.disbursementDate)}</span></div>
            </div>`, '<button class="btn btn-secondary" onclick="closeModal()">Close</button>'); },
        columns: [
            { key: 'customerName', label: 'Customer', render: (v,r) => `<div class="cell-name"><div class="cell-avatar" style="background:${getGradient(v)}">${getInitials(v)}</div><div class="cell-name-text"><span class="cell-name-primary">${v}</span><span class="cell-name-secondary">${r.id}</span></div></div>` },
            { key: 'scheme', label: 'Scheme' },
            { key: 'systemSize', label: 'System' },
            { key: 'subsidyAmount', label: 'Amount', render: v => `<span style="font-weight:600;color:var(--status-success)">${formatCurrency(v)}</span>` },
            { key: 'status', label: 'Status', render: v => `<span class="status-badge ${getStatusClass(v)}">${v}</span>` },
            { key: 'applicationDate', label: 'Applied', render: v => formatDate(v) }
        ]
    });
}
