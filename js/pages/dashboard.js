/* =============================================
   MSV Enterprise CRM v2.0 — Dynamic Dashboards
   ============================================= */

function renderDashboard(container) {
    const user = getCurrentUser();
    const inventory = DB.get('inventory_master');
    let leads = DB.get('leads');
    let projects = DB.get('projects');

    const now = new Date();
    const greeting = now.getHours() < 12 ? 'Good Morning' : now.getHours() < 17 ? 'Good Afternoon' : 'Good Evening';
    const dateStr = now.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

    let statsHtml = '';
    let extraCardsHtml = '';

    if (user.role === 'main_admin') {
        const totalRevenue = projects.reduce((s, p) => s + p.totalValue, 0);
        const lowStock = inventory.filter(item => item.globalStock <= item.minStock).length;
        
        statsHtml = `
            <div class="stat-card">
                <div class="stat-info">
                    <span class="stat-label">Total Revenue</span>
                    <span class="stat-value">${formatCurrency(totalRevenue)}</span>
                </div>
                <div class="stat-icon" style="background: var(--gradient-solar)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg></div>
            </div>
            <div class="stat-card">
                <div class="stat-info">
                    <span class="stat-label">Active Leads</span>
                    <span class="stat-value">${leads.length}</span>
                </div>
                <div class="stat-icon" style="background: var(--gradient-ocean)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg></div>
            </div>
            <div class="stat-card">
                <div class="stat-info">
                    <span class="stat-label">Total Projects</span>
                    <span class="stat-value">${projects.length}</span>
                </div>
                <div class="stat-icon" style="background: var(--gradient-emerald)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg></div>
            </div>
            <div class="stat-card">
                <div class="stat-info">
                    <span class="stat-label">Low Stock Items</span>
                    <span class="stat-value" style="color:var(--status-error)">${lowStock}</span>
                </div>
                <div class="stat-icon" style="background: var(--gradient-rose)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg></div>
            </div>
        `;

        const auditLogs = DB.get('audit_logs').slice().reverse().slice(0, 5);
        extraCardsHtml = `
            <div class="card">
                <div class="card-header"><h3 class="card-title">Recent System Activity</h3></div>
                <div class="card-body">
                    ${auditLogs.map(l => `
                        <div style="padding: 10px; border-bottom: 1px solid var(--border-color); display:flex; justify-content:space-between">
                            <div><span style="font-weight:600">${l.action}</span> - ${l.details}</div>
                            <div style="font-size:12px; color:var(--text-tertiary)">${new Date(l.date).toLocaleString()}</div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    } 
    else if (user.role === 'distributor') {
        const myDealers = DB.get('dealers').filter(d => d.distributorId === user.distributorId).map(d => d.id);
        const myLeads = leads.filter(l => myDealers.includes(l.dealerId));
        const myProjects = projects.filter(p => myDealers.includes(p.dealerId));
        const pipelineValue = myProjects.reduce((s, p) => s + p.totalValue, 0);

        statsHtml = `
            <div class="stat-card">
                <div class="stat-info">
                    <span class="stat-label">My Network Pipeline</span>
                    <span class="stat-value">${formatCurrency(pipelineValue)}</span>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-info">
                    <span class="stat-label">Network Leads</span>
                    <span class="stat-value">${myLeads.length}</span>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-info">
                    <span class="stat-label">Active Dealers</span>
                    <span class="stat-value">${myDealers.length}</span>
                </div>
            </div>
        `;
    }
    else if (user.role === 'dealer') {
        const myLeads = leads.filter(l => l.dealerId === user.dealerId);
        const myProjects = projects.filter(p => p.dealerId === user.dealerId);
        
        // Calculate low stock for Dealer Warehouse
        let myLowStock = 0;
        inventory.forEach(item => {
            const stock = item.dealerStock[user.dealerId] || 0;
            if (stock <= 5) myLowStock++; // arbitrary low stock threshold for dealers
        });

        statsHtml = `
            <div class="stat-card">
                <div class="stat-info">
                    <span class="stat-label">My Active Installations</span>
                    <span class="stat-value">${myProjects.filter(p => p.status === 'in-progress').length}</span>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-info">
                    <span class="stat-label">My Converted Leads</span>
                    <span class="stat-value">${myLeads.filter(l => l.status === 'converted').length}</span>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-info">
                    <span class="stat-label">Low Stock (My WH)</span>
                    <span class="stat-value" style="color:var(--status-error)">${myLowStock}</span>
                </div>
            </div>
        `;
    }
    else if (user.role === 'channel_partner') {
        const myLeads = leads.filter(l => l.channelPartnerId === user.channelPartnerId);
        const myProjects = projects.filter(p => p.channelPartnerId === user.channelPartnerId);
        const converted = myLeads.filter(l => l.status === 'converted').length;
        // Mock commission: 2% of total project value
        const myCommission = myProjects.reduce((s, p) => s + (p.totalValue * 0.02), 0);

        statsHtml = `
            <div class="stat-card">
                <div class="stat-info">
                    <span class="stat-label">My Referrals</span>
                    <span class="stat-value">${myLeads.length}</span>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-info">
                    <span class="stat-label">Successful Conversions</span>
                    <span class="stat-value" style="color:var(--status-success)">${converted}</span>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-info">
                    <span class="stat-label">Est. Commission</span>
                    <span class="stat-value" style="color:var(--solar-amber)">${formatCurrency(myCommission)}</span>
                </div>
            </div>
        `;
    }

    container.innerHTML = `
        <div class="dashboard-welcome animate-up">
            <h2>${greeting}, <span>${user.name.split(' ')[0]}!</span></h2>
            <p>Welcome to your ${DB.get('roles')[user.role].label} Dashboard.</p>
            <div class="dashboard-date">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                ${dateStr}
            </div>
        </div>

        <div class="stats-grid" style="margin-bottom:var(--space-6)">
            ${statsHtml}
        </div>

        ${extraCardsHtml}
    `;
}
