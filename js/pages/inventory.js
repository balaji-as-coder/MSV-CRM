/* MSV CRM — Inventory Module (Vol 06) */
function renderInventory(container) {
    const inventory = DB.get('inventory');
    const lowStock = inventory.filter(i => i.stock <= i.minStock).length;

    container.innerHTML = `
        <div class="page-header"><div class="page-header-left"><h1><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg> Inventory Management</h1><div class="page-breadcrumb"><a href="#" onclick="navigateTo('dashboard')">Dashboard</a> / <span>Inventory</span></div></div></div>

        <div class="stats-grid" style="margin-bottom:var(--space-6)">
            <div class="stat-card"><div class="stat-info"><span class="stat-label">Total Items</span><span class="stat-value">${inventory.length}</span></div><div class="stat-icon" style="background:var(--gradient-ocean)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg></div></div>
            <div class="stat-card"><div class="stat-info"><span class="stat-label">In Stock</span><span class="stat-value">${inventory.filter(i=>i.status==='in-stock').length}</span></div><div class="stat-icon" style="background:var(--gradient-emerald)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg></div></div>
            <div class="stat-card"><div class="stat-info"><span class="stat-label">Low Stock</span><span class="stat-value">${lowStock}</span><span class="stat-change negative">⚠ Needs restock</span></div><div class="stat-icon" style="background:var(--gradient-sunset)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg></div></div>
            <div class="stat-card"><div class="stat-info"><span class="stat-label">Warehouse</span><span class="stat-value">Chennai</span></div><div class="stat-icon" style="background:var(--gradient-premium)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg></div></div>
        </div>

        <div class="inventory-grid">
            ${inventory.map(item => {
                const product = DB.getById('products', item.productId);
                const stockPercent = (item.stock / item.maxStock * 100).toFixed(0);
                const stockClass = item.stock <= item.minStock ? (item.status === 'critical' ? 'stock-low' : 'stock-low') : item.stock <= item.minStock * 2 ? 'stock-medium' : 'stock-good';
                const gradients = { 'Solar Panel': 'var(--gradient-solar)', 'Inverter': 'var(--gradient-ocean)', 'Battery': 'var(--gradient-emerald)', 'Structure': 'var(--gradient-premium)', 'Cable': 'var(--gradient-sunset)', 'Connector': 'var(--gradient-rose)', 'Meter': 'var(--gradient-ocean)' };
                return `<div class="inventory-card">
                    <div class="inventory-card-header">
                        <div class="inventory-card-icon" style="background:${gradients[item.category] || 'var(--gradient-solar)'}">
                            <span style="font-size:20px">${product ? product.image : '📦'}</span>
                        </div>
                        <span class="status-badge ${item.status === 'critical' ? 'closed' : item.status === 'low-stock' ? 'in-progress' : 'active'}">${item.status}</span>
                    </div>
                    <h4>${item.productName}</h4>
                    <p>${item.category} · ${item.warehouse}</p>
                    <div class="inventory-stock">
                        <span class="inventory-stock-label">Current Stock</span>
                        <span class="inventory-stock-value ${stockClass}">${formatNumber(item.stock)}</span>
                    </div>
                    <div class="progress-bar" style="margin-bottom:var(--space-2)">
                        <div class="progress-fill ${item.stock <= item.minStock ? 'solar' : 'green'}" style="width:${Math.min(stockPercent, 100)}%"></div>
                    </div>
                    <div style="display:flex;justify-content:space-between;font-size:var(--text-xs);color:var(--text-tertiary)">
                        <span>Min: ${formatNumber(item.minStock)}</span>
                        <span>Max: ${formatNumber(item.maxStock)}</span>
                    </div>
                    <div style="margin-top:var(--space-3);font-size:var(--text-xs);color:var(--text-tertiary)">Last restocked: ${formatDate(item.lastRestocked)}</div>
                </div>`;
            }).join('')}
        </div>`;
}
