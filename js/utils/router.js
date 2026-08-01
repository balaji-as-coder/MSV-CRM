/* =============================================
   MSV CRM — Router
   Volume 05: UI/UX Specification
   ============================================= */

let currentPage = 'dashboard';

const pageRenderers = {
    // Existing pages
    dashboard: renderDashboard,
    leads: renderLeads,
    dealers: renderDealers,
    distributors: renderDistributors,
    channel_partners: renderChannelPartners,
    employees: renderEmployees,
    projects: renderProjects,
    master_inventory: renderMasterInventory,
    stock_requests: renderStockRequests,
    installations: renderInstallations,
    loans: renderLoans,
    service: renderService,
    subsidies: renderSubsidies,
    reports: renderReports,
    settings: renderSettings,
    // New modules
    customer_portal: typeof renderCustomerPortal !== 'undefined' ? renderCustomerPortal : null,
    technician_portal: typeof renderTechnicianPortal !== 'undefined' ? renderTechnicianPortal : null,
    customers: typeof renderCustomers !== 'undefined' ? renderCustomers : null,
    technicians: typeof renderTechnicians !== 'undefined' ? renderTechnicians : null,
    task_management: typeof renderTaskManagement !== 'undefined' ? renderTaskManagement : null,
    calendar: typeof renderCalendar !== 'undefined' ? renderCalendar : null,
    notification_center: typeof renderNotificationCenter !== 'undefined' ? renderNotificationCenter : null,
    approval_engine: typeof renderApprovalEngine !== 'undefined' ? renderApprovalEngine : null,
    finance_module: typeof renderFinanceModule !== 'undefined' ? renderFinanceModule : null,
    document_center: typeof renderDocumentCenter !== 'undefined' ? renderDocumentCenter : null,
    audit_log: typeof renderAuditLog !== 'undefined' ? renderAuditLog : null,
    ai_operations: typeof renderAIOperations !== 'undefined' ? renderAIOperations : null,
    n8n_automation: typeof renderN8nAutomation !== 'undefined' ? renderN8nAutomation : null,
    communication_center: typeof renderCommunicationCenter !== 'undefined' ? renderCommunicationCenter : null,
    knowledge_base: typeof renderKnowledgeBase !== 'undefined' ? renderKnowledgeBase : null,
    analytics: typeof renderAnalytics !== 'undefined' ? renderAnalytics : null,
};


function navigateTo(page, params = {}) {
    const user = getCurrentUser();
    if (!user) return;

    const role = DB.get('roles')[user.role];
    if (!role || !role.modules.includes(page)) {
        showToast('You do not have access to this module', 'error');
        return;
    }

    currentPage = page;

    // Update active nav
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.toggle('active', item.dataset.page === page);
    });

    // Render page
    const container = document.getElementById('page-content');
    container.scrollTop = 0;

    if (pageRenderers[page]) {
        pageRenderers[page](container, params);
    } else {
        container.innerHTML = `<div class="empty-state">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
            <h3>Module Coming Soon</h3>
            <p>This module is under development.</p>
        </div>`;
    }

    // Close mobile sidebar
    if (window.innerWidth <= 1024) {
        document.getElementById('sidebar').classList.remove('mobile-open');
    }
}
