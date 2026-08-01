/* =============================================
   MSV CRM — Notification Center (Unified Inbox)
   ============================================= */

function renderNotificationCenter(container) {
    const allNotifs = DB.get('notifications') || [];
    const user = getCurrentUser();
    
    // Filter by role relevance
    const notifs = allNotifs.filter(n => n.targetRole === 'all' || n.targetRole === user?.role || user?.role === 'main_admin');
    
    const typeIcons = {
        lead: { icon: '👤', color: '#3b82f6' },
        project: { icon: '📁', color: '#8b5cf6' },
        inventory: { icon: '📦', color: '#f59e0b' },
        service: { icon: '🔧', color: '#ec4899' },
        subsidy: { icon: '💰', color: '#10b981' },
        task: { icon: '✓', color: '#06b6d4' },
        approval: { icon: '✅', color: '#10b981' }
    };

    let activeFilter = 'all';

    function renderList(filter) {
        let filtered = notifs;
        if (filter === 'unread') filtered = notifs.filter(n => !n.read);
        else if (filter === 'action') filtered = notifs.filter(n => n.type === 'approval' || n.type === 'task');
        else if (filter === 'warning') filtered = notifs.filter(n => n.type === 'inventory');
        
        if (filtered.length === 0) return `<div class="notif-empty"><span>🔔</span><p>No notifications in this category.</p></div>`;
        return filtered.map(n => {
            const t = typeIcons[n.type] || { icon: '📌', color: '#9ca3af' };
            return `
            <div class="notif-item ${n.read ? '' : 'notif-unread'}" onclick="markNotifReadAndNavigate('${n.id}', '${n.linkTo}')">
                <div class="notif-icon-wrap" style="background:${t.color}20;border:1px solid ${t.color}40">
                    <span style="font-size:1.2rem">${t.icon}</span>
                </div>
                <div class="notif-body">
                    <div class="notif-title">${n.title}</div>
                    <div class="notif-message">${n.message}</div>
                    <div class="notif-meta">
                        <span class="notif-time">${formatTimeAgo(n.createdAt)}</span>
                        <span class="notif-role-tag">${n.targetRole === 'all' ? '🌐 All' : n.targetRole}</span>
                    </div>
                </div>
                ${!n.read ? '<div class="notif-dot"></div>' : ''}
            </div>`;
        }).join('');
    }

    const unreadCount = notifs.filter(n => !n.read).length;

    container.innerHTML = `
        <div class="page-header">
            <div class="page-header-left">
                <h1 class="page-title">Notification Center</h1>
                <p class="page-subtitle">${unreadCount} unread of ${notifs.length} total</p>
            </div>
            <div class="page-header-actions">
                <button class="btn btn-ghost" onclick="markAllNotifsRead()">Mark All Read</button>
                <button class="btn btn-ghost btn-danger-hover" onclick="clearAllNotifs()">Clear All</button>
            </div>
        </div>

        <div class="notif-layout">
            <div class="notif-sidebar-filters">
                <div class="notif-filter-item active" onclick="setNotifFilter('all', this)">
                    <span>All</span><span class="notif-filter-count">${notifs.length}</span>
                </div>
                <div class="notif-filter-item" onclick="setNotifFilter('unread', this)">
                    <span>Unread</span><span class="notif-filter-count">${unreadCount}</span>
                </div>
                <div class="notif-filter-item" onclick="setNotifFilter('action', this)">
                    <span>Action Required</span>
                    <span class="notif-filter-count">${notifs.filter(n => n.type === 'approval' || n.type === 'task').length}</span>
                </div>
                <div class="notif-filter-item" onclick="setNotifFilter('warning', this)">
                    <span>Warnings</span>
                    <span class="notif-filter-count">${notifs.filter(n => n.type === 'inventory').length}</span>
                </div>
            </div>
            <div class="notif-list-panel" id="notif-list-panel">
                ${renderList('all')}
            </div>
        </div>
    `;

    window._currentNotifFilter = 'all';
    window._renderNotifList = () => {
        document.getElementById('notif-list-panel').innerHTML = renderList(window._currentNotifFilter);
    };
}

function setNotifFilter(filter, btn) {
    document.querySelectorAll('.notif-filter-item').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    window._currentNotifFilter = filter;
    if (window._renderNotifList) window._renderNotifList();
}

function markNotifReadAndNavigate(id, linkTo) {
    const notifs = DB.get('notifications') || [];
    const idx = notifs.findIndex(n => n.id === id);
    if (idx !== -1) { notifs[idx].read = true; DB.set('notifications', notifs); updateNotificationBadge(); }
    if (linkTo && linkTo !== 'dashboard') { navigateTo(linkTo); } 
    else { renderNotificationCenter(document.getElementById('page-content')); }
}

function markAllNotifsRead() {
    const notifs = DB.get('notifications') || [];
    notifs.forEach(n => n.read = true);
    DB.set('notifications', notifs);
    updateNotificationBadge();
    showToast('All notifications marked as read', 'success');
    renderNotificationCenter(document.getElementById('page-content'));
}

function clearAllNotifs() {
    DB.set('notifications', []);
    updateNotificationBadge();
    showToast('All notifications cleared', 'info');
    renderNotificationCenter(document.getElementById('page-content'));
}
