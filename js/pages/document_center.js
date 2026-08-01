/* =============================================
   MSV CRM — Document Center
   ============================================= */

function renderDocumentCenter(container) {
    const docs = DB.get('documents') || [];
    const projects = DB.get('projects');

    const typeFilters = ['All', 'Identity', 'Bank', 'Site', 'Technical', 'Compliance'];
    const statusColors = {
        valid: { color: '#10b981', bg: '#10b98120', label: 'Valid' },
        expiring: { color: '#f59e0b', bg: '#f59e0b20', label: 'Expiring Soon' },
        expired: { color: '#ef4444', bg: '#ef444420', label: 'Expired' }
    };

    function renderDocCard(doc) {
        const status = statusColors[doc.status] || statusColors.valid;
        const project = projects.find(p => p.id === doc.projectId);
        const fileIcon = doc.previewType === 'pdf' ? '📄' : doc.previewType === 'image' ? '🖼️' : '📎';

        return `
        <div class="doc-card">
            <div class="doc-card-top">
                <div class="doc-icon">${fileIcon}</div>
                <div class="doc-info">
                    <div class="doc-filename">${doc.filename}</div>
                    <div class="doc-meta">
                        <span class="badge">${doc.type}</span>
                        <span class="doc-version">${doc.version}</span>
                        <span>${doc.size}</span>
                    </div>
                    <div class="doc-project">${project?.customerName || 'N/A'} · ${project?.id || ''}</div>
                    <div class="doc-uploader">Uploaded by ${doc.uploadedBy} · ${formatDate(doc.uploadedAt)}</div>
                    ${doc.expiryDate ? `
                    <div class="doc-expiry" style="color:${status.color};background:${status.bg};padding:2px 8px;border-radius:4px;display:inline-flex;margin-top:4px">
                        ${doc.status === 'expired' ? '🔴' : doc.status === 'expiring' ? '🟡' : '🟢'} 
                        ${status.label} · Expires ${formatDate(doc.expiryDate)}
                    </div>` : ''}
                </div>
            </div>
            <div class="doc-card-actions">
                <button class="btn btn-ghost btn-sm" onclick="previewDocument('${doc.id}')">👁 Preview</button>
                <button class="btn btn-ghost btn-sm" onclick="downloadDocument('${doc.id}')">⬇ Download</button>
                <button class="btn btn-ghost btn-sm" onclick="showDocHistory('${doc.id}')">📋 History</button>
            </div>
        </div>`;
    }

    let activeTypeFilter = 'All';
    let activeStatusFilter = 'All';
    let activeProjectFilter = '';

    const uniqueProjects = [...new Set(docs.map(d => d.projectId))].filter(Boolean);

    container.innerHTML = `
        <div class="page-header">
            <div class="page-header-left">
                <h1 class="page-title">Document Center</h1>
                <p class="page-subtitle">${docs.length} documents · ${docs.filter(d => d.status === 'expired').length} expired · ${docs.filter(d => d.status === 'expiring').length} expiring</p>
            </div>
            <div class="page-header-actions">
                <button class="btn btn-primary" onclick="openUploadDocModal()">+ Upload Document</button>
            </div>
        </div>

        <div class="doc-center-layout">
            <div class="doc-filters-panel">
                <div class="doc-filter-section">
                    <div class="doc-filter-title">Document Type</div>
                    ${typeFilters.map(t => `
                    <div class="doc-filter-item ${t === 'All' ? 'active' : ''}" 
                         onclick="filterDocuments('type', '${t}', this)">${t}
                        <span class="doc-filter-count">${t === 'All' ? docs.length : docs.filter(d => d.type === t).length}</span>
                    </div>`).join('')}
                </div>
                <div class="doc-filter-section">
                    <div class="doc-filter-title">Status</div>
                    ${['All','valid','expiring','expired'].map(s => `
                    <div class="doc-filter-item ${s === 'All' ? 'active' : ''}"
                         onclick="filterDocuments('status', '${s}', this)">${s === 'All' ? 'All Statuses' : s.charAt(0).toUpperCase() + s.slice(1)}
                        <span class="doc-filter-count">${s === 'All' ? docs.length : docs.filter(d => d.status === s).length}</span>
                    </div>`).join('')}
                </div>
                <div class="doc-filter-section">
                    <div class="doc-filter-title">Project</div>
                    <select class="form-select" id="doc-project-filter" onchange="filterDocsByProject(this.value)" style="margin-top:0.25rem">
                        <option value="">All Projects</option>
                        ${uniqueProjects.map(pid => {
                            const p = projects.find(pr => pr.id === pid);
                            return `<option value="${pid}">${p?.customerName || pid}</option>`;
                        }).join('')}
                    </select>
                </div>
            </div>
            <div class="doc-grid" id="doc-grid">
                ${docs.map(renderDocCard).join('')}
            </div>
        </div>
    `;

    window._allDocs = docs;
    window._renderDocCard = renderDocCard;
}

function filterDocuments(filterType, value, btn) {
    btn.closest('.doc-filter-section').querySelectorAll('.doc-filter-item').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderFilteredDocs();
}

function filterDocsByProject(projectId) { renderFilteredDocs(); }

function renderFilteredDocs() {
    const docs = DB.get('documents') || [];
    const activeType = document.querySelector('.doc-filter-section:nth-child(1) .doc-filter-item.active')?.textContent?.trim().split('\n')[0] || 'All';
    const activeStatus = document.querySelector('.doc-filter-section:nth-child(2) .doc-filter-item.active')?.textContent?.trim().split('\n')[0];
    const projectFilter = document.getElementById('doc-project-filter')?.value || '';

    let filtered = docs;
    if (activeType && activeType !== 'All') filtered = filtered.filter(d => d.type === activeType);
    if (activeStatus && activeStatus !== 'All Statuses') filtered = filtered.filter(d => d.status === activeStatus.toLowerCase());
    if (projectFilter) filtered = filtered.filter(d => d.projectId === projectFilter);

    const grid = document.getElementById('doc-grid');
    if (grid && window._renderDocCard) {
        grid.innerHTML = filtered.length === 0 ? '<div class="doc-empty">No documents match your filters.</div>' :
            filtered.map(window._renderDocCard).join('');
    }
}

function previewDocument(docId) {
    const docs = DB.get('documents') || [];
    const doc = docs.find(d => d.id === docId);
    if (!doc) return;
    openModal(`Preview: ${doc.filename}`,
        `<div class="doc-preview-body">
            ${doc.previewType === 'image' ?
                `<div class="doc-preview-image-mock">
                    <div style="font-size:5rem;text-align:center;padding:3rem">🖼️</div>
                    <p class="text-center text-muted">${doc.filename}</p>
                    <p class="text-center text-muted" style="font-size:0.8rem">Image preview — in production this would display the actual image from cloud storage.</p>
                </div>` :
                `<div class="doc-preview-pdf-mock">
                    <div style="font-size:5rem;text-align:center;padding:3rem">📄</div>
                    <p class="text-center text-muted">${doc.filename}</p>
                    <p class="text-center text-muted" style="font-size:0.8rem">PDF preview — in production this would display an inline PDF viewer.</p>
                </div>`
            }
            <div class="doc-preview-meta">
                <div class="portal-info-row"><span>Type</span><strong>${doc.type}</strong></div>
                <div class="portal-info-row"><span>Version</span><strong>${doc.version}</strong></div>
                <div class="portal-info-row"><span>Size</span><strong>${doc.size}</strong></div>
                <div class="portal-info-row"><span>Uploaded</span><strong>${formatDate(doc.uploadedAt)}</strong></div>
                <div class="portal-info-row"><span>By</span><strong>${doc.uploadedBy}</strong></div>
                ${doc.expiryDate ? `<div class="portal-info-row"><span>Expiry</span><strong style="color:${doc.status === 'expired' ? '#ef4444' : doc.status === 'expiring' ? '#f59e0b' : '#10b981'}">${formatDate(doc.expiryDate)}</strong></div>` : ''}
            </div>
        </div>`,
        `<button class="btn btn-primary" onclick="downloadDocument('${docId}')">⬇ Download</button>
         <button class="btn btn-ghost" onclick="closeModal()">Close</button>`
    );
}

function downloadDocument(docId) {
    const docs = DB.get('documents') || [];
    const doc = docs.find(d => d.id === docId);
    if (!doc) return;
    // Simulate download with a dummy blob
    const content = `Document: ${doc.filename}\nType: ${doc.type}\nVersion: ${doc.version}\nUploaded: ${doc.uploadedAt}`;
    const blob = new Blob([content], { type: 'text/plain' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = doc.filename;
    a.click();
    showToast(`Downloading ${doc.filename}...`, 'success');
}

function showDocHistory(docId) {
    const docs = DB.get('documents') || [];
    const doc = docs.find(d => d.id === docId);
    if (!doc) return;
    openModal(`Version History — ${doc.filename}`,
        `<div class="doc-history">
            <div class="doc-history-item active">
                <div class="doc-history-version">${doc.version} <span class="badge badge-success">Current</span></div>
                <div class="doc-history-meta">Uploaded by ${doc.uploadedBy} on ${formatDate(doc.uploadedAt)}</div>
            </div>
            ${doc.version !== 'v1' ? `
            <div class="doc-history-item">
                <div class="doc-history-version">v1</div>
                <div class="doc-history-meta">Original upload — ${formatDate(doc.uploadedAt)} (by dealer)</div>
            </div>` : ''}
        </div>
        <p class="text-muted" style="margin-top:1rem;font-size:0.8rem">In production, each version would have a separate download link and audit trail.</p>`,
        `<button class="btn btn-ghost" onclick="closeModal()">Close</button>`
    );
}

function openUploadDocModal() {
    const projects = DB.get('projects').slice(0, 15);
    openModal('Upload New Document',
        `<div class="form-grid">
            <div class="form-group full-width">
                <label>Select Project</label>
                <select class="form-select" id="upload-project">
                    ${projects.map(p => `<option value="${p.id}">${p.customerName} (${p.id})</option>`).join('')}
                </select>
            </div>
            <div class="form-group">
                <label>Document Type</label>
                <select class="form-select" id="upload-type">
                    <option>Identity</option><option>Bank</option><option>Site</option>
                    <option>Technical</option><option>Compliance</option>
                </select>
            </div>
            <div class="form-group">
                <label>Expiry Date (optional)</label>
                <input type="date" class="form-input" id="upload-expiry">
            </div>
            <div class="form-group full-width">
                <label>File</label>
                <input type="file" class="form-input" id="upload-file" accept=".pdf,.jpg,.jpeg,.png,.doc,.docx">
            </div>
        </div>`,
        `<button class="btn btn-primary" onclick="saveUploadedDocument()">Upload Document</button>
         <button class="btn btn-ghost" onclick="closeModal()">Cancel</button>`
    );
}

function saveUploadedDocument() {
    const fileInput = document.getElementById('upload-file');
    const file = fileInput?.files[0];
    const projectId = document.getElementById('upload-project').value;
    const type = document.getElementById('upload-type').value;
    const expiry = document.getElementById('upload-expiry').value;
    const user = getCurrentUser();

    const docs = DB.get('documents') || [];
    const filename = file?.name || `Document_${Date.now()}.pdf`;
    const expiryDate = expiry || null;
    let status = 'valid';
    if (expiryDate) {
        const days = Math.ceil((new Date(expiryDate) - new Date()) / 86400000);
        if (days < 0) status = 'expired';
        else if (days < 30) status = 'expiring';
    }

    docs.push({
        id: DB.generateId('DOC'),
        projectId,
        filename,
        type,
        version: 'v1',
        size: file ? `${(file.size / 1024 / 1024).toFixed(1)} MB` : '0.5 MB',
        uploadedBy: user?.name || 'Admin',
        uploadedAt: new Date().toISOString(),
        expiryDate,
        status,
        previewType: filename.match(/\.(jpg|jpeg|png|gif)$/i) ? 'image' : 'pdf'
    });
    DB.set('documents', docs);
    logActivity(projectId, 'Document Uploaded', user?.name || 'Admin', `${filename} (${type})`, 'document');
    closeModal();
    showToast('Document uploaded successfully!', 'success');
    renderDocumentCenter(document.getElementById('page-content'));
}
