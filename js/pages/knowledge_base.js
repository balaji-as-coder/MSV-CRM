/* =============================================
   MSV CRM — Knowledge Base
   ============================================= */

function renderKnowledgeBase(container) {
    const articles = [
        { id: 'kb1', category: 'Government Rules', title: 'PM Surya Ghar Subsidy Guidelines 2026', author: 'Admin', date: '2026-01-15', readTime: '5 min' },
        { id: 'kb2', category: 'Solar Products', title: 'Mono PERC vs TopCon Panels Comparison', author: 'Technical Team', date: '2026-03-22', readTime: '8 min' },
        { id: 'kb3', category: 'Policies', title: 'Return & Replacement Policy', author: 'Operations', date: '2026-02-10', readTime: '3 min' },
        { id: 'kb4', category: 'Dealer Manual', title: 'Step-by-Step Installation Checklists', author: 'Admin', date: '2026-04-05', readTime: '12 min' },
        { id: 'kb5', category: 'Employee Manual', title: 'CRM Standard Operating Procedures (SOP)', author: 'HR', date: '2026-05-18', readTime: '10 min' },
        { id: 'kb6', category: 'FAQs', title: 'How to troubleshoot Deye Inverter Wi-Fi connection', author: 'Support', date: '2026-06-01', readTime: '4 min' }
    ];

    const categories = ['All', 'Government Rules', 'Solar Products', 'Policies', 'FAQs', 'Dealer Manual', 'Employee Manual'];

    container.innerHTML = `
        <div class="page-header">
            <div class="page-header-left">
                <h1 class="page-title">Knowledge Base</h1>
                <p class="page-subtitle">Central repository for manuals, rules, and AI training data</p>
            </div>
            <div class="page-header-actions">
                <button class="btn btn-primary" onclick="showToast('New article editor opening...', 'info')">+ New Article</button>
            </div>
        </div>

        <div class="doc-center-layout">
            <!-- Sidebar Categories -->
            <div class="doc-filters-panel">
                <div class="doc-filter-section">
                    <div class="doc-filter-title">Categories</div>
                    ${categories.map(c => `
                    <div class="doc-filter-item ${c === 'All' ? 'active' : ''}">
                        ${c}
                    </div>`).join('')}
                </div>
                <div class="portal-tip" style="flex-direction:column;align-items:flex-start;gap:0.5rem">
                    <strong>🤖 AI Integration</strong>
                    <p style="margin:0;font-size:0.8rem">The Retell AI Sales Agent and Support Bots automatically read articles from this Knowledge Base to answer customer queries.</p>
                </div>
            </div>

            <!-- Main Content -->
            <div class="kb-content">
                <div class="search-bar" style="margin-bottom:1.5rem">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                    <input type="text" placeholder="Search knowledge base... (e.g. Subsidy rules)">
                </div>
                
                <div class="doc-grid">
                    ${articles.map(a => `
                    <div class="doc-card" style="cursor:pointer" onclick="openKBArticle('${a.id}')">
                        <div class="doc-card-top" style="flex-direction:column;align-items:flex-start">
                            <span class="badge" style="background:var(--bg-secondary);margin-bottom:0.5rem">${a.category}</span>
                            <h3 style="margin:0 0 0.5rem 0;font-size:1.1rem">${a.title}</h3>
                            <div style="font-size:0.8rem;color:var(--text-secondary);display:flex;gap:1rem;margin-top:auto">
                                <span>👤 ${a.author}</span>
                                <span>🕒 ${a.readTime} read</span>
                            </div>
                        </div>
                    </div>`).join('')}
                </div>
            </div>
        </div>
    `;
}

function openKBArticle(id) {
    showToast('Opening article reader...', 'info');
}
