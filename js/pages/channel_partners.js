/* =============================================
   MSV CRM — Channel Partners Module
   ============================================= */

function renderChannelPartners(container) {
    const user = getCurrentUser();
    const role = DB.get('roles')[user.role];

    const query = [
        { key: 'status', label: 'Status', options: ['Active', 'Inactive'] }
    ];

    container.innerHTML = `
        <div class="page-header">
            <div class="page-header-left">
                <h1>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
                    Channel Partners
                </h1>
                <div class="page-breadcrumb">
                    <a href="#" onclick="navigateTo('dashboard')">Dashboard</a> / <span>Channel Partners</span>
                </div>
            </div>
            ${role.permissions.includes('all') ? `
            <div class="page-header-right">
                <button class="btn btn-primary" onclick="openChannelPartnerForm()">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                    Add Partner
                </button>
            </div>` : ''}
        </div>
        <div id="channel-partners-table-container"></div>
    `;

    renderChannelPartnersTable();
}

function renderChannelPartnersTable(filters = {}) {
    const container = document.getElementById('channel-partners-table-container');
    if (!container) return;

    let data = DB.get('channel_partners');

    if (filters.search) {
        const s = filters.search.toLowerCase();
        data = data.filter(d => d.name.toLowerCase().includes(s) || d.id.toLowerCase().includes(s));
    }
    if (filters.status) data = data.filter(d => d.status.toLowerCase() === filters.status.toLowerCase());

    const columns = [
        { key: 'id', label: 'Partner ID', sortable: true, render: (val, row) => `<a href="#" onclick="viewChannelPartner('${row.id}')" class="id-link">${val}</a>` },
        { key: 'name', label: 'Partner Name', sortable: true, render: (val, row) => `<div style="display:flex;align-items:center;gap:12px"><div style="width:32px;height:32px;border-radius:8px;background:${getGradient(val)};display:flex;align-items:center;justify-content:center;color:white;font-weight:bold">${getInitials(val)}</div><div><div style="font-weight:600">${val}</div><div style="font-size:12px;color:var(--text-secondary)">${row.contactPerson}</div></div></div>` },
        { key: 'referrals', label: 'Total Referrals', sortable: true },
        { key: 'converted', label: 'Converted', sortable: true },
        { key: 'commissionEarned', label: 'Commission Earned', sortable: true, render: (val) => `<span style="font-weight:600;color:var(--solar-amber)">${formatCurrency(val)}</span>` },
        { key: 'status', label: 'Status', sortable: true, render: (val) => `<span class="status-badge ${getStatusClass(val)}">${val}</span>` },
        { key: 'actions', label: '', render: (val, row) => `
            <div class="action-buttons">
                <button class="btn btn-ghost btn-icon" onclick="viewChannelPartner('${row.id}')" title="View Details"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg></button>
            </div>
        ` }
    ];

    container.innerHTML = createTable(columns, data, 'No channel partners found matching the criteria.');
}

function viewChannelPartner(id) {
    const cp = DB.getById('channel_partners', id);
    if (!cp) return;
    
    const body = `
        <div class="info-grid">
            <div class="info-item"><span class="info-label">Partner ID</span><span class="info-value">${cp.id}</span></div>
            <div class="info-item"><span class="info-label">Name</span><span class="info-value">${cp.name}</span></div>
            <div class="info-item"><span class="info-label">Contact Person</span><span class="info-value">${cp.contactPerson}</span></div>
            <div class="info-item"><span class="info-label">Referrals Submitted</span><span class="info-value">${cp.referrals}</span></div>
            <div class="info-item"><span class="info-label">Converted</span><span class="info-value">${cp.converted}</span></div>
            <div class="info-item"><span class="info-label">Commission Earned</span><span class="info-value">${formatCurrency(cp.commissionEarned)}</span></div>
        </div>
    `;

    openModal(`Channel Partner: ${cp.name}`, body);
}

function openChannelPartnerForm(id = null) {
    showToast('Channel Partner Form Module loaded', 'info');
}
