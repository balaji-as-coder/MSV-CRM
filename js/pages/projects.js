/* MSV CRM — Projects Module (Vol 06) */
function renderProjects(container) {
    const user = getCurrentUser();
    let projects = DB.get('projects');

    if (user.role === 'dealer') {
        projects = projects.filter(p => p.dealerId === user.dealerId);
    } else if (user.role === 'distributor') {
        const regionalDealers = DB.get('dealers').filter(d => d.distributorId === user.distributorId).map(d => d.id);
        projects = projects.filter(p => regionalDealers.includes(p.dealerId));
    } else if (user.role === 'channel_partner') {
        projects = projects.filter(p => p.channelPartnerId === user.channelPartnerId);
    }
    
    container.innerHTML = `
        <div class="page-header"><div class="page-header-left"><h1><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg> Project Management</h1><div class="page-breadcrumb"><a href="#" onclick="navigateTo('dashboard')">Dashboard</a> / <span>Projects</span></div></div></div>
        <div class="stats-grid" style="margin-bottom:var(--space-6)">
            <div class="stat-card"><div class="stat-info"><span class="stat-label">Total Projects</span><span class="stat-value">${projects.length}</span></div><div class="stat-icon" style="background:var(--gradient-ocean)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg></div></div>
            <div class="stat-card"><div class="stat-info"><span class="stat-label">In Progress</span><span class="stat-value">${projects.filter(p=>p.status==='in-progress').length}</span></div><div class="stat-icon" style="background:var(--gradient-solar)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg></div></div>
            <div class="stat-card"><div class="stat-info"><span class="stat-label">Completed</span><span class="stat-value">${projects.filter(p=>p.status==='completed').length}</span></div><div class="stat-icon" style="background:var(--gradient-emerald)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg></div></div>
            <div class="stat-card"><div class="stat-info"><span class="stat-label">Total Value</span><span class="stat-value">${formatCurrency(projects.reduce((s,p)=>s+p.totalValue,0))}</span></div><div class="stat-icon" style="background:var(--gradient-premium)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg></div></div>
        </div>

        ${projects.map(p => `
        <div class="card" style="margin-bottom:var(--space-4);cursor:pointer" onclick="openProjectDetail('${p.id}')">
            <div class="card-body">
                <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:var(--space-3)">
                    <div style="display:flex;align-items:center;gap:var(--space-3)">
                        <div class="cell-avatar" style="background:${getGradient(p.customerName)};width:40px;height:40px;font-size:var(--text-sm)">${getInitials(p.customerName)}</div>
                        <div><div style="font-weight:700;font-size:var(--text-base)">${p.customerName}</div><div style="font-size:var(--text-xs);color:var(--text-tertiary)">${p.id} · ${p.systemSize} ${p.systemType} · ${p.city}</div></div>
                    </div>
                    <div style="display:flex;gap:var(--space-3);align-items:center">
                        <span style="font-weight:700;color:var(--solar-amber)">${formatCurrency(p.totalValue)}</span>
                        <span class="status-badge ${getStatusClass(p.status)}">${p.status}</span>
                    </div>
                </div>
                <div class="progress-bar" style="margin-bottom:var(--space-2)"><div class="progress-fill ${p.progress === 100 ? 'green' : 'solar'}" style="width:${p.progress}%"></div></div>
                <div style="display:flex;justify-content:space-between;font-size:var(--text-xs);color:var(--text-tertiary)">
                    <span>${p.progress}% complete</span>
                    <span>Started ${formatDate(p.startDate)} ${p.completionDate ? '· Completed ' + formatDate(p.completionDate) : ''}</span>
                </div>
                <div style="display:flex;gap:var(--space-2);margin-top:var(--space-3);flex-wrap:wrap">
                    ${p.milestones.map(m => `<span style="display:inline-flex;align-items:center;gap:4px;padding:2px 8px;border-radius:var(--radius-full);font-size:10px;font-weight:500;background:${m.done ? 'rgba(16,185,129,0.1)' : 'rgba(100,116,139,0.1)'};color:${m.done ? 'var(--status-success)' : 'var(--text-tertiary)'}">${m.done ? '✓' : '○'} ${m.name}</span>`).join('')}
                </div>
            </div>
        </div>`).join('')}
    `;
}

function openProjectDetail(id) {
    const p = DB.getById('projects', id);
    if (!p) return;
    const tech = DB.getById('employees', p.assignedTech);
    const user = getCurrentUser();

    // Check if user is allowed to fill material sheet (Dealer or Admin)
    const canFillMaterial = user.role === 'main_admin' || user.role === 'dealer' || user.role === 'distributor';
    const isInstalled = p.milestones.find(m => m.name === 'Installation')?.done;

    openModal(`Project — ${p.id}`, `
        <div class="detail-header" style="border:none;padding:0;margin-bottom:var(--space-6)">
            <div class="detail-avatar" style="background:${getGradient(p.customerName)}">${getInitials(p.customerName)}</div>
            <div class="detail-info">
                <div class="detail-name">${p.customerName}</div>
                <div class="detail-subtitle">${p.systemSize} ${p.systemType} · ${p.address}, ${p.city}</div>
                <div class="detail-meta">
                    <div class="detail-meta-item">Tech: ${tech ? tech.name : 'Unassigned'}</div>
                    <div class="detail-meta-item">Value: ${formatCurrency(p.totalValue)}</div>
                </div>
            </div>
            <span class="status-badge ${getStatusClass(p.status)}">${p.status}</span>
        </div>
        <h4 style="margin-bottom:var(--space-3)">Progress: ${p.progress}%</h4>
        <div class="progress-bar" style="margin-bottom:var(--space-6)"><div class="progress-fill ${p.progress===100?'green':'solar'}" style="width:${p.progress}%"></div></div>
        
        <div class="tabs" style="margin-bottom: var(--space-4)">
            <div class="tab active" onclick="switchTab(this, 'proj-milestones')">Milestones</div>
            <div class="tab" onclick="switchTab(this, 'proj-material')">Material Consumption</div>
        </div>

        <div id="proj-milestones" class="tab-content active">
            <div class="project-milestones">
                ${p.milestones.map(m => `<div class="milestone-item">
                    <div class="milestone-check ${m.done?'done':''}"></div>
                    <div class="milestone-info"><span class="milestone-name">${m.name}</span><span class="milestone-date">${m.date ? formatDate(m.date) : 'Pending'}</span></div>
                </div>`).join('')}
            </div>
        </div>

        <div id="proj-material" class="tab-content" style="display:none">
            ${isInstalled && p.materialsUsed ? `
                <div class="alert success" style="margin-bottom: var(--space-4)">Material consumption has been submitted and deducted from inventory.</div>
                <table class="table">
                    <thead><tr><th>Material</th><th>Qty Used</th></tr></thead>
                    <tbody>
                        ${Object.keys(p.materialsUsed).map(code => `
                            <tr>
                                <td>${DB.getById('inventory_master', code)?.itemName || code}</td>
                                <td>${p.materialsUsed[code]}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            ` : canFillMaterial ? `
                <div class="alert warning" style="margin-bottom: var(--space-4)">Please confirm the BOM (Bill of Materials) for ${p.systemSize}. Submitting will automatically deduct stock from your inventory.</div>
                <div id="bom-container-${p.id}">
                    <!-- BOM will be rendered here via script -->
                </div>
            ` : `<div class="alert info">Waiting for Dealer/Tech to submit material sheet.</div>`}
        </div>
        `,
    '<button class="btn btn-secondary" onclick="closeModal()">Close</button>');

    if (canFillMaterial && (!isInstalled || !p.materialsUsed)) {
        renderBOMForm(p);
    }
}

function renderBOMForm(p) {
    const container = document.getElementById(`bom-container-${p.id}`);
    if (!container) return;
    
    const bomTemplates = DB.get('bom_templates');
    const systemSizeStr = p.systemSize;
    let bom = bomTemplates[systemSizeStr] || bomTemplates['5KW'];
    
    const inventory = DB.get('inventory_master');
    const user = getCurrentUser();
    
    let html = `<div style="max-height: 400px; overflow-y: auto;"><table class="table" style="margin-bottom: var(--space-4)">
        <thead><tr><th>Material</th><th>Consumption Qty</th><th>Available (Your Stock)</th></tr></thead>
        <tbody>`;
        
    inventory.forEach(invItem => {
        const bomItem = bom.find(b => b.id === invItem.id);
        const defaultQty = bomItem ? bomItem.qty : 0;
        
        let availableQty = 0;
        if (user.role === 'dealer') availableQty = invItem.dealerStock[user.dealerId] || 0;
        else if (user.role === 'distributor') availableQty = invItem.distributorStock[user.distributorId] || 0;
        else if (user.role === 'main_admin' || user.role === 'employee') availableQty = invItem.adminWarehouse || 0;
        else availableQty = invItem.globalStock || 0;
        
        html += `
            <tr>
                <td>${invItem.itemName}</td>
                <td>
                    <input type="number" class="input consume-qty-input" 
                           data-itemid="${invItem.id}" data-max="${availableQty}" 
                           value="${defaultQty}" min="0" style="width:80px">
                </td>
                <td>${availableQty} ${invItem.unit}</td>
            </tr>
        `;
    });
    
    html += `</tbody></table></div>`;
    html += `<div style="margin-top:var(--space-4)">
                <button class="btn btn-primary" onclick="submitMaterialConsumption('${p.id}')">Confirm & Submit Material Consumption</button>
             </div>`;
    
    container.innerHTML = html;
}

function submitMaterialConsumption(projectId) {
    const p = DB.getById('projects', projectId);
    const user = getCurrentUser();
    const inventory = DB.get('inventory_master');
    
    const inputs = document.querySelectorAll('.consume-qty-input');
    const deductions = {};
    let hasError = false;

    inputs.forEach(input => {
        const qty = parseInt(input.value) || 0;
        if (qty > 0) {
            const max = parseInt(input.dataset.max) || 0;
            if (qty > max) {
                hasError = true;
                input.style.border = '1px solid var(--status-error)';
            } else {
                input.style.border = '';
                deductions[input.dataset.itemid] = qty;
            }
        }
    });

    if (hasError) {
        return showToast('Cannot consume more than available stock. Please check highlighted fields.', 'error');
    }

    if (Object.keys(deductions).length === 0) {
        return showToast('No materials entered for consumption.', 'error');
    }

    Object.keys(deductions).forEach(itemId => {
        const dQty = deductions[itemId];
        const item = inventory.find(i => i.id === itemId);
        if (item) {
            if (user.role === 'dealer') {
                item.dealerStock[user.dealerId] -= dQty;
            } else if (user.role === 'distributor') {
                item.distributorStock[user.distributorId] -= dQty;
            } else if (user.role === 'main_admin' || user.role === 'employee') {
                item.adminWarehouse -= dQty;
            }
            item.globalStock -= dQty;
            DB.update('inventory_master', item.id, item);

            DB.add('inventory_transactions', {
                txId: DB.generateId('TX'),
                date: new Date().toISOString(),
                type: 'OUT',
                id: item.id,
                qty: dQty,
                location: p.id,
                reference: p.customerName,
                remarks: 'Project Installation Auto-Consumption',
                user: user.id
            });
        }
    });

    p.materialsUsed = deductions;
    
    const instMilestone = p.milestones.find(m => m.name === 'Installation');
    if (instMilestone) {
        instMilestone.done = true;
        instMilestone.date = new Date().toISOString().split('T')[0];
    }
    p.progress = 75;
    if(p.status === 'in-progress') p.status = 'completed';
    
    DB.update('projects', p.id, p);

    DB.add('audit_logs', {
        logId: DB.generateId('LOG'),
        user: user.id,
        role: user.role,
        date: new Date().toISOString(),
        ipAddress: 'System',
        action: 'SUBMIT_BOM_MATERIAL',
        details: `Submitted exact material consumption for project ${p.id}`
    });

    showToast('Installation material consumed and inventory updated!', 'success');
    closeModal();
    renderProjects(document.getElementById('app-content'));
}

function switchTab(el, targetId) {
    const parent = el.parentElement;
    parent.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    el.classList.add('active');
    
    // Hide all tab contents next to the tabs wrapper
    const wrapper = parent.parentElement;
    wrapper.querySelectorAll('.tab-content').forEach(c => c.style.display = 'none');
    document.getElementById(targetId).style.display = 'block';
}
