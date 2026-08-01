/* =============================================
   MSV CRM — Project Lifecycle Engine
   Integrated as a tab inside the Projects modal
   ============================================= */

function renderLifecycleTab(projectId, container) {
    const projects = DB.get('projects');
    const project = projects.find(p => p.id === projectId);
    if (!project) { container.innerHTML = '<p class="text-muted">Project not found.</p>'; return; }

    const currentStage = project.lifecycleStage || 'lead';
    const stageIndex = LIFECYCLE_STAGES.findIndex(s => s.key === currentStage);

    const activityLogs = (DB.get('activityLogs') || []).filter(a => a.projectId === projectId)
        .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

    const iconMap = {
        lead: '📋', assign: '👤', document: '📄', bank: '🏦', loan: '💰',
        dispatch: '🚚', stage: '🔄', system: '⚙️', installation: '🔧', inspection: '🔍'
    };

    container.innerHTML = `
        <div class="lifecycle-container">
            <div class="lifecycle-header-row">
                <div>
                    <h3 class="lifecycle-title">Project Lifecycle</h3>
                    <p class="lifecycle-subtitle">Current Stage: <span class="lifecycle-current-badge">${LIFECYCLE_STAGES[stageIndex]?.label || currentStage}</span></p>
                </div>
                ${getCurrentUser()?.role === 'main_admin' || getCurrentUser()?.role === 'employee' ? `
                <div class="lifecycle-advance-wrap">
                    <select id="lifecycle-stage-select" class="form-select">
                        ${LIFECYCLE_STAGES.map((s, i) => `<option value="${s.key}" ${s.key === currentStage ? 'selected' : ''} ${i < stageIndex ? 'disabled' : ''}>${s.label}</option>`).join('')}
                    </select>
                    <button class="btn btn-primary btn-sm" onclick="handleAdvanceStage('${projectId}')">Advance Stage</button>
                </div>` : ''}
            </div>

            <div class="lifecycle-stepper">
                ${LIFECYCLE_STAGES.map((stage, i) => {
                    let stateClass = 'pending';
                    if (i < stageIndex) stateClass = 'done';
                    else if (i === stageIndex) stateClass = 'active';
                    const histEntry = (project.lifecycleHistory || []).find(h => h.stage === stage.key);
                    return `
                    <div class="lifecycle-stage-wrap">
                        <div class="lifecycle-stage ${stateClass}" title="Responsible: ${stage.responsible}${histEntry ? ' | ' + formatDate(histEntry.date) : ''}">
                            <div class="lifecycle-stage-dot">
                                ${stateClass === 'done' ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>' : 
                                  stateClass === 'active' ? '<div class="lifecycle-pulse"></div>' : 
                                  `<span>${i + 1}</span>`}
                            </div>
                        </div>
                        <div class="lifecycle-stage-label">${stage.label}</div>
                        ${histEntry ? `<div class="lifecycle-stage-date">${formatDateShort(histEntry.date)}</div>` : ''}
                        ${i < LIFECYCLE_STAGES.length - 1 ? `<div class="lifecycle-connector ${i < stageIndex ? 'done' : ''}"></div>` : ''}
                    </div>`;
                }).join('')}
            </div>

            <div class="lifecycle-activity">
                <h4 class="activity-title">Activity Timeline</h4>
                <div class="activity-timeline">
                    ${activityLogs.length === 0 ? '<p class="text-muted" style="padding:1rem">No activity recorded yet.</p>' :
                    activityLogs.map(log => `
                        <div class="activity-item">
                            <div class="activity-icon">${iconMap[log.icon] || '📌'}</div>
                            <div class="activity-content">
                                <div class="activity-action">${log.action}</div>
                                <div class="activity-details">${log.details}</div>
                                <div class="activity-meta">
                                    <span class="activity-actor">${log.actor}</span>
                                    <span class="activity-time">${formatTimeAgo(log.timestamp)}</span>
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    `;
}

function handleAdvanceStage(projectId) {
    const select = document.getElementById('lifecycle-stage-select');
    if (!select) return;
    const newStage = select.value;
    const projects = DB.get('projects');
    const project = projects.find(p => p.id === projectId);
    if (!project) return;
    const currentStage = project.lifecycleStage || 'lead';
    if (newStage === currentStage) { showToast('Already at this stage', 'info'); return; }
    const currentIdx = LIFECYCLE_STAGES.findIndex(s => s.key === currentStage);
    const newIdx = LIFECYCLE_STAGES.findIndex(s => s.key === newStage);
    if (newIdx <= currentIdx) { showToast('Cannot go back to a previous stage', 'error'); return; }
    advanceProjectStage(projectId, newStage);
    // Re-render the lifecycle tab
    const container = document.querySelector('#lifecycle-tab-content');
    if (container) renderLifecycleTab(projectId, container);
}
