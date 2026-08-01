/* =============================================
   MSV CRM — Helper Functions (Partner Portals Update)
   ============================================= */

// === Current User State ===
let currentUser = null;

function getCurrentUser() {
    if (!currentUser) {
        const stored = localStorage.getItem('msv_currentUser');
        if (stored) currentUser = JSON.parse(stored);
    }
    return currentUser;
}

function setCurrentUser(user) {
    currentUser = user;
    localStorage.setItem('msv_currentUser', JSON.stringify(user));
}

// === Authentication ===
function handleLogin() {
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    const users = DB.get('users');
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
        loginUser(user);
    } else {
        showToast('Invalid email or password', 'error');
        document.getElementById('login-email').focus();
    }
}

function quickLogin(role) {
    const roleMap = {
        main_admin: 'balajiperuri09@gmail.com',
        employee: 'employee_ops@msv.demo',
        dealer: 'dealer_city@msv.demo',
        distributor: 'distributor_north@msv.demo',
        channel_partner: 'partner_referral@msv.demo',
        customer: 'customer@msv.demo',
        technician: 'tech@msv.demo'
    };
    const users = DB.get('users');
    const user = users.find(u => u.email === roleMap[role]);
    if (user) loginUser(user);
}

function loginUser(user) {
    setCurrentUser(user);
    document.getElementById('login-screen').classList.add('hidden');
    document.getElementById('app-shell').classList.remove('hidden');
    buildSidebar();
    updateUserUI();
    navigateTo('dashboard');
    showToast(`Welcome back, ${user.name.split(' ')[0]}!`, 'success');
}

function handleLogout() {
    currentUser = null;
    localStorage.removeItem('msv_currentUser');
    document.getElementById('app-shell').classList.add('hidden');
    document.getElementById('login-screen').classList.remove('hidden');
    document.getElementById('login-email').value = '';
    document.getElementById('login-password').value = '';
    showToast('Signed out successfully', 'info');
}

function togglePasswordVisibility() {
    const input = document.getElementById('login-password');
    input.type = input.type === 'password' ? 'text' : 'password';
}

// === Sidebar ===
function buildSidebar() {
    const user = getCurrentUser();
    if (!user) return;
    const role = DB.get('roles')[user.role];
    if (!role) return;

    // Customer portal gets minimal sidebar
    if (user.role === 'customer') {
        document.getElementById('sidebar-nav').innerHTML = `
            <div class="nav-section">
                <div class="nav-section-title">My Account</div>
                <div class="nav-item active" data-page="customer_portal" onclick="navigateTo('customer_portal')">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/></svg>
                    <span class="nav-text">My Project</span>
                </div>
            </div>`;
        return;
    }

    // Technician portal gets minimal sidebar
    if (user.role === 'technician') {
        document.getElementById('sidebar-nav').innerHTML = `
            <div class="nav-section">
                <div class="nav-section-title">Work</div>
                <div class="nav-item active" data-page="technician_portal" onclick="navigateTo('technician_portal')">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>
                    <span class="nav-text">My Work Orders</span>
                </div>
            </div>`;
        return;
    }

    const svgIcons = {
        dashboard: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>',
        leads: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
        customers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
        projects: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>',
        dealers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
        distributors: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>',
        channel_partners: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>',
        employees: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>',
        technicians: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
        task_management: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',
        calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
        master_inventory: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>',
        stock_requests: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16c0 1.1.9 2 2 2h12a2 2 0 0 0 2-2V8l-6-6z"/><path d="M14 3v5h5M16 13H8M16 17H8M10 9H8"/></svg>',
        installations: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
        loans: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>',
        service: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
        subsidies: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>',
        finance_module: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>',
        document_center: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>',
        approval_engine: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
        notification_center: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',
        audit_log: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>',
        ai_operations: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2a2 2 0 0 1 2 2c0 .74-.4 1.39-1 1.73V7h1a7 7 0 0 1 7 7h1a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-1a7 7 0 0 1-7 7H9a7 7 0 0 1-7-7H1a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1h1a7 7 0 0 1 7-7h1V5.73c-.6-.34-1-.99-1-1.73a2 2 0 0 1 2-2z"/></svg>',
        n8n_automation: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>',
        communication_center: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
        reports: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>',
        analytics: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>',
        knowledge_base: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>',
        settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>'
    };

    const moduleLabels = {
        dashboard: 'Dashboard', leads: 'Leads', customers: 'Customers', projects: 'Projects',
        dealers: 'Dealers', distributors: 'Distributors', channel_partners: 'Partners',
        employees: 'Employees', technicians: 'Technicians',
        task_management: 'Tasks', calendar: 'Calendar',
        master_inventory: 'Inventory', stock_requests: 'Stock Requests', installations: 'Installations',
        loans: 'Loans', service: 'Service', subsidies: 'Subsidies',
        finance_module: 'Finance', document_center: 'Documents',
        approval_engine: 'Approvals', notification_center: 'Notifications',
        audit_log: 'Audit Log', ai_operations: 'AI / Retell',
        n8n_automation: 'Automation', communication_center: 'Communication',
        reports: 'Reports', settings: 'Settings',
        analytics: 'Analytics', knowledge_base: 'Knowledge Base'
    };

    const badges = {
        leads: DB.get('leads').filter(l => l.status === 'new').length,
        service: (DB.get('serviceTickets') || []).filter(t => t.status === 'open').length,
        approval_engine: (DB.get('approvals') || []).filter(a => a.status === 'pending').length,
        notification_center: (DB.get('notifications') || []).filter(n => !n.read).length,
        task_management: (DB.get('tasks') || []).filter(t => t.status === 'pending').length,
        n8n_automation: (DB.get('automationLogs') || []).filter(l => l.status === 'failed').length
    };

    const groups = [
        { title: null, modules: ['dashboard'] },
        { title: 'CRM', modules: ['leads', 'customers', 'projects'] },
        { title: 'Operations', modules: ['dealers', 'distributors', 'channel_partners', 'employees', 'technicians', 'task_management', 'calendar'] },
        { title: 'Finance', modules: ['loans', 'subsidies', 'finance_module', 'service'] },
        { title: 'Inventory', modules: ['master_inventory', 'stock_requests', 'installations'] },
        { title: 'AI', modules: ['ai_operations', 'n8n_automation'] },
        { title: 'Communication', modules: ['communication_center', 'notification_center'] },
        { title: 'Documents', modules: ['document_center', 'approval_engine', 'knowledge_base'] },
        { title: 'System', modules: ['audit_log', 'reports', 'analytics', 'settings'] }
    ];

    let html = '';
    groups.forEach(group => {
        const allowed = group.modules.filter(m => role.modules.includes(m));
        if (allowed.length === 0) return;
        if (group.title) html += `<div class="nav-section"><div class="nav-section-title">${group.title}</div>`;
        else html += `<div class="nav-section">`;
        allowed.forEach(mod => {
            const badge = badges[mod];
            html += `<div class="nav-item" data-page="${mod}" onclick="navigateTo('${mod}')">
                ${svgIcons[mod] || svgIcons.dashboard}
                <span class="nav-text">${moduleLabels[mod] || mod}</span>
                ${badge ? `<span class="nav-badge">${badge}</span>` : ''}
            </div>`;
        });
        html += `</div>`;
    });

    document.getElementById('sidebar-nav').innerHTML = html;
}




function updateUserUI() {
    const user = getCurrentUser();
    if (!user) return;
    const role = DB.get('roles')[user.role];
    document.getElementById('sidebar-avatar').textContent = user.avatar;
    document.getElementById('sidebar-avatar').style.background = `linear-gradient(135deg, ${role.color}, ${role.color}dd)`;
    document.getElementById('sidebar-username').textContent = user.name;
    document.getElementById('sidebar-userrole').textContent = role.label;
    document.getElementById('topbar-avatar').textContent = user.avatar;
    document.getElementById('topbar-avatar').style.background = `linear-gradient(135deg, ${role.color}, ${role.color}dd)`;
}

function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    if (window.innerWidth <= 1024) {
        sidebar.classList.toggle('mobile-open');
    } else {
        sidebar.classList.toggle('collapsed');
    }
}

// === Theme ===
function toggleTheme() {
    const html = document.documentElement;
    const current = html.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('msv_theme', next);
}

function loadTheme() {
    const saved = localStorage.getItem('msv_theme') || 'dark';
    document.documentElement.setAttribute('data-theme', saved);
}

// === Toast Notifications ===
function showToast(message, type = 'info', duration = 4000) {
    const container = document.getElementById('toast-container');
    const icons = {
        success: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
        error: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>',
        warning: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
        info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>'
    };

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <span class="toast-icon">${icons[type]}</span>
        <span class="toast-message">${message}</span>
        <button class="toast-close" onclick="this.parentElement.remove()">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
    `;
    container.appendChild(toast);
    setTimeout(() => { if (toast.parentElement) toast.remove(); }, duration);
}

// === Notifications ===
function toggleNotifications() {
    const panel = document.getElementById('notification-panel');
    panel.classList.toggle('hidden');
    if (!panel.classList.contains('hidden')) renderNotifications();
}

function renderNotifications() {
    const notifications = DB.get('notifications');
    const list = document.getElementById('notification-list');
    const typeIcons = {
        lead: { bg: 'var(--gradient-ocean)', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>' },
        service: { bg: 'var(--gradient-sunset)', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>' },
        inventory: { bg: 'var(--gradient-emerald)', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>' },
        project: { bg: 'var(--gradient-premium)', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>' },
        subsidy: { bg: 'var(--gradient-solar)', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>' }
    };

    list.innerHTML = notifications.map(n => {
        const typeData = typeIcons[n.type] || typeIcons.lead;
        return `<div class="notification-item ${n.read ? '' : 'unread'}" onclick="handleNotificationClick('${n.id}')">
            <div class="notification-icon" style="background: ${typeData.bg}">
                ${typeData.icon}
            </div>
            <div class="notification-text">
                <p><strong>${n.title}</strong></p>
                <p>${n.message}</p>
                <span>${formatTimeAgo(n.createdAt)}</span>
            </div>
        </div>`;
    }).join('');
}

function handleNotificationClick(id) {
    const notifications = DB.get('notifications');
    const n = notifications.find(x => x.id === id);
    if (n) {
        n.read = true;
        DB.set('notifications', notifications);
        updateNotificationBadge();
    }
    toggleNotifications();
}

function markAllRead() {
    const notifications = DB.get('notifications');
    notifications.forEach(n => n.read = true);
    DB.set('notifications', notifications);
    updateNotificationBadge();
    renderNotifications();
}

function updateNotificationBadge() {
    const notifications = DB.get('notifications');
    const unread = notifications.filter(n => !n.read).length;
    const badge = document.getElementById('notification-badge');
    badge.textContent = unread;
    badge.style.display = unread > 0 ? 'flex' : 'none';
}

// === Modal ===
function openModal(title, bodyHTML, footerHTML = '') {
    document.getElementById('modal-header').innerHTML = `
        <h2>${title}</h2>
        <button class="btn btn-ghost btn-icon" onclick="closeModal()">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>`;
    document.getElementById('modal-body').innerHTML = bodyHTML;
    document.getElementById('modal-footer').innerHTML = footerHTML;
    document.getElementById('modal-overlay').classList.remove('hidden');
}

function closeModal() {
    document.getElementById('modal-overlay').classList.add('hidden');
}

// === Global Search ===
function handleGlobalSearch(query) {
    if (typeof openSearchOverlay === 'function') openSearchOverlay(query || '');
}

// === Global Lifecycle & Activity Helpers ===
function logActivity(projectId, action, actor, details, icon = 'system') {
    const log = DB.get('activityLogs') || [];
    log.push({
        id: DB.generateId('ACT'),
        projectId, action, actor, details,
        actorRole: getCurrentUser()?.role || 'system',
        timestamp: new Date().toISOString(),
        icon
    });
    DB.set('activityLogs', log);
}

function logAudit(entity, entityId, action, oldVal, newVal) {
    const user = getCurrentUser();
    const log = DB.get('audit_logs') || [];
    log.push({
        logId: DB.generateId('LOG'),
        user: user?.name || 'System',
        userId: user?.id || 'SYS',
        role: user?.role || 'system',
        date: new Date().toISOString(),
        ipAddress: '127.0.0.1',
        browser: navigator.userAgent.split(' ').slice(-1)[0],
        action,
        entity,
        entityId,
        oldValue: oldVal !== undefined ? String(oldVal) : '',
        newValue: newVal !== undefined ? String(newVal) : '',
        details: `${action}: ${entity}#${entityId}`
    });
    DB.set('audit_logs', log);
}

function addNotification(targetRole, title, message, type, linkTo) {
    const notifs = DB.get('notifications') || [];
    notifs.unshift({
        id: DB.generateId('NOT'),
        targetRole, title, message, type,
        read: false,
        createdAt: new Date().toISOString(),
        linkTo: linkTo || 'dashboard'
    });
    DB.set('notifications', notifs);
    updateNotificationBadge();
}

const LIFECYCLE_STAGES = [
    { key: 'lead', label: 'Lead', responsible: 'System' },
    { key: 'assigned', label: 'Dealer Assigned', responsible: 'Admin' },
    { key: 'documents', label: 'Documents', responsible: 'Dealer' },
    { key: 'verified', label: 'Verified', responsible: 'Employee' },
    { key: 'bank', label: 'Bank', responsible: 'Employee' },
    { key: 'loan', label: 'Loan', responsible: 'System' },
    { key: 'material', label: 'Material', responsible: 'Admin' },
    { key: 'installation', label: 'Installation', responsible: 'Technician' },
    { key: 'inspection', label: 'Inspection', responsible: 'Employee' },
    { key: 'net_meter', label: 'Net Meter', responsible: 'Employee' },
    { key: 'subsidy', label: 'Subsidy', responsible: 'Employee' },
    { key: 'completed', label: 'Completed', responsible: 'System' }
];

function advanceProjectStage(projectId, newStage) {
    const projects = DB.get('projects');
    const idx = projects.findIndex(p => p.id === projectId);
    if (idx === -1) return;
    const oldStage = projects[idx].lifecycleStage || 'lead';
    if (!projects[idx].lifecycleHistory) projects[idx].lifecycleHistory = [];
    projects[idx].lifecycleStage = newStage;
    projects[idx].lifecycleHistory.push({ stage: newStage, date: new Date().toISOString(), by: getCurrentUser()?.name || 'System' });
    if (newStage === 'completed') { projects[idx].status = 'completed'; projects[idx].progress = 100; }
    else if (newStage === 'installation') { projects[idx].status = 'in-progress'; projects[idx].progress = 60; }
    else if (newStage === 'material') { projects[idx].status = 'in-progress'; projects[idx].progress = 50; }
    DB.set('projects', projects);
    const stageInfo = LIFECYCLE_STAGES.find(s => s.key === newStage);
    logActivity(projectId, `Stage: ${stageInfo?.label || newStage}`, getCurrentUser()?.name || 'System', `Project advanced from ${oldStage} to ${newStage}`, 'stage');
    logAudit('project', projectId, 'STAGE_CHANGE', oldStage, newStage);
    addNotification('main_admin', `Project Stage Updated`, `${projects[idx].customerName} — Now at: ${stageInfo?.label || newStage}`, 'project', 'projects');
    showToast(`Stage updated to: ${stageInfo?.label || newStage}`, 'success');
    return projects[idx];
}

function formatINR(amount) { return formatCurrency(amount); }


// === Formatting Helpers ===
function formatCurrency(amount) {
    if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(2)} Cr`;
    if (amount >= 100000) return `₹${(amount / 100000).toFixed(2)} L`;
    return `₹${amount.toLocaleString('en-IN')}`;
}

function formatNumber(num) {
    return num.toLocaleString('en-IN');
}

function formatDate(dateStr) {
    if (!dateStr) return '—';
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

function formatDateShort(dateStr) {
    if (!dateStr) return '—';
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
}

function formatTimeAgo(dateStr) {
    const now = new Date();
    const date = new Date(dateStr);
    const seconds = Math.floor((now - date) / 1000);
    if (seconds < 60) return 'Just now';
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    if (days < 7) return `${days}d ago`;
    return formatDate(dateStr);
}

function getInitials(name) {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
}

function getStatusClass(status) {
    return status.toLowerCase().replace(/\s+/g, '-');
}

function getRandomColor(seed) {
    const colors = ['#f59e0b', '#3b82f6', '#10b981', '#8b5cf6', '#ec4899', '#06b6d4', '#f97316', '#14b8a6'];
    let hash = 0;
    for (let i = 0; i < seed.length; i++) hash = seed.charCodeAt(i) + ((hash << 5) - hash);
    return colors[Math.abs(hash) % colors.length];
}

function getGradient(seed) {
    const gradients = [
        'linear-gradient(135deg, #f59e0b, #f97316)',
        'linear-gradient(135deg, #3b82f6, #06b6d4)',
        'linear-gradient(135deg, #10b981, #14b8a6)',
        'linear-gradient(135deg, #8b5cf6, #6366f1)',
        'linear-gradient(135deg, #ec4899, #f43f5e)',
        'linear-gradient(135deg, #f97316, #ef4444)',
        'linear-gradient(135deg, #06b6d4, #0ea5e9)'
    ];
    let hash = 0;
    for (let i = 0; i < seed.length; i++) hash = seed.charCodeAt(i) + ((hash << 5) - hash);
    return gradients[Math.abs(hash) % gradients.length];
}

// === Debounce ===
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(this, args), wait);
    };
}

// Keyboard shortcut
document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        if (typeof openSearchOverlay === 'function') openSearchOverlay('');
        else document.getElementById('global-search')?.focus();
    }
    if (e.key === 'Escape') {
        closeModal();
        if (typeof closeSearchOverlay === 'function') closeSearchOverlay();
        const panel = document.getElementById('notification-panel');
        if (panel && !panel.classList.contains('hidden')) toggleNotifications();
    }
});


// Close notification panel on outside click
document.addEventListener('click', (e) => {
    const panel = document.getElementById('notification-panel');
    const btn = document.getElementById('notification-btn');
    if (panel && !panel.classList.contains('hidden') && !panel.contains(e.target) && !btn.contains(e.target)) {
        panel.classList.add('hidden');
    }
});
