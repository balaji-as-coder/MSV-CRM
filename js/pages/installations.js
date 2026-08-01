/* MSV CRM — Installations Module (Vol 06) */
function renderInstallations(container) {
    const installations = DB.get('installations');
    const calendarEvents = DB.get('calendarEvents');

    container.innerHTML = `
        <div class="page-header"><div class="page-header-left"><h1><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg> Installation Tracking</h1><div class="page-breadcrumb"><a href="#" onclick="navigateTo('dashboard')">Dashboard</a> / <span>Installations</span></div></div></div>

        <div class="stats-grid" style="margin-bottom:var(--space-6)">
            <div class="stat-card"><div class="stat-info"><span class="stat-label">Total</span><span class="stat-value">${installations.length}</span></div><div class="stat-icon" style="background:var(--gradient-ocean)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg></div></div>
            <div class="stat-card"><div class="stat-info"><span class="stat-label">Scheduled</span><span class="stat-value">${installations.filter(i=>i.status==='scheduled').length}</span></div><div class="stat-icon" style="background:var(--gradient-solar)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/></svg></div></div>
            <div class="stat-card"><div class="stat-info"><span class="stat-label">Completed</span><span class="stat-value">${installations.filter(i=>i.status==='completed').length}</span></div><div class="stat-icon" style="background:var(--gradient-emerald)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg></div></div>
            <div class="stat-card"><div class="stat-info"><span class="stat-label">Pending</span><span class="stat-value">${installations.filter(i=>i.status==='pending').length}</span></div><div class="stat-icon" style="background:var(--gradient-sunset)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></div></div>
        </div>

        <div class="grid-2">
            <div>
                <div class="card">
                    <div class="card-header"><h3>Installation Schedule</h3></div>
                    <div class="card-body" style="padding:0">
                        ${installations.map(inst => `<div class="activity-item" style="padding:var(--space-4)">
                            <div class="activity-icon" style="background:${inst.status === 'completed' ? 'rgba(16,185,129,0.15)' : inst.status === 'scheduled' ? 'rgba(59,130,246,0.15)' : 'rgba(245,158,11,0.15)'}">
                                <svg viewBox="0 0 24 24" fill="none" stroke="${inst.status === 'completed' ? '#10b981' : inst.status === 'scheduled' ? '#3b82f6' : '#f59e0b'}" stroke-width="2"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>
                            </div>
                            <div style="flex:1">
                                <div style="font-weight:600;font-size:var(--text-sm)">${inst.customerName}</div>
                                <div style="font-size:var(--text-xs);color:var(--text-tertiary)">${inst.systemSize} · ${inst.address} · Tech: ${inst.technicianName}</div>
                                ${inst.notes ? `<div style="font-size:var(--text-xs);color:var(--text-secondary);margin-top:4px">${inst.notes}</div>` : ''}
                            </div>
                            <div style="text-align:right">
                                <span class="status-badge ${getStatusClass(inst.status)}">${inst.status}</span>
                                <div style="font-size:var(--text-xs);color:var(--text-tertiary);margin-top:4px">${formatDate(inst.scheduledDate)}</div>
                            </div>
                        </div>`).join('')}
                    </div>
                </div>
            </div>
            <div>
                <div class="card">
                    <div class="card-header"><h3>Upcoming Events</h3></div>
                    <div class="card-body">
                        <div class="timeline">
                            ${calendarEvents.filter(e => e.type === 'installation' || e.type === 'site-visit').map(e => `
                                <div class="timeline-item">
                                    <div class="timeline-dot"></div>
                                    <div class="timeline-content">
                                        <div class="timeline-date">${formatDate(e.date)}</div>
                                        <div class="timeline-title">${e.title}</div>
                                        <div class="timeline-desc">${e.type.replace('-',' ')}</div>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </div>
        </div>`;
}
