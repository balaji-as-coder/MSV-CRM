/* =============================================
   MSV CRM — Global Search Engine
   ============================================= */

function openSearchOverlay(query = '') {
    const overlay = document.getElementById('search-overlay');
    const input = document.getElementById('search-overlay-input');
    if (overlay) {
        overlay.classList.remove('hidden');
        if (input) {
            input.value = query;
            input.focus();
            handleSearchInput(query);
        }
    }
}

function closeSearchOverlay() {
    const overlay = document.getElementById('search-overlay');
    if (overlay) overlay.classList.add('hidden');
}

function handleSearchInput(query) {
    const q = query.trim().toLowerCase();
    const container = document.getElementById('search-results-container');
    if (!container) return;

    if (!q || q.length < 2) {
        container.innerHTML = `
            <div class="search-recent">
                <h3>Recent Searches</h3>
                <div class="search-recent-list">
                    <span onclick="openSearchOverlay('solar panel')">solar panel</span>
                    <span onclick="openSearchOverlay('subsidy')">subsidy</span>
                    <span onclick="openSearchOverlay('Sandeep')">Sandeep</span>
                </div>
            </div>`;
        return;
    }

    const projects = DB.get('projects') || [];
    const leads = DB.get('leads') || [];
    const customers = DB.get('customers') || [];
    const tickets = DB.get('serviceTickets') || [];
    const invoices = (DB.get('financeRecords') || {}).invoices || [];

    const results = [];

    // Search Projects
    projects.forEach(p => {
        if (p.customerName.toLowerCase().includes(q) || p.city.toLowerCase().includes(q) || p.id.toLowerCase().includes(q)) {
            results.push({ type: 'Project', title: p.customerName, subtitle: `${p.id} • ${p.city} • ${p.systemSize}`, link: 'projects', icon: '📁' });
        }
    });

    // Search Leads
    leads.forEach(l => {
        if (l.name.toLowerCase().includes(q) || l.phone.includes(q)) {
            results.push({ type: 'Lead', title: l.name, subtitle: `${l.phone} • ${l.status}`, link: 'leads', icon: '👤' });
        }
    });

    // Search Customers
    customers.forEach(c => {
        if (c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q)) {
            results.push({ type: 'Customer', title: c.name, subtitle: `${c.email} • ${c.phone}`, link: 'customers', icon: '⭐' });
        }
    });

    // Search Invoices
    invoices.forEach(i => {
        if (i.id.toLowerCase().includes(q) || i.customer.toLowerCase().includes(q)) {
            results.push({ type: 'Invoice', title: i.id, subtitle: `${i.customer} • ₹${i.totalAmount}`, link: 'finance_module', icon: '🧾' });
        }
    });

    // Search Service Tickets
    tickets.forEach(t => {
        if (t.id.toLowerCase().includes(q) || (t.issue || '').toLowerCase().includes(q)) {
            results.push({ type: 'Service', title: t.id, subtitle: `${t.issue} • ${t.status}`, link: 'service', icon: '🔧' });
        }
    });

    if (results.length === 0) {
        container.innerHTML = `
            <div class="search-empty">
                <span style="font-size:3rem">🔍</span>
                <p>No results found for "${query}"</p>
                <span class="text-muted" style="font-size:0.8rem">Try searching for a name, ID, city, or phone number.</span>
            </div>`;
        return;
    }

    container.innerHTML = `
        <div class="search-results-list">
            ${results.slice(0, 15).map(r => `
            <div class="search-result-item" onclick="closeSearchOverlay(); navigateTo('${r.link}')">
                <div class="search-result-icon">${r.icon}</div>
                <div class="search-result-content">
                    <div class="search-result-title">${r.title}</div>
                    <div class="search-result-sub">${r.subtitle}</div>
                </div>
                <div class="search-result-type">${r.type}</div>
            </div>`).join('')}
        </div>
    `;
}
