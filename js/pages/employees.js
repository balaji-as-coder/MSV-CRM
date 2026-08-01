/* MSV CRM — Employees Module (Vol 06) */
function renderEmployees(container) {
    const employees = DB.get('employees');
    container.innerHTML = `
        <div class="page-header"><div class="page-header-left"><h1><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg> Employee Management</h1><div class="page-breadcrumb"><a href="#" onclick="navigateTo('dashboard')">Dashboard</a> / <span>Employees</span></div></div></div>
        <div class="stats-grid" style="margin-bottom:var(--space-6)">
            <div class="stat-card"><div class="stat-info"><span class="stat-label">Total Employees</span><span class="stat-value">${employees.length}</span></div><div class="stat-icon" style="background:var(--gradient-ocean)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg></div></div>
            <div class="stat-card"><div class="stat-info"><span class="stat-label">Active</span><span class="stat-value">${employees.filter(e=>e.status==='active').length}</span></div><div class="stat-icon" style="background:var(--gradient-emerald)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/></svg></div></div>
            <div class="stat-card"><div class="stat-info"><span class="stat-label">Departments</span><span class="stat-value">${new Set(employees.map(e=>e.department)).size}</span></div><div class="stat-icon" style="background:var(--gradient-premium)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg></div></div>
            <div class="stat-card"><div class="stat-info"><span class="stat-label">Avg Completion</span><span class="stat-value">${employees.length ? Math.round(employees.reduce((s,e) => s + (e.completedTasks/Math.max(e.tasks,1)*100), 0) / employees.length) : 0}%</span></div><div class="stat-icon" style="background:var(--gradient-solar)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg></div></div>
        </div>
        <div id="employees-table"></div>`;

    renderDataTable('employees-table', { id: 'employees-table', data: employees, searchPlaceholder: 'Search employees...',
        addLabel: 'Add Employee', onAdd: () => showToast('Employee form coming soon', 'info'),
        onRowClick: (id) => { const e = DB.getById('employees', id); if(e) openModal(`Employee — ${e.name}`, `
            <div class="detail-header" style="border:none;padding:0;margin-bottom:var(--space-6)"><div class="detail-avatar" style="background:${getGradient(e.name)}">${getInitials(e.name)}</div><div class="detail-info"><div class="detail-name">${e.name}</div><div class="detail-subtitle">${e.designation} · ${e.department}</div><div class="detail-meta"><div class="detail-meta-item">${e.email}</div><div class="detail-meta-item">${e.phone}</div></div></div><span class="status-badge ${e.status}">${e.status}</span></div>
            <div class="info-grid"><div class="info-item"><span class="info-label">Tasks Assigned</span><span class="info-value">${e.tasks}</span></div><div class="info-item"><span class="info-label">Completed</span><span class="info-value" style="color:var(--status-success)">${e.completedTasks}</span></div><div class="info-item"><span class="info-label">Completion Rate</span><span class="info-value">${Math.round(e.completedTasks/Math.max(e.tasks,1)*100)}%</span></div><div class="info-item"><span class="info-label">Joined</span><span class="info-value">${formatDate(e.joinedAt)}</span></div></div>
            <div style="margin-top:var(--space-4)"><span class="info-label">Task Progress</span><div class="progress-bar" style="margin-top:var(--space-2)"><div class="progress-fill green" style="width:${Math.round(e.completedTasks/Math.max(e.tasks,1)*100)}%"></div></div></div>`,
            '<button class="btn btn-secondary" onclick="closeModal()">Close</button>'); },
        filters: [
            { key: 'department', label: 'All Departments', options: STANDARDS.departments.map(d => ({value:d,label:d})) },
            { key: 'status', label: 'All Status', options: [{value:'active',label:'Active'},{value:'inactive',label:'Inactive'}] }
        ],
        columns: [
            { key: 'name', label: 'Employee', render: (v,r) => `<div class="cell-name"><div class="cell-avatar" style="background:${getGradient(r.name)}">${getInitials(r.name)}</div><div class="cell-name-text"><span class="cell-name-primary">${r.name}</span><span class="cell-name-secondary">${r.designation}</span></div></div>` },
            { key: 'department', label: 'Department' },
            { key: 'email', label: 'Email' },
            { key: 'tasks', label: 'Tasks', render: (v,r) => `${r.completedTasks}/${v}` },
            { key: 'status', label: 'Status', render: v => `<span class="status-badge ${v}">${v}</span>` }
        ]
    });
}
