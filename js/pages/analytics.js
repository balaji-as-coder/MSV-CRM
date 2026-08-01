/* =============================================
   MSV CRM — Multi-dimensional Analytics
   ============================================= */

function renderAnalytics(container) {
    container.innerHTML = `
        <div class="page-header">
            <div class="page-header-left">
                <h1 class="page-title">Analytics Engine</h1>
                <p class="page-subtitle">Multi-dimensional insights and AI analysis</p>
            </div>
            <div class="page-header-actions">
                <button class="btn btn-ghost">⬇ Export PDF</button>
            </div>
        </div>

        <div class="tech-tabs" style="margin-bottom:2rem">
            <button class="tech-tab active" onclick="switchAnalyticsTab('financial', this)">Financial</button>
            <button class="tech-tab" onclick="switchAnalyticsTab('dealer', this)">Dealer Performance</button>
            <button class="tech-tab" onclick="switchAnalyticsTab('employee', this)">Employee Productivity</button>
            <button class="tech-tab" onclick="switchAnalyticsTab('district', this)">District Mapping</button>
            <button class="tech-tab" onclick="switchAnalyticsTab('marketing', this)">Marketing & Leads</button>
            <button class="tech-tab" onclick="switchAnalyticsTab('ai', this)">AI Insights</button>
        </div>

        <div id="analytics-content"></div>
    `;
    renderAnalyticsTab('financial');
}

function switchAnalyticsTab(tab, btn) {
    document.querySelectorAll('.tech-tab').forEach(b => b.classList.remove('active'));
    btn?.classList.add('active');
    renderAnalyticsTab(tab);
}

function renderAnalyticsTab(tab) {
    const content = document.getElementById('analytics-content');
    if (tab === 'financial') {
        content.innerHTML = `<div class="card"><div class="card-header"><h3>Revenue vs Expenses (YTD)</h3></div><div class="card-body" style="height:300px;display:flex;align-items:center;justify-content:center;color:var(--text-secondary)">[Interactive Financial Chart Rendering...]</div></div>`;
    } else if (tab === 'dealer') {
        content.innerHTML = `<div class="card"><div class="card-header"><h3>Dealer Leaderboard</h3></div><div class="card-body p-0"><table class="data-table"><thead><tr><th>Dealer</th><th>Projects Completed</th><th>Revenue Generated</th><th>Avg Rating</th></tr></thead><tbody><tr><td>SunPower Solutions</td><td>45</td><td>₹1.2Cr</td><td>4.8 ⭐</td></tr><tr><td>GreenEnergy Hub</td><td>32</td><td>₹85L</td><td>4.5 ⭐</td></tr></tbody></table></div></div>`;
    } else if (tab === 'district') {
        content.innerHTML = `<div class="card"><div class="card-header"><h3>Heatmap by Region</h3></div><div class="card-body" style="height:300px;display:flex;align-items:center;justify-content:center;color:var(--text-secondary)">[Geographic Map Rendering...]</div></div>`;
    } else {
        content.innerHTML = `<div class="empty-state-small">Select a dimension to view analytics</div>`;
    }
}
