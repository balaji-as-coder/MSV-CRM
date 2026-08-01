/* =============================================
   MSV CRM — Audit Log (Compliance & Tracking)
   ============================================= */

function renderAuditLog(container) {
    const logs = DB.get('audit_logs') || [];

    const actionColors = {
        CREATE: '#10b981', LOGIN: '#3b82f6', LOGOUT: '#9ca3af',
        UPDATE: '#f59e0b', DELETE: '#ef4444', APPROVE: '#8b5cf6',
        REJECT: '#ec4899', STAGE_CHANGE: '#06b6d4', EXPORT: '#f97316',
        VIEW: '#9ca3af'
    };

    let page = 1;
    const perPage = 20;
    let filtered = [...logs].sort((a, b) => new Date(b.date) - new Date(a.date));

    function getPage() {
        return filtered.slice((page - 1) * perPage, page * perPage);
    }

    function renderTable() {
        const rows = getPage();
        return rows.map(log => {
            const color = actionColors[log.action] || '#9ca3af';
            return `
            <tr>
                <td><span class="audit-time">${new Date(log.date).toLocaleString('en-IN', { hour12: false })}</span></td>
                <td>
                    <div class="audit-user">${log.user}</div>
                    <div class="audit-role-tag">${log.role}</div>
                </td>
                <td>
                    <span class="audit-action-badge" style="background:${color}20;color:${color};border:1px solid ${color}40">${log.action}</span>
                </td>
                <td>${log.entity}</td>
                <td><code>${log.entityId}</code></td>
                <td class="audit-details">${log.details || '—'}</td>
                <td>
                    ${log.oldValue && log.newValue ? `
                    <div class="audit-change">
                        <span class="old-val">${log.oldValue}</span>
                        <span>→</span>
                        <span class="new-val">${log.newValue}</span>
                    </div>` : '—'}
                </td>
                <td>${log.ipAddress || '127.0.0.1'}</td>
            </tr>`;
        }).join('');
    }

    const uniqueUsers = [...new Set(logs.map(l => l.user))];
    const uniqueEntities = [...new Set(logs.map(l => l.entity))];
    const uniqueActions = [...new Set(logs.map(l => l.action))];

    container.innerHTML = `
        <div class="page-header">
            <div class="page-header-left">
                <h1 class="page-title">Audit Log</h1>
                <p class="page-subtitle">${logs.length} audit events</p>
            </div>
            <div class="page-header-actions">
                <button class="btn btn-ghost" onclick="exportAuditLog()">⬇ Export CSV</button>
            </div>
        </div>

        <!-- Filters -->
        <div class="card" style="margin-bottom:1.5rem">
            <div class="card-body">
                <div class="audit-filters">
                    <div class="form-group">
                        <label>Action</label>
                        <select class="form-select-sm" id="audit-filter-action" onchange="applyAuditFilters()">
                            <option value="">All Actions</option>
                            ${uniqueActions.map(a => `<option value="${a}">${a}</option>`).join('')}
                        </select>
                    </div>
                    <div class="form-group">
                        <label>User</label>
                        <select class="form-select-sm" id="audit-filter-user" onchange="applyAuditFilters()">
                            <option value="">All Users</option>
                            ${uniqueUsers.map(u => `<option value="${u}">${u}</option>`).join('')}
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Entity</label>
                        <select class="form-select-sm" id="audit-filter-entity" onchange="applyAuditFilters()">
                            <option value="">All Entities</option>
                            ${uniqueEntities.map(e => `<option value="${e}">${e}</option>`).join('')}
                        </select>
                    </div>
                    <div class="form-group">
                        <label>From Date</label>
                        <input type="date" class="form-input-sm" id="audit-filter-from" onchange="applyAuditFilters()">
                    </div>
                    <div class="form-group">
                        <label>To Date</label>
                        <input type="date" class="form-input-sm" id="audit-filter-to" onchange="applyAuditFilters()">
                    </div>
                    <div class="form-group">
                        <label>Search</label>
                        <input type="text" class="form-input-sm" id="audit-filter-search" placeholder="Search details..." oninput="applyAuditFilters()">
                    </div>
                </div>
            </div>
        </div>

        <!-- Log Table -->
        <div class="card">
            <div class="card-body p-0">
                <div class="table-container">
                    <table class="data-table audit-table">
                        <thead>
                            <tr>
                                <th>Timestamp</th><th>User</th><th>Action</th>
                                <th>Entity</th><th>ID</th><th>Details</th>
                                <th>Change</th><th>IP</th>
                            </tr>
                        </thead>
                        <tbody id="audit-tbody">
                            ${renderTable()}
                        </tbody>
                    </table>
                </div>
                <div class="pagination-bar" id="audit-pagination">
                    <span id="audit-page-info">Showing 1–${Math.min(perPage, filtered.length)} of ${filtered.length}</span>
                    <div class="pagination-btns">
                        <button class="btn btn-ghost btn-sm" onclick="auditPrev()" id="audit-prev-btn" disabled>‹ Prev</button>
                        <button class="btn btn-ghost btn-sm" onclick="auditNext()" id="audit-next-btn" ${filtered.length <= perPage ? 'disabled' : ''}>Next ›</button>
                    </div>
                </div>
            </div>
        </div>
    `;

    window._auditFiltered = filtered;
    window._auditPage = page;
    window._auditPerPage = perPage;
    window._auditRenderTable = renderTable;
}

function applyAuditFilters() {
    const logs = DB.get('audit_logs') || [];
    const actionF = document.getElementById('audit-filter-action')?.value;
    const userF = document.getElementById('audit-filter-user')?.value;
    const entityF = document.getElementById('audit-filter-entity')?.value;
    const fromF = document.getElementById('audit-filter-from')?.value;
    const toF = document.getElementById('audit-filter-to')?.value;
    const searchF = document.getElementById('audit-filter-search')?.value?.toLowerCase();

    let filtered = logs.sort((a, b) => new Date(b.date) - new Date(a.date));
    if (actionF) filtered = filtered.filter(l => l.action === actionF);
    if (userF) filtered = filtered.filter(l => l.user === userF);
    if (entityF) filtered = filtered.filter(l => l.entity === entityF);
    if (fromF) filtered = filtered.filter(l => l.date >= fromF);
    if (toF) filtered = filtered.filter(l => l.date <= toF + 'T23:59:59');
    if (searchF) filtered = filtered.filter(l => (l.details || '').toLowerCase().includes(searchF) || (l.entityId || '').toLowerCase().includes(searchF));

    window._auditFiltered = filtered;
    window._auditPage = 1;
    refreshAuditTable();
}

function refreshAuditTable() {
    const filtered = window._auditFiltered || [];
    const page = window._auditPage || 1;
    const perPage = window._auditPerPage || 20;

    const actionColors = {
        CREATE: '#10b981', LOGIN: '#3b82f6', LOGOUT: '#9ca3af',
        UPDATE: '#f59e0b', DELETE: '#ef4444', APPROVE: '#8b5cf6',
        REJECT: '#ec4899', STAGE_CHANGE: '#06b6d4', EXPORT: '#f97316', VIEW: '#9ca3af'
    };

    const rows = filtered.slice((page - 1) * perPage, page * perPage);
    document.getElementById('audit-tbody').innerHTML = rows.map(log => {
        const color = actionColors[log.action] || '#9ca3af';
        return `
        <tr>
            <td><span class="audit-time">${new Date(log.date).toLocaleString('en-IN', { hour12: false })}</span></td>
            <td><div class="audit-user">${log.user}</div><div class="audit-role-tag">${log.role}</div></td>
            <td><span class="audit-action-badge" style="background:${color}20;color:${color};border:1px solid ${color}40">${log.action}</span></td>
            <td>${log.entity}</td>
            <td><code>${log.entityId}</code></td>
            <td class="audit-details">${log.details || '—'}</td>
            <td>${log.oldValue && log.newValue ? `<div class="audit-change"><span class="old-val">${log.oldValue}</span><span>→</span><span class="new-val">${log.newValue}</span></div>` : '—'}</td>
            <td>${log.ipAddress || '127.0.0.1'}</td>
        </tr>`;
    }).join('');

    const start = (page - 1) * perPage + 1;
    const end = Math.min(page * perPage, filtered.length);
    document.getElementById('audit-page-info').textContent = `Showing ${start}–${end} of ${filtered.length}`;
    document.getElementById('audit-prev-btn').disabled = page <= 1;
    document.getElementById('audit-next-btn').disabled = end >= filtered.length;
}

function auditPrev() {
    if (window._auditPage > 1) { window._auditPage--; refreshAuditTable(); }
}

function auditNext() {
    const total = window._auditFiltered?.length || 0;
    const perPage = window._auditPerPage || 20;
    if (window._auditPage * perPage < total) { window._auditPage++; refreshAuditTable(); }
}

function exportAuditLog() {
    const logs = window._auditFiltered || DB.get('audit_logs') || [];
    const header = 'Timestamp,User,Role,Action,Entity,Entity ID,Details,Old Value,New Value,IP';
    const rows = logs.map(l => `"${l.date}","${l.user}","${l.role}","${l.action}","${l.entity}","${l.entityId}","${l.details || ''}","${l.oldValue || ''}","${l.newValue || ''}","${l.ipAddress || '127.0.0.1'}"`);
    const csv = [header, ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `AuditLog_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    showToast('Audit log exported!', 'success');
}
