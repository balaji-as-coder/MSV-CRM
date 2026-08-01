/* =============================================
   MSV CRM — Leads Module
   Volume 06: CRM Module — Leads
   Volume 02: Lead Creation, Assignment, Customer Journey
   ============================================= */

function renderLeads(container) {
    const user = getCurrentUser();
    let leads = DB.get('leads');

    if (user.role === 'dealer') {
        leads = leads.filter(l => l.dealerId === user.dealerId);
    } else if (user.role === 'distributor') {
        const regionalDealers = DB.get('dealers').filter(d => d.distributorId === user.distributorId).map(d => d.id);
        leads = leads.filter(l => regionalDealers.includes(l.dealerId));
    } else if (user.role === 'channel_partner') {
        leads = leads.filter(l => l.channelPartnerId === user.channelPartnerId);
    }

    container.innerHTML = `
        <div class="page-header">
            <div class="page-header-left">
                <h1>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                    Lead Management
                </h1>
                <div class="page-breadcrumb">
                    <a href="#" onclick="navigateTo('dashboard')">Dashboard</a> / <span>Leads</span>
                </div>
            </div>
            <div class="page-header-right">
                <div class="view-toggle">
                    <button class="view-toggle-btn active" onclick="showLeadTable()" id="leads-list-view">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>
                    </button>
                    <button class="view-toggle-btn" onclick="showLeadKanban()" id="leads-kanban-view">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>
                    </button>
                </div>
            </div>
        </div>

        <!-- Lead Stats -->
        <div class="stats-grid" style="margin-bottom: var(--space-6)">
            ${STANDARDS.leadStatuses.map((s, i) => {
                const count = leads.filter(l => l.status === s.value).length;
                return `<div class="stat-card" style="animation-delay:${i * 0.05}s">
                    <div class="stat-info">
                        <span class="stat-label">${s.label}</span>
                        <span class="stat-value">${count}</span>
                    </div>
                    <div style="width:8px;height:8px;border-radius:50%;background:${s.color}"></div>
                </div>`;
            }).join('')}
        </div>

        <div id="leads-content"></div>
    `;

    showLeadTable();
}

function showLeadTable() {
    document.getElementById('leads-list-view')?.classList.add('active');
    document.getElementById('leads-kanban-view')?.classList.remove('active');
    const user = getCurrentUser();
    let leads = DB.get('leads');

    if (user.role === 'dealer') {
        leads = leads.filter(l => l.dealerId === user.dealerId);
    } else if (user.role === 'distributor') {
        const regionalDealers = DB.get('dealers').filter(d => d.distributorId === user.distributorId).map(d => d.id);
        leads = leads.filter(l => regionalDealers.includes(l.dealerId));
    } else if (user.role === 'channel_partner') {
        leads = leads.filter(l => l.channelPartnerId === user.channelPartnerId);
    }

    renderDataTable('leads-content', {
        id: 'leads-table',
        data: leads,
        searchPlaceholder: 'Search leads...',
        addLabel: 'Add Lead',
        onAdd: () => openAddLeadModal(),
        onRowClick: (id) => openLeadDetail(id),
        filters: [
            { key: 'status', label: 'All Status', options: STANDARDS.leadStatuses.map(s => ({value: s.value, label: s.label})) },
            { key: 'priority', label: 'All Priority', options: STANDARDS.priorities.map(p => ({value: p.value, label: p.label})) },
            { key: 'source', label: 'All Sources', options: STANDARDS.leadSources.map(s => ({value: s, label: s})) }
        ],
        columns: [
            { key: 'name', label: 'Lead', render: (val, row) => `<div class="cell-name"><div class="cell-avatar" style="background:${getGradient(row.name)}">${getInitials(row.name)}</div><div class="cell-name-text"><span class="cell-name-primary">${row.name}</span><span class="cell-name-secondary">${row.phone}</span></div></div>` },
            { key: 'source', label: 'Source' },
            { key: 'city', label: 'City' },
            { key: 'systemSize', label: 'System' },
            { key: 'status', label: 'Status', render: (val) => `<span class="status-badge ${getStatusClass(val)}">${val}</span>` },
            { key: 'priority', label: 'Priority', render: (val) => `<span class="priority-badge ${val}">${val}</span>` },
            { key: 'value', label: 'Value', render: (val) => `<span style="font-weight:600">${formatCurrency(val)}</span>` },
            { key: 'createdAt', label: 'Date', render: (val) => formatDate(val) }
        ]
    });
}

function showLeadKanban() {
    document.getElementById('leads-kanban-view')?.classList.add('active');
    document.getElementById('leads-list-view')?.classList.remove('active');
    const user = getCurrentUser();
    let leads = DB.get('leads');

    if (user.role === 'dealer') {
        leads = leads.filter(l => l.dealerId === user.dealerId);
    } else if (user.role === 'distributor') {
        const regionalDealers = DB.get('dealers').filter(d => d.distributorId === user.distributorId).map(d => d.id);
        leads = leads.filter(l => regionalDealers.includes(l.dealerId));
    } else if (user.role === 'channel_partner') {
        leads = leads.filter(l => l.channelPartnerId === user.channelPartnerId);
    }
    const stages = ['new', 'contacted', 'qualified', 'in-progress', 'converted', 'lost'];
    const stageLabels = { new: 'New', contacted: 'Contacted', qualified: 'Qualified', 'in-progress': 'In Progress', converted: 'Converted', lost: 'Lost' };
    const stageColors = { new: '#3b82f6', contacted: '#f59e0b', qualified: '#8b5cf6', 'in-progress': '#06b6d4', converted: '#10b981', lost: '#ef4444' };

    document.getElementById('leads-content').innerHTML = `
        <div class="kanban-board">
            ${stages.map(stage => {
                const stageLeads = leads.filter(l => l.status === stage);
                return `<div class="kanban-column">
                    <div class="kanban-column-header">
                        <div class="kanban-column-title">
                            <div style="width:8px;height:8px;border-radius:50%;background:${stageColors[stage]}"></div>
                            ${stageLabels[stage]}
                        </div>
                        <span class="kanban-column-count">${stageLeads.length}</span>
                    </div>
                    <div class="kanban-column-body">
                        ${stageLeads.map(l => `<div class="kanban-card" onclick="openLeadDetail('${l.id}')">
                            <div class="kanban-card-title">${l.name}</div>
                            <div style="font-size:var(--text-xs);color:var(--text-secondary);margin-bottom:var(--space-2)">${l.systemSize} · ${l.city}</div>
                            <div class="kanban-card-meta">
                                <span>${formatCurrency(l.value)}</span>
                                <div class="kanban-card-avatar" style="background:${getGradient(l.name)}">${getInitials(l.name)}</div>
                            </div>
                        </div>`).join('')}
                    </div>
                </div>`;
            }).join('')}
        </div>`;
}

function openAddLeadModal() {
    const formHTML = renderForm({ fields: LEAD_FORM_FIELDS });
    openModal('Add New Lead', formHTML, `
        <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
        <button class="btn btn-primary" onclick="saveNewLead()">Save Lead</button>
    `);
}

function saveNewLead() {
    if (!validateForm(LEAD_FORM_FIELDS)) {
        showToast('Please fill all required fields', 'error');
        return;
    }
    const data = getFormData(LEAD_FORM_FIELDS);
    const newLead = {
        id: DB.generateId('LED'),
        ...data,
        status: 'new',
        assignedTo: getCurrentUser().id,
        value: parseInt(data.systemSize) * 70000 || 0,
        createdAt: new Date().toISOString().split('T')[0],
        updatedAt: new Date().toISOString().split('T')[0]
    };
    DB.add('leads', newLead);
    closeModal();
    showToast(`Lead "${data.name}" added successfully!`, 'success');
    renderLeads(document.getElementById('page-content'));
}

function openLeadDetail(id) {
    const lead = DB.getById('leads', id);
    if (!lead) return;

    const stages = ['new', 'contacted', 'qualified', 'in-progress', 'converted'];
    const currentStageIdx = stages.indexOf(lead.status);
    const assignedUser = DB.getById('users', lead.assignedTo);

    const detailHTML = `
        <div class="detail-header">
            <div class="detail-avatar" style="background:${getGradient(lead.name)}">${getInitials(lead.name)}</div>
            <div class="detail-info">
                <div class="detail-name">${lead.name}</div>
                <div class="detail-subtitle">${lead.email || 'No email'} · ${lead.phone}</div>
                <div class="detail-meta">
                    <div class="detail-meta-item">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                        ${lead.city}, ${lead.state}
                    </div>
                    <div class="detail-meta-item">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/></svg>
                        ${lead.systemSize} ${lead.roofType || ''}
                    </div>
                    <div class="detail-meta-item">Assigned: ${assignedUser ? assignedUser.name : 'Unassigned'}</div>
                </div>
            </div>
            <div class="detail-actions">
                <span class="status-badge ${getStatusClass(lead.status)}">${lead.status}</span>
                <span class="priority-badge ${lead.priority}">${lead.priority}</span>
            </div>
        </div>

        <h4 style="margin-bottom:var(--space-4)">Customer Journey</h4>
        <div class="lead-journey">
            ${stages.map((stage, i) => `
                <div class="journey-step ${i < currentStageIdx ? 'completed' : i === currentStageIdx ? 'active' : ''}">
                    ${i > 0 ? '<div class="journey-connector"></div>' : ''}
                    <div class="journey-node">
                        <div class="journey-circle">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${i < currentStageIdx ? '<polyline points="20 6 9 17 4 12"/>' : '<circle cx="12" cy="12" r="3"/>'}</svg>
                        </div>
                        <span class="journey-label">${stage.replace('-', ' ')}</span>
                    </div>
                </div>
            `).join('')}
        </div>

        <div class="grid-2" style="margin-top:var(--space-6)">
            <div class="card">
                <div class="card-header"><h3>Lead Details</h3></div>
                <div class="card-body">
                    <div class="info-grid">
                        <div class="info-item"><span class="info-label">Source</span><span class="info-value">${lead.source}</span></div>
                        <div class="info-item"><span class="info-label">System Size</span><span class="info-value">${lead.systemSize}</span></div>
                        <div class="info-item"><span class="info-label">Roof Type</span><span class="info-value">${lead.roofType || '—'}</span></div>
                        <div class="info-item"><span class="info-label">Monthly Bill</span><span class="info-value">${lead.monthlyBill || '—'}</span></div>
                        <div class="info-item"><span class="info-label">Estimated Value</span><span class="info-value" style="font-weight:700;color:var(--solar-amber)">${formatCurrency(lead.value)}</span></div>
                        <div class="info-item"><span class="info-label">Created</span><span class="info-value">${formatDate(lead.createdAt)}</span></div>
                    </div>
                </div>
            </div>
            <div class="card">
                <div class="card-header"><h3>Notes & Address</h3></div>
                <div class="card-body">
                    <div class="info-item" style="margin-bottom:var(--space-4)">
                        <span class="info-label">Full Address</span>
                        <span class="info-value">${lead.address || '—'}, ${lead.city}, ${lead.state} ${lead.pincode || ''}</span>
                    </div>
                    <div class="info-item">
                        <span class="info-label">Notes</span>
                        <span class="info-value">${lead.notes || 'No notes added'}</span>
                    </div>
                </div>
            </div>
        </div>
    `;

    openModal(`Lead — ${lead.id}`, detailHTML, `
        <button class="btn btn-secondary" onclick="closeModal()">Close</button>
        ${lead.status !== 'converted' && lead.status !== 'lost' ? `
            <button class="btn btn-success" onclick="updateLeadStatus('${lead.id}', '${stages[Math.min(currentStageIdx + 1, stages.length - 1)]}')">
                Advance to ${stages[Math.min(currentStageIdx + 1, stages.length - 1)].replace('-', ' ')}
            </button>
        ` : ''}
    `);
}

function updateLeadStatus(id, newStatus) {
    DB.update('leads', id, { status: newStatus, updatedAt: new Date().toISOString().split('T')[0] });
    closeModal();
    showToast(`Lead status updated to "${newStatus}"`, 'success');
    renderLeads(document.getElementById('page-content'));
}
