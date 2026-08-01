/* =============================================
   MSV CRM — Customer Portal
   Role: customer — minimal portal view
   ============================================= */

function renderCustomerPortal(container) {
    const user = getCurrentUser();
    if (!user) return;

    const projects = DB.get('projects');
    const project = projects.find(p => p.id === user.projectId);
    const customers = DB.get('customers') || [];
    const customer = customers.find(c => c.id === user.customerId);
    const warranties = DB.get('warrantyRecords') || [];
    const warranty = warranties.find(w => w.projectId === user.projectId);
    const activityLogs = (DB.get('activityLogs') || []).filter(a => a.projectId === user.projectId)
        .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    const docs = (DB.get('documents') || []).filter(d => d.projectId === user.projectId);
    const tickets = (DB.get('serviceTickets') || []).filter(t => t.customerId === user.customerId);

    const currentStage = project?.lifecycleStage || 'lead';
    const stageIndex = LIFECYCLE_STAGES.findIndex(s => s.key === currentStage);
    const progressPct = Math.round(((stageIndex + 1) / LIFECYCLE_STAGES.length) * 100);

    container.innerHTML = `
        <div class="portal-page">
            <div class="portal-welcome">
                <div class="portal-welcome-content">
                    <div class="portal-avatar">${user.avatar}</div>
                    <div>
                        <h1 class="portal-welcome-name">Welcome, ${user.name.split(' ')[0]}! ☀️</h1>
                        <p class="portal-welcome-sub">Your solar journey with Mirror Solar Vision</p>
                    </div>
                </div>
                <div class="portal-welcome-stats">
                    <div class="portal-stat-mini">
                        <span class="portal-stat-val">${project?.systemSize || '—'}</span>
                        <span class="portal-stat-lbl">System Size</span>
                    </div>
                    <div class="portal-stat-mini">
                        <span class="portal-stat-val">${progressPct}%</span>
                        <span class="portal-stat-lbl">Complete</span>
                    </div>
                    <div class="portal-stat-mini">
                        <span class="portal-stat-val">${project?.city || '—'}</span>
                        <span class="portal-stat-lbl">Location</span>
                    </div>
                </div>
            </div>

            <div class="portal-grid">
                <!-- Project Status -->
                <div class="card portal-card full-width">
                    <div class="card-header">
                        <h3>📊 Project Status</h3>
                        <span class="badge badge-${project?.status === 'completed' ? 'success' : 'warning'}">${project?.status || 'Active'}</span>
                    </div>
                    <div class="card-body">
                        <div class="portal-progress-bar">
                            <div class="portal-progress-fill" style="width:${progressPct}%"></div>
                        </div>
                        <p class="portal-progress-label">Stage: <strong>${LIFECYCLE_STAGES[stageIndex]?.label || currentStage}</strong> — ${progressPct}% complete</p>
                        <div class="portal-stepper">
                            ${LIFECYCLE_STAGES.map((stage, i) => `
                                <div class="portal-stage ${i < stageIndex ? 'done' : i === stageIndex ? 'active' : 'pending'}"
                                     title="${stage.label}">
                                    <div class="portal-stage-dot">
                                        ${i < stageIndex ? '✓' : i + 1}
                                    </div>
                                    <div class="portal-stage-lbl">${stage.label}</div>
                                </div>
                                ${i < LIFECYCLE_STAGES.length - 1 ? '<div class="portal-stage-line ' + (i < stageIndex ? 'done' : '') + '"></div>' : ''}
                            `).join('')}
                        </div>
                    </div>
                </div>

                <!-- Loan Status -->
                <div class="card portal-card">
                    <div class="card-header"><h3>🏦 Loan Status</h3></div>
                    <div class="card-body">
                        <div class="portal-info-row"><span>Bank</span><strong>State Bank of India</strong></div>
                        <div class="portal-info-row"><span>Loan Amount</span><strong>₹1,80,000</strong></div>
                        <div class="portal-info-row"><span>EMI</span><strong>₹3,200/month</strong></div>
                        <div class="portal-info-row"><span>Next EMI</span><strong>01 Aug 2026</strong></div>
                        <div class="portal-info-row"><span>Status</span><span class="badge badge-success">Sanctioned</span></div>
                        <div class="portal-info-row"><span>Tenure</span><strong>60 months</strong></div>
                    </div>
                </div>

                <!-- Subsidy Status -->
                <div class="card portal-card">
                    <div class="card-header"><h3>💰 Subsidy Status</h3></div>
                    <div class="card-body">
                        <div class="portal-info-row"><span>Scheme</span><strong>PM Surya Ghar</strong></div>
                        <div class="portal-info-row"><span>Central Subsidy</span><strong>₹78,000</strong></div>
                        <div class="portal-info-row"><span>State Subsidy</span><strong>₹10,000</strong></div>
                        <div class="portal-info-row"><span>Total Expected</span><strong>₹88,000</strong></div>
                        <div class="portal-info-row"><span>Status</span><span class="badge badge-warning">Application Pending</span></div>
                        <div class="portal-tip">💡 Subsidy will be credited after installation and inspection</div>
                    </div>
                </div>

                <!-- Warranty -->
                <div class="card portal-card">
                    <div class="card-header"><h3>🛡️ Warranty</h3></div>
                    <div class="card-body">
                        ${warranty ? `
                        <div class="warranty-item">
                            <div class="warranty-icon">☀️</div>
                            <div class="warranty-info">
                                <strong>Solar Panels</strong>
                                <span>${warranty.panelWarranty} performance warranty</span>
                                <span class="warranty-expiry">Expires: ${formatDate(warranty.panelExpiry)}</span>
                            </div>
                        </div>
                        <div class="warranty-item">
                            <div class="warranty-icon">⚡</div>
                            <div class="warranty-info">
                                <strong>Inverter</strong>
                                <span>${warranty.inverterWarranty} product warranty</span>
                                <span class="warranty-expiry">Expires: ${formatDate(warranty.inverterExpiry)}</span>
                            </div>
                        </div>
                        <div class="warranty-item">
                            <div class="warranty-icon">🔧</div>
                            <div class="warranty-info">
                                <strong>Workmanship</strong>
                                <span>${warranty.workmanshipWarranty} installation warranty</span>
                                <span class="warranty-expiry">Expires: ${formatDate(warranty.workmanshipExpiry)}</span>
                            </div>
                        </div>` : `
                        <div class="warranty-item">
                            <div class="warranty-icon">☀️</div>
                            <div class="warranty-info"><strong>Solar Panels</strong><span>25 Years performance warranty</span></div>
                        </div>
                        <div class="warranty-item">
                            <div class="warranty-icon">⚡</div>
                            <div class="warranty-info"><strong>Inverter</strong><span>5 Years product warranty</span></div>
                        </div>
                        <div class="warranty-item">
                            <div class="warranty-icon">🔧</div>
                            <div class="warranty-info"><strong>Workmanship</strong><span>1 Year installation warranty</span></div>
                        </div>
                        <p class="text-muted" style="margin-top:0.5rem;font-size:0.8rem">Warranty details will appear after installation completion.</p>`}
                    </div>
                </div>

                <!-- Installation Photos -->
                <div class="card portal-card">
                    <div class="card-header"><h3>📸 Site Photos</h3></div>
                    <div class="card-body">
                        <div class="portal-photo-grid">
                            ${docs.filter(d => d.previewType === 'image').length > 0 ?
                                docs.filter(d => d.previewType === 'image').map(d => `
                                <div class="portal-photo-card">
                                    <div class="portal-photo-placeholder">🏠</div>
                                    <div class="portal-photo-meta">${d.filename.replace(/_/g,' ')}</div>
                                    <div class="portal-photo-date">${formatDate(d.uploadedAt)}</div>
                                </div>`).join('') :
                                '<div class="portal-photo-empty"><span>📷</span><p>Installation photos will appear here after the site visit.</p></div>'
                            }
                        </div>
                    </div>
                </div>

                <!-- Service Requests -->
                <div class="card portal-card">
                    <div class="card-header">
                        <h3>🔧 Service Requests</h3>
                        <button class="btn btn-primary btn-sm" onclick="openCustomerServiceRequest()">+ New Request</button>
                    </div>
                    <div class="card-body">
                        ${tickets.length === 0 ? `
                        <div class="empty-state-small">
                            <span>✅</span>
                            <p>No service requests yet. Your system is running great!</p>
                        </div>` :
                        `<table class="data-table">
                            <thead><tr><th>Ticket</th><th>Issue</th><th>Date</th><th>Status</th></tr></thead>
                            <tbody>${tickets.map(t => `
                                <tr>
                                    <td><code>${t.id}</code></td>
                                    <td>${t.issue || t.type}</td>
                                    <td>${formatDate(t.createdAt)}</td>
                                    <td><span class="badge badge-${t.status === 'resolved' ? 'success' : 'warning'}">${t.status}</span></td>
                                </tr>`).join('')}
                            </tbody>
                        </table>`}
                    </div>
                </div>

                <!-- Documents -->
                <div class="card portal-card">
                    <div class="card-header"><h3>📁 My Documents</h3></div>
                    <div class="card-body">
                        ${docs.length === 0 ? '<p class="text-muted">No documents uploaded yet.</p>' :
                        docs.map(d => `
                        <div class="portal-doc-item">
                            <div class="portal-doc-icon">${d.previewType === 'pdf' ? '📄' : '🖼️'}</div>
                            <div class="portal-doc-info">
                                <strong>${d.filename}</strong>
                                <span>${d.type} • ${d.version} • ${d.size}</span>
                                <span>${formatDate(d.uploadedAt)}</span>
                            </div>
                            <button class="btn btn-ghost btn-sm" onclick="showToast('Download started', 'success')">⬇ Download</button>
                        </div>`).join('')}
                    </div>
                </div>

                <!-- Activity Timeline -->
                <div class="card portal-card">
                    <div class="card-header"><h3>📅 Recent Activity</h3></div>
                    <div class="card-body">
                        <div class="activity-timeline">
                            ${activityLogs.slice(0, 8).map(log => `
                            <div class="activity-item">
                                <div class="activity-time-badge">${formatTimeAgo(log.timestamp)}</div>
                                <div class="activity-content">
                                    <strong>${log.action}</strong>
                                    <p>${log.details}</p>
                                </div>
                            </div>`).join('')}
                            ${activityLogs.length === 0 ? '<p class="text-muted">Activity will appear here as your project progresses.</p>' : ''}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function openCustomerServiceRequest() {
    openModal('Raise Service Request',
        `<div class="form-grid">
            <div class="form-group">
                <label>Issue Type</label>
                <select class="form-select" id="sr-type">
                    <option>Panel not generating power</option>
                    <option>Inverter fault</option>
                    <option>Wiring issue</option>
                    <option>App not showing data</option>
                    <option>Physical damage</option>
                    <option>Other</option>
                </select>
            </div>
            <div class="form-group">
                <label>Priority</label>
                <select class="form-select" id="sr-priority">
                    <option>Normal</option>
                    <option>Urgent</option>
                </select>
            </div>
            <div class="form-group full-width">
                <label>Description</label>
                <textarea class="form-input" id="sr-desc" rows="4" placeholder="Describe your issue in detail..."></textarea>
            </div>
        </div>`,
        `<button class="btn btn-primary" onclick="submitCustomerServiceRequest()">Submit Request</button>
         <button class="btn btn-ghost" onclick="closeModal()">Cancel</button>`
    );
}

function submitCustomerServiceRequest() {
    const user = getCurrentUser();
    const tickets = DB.get('serviceTickets') || [];
    tickets.push({
        id: DB.generateId('SVC'),
        customerId: user.customerId,
        projectId: user.projectId,
        issue: document.getElementById('sr-type').value,
        priority: document.getElementById('sr-priority').value,
        description: document.getElementById('sr-desc').value,
        status: 'open',
        createdAt: new Date().toISOString()
    });
    DB.set('serviceTickets', tickets);
    addNotification('employee', 'New Service Request', `${user.name} raised a new service ticket`, 'service', 'service');
    closeModal();
    showToast('Service request submitted! Our team will contact you shortly.', 'success');
    renderCustomerPortal(document.getElementById('page-content'));
}
