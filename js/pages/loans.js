/* MSV CRM — Loans Module (Vol 06) */
function renderLoans(container) {
    const loans = DB.get('loans');
    container.innerHTML = `
        <div class="page-header"><div class="page-header-left"><h1><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg> Loan Management</h1><div class="page-breadcrumb"><a href="#" onclick="navigateTo('dashboard')">Dashboard</a> / <span>Loans</span></div></div></div>
        <div class="stats-grid" style="margin-bottom:var(--space-6)">
            <div class="stat-card"><div class="stat-info"><span class="stat-label">Total Loans</span><span class="stat-value">${loans.length}</span></div><div class="stat-icon" style="background:var(--gradient-ocean)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg></div></div>
            <div class="stat-card"><div class="stat-info"><span class="stat-label">Total Amount</span><span class="stat-value">${formatCurrency(loans.reduce((s,l)=>s+l.loanAmount,0))}</span></div><div class="stat-icon" style="background:var(--gradient-solar)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg></div></div>
            <div class="stat-card"><div class="stat-info"><span class="stat-label">Approved</span><span class="stat-value">${loans.filter(l=>l.status==='approved').length}</span></div><div class="stat-icon" style="background:var(--gradient-emerald)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg></div></div>
            <div class="stat-card"><div class="stat-info"><span class="stat-label">Processing</span><span class="stat-value">${loans.filter(l=>l.status==='processing').length}</span></div><div class="stat-icon" style="background:var(--gradient-premium)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></div></div>
        </div>
        <div id="loans-table"></div>`;

    renderDataTable('loans-table', { id: 'loans-table', data: loans, searchPlaceholder: 'Search loans...',
        filters: [{ key: 'status', label: 'All Status', options: STANDARDS.loanStatuses.map(s => ({value:s.value,label:s.label})) }],
        onRowClick: (id) => { const l = DB.getById('loans', id); if(l) openModal(`Loan — ${l.id}`, `
            <div class="info-grid">
                <div class="info-item"><span class="info-label">Customer</span><span class="info-value" style="font-weight:700">${l.customerName}</span></div>
                <div class="info-item"><span class="info-label">Bank</span><span class="info-value">${l.bankName}</span></div>
                <div class="info-item"><span class="info-label">Loan Amount</span><span class="info-value" style="font-weight:700;color:var(--solar-amber)">${formatCurrency(l.loanAmount)}</span></div>
                <div class="info-item"><span class="info-label">Interest Rate</span><span class="info-value">${l.interestRate}%</span></div>
                <div class="info-item"><span class="info-label">Tenure</span><span class="info-value">${l.tenure} months</span></div>
                <div class="info-item"><span class="info-label">EMI</span><span class="info-value">${formatCurrency(l.emi)}/month</span></div>
                <div class="info-item"><span class="info-label">Status</span><span class="info-value"><span class="status-badge ${getStatusClass(l.status)}">${l.status}</span></span></div>
                <div class="info-item"><span class="info-label">Applied</span><span class="info-value">${formatDate(l.applicationDate)}</span></div>
                <div class="info-item"><span class="info-label">Approved</span><span class="info-value">${formatDate(l.approvalDate)}</span></div>
                <div class="info-item"><span class="info-label">Disbursed</span><span class="info-value">${formatDate(l.disbursementDate)}</span></div>
            </div>`, '<button class="btn btn-secondary" onclick="closeModal()">Close</button>'); },
        columns: [
            { key: 'customerName', label: 'Customer', render: (v,r) => `<div class="cell-name"><div class="cell-avatar" style="background:${getGradient(v)}">${getInitials(v)}</div><div class="cell-name-text"><span class="cell-name-primary">${v}</span><span class="cell-name-secondary">${r.id}</span></div></div>` },
            { key: 'bankName', label: 'Bank' },
            { key: 'loanAmount', label: 'Amount', render: v => `<span style="font-weight:600">${formatCurrency(v)}</span>` },
            { key: 'interestRate', label: 'Rate', render: v => `${v}%` },
            { key: 'emi', label: 'EMI', render: v => formatCurrency(v) },
            { key: 'status', label: 'Status', render: v => `<span class="status-badge ${getStatusClass(v)}">${v}</span>` },
            { key: 'applicationDate', label: 'Applied', render: v => formatDate(v) }
        ]
    });
}
