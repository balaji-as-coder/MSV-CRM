/* =============================================
   MSV CRM — Distributors Module
   ============================================= */

function renderDistributors(container) {
    const user = getCurrentUser();
    const role = DB.get('roles')[user.role];

    // Build the query and filters
    const query = [
        { key: 'status', label: 'Status', options: ['Active', 'Inactive'] },
        { key: 'territory', label: 'Territory', options: ['South India Region', 'North India Region', 'East India Region', 'West India Region'] }
    ];

    container.innerHTML = `
        <div class="page-header">
            <div class="page-header-left">
                <h1>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                    Distributors
                </h1>
                <div class="page-breadcrumb">
                    <a href="#" onclick="navigateTo('dashboard')">Dashboard</a> / <span>Distributors</span>
                </div>
            </div>
            ${role.permissions.includes('all') ? `
            <div class="page-header-right">
                <button class="btn btn-primary" onclick="openDistributorForm()">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                    Add Distributor
                </button>
            </div>` : ''}
        </div>
        <div id="distributors-table-container"></div>
    `;

    renderDistributorsTable();
}

function renderDistributorsTable(filters = {}) {
    const container = document.getElementById('distributors-table-container');
    if (!container) return;

    let data = DB.get('distributors');

    // Filters
    if (filters.search) {
        const s = filters.search.toLowerCase();
        data = data.filter(d => d.name.toLowerCase().includes(s) || d.id.toLowerCase().includes(s));
    }
    if (filters.status) data = data.filter(d => d.status.toLowerCase() === filters.status.toLowerCase());
    if (filters.territory) data = data.filter(d => d.territory === filters.territory);

    const columns = [
        { key: 'id', label: 'Distributor ID', sortable: true, render: (val, row) => `<a href="#" onclick="viewDistributor('${row.id}')" class="id-link">${val}</a>` },
        { key: 'name', label: 'Distributor Name', sortable: true, render: (val, row) => `<div style="display:flex;align-items:center;gap:12px"><div style="width:32px;height:32px;border-radius:8px;background:${getGradient(val)};display:flex;align-items:center;justify-content:center;color:white;font-weight:bold">${getInitials(val)}</div><div><div style="font-weight:600">${val}</div><div style="font-size:12px;color:var(--text-secondary)">${row.contactPerson}</div></div></div>` },
        { key: 'territory', label: 'Region', sortable: true },
        { key: 'totalDealers', label: 'Dealers', sortable: true },
        { key: 'revenue', label: 'Revenue', sortable: true, render: (val) => `<span style="font-weight:600;color:var(--solar-amber)">${formatCurrency(val)}</span>` },
        { key: 'status', label: 'Status', sortable: true, render: (val) => `<span class="status-badge ${getStatusClass(val)}">${val}</span>` },
        { key: 'actions', label: '', render: (val, row) => `
            <div class="action-buttons">
                <button class="btn btn-ghost btn-icon" onclick="viewDistributor('${row.id}')" title="View Details"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg></button>
            </div>
        ` }
    ];

    container.innerHTML = createTable(columns, data, 'No distributors found matching the criteria.');
}

function viewDistributor(id) {
    const dist = DB.getById('distributors', id);
    if (!dist) return;
    
    // For demo purposes, we will just open it in a simple modal
    const body = `
        <div class="info-grid">
            <div class="info-item"><span class="info-label">Distributor ID</span><span class="info-value">${dist.id}</span></div>
            <div class="info-item"><span class="info-label">Name</span><span class="info-value">${dist.name}</span></div>
            <div class="info-item"><span class="info-label">Contact Person</span><span class="info-value">${dist.contactPerson}</span></div>
            <div class="info-item"><span class="info-label">Region</span><span class="info-value">${dist.territory}</span></div>
            <div class="info-item"><span class="info-label">Dealers Count</span><span class="info-value">${dist.totalDealers}</span></div>
            <div class="info-item"><span class="info-label">Total Revenue</span><span class="info-value">${formatCurrency(dist.revenue)}</span></div>
        </div>
    `;

    openModal(`Distributor: ${dist.name}`, body);
}

function openDistributorForm(id = null) {
    // Form logic placeholder
    showToast('Distributor Form Module loaded', 'info');
}
