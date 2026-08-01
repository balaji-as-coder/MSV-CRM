/* =============================================
   MSV CRM — Business Standards
   Volume 00: Business Glossary & Standards
   ============================================= */

const STANDARDS = {
    // === ID Standards (Vol 00, Ch 4) ===
    idPrefixes: {
        user: 'USR', lead: 'LED', dealer: 'DLR', distributor: 'DST', channelPartner: 'CHP',
        employee: 'EMP', project: 'PRJ', product: 'PRD', inventory: 'INV',
        installation: 'INS', loan: 'LON', service: 'SRV', subsidy: 'SUB',
        notification: 'NOT', activity: 'ACT', event: 'EVT', document: 'DOC'
    },

    // === Status Standards (Vol 00, Ch 3) ===
    leadStatuses: [
        { value: 'new', label: 'New', color: '#3b82f6' },
        { value: 'contacted', label: 'Contacted', color: '#f59e0b' },
        { value: 'qualified', label: 'Qualified', color: '#8b5cf6' },
        { value: 'in-progress', label: 'In Progress', color: '#06b6d4' },
        { value: 'converted', label: 'Converted', color: '#10b981' },
        { value: 'lost', label: 'Lost', color: '#ef4444' }
    ],

    projectStatuses: [
        { value: 'pending', label: 'Pending', color: '#3b82f6' },
        { value: 'in-progress', label: 'In Progress', color: '#f59e0b' },
        { value: 'completed', label: 'Completed', color: '#10b981' },
        { value: 'cancelled', label: 'Cancelled', color: '#ef4444' }
    ],

    serviceStatuses: [
        { value: 'open', label: 'Open', color: '#3b82f6' },
        { value: 'in-progress', label: 'In Progress', color: '#f59e0b' },
        { value: 'resolved', label: 'Resolved', color: '#10b981' },
        { value: 'closed', label: 'Closed', color: '#6b7280' }
    ],

    loanStatuses: [
        { value: 'applied', label: 'Applied', color: '#3b82f6' },
        { value: 'processing', label: 'Processing', color: '#f59e0b' },
        { value: 'approved', label: 'Approved', color: '#10b981' },
        { value: 'rejected', label: 'Rejected', color: '#ef4444' },
        { value: 'disbursed', label: 'Disbursed', color: '#8b5cf6' },
        { value: 'completed', label: 'Completed', color: '#6b7280' }
    ],

    subsidyStatuses: [
        { value: 'pending', label: 'Pending', color: '#3b82f6' },
        { value: 'submitted', label: 'Submitted', color: '#f59e0b' },
        { value: 'approved', label: 'Approved', color: '#10b981' },
        { value: 'rejected', label: 'Rejected', color: '#ef4444' },
        { value: 'disbursed', label: 'Disbursed', color: '#8b5cf6' }
    ],

    priorities: [
        { value: 'high', label: 'High', color: '#ef4444' },
        { value: 'medium', label: 'Medium', color: '#f59e0b' },
        { value: 'low', label: 'Low', color: '#10b981' }
    ],

    leadSources: ['Website', 'Referral', 'AI Call', 'Walk-in', 'Social Media', 'Exhibition', 'WhatsApp', 'Phone Call'],

    systemTypes: ['On-Grid', 'Off-Grid', 'Hybrid'],

    systemSizes: ['1kW', '2kW', '3kW', '5kW', '7kW', '8kW', '10kW', '15kW', '20kW', '25kW'],

    roofTypes: ['RCC Flat', 'Metal Sheet', 'Tile', 'Asbestos', 'Wooden'],

    serviceTypes: ['Maintenance', 'Complaint', 'Warranty', 'Support', 'Inspection'],

    departments: ['Management', 'Operations', 'Sales', 'Finance', 'Installation', 'Support', 'HR'],

    states: ['Tamil Nadu', 'Karnataka', 'Kerala', 'Telangana', 'Andhra Pradesh', 'Pondicherry', 'Maharashtra', 'Gujarat'],

    // === Error Codes (Vol 00, Ch 11) ===
    errorCodes: {
        'E001': 'Authentication failed',
        'E002': 'Unauthorized access',
        'E003': 'Resource not found',
        'E004': 'Validation error',
        'E005': 'Duplicate entry',
        'E006': 'Insufficient stock',
        'E007': 'Loan application failed',
        'E008': 'Subsidy application failed',
        'E009': 'File upload failed',
        'E010': 'System error'
    }
};
