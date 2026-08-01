/* =============================================
   MSV CRM — n8n Automation Center
   ============================================= */

function renderN8nAutomation(container) {
    const logs = DB.get('automationLogs') || [];
    const active = logs.filter(l => l.status === 'running' || l.status === 'queued');
    const failed = logs.filter(l => l.status === 'failed');
    const success = logs.filter(l => l.status === 'success');

    const successRate = logs.length ? Math.round((success.length / logs.length) * 100) : 0;

    container.innerHTML = `
        <div class="page-header">
            <div class="page-header-left">
                <h1 class="page-title">n8n Automation Center ⚡</h1>
                <p class="page-subtitle">Workflow execution, webhook monitoring, and queue management</p>
            </div>
            <div class="page-header-actions">
                <button class="btn btn-ghost" onclick="showToast('Syncing with n8n instance...', 'info')">🔄 Sync n8n</button>
                <button class="btn btn-primary" onclick="openWebhookMonitor()">📡 Webhook Monitor</button>
            </div>
        </div>

        <div class="stats-grid" style="margin-bottom:1.5rem">
            <div class="stat-card">
                <div class="stat-value">${logs.length}</div>
                <div class="stat-label">Total Executions</div>
            </div>
            <div class="stat-card">
                <div class="stat-value text-success">${successRate}%</div>
                <div class="stat-label">Success Rate</div>
            </div>
            <div class="stat-card">
                <div class="stat-value text-warning">${active.length}</div>
                <div class="stat-label">In Queue / Running</div>
            </div>
            <div class="stat-card">
                <div class="stat-value text-danger">${failed.length}</div>
                <div class="stat-label">Failed Workflows</div>
            </div>
        </div>

        <div class="card">
            <div class="card-header">
                <h3>Workflow Execution Logs</h3>
                <div class="filter-group">
                    <select class="form-select-sm" onchange="showToast('Log filter updated', 'info')">
                        <option>All Executions</option>
                        <option>Failed Only</option>
                        <option>WhatsApp Blasts</option>
                        <option>Email Campaigns</option>
                    </select>
                </div>
            </div>
            <div class="card-body p-0">
                <table class="data-table">
                    <thead>
                        <tr>
                            <th>Execution ID</th>
                            <th>Workflow Name</th>
                            <th>Trigger</th>
                            <th>Status</th>
                            <th>Timestamp</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${logs.slice(0, 15).map(log => `
                        <tr>
                            <td><code>${log.id}</code></td>
                            <td><strong>${log.workflow}</strong></td>
                            <td><span class="badge">${log.trigger}</span></td>
                            <td><span class="badge badge-${log.status === 'success' ? 'success' : log.status === 'failed' ? 'danger' : 'warning'}">${log.status.toUpperCase()}</span></td>
                            <td>${formatDate(log.timestamp)} ${new Date(log.timestamp).toLocaleTimeString()}</td>
                            <td>
                                <button class="btn btn-ghost btn-sm" onclick="openLogDetails('${log.id}')">View Details</button>
                                ${log.status === 'failed' ? `<button class="btn btn-ghost btn-sm text-warning" onclick="retryWorkflow('${log.id}')">Retry</button>` : ''}
                            </td>
                        </tr>`).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

function openWebhookMonitor() {
    openModal('Webhook Monitor (n8n)',
        `<div style="font-family:monospace;background:#111827;color:#10b981;padding:1rem;border-radius:8px;max-height:300px;overflow-y:auto">
            <div>[2026-07-18 10:15:02] Listening on /webhook/whatsapp-reply...</div>
            <div>[2026-07-18 10:18:44] POST /webhook/lead-capture from 192.168.1.1</div>
            <div>[2026-07-18 10:18:45] ↳ Triggered workflow: 'New Lead Onboarding'</div>
            <div>[2026-07-18 10:22:11] POST /webhook/whatsapp-reply from Meta Graph API</div>
            <div>[2026-07-18 10:22:12] ↳ Triggered workflow: 'Support Auto-responder'</div>
            <div style="color:#ef4444">[2026-07-18 10:35:00] ERROR: Webhook timeout on /webhook/retell-end-call</div>
            <div>[2026-07-18 10:35:05] Retrying webhook delivery...</div>
            <div class="blinking-cursor">_</div>
        </div>`,
        `<button class="btn btn-ghost" onclick="closeModal()">Close</button>`
    );
}

function openLogDetails(logId) {
    const logs = DB.get('automationLogs') || [];
    const log = logs.find(l => l.id === logId);
    if (!log) return;
    openModal(`Execution Details: ${log.workflow}`,
        `<div class="n8n-details">
            <div class="portal-info-row"><span>Status</span><span class="badge badge-${log.status==='success'?'success':log.status==='failed'?'danger':'warning'}">${log.status}</span></div>
            <div class="portal-info-row"><span>Execution ID</span><strong>${log.id}</strong></div>
            <div class="portal-info-row"><span>Time</span><strong>${new Date(log.timestamp).toLocaleString()}</strong></div>
            <div class="portal-info-row"><span>Data Processed</span><strong>1 item</strong></div>
            
            ${log.error ? `
            <div style="margin-top:1rem;background:#fee2e2;border:1px solid #ef4444;border-radius:4px;padding:1rem;color:#b91c1c">
                <strong>Error Output:</strong><br>
                <code style="display:block;margin-top:0.5rem;font-size:0.8rem">${log.error}</code>
            </div>` : `
            <div style="margin-top:1rem;background:#d1fae5;border:1px solid #10b981;border-radius:4px;padding:1rem;color:#047857">
                <strong>Workflow completed successfully.</strong>
            </div>`}
            
            <p class="text-muted" style="margin-top:1rem;font-size:0.8rem">Clicking 'Open in n8n' would take you to the visual canvas for this execution.</p>
        </div>`,
        `<button class="btn btn-primary" onclick="showToast('Opening n8n canvas...', 'info')">Open in n8n Editor</button>
         <button class="btn btn-ghost" onclick="closeModal()">Close</button>`
    );
}

function retryWorkflow(logId) {
    showToast(`Retrying workflow execution ${logId}...`, 'info');
    setTimeout(() => {
        showToast('Workflow executed successfully on retry!', 'success');
        const logs = DB.get('automationLogs');
        const idx = logs.findIndex(l => l.id === logId);
        if(idx !== -1) {
            logs[idx].status = 'success';
            logs[idx].error = null;
            DB.set('automationLogs', logs);
            renderN8nAutomation(document.getElementById('page-content'));
        }
    }, 1500);
}
