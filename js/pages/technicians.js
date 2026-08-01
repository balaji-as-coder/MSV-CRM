/* =============================================
   MSV CRM — Technician Management
   ============================================= */

function renderTechnicians(container) {
    const technicians = DB.get('technicians') || [];
    
    container.innerHTML = `
        <div class="page-header">
            <div class="page-header-left">
                <h1 class="page-title">Technicians</h1>
                <p class="page-subtitle">Manage installation and service personnel</p>
            </div>
            <div class="page-header-actions">
                <button class="btn btn-primary" onclick="showToast('Add technician modal coming soon', 'info')">+ Add Technician</button>
            </div>
        </div>

        <div class="stats-grid" style="margin-bottom:1.5rem">
            <div class="stat-card">
                <div class="stat-value">${technicians.length}</div>
                <div class="stat-label">Total Technicians</div>
            </div>
            <div class="stat-card">
                <div class="stat-value text-success">${technicians.filter(t => t.status === 'active').length}</div>
                <div class="stat-label">Active (On Duty)</div>
            </div>
        </div>

        <div class="card">
            <div class="card-header">
                <div class="search-bar">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                    <input type="text" placeholder="Search technicians..." id="tech-search-input" onkeyup="filterTechTable()">
                </div>
            </div>
            <div class="card-body p-0">
                <table class="data-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Phone</th>
                            <th>Skills</th>
                            <th>Rating</th>
                            <th>Completed Projects</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody id="tech-table-body">
                        ${technicians.map(t => `
                        <tr>
                            <td><code>${t.id}</code></td>
                            <td><strong>${t.name}</strong></td>
                            <td>${t.phone}</td>
                            <td>${t.skills.map(s => `<span class="badge" style="background:var(--bg-secondary)">${s}</span>`).join(' ')}</td>
                            <td>${t.rating} ⭐</td>
                            <td>${t.completedProjects}</td>
                            <td><span class="badge badge-${t.status === 'active' ? 'success' : 'warning'}">${t.status}</span></td>
                        </tr>`).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

function filterTechTable() {
    const input = document.getElementById('tech-search-input').value.toLowerCase();
    const rows = document.getElementById('tech-table-body').getElementsByTagName('tr');
    for (let i = 0; i < rows.length; i++) {
        const text = rows[i].textContent.toLowerCase();
        rows[i].style.display = text.includes(input) ? '' : 'none';
    }
}
