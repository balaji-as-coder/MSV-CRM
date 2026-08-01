/* =============================================
   MSV CRM — Advanced Reports
   ============================================= */

function renderReports(container) {
    container.innerHTML = `
        <div class="page-header">
            <div class="page-header-left">
                <h1 class="page-title">Reports Engine</h1>
                <p class="page-subtitle">Generate scheduled and on-demand reports</p>
            </div>
        </div>

        <div class="portal-grid">
            <div class="portal-card">
                <h3>Daily Operation Report</h3>
                <p class="text-muted" style="margin-bottom:1rem;font-size:0.85rem">Summary of today's leads, completed installations, and collections.</p>
                <div style="display:flex;gap:0.5rem">
                    <button class="btn btn-primary btn-sm">PDF</button>
                    <button class="btn btn-ghost btn-sm">Excel</button>
                </div>
            </div>
            <div class="portal-card">
                <h3>Weekly Dealer Performance</h3>
                <p class="text-muted" style="margin-bottom:1rem;font-size:0.85rem">Breakdown of targets met by all dealers this week.</p>
                <div style="display:flex;gap:0.5rem">
                    <button class="btn btn-primary btn-sm">PDF</button>
                    <button class="btn btn-ghost btn-sm">Excel</button>
                </div>
            </div>
            <div class="portal-card">
                <h3>Monthly Finance & GST</h3>
                <p class="text-muted" style="margin-bottom:1rem;font-size:0.85rem">Comprehensive revenue, expense, and GSTR-1 preparation data.</p>
                <div style="display:flex;gap:0.5rem">
                    <button class="btn btn-primary btn-sm">PDF</button>
                    <button class="btn btn-ghost btn-sm">Excel</button>
                </div>
            </div>
        </div>
    `;
}
