/* =============================================
   MSV CRM — Enterprise Settings
   ============================================= */

function renderSettings(container) {
    const settingsCategories = [
        { id: 'general', icon: '⚙️', title: 'General System' },
        { id: 'products', icon: '📦', title: 'Products & Inventory' },
        { id: 'districts', icon: '🗺️', title: 'Districts & Territories' },
        { id: 'banks', icon: '🏦', title: 'Banks & Interest Rates' },
        { id: 'subsidy', icon: '💰', title: 'Subsidy Rules' },
        { id: 'notifications', icon: '🔔', title: 'Notification Templates' },
        { id: 'roles', icon: '🔐', title: 'User Roles & Permissions' },
        { id: 'integrations', icon: '🔌', title: 'API Integrations' }
    ];

    container.innerHTML = `
        <div class="page-header">
            <div class="page-header-left">
                <h1 class="page-title">Enterprise Settings</h1>
                <p class="page-subtitle">Configure system parameters and rules</p>
            </div>
        </div>

        <div class="doc-center-layout">
            <div class="doc-filters-panel">
                <div class="doc-filter-section">
                    <div class="doc-filter-title">Configuration</div>
                    ${settingsCategories.map(c => `
                    <div class="doc-filter-item ${c.id === 'general' ? 'active' : ''}">
                        <span>${c.icon} ${c.title}</span>
                    </div>`).join('')}
                </div>
            </div>
            <div class="portal-card" style="min-height:500px">
                <h3>General Settings</h3>
                <div class="form-grid" style="margin-top:1.5rem">
                    <div class="form-group full-width">
                        <label>Company Name</label>
                        <input type="text" class="form-input" value="Mirror Solar Vision">
                    </div>
                    <div class="form-group">
                        <label>Base Currency</label>
                        <select class="form-select"><option>INR (₹)</option></select>
                    </div>
                    <div class="form-group">
                        <label>Timezone</label>
                        <select class="form-select"><option>Asia/Kolkata (IST)</option></select>
                    </div>
                </div>
                <div style="margin-top:2rem">
                    <button class="btn btn-primary" onclick="showToast('Settings saved successfully', 'success')">Save Changes</button>
                </div>
            </div>
        </div>
    `;
}
