/* MSV CRM — Dealers Module (Vol 06) */
function renderDealers(container) {
    const dealers = DB.get('dealers');
    container.innerHTML = `
        <div class="page-header"><div class="page-header-left"><h1><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg> Dealer Management</h1><div class="page-breadcrumb"><a href="#" onclick="navigateTo('dashboard')">Dashboard</a> / <span>Dealers</span></div></div></div>
        <div class="stats-grid" style="margin-bottom:var(--space-6)">
            <div class="stat-card"><div class="stat-info"><span class="stat-label">Total Dealers</span><span class="stat-value">${dealers.length}</span></div><div class="stat-icon" style="background:var(--gradient-emerald)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg></div></div>
            <div class="stat-card"><div class="stat-info"><span class="stat-label">Active</span><span class="stat-value">${dealers.filter(d=>d.status==='active').length}</span></div><div class="stat-icon" style="background:var(--gradient-ocean)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg></div></div>
            <div class="stat-card"><div class="stat-info"><span class="stat-label">Total Revenue</span><span class="stat-value">${formatCurrency(dealers.reduce((s,d)=>s+d.revenue,0))}</span></div><div class="stat-icon" style="background:var(--gradient-solar)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg></div></div>
            <div class="stat-card"><div class="stat-info"><span class="stat-label">Total Commission</span><span class="stat-value">${formatCurrency(dealers.reduce((s,d)=>s+d.commission,0))}</span></div><div class="stat-icon" style="background:var(--gradient-premium)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg></div></div>
        </div>
        <div id="dealers-table"></div>`;

    renderDataTable('dealers-table', { id: 'dealers-table', data: dealers, searchPlaceholder: 'Search dealers...', addLabel: 'Add Dealer',
        onAdd: () => showToast('Dealer registration form coming soon', 'info'),
        onRowClick: (id) => { const d = DB.getById('dealers', id); if(d) openModal(`Dealer — ${d.name}`, `
            <div class="detail-header" style="border:none;padding:0;margin-bottom:var(--space-6)"><div class="detail-avatar" style="background:${getGradient(d.name)}">${getInitials(d.contactPerson)}</div><div class="detail-info"><div class="detail-name">${d.name}</div><div class="detail-subtitle">${d.contactPerson} · ${d.email}</div><div class="detail-meta"><div class="detail-meta-item">${d.territory}</div><div class="detail-meta-item">⭐ ${d.rating}/5</div></div></div><span class="status-badge ${d.status}">${d.status}</span></div>
            <div class="info-grid"><div class="info-item"><span class="info-label">Total Leads</span><span class="info-value">${d.totalLeads}</span></div><div class="info-item"><span class="info-label">Converted</span><span class="info-value" style="color:var(--status-success)">${d.convertedLeads}</span></div><div class="info-item"><span class="info-label">Conversion Rate</span><span class="info-value">${d.totalLeads ? ((d.convertedLeads/d.totalLeads)*100).toFixed(0) : 0}%</span></div><div class="info-item"><span class="info-label">Revenue</span><span class="info-value" style="font-weight:700;color:var(--solar-amber)">${formatCurrency(d.revenue)}</span></div><div class="info-item"><span class="info-label">Commission</span><span class="info-value">${formatCurrency(d.commission)}</span></div><div class="info-item"><span class="info-label">Joined</span><span class="info-value">${formatDate(d.joinedAt)}</span></div></div>`,
            '<button class="btn btn-secondary" onclick="closeModal()">Close</button>'); },
        filters: [{ key: 'status', label: 'All Status', options: [{value:'active',label:'Active'},{value:'inactive',label:'Inactive'}] }],
        columns: [
            { key: 'name', label: 'Dealer', render: (v,r) => `<div class="cell-name"><div class="cell-avatar" style="background:${getGradient(r.name)}">${getInitials(r.contactPerson)}</div><div class="cell-name-text"><span class="cell-name-primary">${r.name}</span><span class="cell-name-secondary">${r.contactPerson}</span></div></div>` },
            { key: 'territory', label: 'Territory' },
            { key: 'totalLeads', label: 'Leads' },
            { key: 'convertedLeads', label: 'Converted' },
            { key: 'revenue', label: 'Revenue', render: v => `<span style="font-weight:600">${formatCurrency(v)}</span>` },
            { key: 'rating', label: 'Rating', render: v => `⭐ ${v}` },
            { key: 'status', label: 'Status', render: v => `<span class="status-badge ${v}">${v}</span>` }
        ]
    });
}
