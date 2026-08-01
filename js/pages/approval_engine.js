/* =============================================
   MSV CRM — Approval Engine
   ============================================= */

function renderApprovalEngine(container) {
    const approvals = DB.get('approvals') || [];
    const pending = approvals.filter(a => a.status === 'pending');
    const history = approvals.filter(a => a.status !== 'pending');

    const chainIconMap = { done: '✅', active: '⏳', waiting: '○', rejected: '❌' };

    function renderApprovalCard(appr, showActions = true) {
        const chainSteps = appr.chain || [];
        return `
        <div class="approval-card ${appr.status === 'rejected' ? 'approval-card-rejected' : appr.status === 'approved' ? 'approval-card-approved' : ''}">
            <div class="approval-card-header">
                <div>
                    <div class="approval-id">${appr.id}</div>
                    <div class="approval-type">${appr.type}</div>
                    <div class="approval-customer">👤 ${appr.customerName}</div>
                </div>
                <div class="approval-status-col">
                    <span class="badge badge-${appr.status === 'approved' ? 'success' : appr.status === 'rejected' ? 'danger' : 'warning'}">
                        ${appr.status}
                    </span>
                    <div class="approval-submitted">
                        by ${appr.submittedByName}<br>
                        <small>${formatTimeAgo(appr.submittedAt)}</small>
                    </div>
                </div>
            </div>

            <div class="approval-chain">
                ${chainSteps.map((step, i) => `
                <div class="approval-chain-step ${step.status}">
                    <div class="chain-step-icon">${chainIconMap[step.status] || '○'}</div>
                    <div class="chain-step-label">${step.step}</div>
                    ${step.by ? `<div class="chain-step-by">by ${step.by}</div>` : ''}
                </div>
                ${i < chainSteps.length - 1 ? '<div class="chain-arrow">→</div>' : ''}
                `).join('')}
            </div>

            ${appr.comments && appr.comments.length > 0 ? `
            <div class="approval-comments">
                <strong>Comments:</strong>
                ${appr.comments.map(c => `<div class="approval-comment">${c}</div>`).join('')}
            </div>` : ''}

            ${showActions && appr.status === 'pending' ? `
            <div class="approval-actions-row">
                <input type="text" class="form-input-sm" id="comment-${appr.id}" placeholder="Add comment (optional)...">
                <button class="btn btn-success btn-sm" onclick="approveRequest('${appr.id}')">✓ Approve</button>
                <button class="btn btn-danger btn-sm" onclick="rejectRequest('${appr.id}')">✗ Reject</button>
            </div>` : ''}
        </div>`;
    }

    container.innerHTML = `
        <div class="page-header">
            <div class="page-header-left">
                <h1 class="page-title">Approval Engine</h1>
                <p class="page-subtitle">${pending.length} pending approvals</p>
            </div>
        </div>

        <div class="tab-bar">
            <button class="tab-btn active" onclick="switchApprovalTab('pending', this)">
                Pending Queue <span class="tab-badge">${pending.length}</span>
            </button>
            <button class="tab-btn" onclick="switchApprovalTab('history', this)">
                History <span class="tab-badge">${history.length}</span>
            </button>
        </div>

        <div id="approval-tab-pending" class="approval-tab-content active">
            ${pending.length === 0 ? `
            <div class="empty-state">
                <span style="font-size:3rem">✅</span>
                <h3>All Caught Up!</h3>
                <p>No pending approvals at this time.</p>
            </div>` :
            pending.map(a => renderApprovalCard(a, true)).join('')}
        </div>

        <div id="approval-tab-history" class="approval-tab-content">
            <div class="table-container">
                <table class="data-table">
                    <thead>
                        <tr>
                            <th>Request ID</th><th>Type</th><th>Customer</th>
                            <th>Submitted</th><th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${history.map(a => `
                        <tr onclick="openApprovalDetail('${a.id}')" style="cursor:pointer">
                            <td><code>${a.id}</code></td>
                            <td>${a.type}</td>
                            <td>${a.customerName}</td>
                            <td>${formatDate(a.submittedAt)}</td>
                            <td><span class="badge badge-${a.status === 'approved' ? 'success' : 'danger'}">${a.status}</span></td>
                        </tr>`).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

function switchApprovalTab(tab, btn) {
    document.querySelectorAll('.approval-tab-content').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.getElementById(`approval-tab-${tab}`)?.classList.add('active');
    btn.classList.add('active');
}

function approveRequest(approvalId) {
    const approvals = DB.get('approvals') || [];
    const idx = approvals.findIndex(a => a.id === approvalId);
    if (idx === -1) return;
    const comment = document.getElementById(`comment-${approvalId}`)?.value || '';
    const user = getCurrentUser();
    const appr = approvals[idx];

    // Find active chain step and advance it
    const activeStepIdx = appr.chain.findIndex(s => s.status === 'active');
    if (activeStepIdx !== -1) {
        appr.chain[activeStepIdx].status = 'done';
        appr.chain[activeStepIdx].by = user?.name;
        appr.chain[activeStepIdx].at = new Date().toISOString();
        // Activate next step or mark approved
        if (activeStepIdx + 1 < appr.chain.length) {
            appr.chain[activeStepIdx + 1].status = 'active';
        } else {
            appr.status = 'approved';
        }
    } else {
        appr.status = 'approved';
    }

    if (comment) appr.comments.push(`${user?.name}: ${comment}`);
    DB.set('approvals', approvals);

    logAudit('approval', approvalId, 'APPROVE', 'pending', appr.status);
    addNotification(appr.submittedByName?.toLowerCase().includes('dealer') ? 'dealer' : 'employee',
        'Approval Updated', `Your ${appr.type} request has been approved`, 'approval', 'approval_engine');
    showToast('Approval recorded ✓', 'success');
    renderApprovalEngine(document.getElementById('page-content'));
}

function rejectRequest(approvalId) {
    const approvals = DB.get('approvals') || [];
    const idx = approvals.findIndex(a => a.id === approvalId);
    if (idx === -1) return;
    const comment = document.getElementById(`comment-${approvalId}`)?.value || 'Rejected';
    const user = getCurrentUser();
    const appr = approvals[idx];

    const activeStepIdx = appr.chain.findIndex(s => s.status === 'active');
    if (activeStepIdx !== -1) appr.chain[activeStepIdx].status = 'rejected';
    appr.status = 'rejected';
    appr.comments.push(`${user?.name}: ${comment}`);
    DB.set('approvals', approvals);

    logAudit('approval', approvalId, 'REJECT', 'pending', 'rejected');
    addNotification('dealer', 'Approval Rejected', `Your ${appr.type} request was rejected: ${comment}`, 'approval', 'approval_engine');
    showToast('Request rejected', 'error');
    renderApprovalEngine(document.getElementById('page-content'));
}

function openApprovalDetail(approvalId) {
    const approvals = DB.get('approvals') || [];
    const appr = approvals.find(a => a.id === approvalId);
    if (!appr) return;
    const chainIconMap = { done: '✅', active: '⏳', waiting: '○', rejected: '❌' };
    openModal(`Approval Detail — ${appr.id}`,
        `<div class="approval-detail">
            <div class="portal-info-row"><span>Type</span><strong>${appr.type}</strong></div>
            <div class="portal-info-row"><span>Customer</span><strong>${appr.customerName}</strong></div>
            <div class="portal-info-row"><span>Submitted By</span><strong>${appr.submittedByName}</strong></div>
            <div class="portal-info-row"><span>Date</span><strong>${formatDate(appr.submittedAt)}</strong></div>
            <div class="portal-info-row"><span>Status</span><span class="badge badge-${appr.status === 'approved' ? 'success' : 'danger'}">${appr.status}</span></div>
            <div style="margin-top:1rem">
                <strong>Approval Chain:</strong>
                <div class="approval-chain" style="margin-top:0.5rem">
                    ${appr.chain.map((step, i) => `
                    <div class="approval-chain-step ${step.status}">
                        <div class="chain-step-icon">${chainIconMap[step.status] || '○'}</div>
                        <div class="chain-step-label">${step.step}</div>
                        ${step.by ? `<div class="chain-step-by">${step.by}</div>` : ''}
                    </div>
                    ${i < appr.chain.length - 1 ? '<div class="chain-arrow">→</div>' : ''}`).join('')}
                </div>
            </div>
            ${appr.comments.length > 0 ? `<div style="margin-top:1rem"><strong>Comments:</strong>${appr.comments.map(c => `<p>${c}</p>`).join('')}</div>` : ''}
        </div>`,
        `<button class="btn btn-ghost" onclick="closeModal()">Close</button>`
    );
}
