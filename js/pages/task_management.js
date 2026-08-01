/* =============================================
   MSV CRM — Task Management (Kanban)
   ============================================= */

function renderTaskManagement(container) {
    const tasks = DB.get('tasks') || [];
    const user = getCurrentUser();
    const role = user?.role;

    // Filter tasks based on role
    let myTasks = tasks;
    if (role === 'dealer') myTasks = tasks.filter(t => t.assigneeId === user.id);
    else if (role === 'employee') myTasks = tasks.filter(t => t.assigneeId === user.id || t.assigneeRole === 'employee');

    const pending = myTasks.filter(t => t.status === 'pending');
    const inProgress = myTasks.filter(t => t.status === 'in_progress');
    const completed = myTasks.filter(t => t.status === 'completed');

    const priorityColors = { high: '#ef4444', medium: '#f59e0b', low: '#10b981' };
    const priorityIcons = { high: '🔴', medium: '🟡', low: '🟢' };

    function taskCard(task) {
        const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && task.status !== 'completed';
        const isToday = task.dueDate === new Date().toISOString().split('T')[0];
        return `
        <div class="task-card" draggable="true" id="task-${task.id}">
            <div class="task-card-header">
                <span class="priority-badge" style="background:${priorityColors[task.priority]}20;color:${priorityColors[task.priority]};border:1px solid ${priorityColors[task.priority]}40">
                    ${priorityIcons[task.priority]} ${task.priority}
                </span>
                <span class="task-category-tag">${task.category}</span>
            </div>
            <div class="task-title">${task.title}</div>
            <div class="task-desc">${task.description}</div>
            <div class="task-meta">
                <div class="task-assignee">
                    <div class="task-avatar">${getInitials(task.assigneeName)}</div>
                    <span>${task.assigneeName}</span>
                </div>
                <span class="task-due ${isOverdue ? 'overdue' : isToday ? 'today' : ''}">
                    ${isOverdue ? '⚠️' : '📅'} ${formatDate(task.dueDate)}
                </span>
            </div>
            <div class="task-actions">
                ${task.status !== 'in_progress' ? `<button class="task-btn task-btn-start" onclick="updateTaskStatus('${task.id}', 'in_progress')">▶ Start</button>` : ''}
                ${task.status !== 'completed' ? `<button class="task-btn task-btn-done" onclick="updateTaskStatus('${task.id}', 'completed')">✓ Done</button>` : ''}
                ${task.status === 'completed' ? '<span class="task-done-label">✅ Completed</span>' : ''}
                ${task.projectId ? `<button class="task-btn" onclick="navigateTo('projects')" title="View Project">🔗</button>` : ''}
            </div>
        </div>`;
    }

    container.innerHTML = `
        <div class="page-header">
            <div class="page-header-left">
                <h1 class="page-title">Task Management</h1>
                <p class="page-subtitle">${myTasks.length} tasks — ${pending.length} pending, ${inProgress.length} in progress</p>
            </div>
            <div class="page-header-actions">
                <div class="filter-group">
                    <select class="form-select-sm" id="task-filter" onchange="filterTasks(this.value)">
                        <option value="all">All Tasks</option>
                        <option value="my">My Tasks</option>
                        <option value="overdue">Overdue</option>
                        <option value="today">Due Today</option>
                    </select>
                </div>
                ${role === 'main_admin' || role === 'employee' ? `<button class="btn btn-primary" onclick="openAddTaskModal()">+ Add Task</button>` : ''}
            </div>
        </div>

        <div class="kanban-board">
            <div class="kanban-column">
                <div class="kanban-column-header">
                    <span class="kanban-column-title">Pending</span>
                    <span class="kanban-column-count">${pending.length}</span>
                </div>
                <div class="kanban-cards" id="kanban-pending">
                    ${pending.map(taskCard).join('') || '<div class="kanban-empty">No pending tasks 🎉</div>'}
                </div>
            </div>
            <div class="kanban-column kanban-column-active">
                <div class="kanban-column-header">
                    <span class="kanban-column-title">In Progress</span>
                    <span class="kanban-column-count">${inProgress.length}</span>
                </div>
                <div class="kanban-cards" id="kanban-in-progress">
                    ${inProgress.map(taskCard).join('') || '<div class="kanban-empty">Nothing in progress yet</div>'}
                </div>
            </div>
            <div class="kanban-column kanban-column-done">
                <div class="kanban-column-header">
                    <span class="kanban-column-title">Completed</span>
                    <span class="kanban-column-count">${completed.length}</span>
                </div>
                <div class="kanban-cards" id="kanban-completed">
                    ${completed.map(taskCard).join('') || '<div class="kanban-empty">No completed tasks yet</div>'}
                </div>
            </div>
        </div>
    `;
}

function updateTaskStatus(taskId, newStatus) {
    const tasks = DB.get('tasks');
    const idx = tasks.findIndex(t => t.id === taskId);
    if (idx !== -1) {
        tasks[idx].status = newStatus;
        if (newStatus === 'completed') tasks[idx].completedAt = new Date().toISOString();
        DB.set('tasks', tasks);
        logAudit('task', taskId, 'STATUS_CHANGE', tasks[idx].status, newStatus);
        showToast(`Task ${newStatus === 'completed' ? 'completed' : 'started'}! ✓`, 'success');
        renderTaskManagement(document.getElementById('page-content'));
    }
}

function filterTasks(filter) {
    renderTaskManagement(document.getElementById('page-content'));
}

function openAddTaskModal() {
    const users = DB.get('users');
    const staffUsers = users.filter(u => ['main_admin','employee','dealer'].includes(u.role));
    const projects = DB.get('projects').slice(0, 20);

    openModal('Add New Task',
        `<div class="form-grid">
            <div class="form-group full-width">
                <label>Task Title *</label>
                <input type="text" class="form-input" id="task-title" placeholder="e.g. Follow up with bank for loan status">
            </div>
            <div class="form-group full-width">
                <label>Description</label>
                <textarea class="form-input" id="task-desc" rows="3" placeholder="Provide details about this task..."></textarea>
            </div>
            <div class="form-group">
                <label>Assign To *</label>
                <select class="form-select" id="task-assignee">
                    ${staffUsers.map(u => `<option value="${u.id}">${u.name} (${u.role})</option>`).join('')}
                </select>
            </div>
            <div class="form-group">
                <label>Priority</label>
                <select class="form-select" id="task-priority">
                    <option value="high">🔴 High</option>
                    <option value="medium" selected>🟡 Medium</option>
                    <option value="low">🟢 Low</option>
                </select>
            </div>
            <div class="form-group">
                <label>Category</label>
                <select class="form-select" id="task-category">
                    <option>loan</option><option>inspection</option><option>document</option>
                    <option>dispatch</option><option>survey</option><option>subsidy</option>
                    <option>admin</option><option>procurement</option><option>training</option>
                </select>
            </div>
            <div class="form-group">
                <label>Due Date</label>
                <input type="date" class="form-input" id="task-due" value="${new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0]}">
            </div>
            <div class="form-group full-width">
                <label>Link to Project (optional)</label>
                <select class="form-select" id="task-project">
                    <option value="">— No Project —</option>
                    ${projects.map(p => `<option value="${p.id}">${p.customerName} (${p.id})</option>`).join('')}
                </select>
            </div>
        </div>`,
        `<button class="btn btn-primary" onclick="saveNewTask()">Create Task</button>
         <button class="btn btn-ghost" onclick="closeModal()">Cancel</button>`
    );
}

function saveNewTask() {
    const title = document.getElementById('task-title').value.trim();
    if (!title) { showToast('Task title is required', 'error'); return; }
    const assigneeId = document.getElementById('task-assignee').value;
    const users = DB.get('users');
    const assignee = users.find(u => u.id === assigneeId);
    const user = getCurrentUser();
    const tasks = DB.get('tasks') || [];
    tasks.push({
        id: DB.generateId('TSK'),
        title,
        description: document.getElementById('task-desc').value,
        assigneeId,
        assigneeName: assignee?.name || 'Unknown',
        assigneeRole: assignee?.role || 'employee',
        priority: document.getElementById('task-priority').value,
        status: 'pending',
        category: document.getElementById('task-category').value,
        dueDate: document.getElementById('task-due').value,
        projectId: document.getElementById('task-project').value || null,
        createdAt: new Date().toISOString(),
        createdBy: user?.id
    });
    DB.set('tasks', tasks);
    addNotification(assignee?.role || 'employee', 'New Task Assigned', `You have a new task: ${title}`, 'task', 'task_management');
    closeModal();
    showToast('Task created and assigned!', 'success');
    renderTaskManagement(document.getElementById('page-content'));
}
