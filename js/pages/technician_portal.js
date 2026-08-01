/* =============================================
   MSV CRM — Technician Portal
   Role: technician — work orders and field tools
   ============================================= */

function renderTechnicianPortal(container) {
    const user = getCurrentUser();
    if (!user || !user.technicianId) return;

    const technicians = DB.get('technicians') || [];
    const tech = technicians.find(t => t.id === user.technicianId);
    const projects = DB.get('projects');
    const assignedProjects = projects.filter(p => tech?.assignedProjects?.includes(p.id));

    container.innerHTML = `
        <div class="portal-page">
            <div class="portal-welcome">
                <div class="portal-welcome-content">
                    <div class="portal-avatar" style="background: linear-gradient(135deg, #14b8a6, #059669)">${user.avatar}</div>
                    <div>
                        <h1 class="portal-welcome-name">Welcome, ${user.name.split(' ')[0]}! 🔧</h1>
                        <p class="portal-welcome-sub">Technician Dashboard — Mirror Solar Vision</p>
                    </div>
                </div>
                <div class="portal-welcome-stats">
                    <div class="portal-stat-mini">
                        <span class="portal-stat-val">${tech?.completedProjects || 0}</span>
                        <span class="portal-stat-lbl">Completed</span>
                    </div>
                    <div class="portal-stat-mini">
                        <span class="portal-stat-val">${assignedProjects.length}</span>
                        <span class="portal-stat-lbl">Assigned</span>
                    </div>
                    <div class="portal-stat-mini">
                        <span class="portal-stat-val">${tech?.rating || '—'}⭐</span>
                        <span class="portal-stat-lbl">Rating</span>
                    </div>
                </div>
            </div>

            <div class="tech-tabs">
                <button class="tech-tab active" onclick="switchTechTab('work-orders', this)">📋 Work Orders</button>
                <button class="tech-tab" onclick="switchTechTab('gps-checkin', this)">📍 GPS Check-in</button>
                <button class="tech-tab" onclick="switchTechTab('material-log', this)">📦 Material Log</button>
            </div>

            <div id="tech-tab-work-orders" class="tech-tab-content active">
                <div class="portal-grid">
                    ${assignedProjects.length === 0 ? `
                    <div class="card full-width"><div class="card-body">
                        <div class="empty-state-small"><span>✅</span><p>No work orders assigned yet.</p></div>
                    </div></div>` :
                    assignedProjects.map(project => {
                        const stage = project.lifecycleStage || 'installation';
                        const stageLabel = LIFECYCLE_STAGES.find(s => s.key === stage)?.label || stage;
                        return `
                        <div class="card tech-work-card">
                            <div class="card-header">
                                <div>
                                    <h3>${project.customerName}</h3>
                                    <code>${project.id}</code>
                                </div>
                                <span class="badge badge-${project.status === 'completed' ? 'success' : 'warning'}">${stageLabel}</span>
                            </div>
                            <div class="card-body">
                                <div class="portal-info-row"><span>📍 Address</span><strong>${project.address || project.city}</strong></div>
                                <div class="portal-info-row"><span>⚡ System Size</span><strong>${project.systemSize}</strong></div>
                                <div class="portal-info-row"><span>📞 Phone</span><strong>${project.phone}</strong></div>
                                <div class="portal-info-row"><span>📅 Start Date</span><strong>${formatDate(project.startDate)}</strong></div>

                                <div class="tech-actions">
                                    <button class="btn btn-primary btn-sm" onclick="openInstallationUpdate('${project.id}', '${project.customerName}')">Update Installation</button>
                                    <button class="btn btn-ghost btn-sm" onclick="openPhotoUpload('${project.id}')">📸 Upload Photos</button>
                                </div>

                                <div class="tech-progress">
                                    <div class="tech-progress-label">Milestones</div>
                                    <div class="tech-milestone-list">
                                        ${project.milestones.map(m => `
                                        <label class="tech-milestone">
                                            <input type="checkbox" ${m.done ? 'checked' : ''} onchange="toggleMilestone('${project.id}', '${m.name}', this.checked)">
                                            <span class="${m.done ? 'done' : ''}">${m.name}</span>
                                        </label>`).join('')}
                                    </div>
                                </div>
                            </div>
                        </div>`;
                    }).join('')}
                </div>
            </div>

            <div id="tech-tab-gps-checkin" class="tech-tab-content">
                <div class="card" style="max-width:600px;margin:2rem auto">
                    <div class="card-header"><h3>📍 GPS Check-in</h3></div>
                    <div class="card-body">
                        <p class="text-muted" style="margin-bottom:1.5rem">Record your current location for the selected project.</p>
                        <div class="form-group">
                            <label>Select Project</label>
                            <select class="form-select" id="gps-project-select">
                                ${assignedProjects.map(p => `<option value="${p.id}">${p.customerName} — ${p.city}</option>`).join('')}
                            </select>
                        </div>
                        <div class="form-group">
                            <label>Check-in Type</label>
                            <select class="form-select" id="gps-type">
                                <option>Site Arrival</option>
                                <option>Work Started</option>
                                <option>Break</option>
                                <option>Work Completed</option>
                                <option>Site Departure</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label>Notes (optional)</label>
                            <textarea class="form-input" id="gps-notes" rows="3" placeholder="Any notes about your visit..."></textarea>
                        </div>
                        <div id="gps-status" class="gps-status-box hidden"></div>
                        <button class="btn btn-primary" onclick="performGPSCheckin()" style="width:100%;margin-top:1rem">
                            📍 Check In Now
                        </button>
                    </div>
                </div>
            </div>

            <div id="tech-tab-material-log" class="tech-tab-content">
                <div class="card" style="max-width:700px;margin:2rem auto">
                    <div class="card-header"><h3>📦 Material Used</h3></div>
                    <div class="card-body">
                        <div class="form-group">
                            <label>Select Project</label>
                            <select class="form-select" id="mat-project-select" onchange="loadMaterialLog(this.value)">
                                ${assignedProjects.map(p => `<option value="${p.id}">${p.customerName} — ${p.systemSize}</option>`).join('')}
                            </select>
                        </div>
                        <div id="material-log-table"></div>
                        <button class="btn btn-primary" onclick="submitMaterialLog()" style="width:100%;margin-top:1.5rem">Submit Material Record</button>
                    </div>
                </div>
            </div>
        </div>
    `;

    // Initialize material log
    if (assignedProjects.length > 0) setTimeout(() => loadMaterialLog(assignedProjects[0].id), 100);
}

function switchTechTab(tabId, btn) {
    document.querySelectorAll('.tech-tab-content').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.tech-tab').forEach(b => b.classList.remove('active'));
    document.getElementById('tech-tab-' + tabId)?.classList.add('active');
    btn.classList.add('active');
}

function openInstallationUpdate(projectId, customerName) {
    openModal(`Update Installation — ${customerName}`,
        `<div class="form-grid">
            <div class="form-group">
                <label>Installation Stage</label>
                <select class="form-select" id="inst-stage">
                    <option>Site Survey</option>
                    <option>Foundation Work</option>
                    <option>Structure Mounting</option>
                    <option>Panel Fixing</option>
                    <option>DC Wiring</option>
                    <option>AC Wiring</option>
                    <option>Inverter Connection</option>
                    <option>Testing & Commissioning</option>
                </select>
            </div>
            <div class="form-group">
                <label>Status</label>
                <select class="form-select" id="inst-status">
                    <option>In Progress</option>
                    <option>Completed</option>
                    <option>Issue Found</option>
                </select>
            </div>
            <div class="form-group full-width">
                <label>Notes</label>
                <textarea class="form-input" id="inst-notes" rows="4" placeholder="Describe progress, observations, issues..."></textarea>
            </div>
        </div>`,
        `<button class="btn btn-primary" onclick="submitInstallationUpdate('${projectId}')">Save Update</button>
         <button class="btn btn-ghost" onclick="closeModal()">Cancel</button>`
    );
}

function submitInstallationUpdate(projectId) {
    const user = getCurrentUser();
    const stage = document.getElementById('inst-stage').value;
    const status = document.getElementById('inst-status').value;
    const notes = document.getElementById('inst-notes').value;
    logActivity(projectId, `Installation Update: ${stage}`, user.name, `${status}${notes ? ' — ' + notes : ''}`, 'installation');
    closeModal();
    showToast(`Installation update saved: ${stage}`, 'success');
}

function openPhotoUpload(projectId) {
    openModal('Upload Site Photos',
        `<div class="form-group">
            <label>Select Photos (up to 5)</label>
            <div class="photo-upload-grid" id="photo-upload-grid">
                ${[1,2,3,4,5].map(i => `
                <div class="photo-upload-slot" id="slot-${i}">
                    <label for="photo-${i}" class="photo-slot-label">
                        <div class="photo-slot-icon">📷</div>
                        <span>Photo ${i}</span>
                        <input type="file" id="photo-${i}" accept="image/*" style="display:none" onchange="previewPhoto(${i}, this)">
                    </label>
                </div>`).join('')}
            </div>
            <p class="text-muted" style="margin-top:0.5rem;font-size:0.8rem">In production these would upload to cloud storage.</p>
        </div>`,
        `<button class="btn btn-primary" onclick="submitPhotoUpload('${projectId}')">Upload Photos</button>
         <button class="btn btn-ghost" onclick="closeModal()">Cancel</button>`
    );
}

function previewPhoto(index, input) {
    const file = input.files[0];
    if (!file) return;
    const slot = document.getElementById(`slot-${index}`);
    const reader = new FileReader();
    reader.onload = e => {
        slot.innerHTML = `<img src="${e.target.result}" style="width:100%;height:100%;object-fit:cover;border-radius:8px;">`;
    };
    reader.readAsDataURL(file);
}

function submitPhotoUpload(projectId) {
    const user = getCurrentUser();
    logActivity(projectId, 'Photos Uploaded', user.name, 'Installation photos uploaded from field', 'document');
    closeModal();
    showToast('Photos uploaded successfully!', 'success');
}

function toggleMilestone(projectId, milestoneName, checked) {
    const projects = DB.get('projects');
    const idx = projects.findIndex(p => p.id === projectId);
    if (idx === -1) return;
    const mIdx = projects[idx].milestones.findIndex(m => m.name === milestoneName);
    if (mIdx !== -1) {
        projects[idx].milestones[mIdx].done = checked;
        DB.set('projects', projects);
        const user = getCurrentUser();
        logActivity(projectId, `Milestone: ${milestoneName}`, user.name, `Marked as ${checked ? 'complete' : 'incomplete'}`, 'installation');
    }
}

function performGPSCheckin() {
    const statusBox = document.getElementById('gps-status');
    statusBox.classList.remove('hidden');
    statusBox.innerHTML = '<div class="gps-loading">🔍 Getting your location...</div>';

    if (!navigator.geolocation) {
        statusBox.innerHTML = '<div class="gps-error">⚠️ Geolocation not supported in this browser.</div>';
        return;
    }

    navigator.geolocation.getCurrentPosition(
        (pos) => {
            const lat = pos.coords.latitude.toFixed(6);
            const lng = pos.coords.longitude.toFixed(6);
            const projectId = document.getElementById('gps-project-select')?.value;
            const type = document.getElementById('gps-type')?.value;
            const notes = document.getElementById('gps-notes')?.value || '';
            const user = getCurrentUser();

            if (projectId) {
                logActivity(projectId, `GPS Check-in: ${type}`, user.name, `Location: ${lat}, ${lng}${notes ? ' — ' + notes : ''}`, 'system');
            }

            statusBox.innerHTML = `
                <div class="gps-success">
                    ✅ <strong>Checked in successfully!</strong><br>
                    📍 Lat: ${lat} | Lng: ${lng}<br>
                    🕐 ${new Date().toLocaleTimeString('en-IN')}<br>
                    Type: ${type}
                </div>`;
            showToast(`GPS Check-in recorded at ${lat}, ${lng}`, 'success');
        },
        (err) => {
            statusBox.innerHTML = `<div class="gps-error">⚠️ Could not get location: ${err.message}<br>Using simulated location for demo.</div>`;
            showToast('Using demo location (GPS unavailable)', 'info');
        }
    );
}

function loadMaterialLog(projectId) {
    const container = document.getElementById('material-log-table');
    if (!container) return;

    const projects = DB.get('projects');
    const project = projects.find(p => p.id === projectId);
    if (!project) return;

    const panels = Math.ceil(parseFloat(project.systemSize) / 0.44);
    const materials = [
        { name: 'Solar Panels (440W)', allocated: panels, unit: 'pcs' },
        { name: 'Inverter', allocated: 1, unit: 'pcs' },
        { name: 'DC Cable 4mm²', allocated: panels * 4, unit: 'mtrs' },
        { name: 'AC Cable 4mm²', allocated: 10, unit: 'mtrs' },
        { name: 'Structure Set', allocated: panels, unit: 'pcs' },
        { name: 'MC4 Connectors', allocated: Math.ceil(panels / 2), unit: 'pairs' },
        { name: 'Earthing Wire', allocated: 20, unit: 'mtrs' }
    ];

    container.innerHTML = `
        <table class="data-table" style="margin-top:1rem">
            <thead><tr><th>Material</th><th>Allocated</th><th>Used</th><th>Remaining</th></tr></thead>
            <tbody>
                ${materials.map((m, i) => `
                <tr>
                    <td>${m.name}</td>
                    <td>${m.allocated} ${m.unit}</td>
                    <td><input type="number" class="form-input-sm mat-used" id="mat-used-${i}" 
                             value="${m.allocated}" min="0" max="${m.allocated}"
                             onchange="updateRemaining(${i}, ${m.allocated})" style="width:80px"></td>
                    <td id="remaining-${i}" class="remaining-ok">0 ${m.unit}</td>
                </tr>`).join('')}
            </tbody>
        </table>`;

    // Initialize remaining
    materials.forEach((m, i) => updateRemaining(i, m.allocated));
}

function updateRemaining(index, allocated) {
    const usedInput = document.getElementById(`mat-used-${index}`);
    const remainingCell = document.getElementById(`remaining-${index}`);
    if (!usedInput || !remainingCell) return;
    const used = parseInt(usedInput.value) || 0;
    const remaining = allocated - used;
    remainingCell.textContent = remaining;
    remainingCell.className = remaining < 0 ? 'remaining-negative' : remaining === 0 ? 'remaining-ok' : 'remaining-partial';
}

function submitMaterialLog() {
    const projectId = document.getElementById('mat-project-select')?.value;
    if (!projectId) return;
    const user = getCurrentUser();
    logActivity(projectId, 'Material Log Submitted', user.name, 'Field technician submitted material usage report', 'dispatch');
    showToast('Material log saved successfully!', 'success');
}
