/* =============================================
   MSV CRM — Finance Module (6 tabs)
   ============================================= */

function renderFinanceModule(container) {
    container.innerHTML = `
        <div class="page-header">
            <div class="page-header-left">
                <h1 class="page-title">Finance Module</h1>
                <p class="page-subtitle">Revenue, Payments, Invoices & GST</p>
            </div>
            <div class="page-header-actions">
                <button class="btn btn-ghost" onclick="exportFinanceCSV()">⬇ Export CSV</button>
            </div>
        </div>

        <div class="tab-bar finance-tabs">
            <button class="tab-btn active" onclick="switchFinanceTab('revenue', this)">Revenue</button>
            <button class="tab-btn" onclick="switchFinanceTab('expenses', this)">Expenses</button>
            <button class="tab-btn" onclick="switchFinanceTab('commissions', this)">Commissions</button>
            <button class="tab-btn" onclick="switchFinanceTab('payments', this)">Payments</button>
            <button class="tab-btn" onclick="switchFinanceTab('invoices', this)">Invoices</button>
            <button class="tab-btn" onclick="switchFinanceTab('gst', this)">GST</button>
        </div>

        <div id="finance-tab-content"></div>
    `;

    renderFinanceTab('revenue');
}

function switchFinanceTab(tab, btn) {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn?.classList.add('active');
    renderFinanceTab(tab);
}

function renderFinanceTab(tab) {
    const fr = DB.get('financeRecords') || {};
    const monthly = fr.monthlyRevenue || [];
    const payments = fr.payments || [];
    const invoices = fr.invoices || [];
    const expenses = fr.expenses || [];
    const dealers = DB.get('dealers') || [];
    const container = document.getElementById('finance-tab-content');
    if (!container) return;

    if (tab === 'revenue') {
        const totalRev = monthly.reduce((s, m) => s + m.revenue, 0);
        const thisMonth = monthly[monthly.length - 1]?.revenue || 0;
        const lastMonth = monthly[monthly.length - 2]?.revenue || 0;
        const growth = lastMonth ? (((thisMonth - lastMonth) / lastMonth) * 100).toFixed(1) : 0;

        container.innerHTML = `
            <div class="stats-grid" style="margin-bottom:2rem">
                <div class="stat-card"><div class="stat-value">${formatCurrency(totalRev)}</div><div class="stat-label">Total Revenue</div></div>
                <div class="stat-card"><div class="stat-value">${formatCurrency(thisMonth)}</div><div class="stat-label">This Month</div></div>
                <div class="stat-card"><div class="stat-value">${formatCurrency(lastMonth)}</div><div class="stat-label">Last Month</div></div>
                <div class="stat-card"><div class="stat-value ${growth >= 0 ? 'text-success' : 'text-danger'}">${growth >= 0 ? '+' : ''}${growth}%</div><div class="stat-label">MoM Growth</div></div>
            </div>
            <div class="card">
                <div class="card-header"><h3>Monthly Revenue Trend</h3></div>
                <div class="card-body">
                    <div class="finance-bar-chart">
                        ${monthly.map(m => {
                            const pct = (m.revenue / Math.max(...monthly.map(x => x.revenue))) * 100;
                            return `<div class="finance-bar-wrap">
                                <div class="finance-bar-label-top">${formatCurrency(m.revenue)}</div>
                                <div class="finance-bar-track">
                                    <div class="finance-bar" style="height:${pct}%" title="${m.month}: ${formatCurrency(m.revenue)}"></div>
                                </div>
                                <div class="finance-bar-label">${m.month.split(' ')[0]}</div>
                            </div>`;
                        }).join('')}
                    </div>
                </div>
            </div>`;
    }

    else if (tab === 'expenses') {
        const totalExp = expenses.reduce((s, e) => s + e.amount, 0);
        const byCategory = {};
        expenses.forEach(e => { byCategory[e.category] = (byCategory[e.category] || 0) + e.amount; });
        
        container.innerHTML = `
            <div class="stats-grid" style="margin-bottom:2rem">
                <div class="stat-card"><div class="stat-value">${formatCurrency(totalExp)}</div><div class="stat-label">Total Expenses</div></div>
                ${Object.entries(byCategory).map(([cat, amt]) => `
                <div class="stat-card"><div class="stat-value">${formatCurrency(amt)}</div><div class="stat-label">${cat}</div></div>`).join('')}
            </div>
            <div class="card">
                <div class="card-header"><h3>Expense Records</h3></div>
                <div class="card-body p-0">
                    <table class="data-table">
                        <thead><tr><th>Category</th><th>Description</th><th>Amount</th><th>Date</th></tr></thead>
                        <tbody>${expenses.map(e => `
                            <tr><td><span class="badge">${e.category}</span></td>
                            <td>${e.description}</td>
                            <td>${formatCurrency(e.amount)}</td>
                            <td>${formatDate(e.date)}</td></tr>`).join('')}
                        </tbody>
                    </table>
                </div>
            </div>`;
    }

    else if (tab === 'commissions') {
        const projects = DB.get('projects') || [];
        const dealerRows = dealers.map(d => {
            const dProjects = projects.filter(p => p.dealerId === d.id);
            const revenue = dProjects.reduce((s, p) => s + (p.totalValue || 0), 0);
            const commPct = 5;
            const commission = revenue * commPct / 100;
            return { name: d.name, count: dProjects.length, revenue, commPct, commission, status: 'pending' };
        });

        container.innerHTML = `
            <div class="card">
                <div class="card-header"><h3>Dealer Commissions</h3></div>
                <div class="card-body p-0">
                    <table class="data-table">
                        <thead><tr><th>Dealer</th><th>Projects</th><th>Revenue</th><th>Comm %</th><th>Commission</th><th>Status</th></tr></thead>
                        <tbody>${dealerRows.map(r => `
                            <tr><td>${r.name}</td><td>${r.count}</td>
                            <td>${formatCurrency(r.revenue)}</td>
                            <td>${r.commPct}%</td>
                            <td><strong>${formatCurrency(r.commission)}</strong></td>
                            <td><span class="badge badge-warning">${r.status}</span></td></tr>`).join('')}
                        </tbody>
                    </table>
                </div>
            </div>`;
    }

    else if (tab === 'payments') {
        container.innerHTML = `
            <div class="card">
                <div class="card-header"><h3>Payment Records</h3></div>
                <div class="card-body p-0">
                    <table class="data-table">
                        <thead><tr><th>Customer</th><th>Amount</th><th>Method</th><th>Date</th><th>Status</th></tr></thead>
                        <tbody>${payments.map(p => `
                            <tr>
                                <td>${p.customer}</td>
                                <td><strong>${formatCurrency(p.amount)}</strong></td>
                                <td><span class="badge">${p.method}</span></td>
                                <td>${formatDate(p.date)}</td>
                                <td><span class="badge badge-${p.status === 'paid' ? 'success' : p.status === 'overdue' ? 'danger' : 'warning'}">${p.status}</span></td>
                            </tr>`).join('')}
                        </tbody>
                    </table>
                </div>
            </div>`;
    }

    else if (tab === 'invoices') {
        container.innerHTML = `
            <div class="card">
                <div class="card-header">
                    <h3>Invoices</h3>
                    <button class="btn btn-primary btn-sm" onclick="openGenerateInvoiceModal()">+ Generate Invoice</button>
                </div>
                <div class="invoice-list">
                    ${invoices.map(inv => `
                    <div class="invoice-card">
                        <div class="invoice-card-header">
                            <div>
                                <div class="invoice-id">${inv.id}</div>
                                <div class="invoice-customer">${inv.customer}</div>
                            </div>
                            <span class="badge badge-${inv.status === 'paid' ? 'success' : inv.status === 'overdue' ? 'danger' : 'warning'}">${inv.status}</span>
                        </div>
                        <div class="invoice-amounts">
                            <div class="inv-amount-row"><span>Taxable Amount</span><span>${formatCurrency(inv.taxableAmount)}</span></div>
                            <div class="inv-amount-row"><span>GST (18%)</span><span>${formatCurrency(inv.gstAmount)}</span></div>
                            <div class="inv-amount-row inv-total"><span>Total</span><strong>${formatCurrency(inv.totalAmount)}</strong></div>
                        </div>
                        <div class="invoice-meta">
                            <span>Date: ${formatDate(inv.date)}</span>
                            <span>Due: ${formatDate(inv.dueDate)}</span>
                            <button class="btn btn-ghost btn-sm" onclick="printInvoice('${inv.id}')">🖨 Print</button>
                        </div>
                    </div>`).join('')}
                </div>
            </div>`;
    }

    else if (tab === 'gst') {
        const totalTaxable = invoices.reduce((s, inv) => s + inv.taxableAmount, 0);
        const totalGST = invoices.reduce((s, inv) => s + inv.gstAmount, 0);

        container.innerHTML = `
            <div class="stats-grid" style="margin-bottom:2rem">
                <div class="stat-card"><div class="stat-value">${formatCurrency(totalTaxable)}</div><div class="stat-label">Total Taxable Value</div></div>
                <div class="stat-card"><div class="stat-value">${formatCurrency(totalGST)}</div><div class="stat-label">GST Collected (18%)</div></div>
                <div class="stat-card"><div class="stat-value">${formatCurrency(totalGST)}</div><div class="stat-label">GST Payable</div></div>
                <div class="stat-card"><div class="stat-value">18%</div><div class="stat-label">GST Rate (Solar)</div></div>
            </div>
            <div class="card">
                <div class="card-header">
                    <h3>Monthly GST Summary</h3>
                    <button class="btn btn-ghost btn-sm" onclick="exportGSTR1()">⬇ Export GSTR-1</button>
                </div>
                <div class="card-body p-0">
                    <table class="data-table">
                        <thead><tr><th>Invoice</th><th>Customer</th><th>Taxable</th><th>GST@18%</th><th>Total</th><th>Date</th></tr></thead>
                        <tbody>${invoices.map(inv => `
                            <tr>
                                <td><code>${inv.id}</code></td>
                                <td>${inv.customer}</td>
                                <td>${formatCurrency(inv.taxableAmount)}</td>
                                <td class="text-warning">${formatCurrency(inv.gstAmount)}</td>
                                <td><strong>${formatCurrency(inv.totalAmount)}</strong></td>
                                <td>${formatDate(inv.date)}</td>
                            </tr>`).join('')}
                        </tbody>
                        <tfoot>
                            <tr class="tfoot-total">
                                <td colspan="2"><strong>Total</strong></td>
                                <td><strong>${formatCurrency(totalTaxable)}</strong></td>
                                <td><strong>${formatCurrency(totalGST)}</strong></td>
                                <td><strong>${formatCurrency(totalTaxable + totalGST)}</strong></td>
                                <td></td>
                            </tr>
                        </tfoot>
                    </table>
                </div>
            </div>`;
    }
}

function openGenerateInvoiceModal() {
    const projects = DB.get('projects').slice(0, 10);
    openModal('Generate Invoice',
        `<div class="form-grid">
            <div class="form-group full-width">
                <label>Select Project</label>
                <select class="form-select" id="inv-project" onchange="prefillInvoice(this.value)">
                    <option value="">— Select a project —</option>
                    ${projects.map(p => `<option value="${p.id}">${p.customerName} — ${p.systemSize}</option>`).join('')}
                </select>
            </div>
            <div class="form-group">
                <label>Taxable Amount (₹)</label>
                <input type="number" class="form-input" id="inv-taxable" placeholder="e.g. 279661" oninput="calcGST()">
            </div>
            <div class="form-group">
                <label>GST Amount (18% auto)</label>
                <input type="number" class="form-input" id="inv-gst" readonly placeholder="Auto calculated">
            </div>
            <div class="form-group">
                <label>Total Amount</label>
                <input type="number" class="form-input" id="inv-total" readonly placeholder="Auto calculated">
            </div>
            <div class="form-group">
                <label>Invoice Date</label>
                <input type="date" class="form-input" id="inv-date" value="${new Date().toISOString().split('T')[0]}">
            </div>
        </div>`,
        `<button class="btn btn-primary" onclick="saveInvoice()">Generate Invoice</button>
         <button class="btn btn-ghost" onclick="closeModal()">Cancel</button>`
    );
}

function prefillInvoice(projectId) {
    const projects = DB.get('projects');
    const p = projects.find(x => x.id === projectId);
    if (!p) return;
    const taxable = Math.round(p.totalValue / 1.18);
    document.getElementById('inv-taxable').value = taxable;
    calcGST();
}

function calcGST() {
    const taxable = parseFloat(document.getElementById('inv-taxable')?.value) || 0;
    const gst = Math.round(taxable * 0.18);
    if (document.getElementById('inv-gst')) document.getElementById('inv-gst').value = gst;
    if (document.getElementById('inv-total')) document.getElementById('inv-total').value = taxable + gst;
}

function saveInvoice() {
    const taxable = parseFloat(document.getElementById('inv-taxable')?.value);
    if (!taxable) { showToast('Enter taxable amount', 'error'); return; }
    const projectId = document.getElementById('inv-project').value;
    const projects = DB.get('projects');
    const p = projects.find(x => x.id === projectId);
    const gst = Math.round(taxable * 0.18);
    const fr = DB.get('financeRecords') || { invoices: [] };
    if (!fr.invoices) fr.invoices = [];
    fr.invoices.push({
        id: `INV-2026-${String(fr.invoices.length + 10).padStart(3,'0')}`,
        customer: p?.customerName || 'Customer',
        projectId: projectId || null,
        taxableAmount: taxable,
        gstAmount: gst,
        totalAmount: taxable + gst,
        date: document.getElementById('inv-date').value,
        status: 'pending',
        dueDate: new Date(Date.now() + 30 * 86400000).toISOString().split('T')[0]
    });
    DB.set('financeRecords', fr);
    closeModal();
    showToast('Invoice generated!', 'success');
    renderFinanceTab('invoices');
}

function printInvoice(invId) {
    showToast('Opening print preview...', 'info');
    window.print();
}

function exportGSTR1() {
    const fr = DB.get('financeRecords') || {};
    const invoices = fr.invoices || [];
    const header = 'Invoice,Customer,Taxable Amount,GST(18%),Total,Date';
    const rows = invoices.map(inv => `${inv.id},${inv.customer},${inv.taxableAmount},${inv.gstAmount},${inv.totalAmount},${inv.date}`);
    const csv = [header, ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `GSTR1_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    showToast('GSTR-1 CSV downloaded!', 'success');
}

function exportFinanceCSV() {
    const fr = DB.get('financeRecords') || {};
    const monthly = fr.monthlyRevenue || [];
    const csv = 'Month,Revenue,Expenses,Commissions,Profit\n' +
        monthly.map(m => `${m.month},${m.revenue},${m.expenses},${m.commissions},${m.revenue - m.expenses}`).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `Finance_Report_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
}
