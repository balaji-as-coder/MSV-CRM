/* =============================================
   MSV CRM — Table Component
   Volume 05: UI/UX — Tables, Filters, Pagination
   ============================================= */

function renderDataTable(containerId, config) {
    const {
        columns, data, searchPlaceholder = 'Search...',
        onRowClick, onAdd, addLabel = 'Add New',
        filters = [], pageSize = 10, id = 'main-table'
    } = config;

    const container = document.getElementById(containerId);
    if (!container) return;

    let currentData = [...data];
    let currentPage = 1;
    let searchQuery = '';
    let activeFilters = {};
    let sortColumn = null;
    let sortDirection = 'asc';

    function applyFilters() {
        let filtered = [...data];
        if (searchQuery) {
            const q = searchQuery.toLowerCase();
            filtered = filtered.filter(row =>
                columns.some(col => {
                    const val = row[col.key];
                    return val && String(val).toLowerCase().includes(q);
                })
            );
        }
        Object.entries(activeFilters).forEach(([key, value]) => {
            if (value && value !== 'all') {
                filtered = filtered.filter(row => row[key] === value);
            }
        });
        if (sortColumn) {
            filtered.sort((a, b) => {
                const aVal = a[sortColumn] || '';
                const bVal = b[sortColumn] || '';
                const comp = typeof aVal === 'number' ? aVal - bVal : String(aVal).localeCompare(String(bVal));
                return sortDirection === 'asc' ? comp : -comp;
            });
        }
        currentData = filtered;
        currentPage = 1;
        renderTable();
    }

    function renderTable() {
        const totalPages = Math.ceil(currentData.length / pageSize);
        const start = (currentPage - 1) * pageSize;
        const pageData = currentData.slice(start, start + pageSize);

        let filterHTML = filters.map(f =>
            `<select class="filter-btn" onchange="window.__tableFilters['${id}']('${f.key}', this.value)">
                <option value="all">${f.label}</option>
                ${f.options.map(o => `<option value="${o.value}" ${activeFilters[f.key] === o.value ? 'selected' : ''}>${o.label}</option>`).join('')}
            </select>`
        ).join('');

        container.innerHTML = `
            <div class="table-container">
                <div class="table-toolbar">
                    <div class="table-toolbar-left">
                        <div class="table-search">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                            <input type="text" placeholder="${searchPlaceholder}" value="${searchQuery}" oninput="window.__tableSearch['${id}'](this.value)">
                        </div>
                        ${filterHTML}
                    </div>
                    <div class="table-toolbar-right">
                        <span style="font-size:var(--text-xs);color:var(--text-tertiary)">${currentData.length} records</span>
                        ${onAdd ? `<button class="btn btn-primary btn-sm" onclick="window.__tableAdd['${id}']()">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                            ${addLabel}
                        </button>` : ''}
                    </div>
                </div>
                <div class="table-wrapper">
                    <table class="data-table">
                        <thead><tr>
                            ${columns.map(col => `<th class="${sortColumn === col.key ? 'sorted' : ''}" onclick="window.__tableSort['${id}']('${col.key}')">${col.label} ${sortColumn === col.key ? (sortDirection === 'asc' ? '↑' : '↓') : ''}</th>`).join('')}
                            <th style="width:50px">Actions</th>
                        </tr></thead>
                        <tbody>
                            ${pageData.length ? pageData.map(row => `<tr style="cursor:pointer" onclick="window.__tableRowClick['${id}']('${row.id}')">
                                ${columns.map(col => `<td>${col.render ? col.render(row[col.key], row) : (row[col.key] || '—')}</td>`).join('')}
                                <td onclick="event.stopPropagation()">
                                    <button class="action-menu-btn" onclick="toggleRowMenu(this, '${row.id}', '${id}')">
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="19" r="1"/></svg>
                                    </button>
                                </td>
                            </tr>`).join('') : `<tr><td colspan="${columns.length + 1}"><div class="empty-state" style="padding:var(--space-8)"><h3>No data found</h3><p>Try adjusting your search or filters</p></div></td></tr>`}
                        </tbody>
                    </table>
                </div>
                ${totalPages > 1 ? `<div class="table-pagination">
                    <div class="pagination-info">Showing ${start + 1}-${Math.min(start + pageSize, currentData.length)} of ${currentData.length}</div>
                    <div class="pagination-controls">
                        <button class="pagination-btn" onclick="window.__tablePage['${id}'](${currentPage - 1})" ${currentPage === 1 ? 'disabled' : ''}>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 18l-6-6 6-6"/></svg>
                        </button>
                        ${Array.from({length: Math.min(totalPages, 5)}, (_, i) => {
                            const p = totalPages <= 5 ? i + 1 : (currentPage <= 3 ? i + 1 : currentPage - 2 + i);
                            if (p > totalPages || p < 1) return '';
                            return `<button class="pagination-btn ${currentPage === p ? 'active' : ''}" onclick="window.__tablePage['${id}'](${p})">${p}</button>`;
                        }).join('')}
                        <button class="pagination-btn" onclick="window.__tablePage['${id}'](${currentPage + 1})" ${currentPage === totalPages ? 'disabled' : ''}>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg>
                        </button>
                    </div>
                </div>` : ''}
            </div>`;
    }

    // Global handlers
    if (!window.__tableSearch) window.__tableSearch = {};
    if (!window.__tableFilters) window.__tableFilters = {};
    if (!window.__tableSort) window.__tableSort = {};
    if (!window.__tablePage) window.__tablePage = {};
    if (!window.__tableRowClick) window.__tableRowClick = {};
    if (!window.__tableAdd) window.__tableAdd = {};

    window.__tableSearch[id] = debounce((val) => { searchQuery = val; applyFilters(); }, 300);
    window.__tableFilters[id] = (key, val) => { activeFilters[key] = val; applyFilters(); };
    window.__tableSort[id] = (key) => {
        if (sortColumn === key) sortDirection = sortDirection === 'asc' ? 'desc' : 'asc';
        else { sortColumn = key; sortDirection = 'asc'; }
        applyFilters();
    };
    window.__tablePage[id] = (page) => { currentPage = page; renderTable(); };
    window.__tableRowClick[id] = onRowClick || (() => {});
    window.__tableAdd[id] = onAdd || (() => {});

    applyFilters();
}

function toggleRowMenu(btn, rowId, tableId) {
    const existing = document.querySelector('.action-dropdown');
    if (existing) existing.remove();

    const dropdown = document.createElement('div');
    dropdown.className = 'action-dropdown';
    dropdown.innerHTML = `
        <button class="action-dropdown-item" onclick="this.parentElement.remove(); showToast('View details', 'info')">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
            View Details
        </button>
        <button class="action-dropdown-item" onclick="this.parentElement.remove(); showToast('Edit mode', 'info')">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
            Edit
        </button>
        <button class="action-dropdown-item danger" onclick="this.parentElement.remove(); showToast('Delete not allowed in demo', 'warning')">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
            Delete
        </button>`;
    btn.parentElement.style.position = 'relative';
    btn.parentElement.appendChild(dropdown);

    setTimeout(() => {
        document.addEventListener('click', function handler(e) {
            if (!dropdown.contains(e.target)) { dropdown.remove(); document.removeEventListener('click', handler); }
        });
    }, 10);
}

/* =============================================
   createTable — Simple HTML Table Builder
   Used by: master_inventory.js, distributors.js, channel_partners.js
   ============================================= */
function createTable(columns, data, emptyMessage = 'No records found.') {
    if (!data || data.length === 0) {
        return `<div class="empty-state">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:48px;height:48px;color:var(--text-tertiary);margin-bottom:12px">
                <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
            <p style="color:var(--text-secondary)">${emptyMessage}</p>
        </div>`;
    }

    const thead = columns.map(col => `<th style="text-align:left;padding:10px 14px;color:var(--text-secondary);font-size:var(--text-xs);font-weight:600;text-transform:uppercase;letter-spacing:.05em;border-bottom:1px solid var(--border-color);white-space:nowrap">${col.label}</th>`).join('');

    const tbody = data.map(row => {
        const cells = columns.map(col => {
            const val = row[col.key];
            const rendered = col.render ? col.render(val, row) : (val !== undefined && val !== null ? val : '—');
            return `<td style="padding:12px 14px;border-bottom:1px solid var(--border-subtle);vertical-align:middle">${rendered}</td>`;
        }).join('');
        return `<tr style="transition:background var(--transition-fast)" onmouseenter="this.style.background='var(--bg-hover)'" onmouseleave="this.style.background=''">${cells}</tr>`;
    }).join('');

    return `<div class="table-wrapper" style="overflow-x:auto;border-radius:var(--radius-lg);border:1px solid var(--border-color)">
        <table style="width:100%;border-collapse:collapse;font-size:var(--text-sm)">
            <thead><tr style="background:var(--bg-secondary)">${thead}</tr></thead>
            <tbody>${tbody}</tbody>
        </table>
    </div>`;
}
