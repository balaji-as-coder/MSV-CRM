import 'package:flutter/material.dart';
import '../models/models.dart';

class AppData {
  static const users = [
    AppUser(
      id: 'USR-001',
      name: 'Balaji Peruri',
      email: 'balajiperuri09@gmail.com',
      password: 'Mirror@1432',
      role: 'main_admin',
      avatar: 'BP',
    ),
    AppUser(
      id: 'USR-002',
      name: 'Office Ops',
      email: 'employee_ops@msv.demo',
      password: 'emp',
      role: 'employee',
      avatar: 'OO',
    ),
    AppUser(
      id: 'USR-003',
      name: 'City Dealer',
      email: 'dealer_city@msv.demo',
      password: 'dealer',
      role: 'dealer',
      avatar: 'CD',
      dealerId: 'DLR-001',
    ),
    AppUser(
      id: 'USR-004',
      name: 'North Distributor',
      email: 'distributor_north@msv.demo',
      password: 'dist',
      role: 'distributor',
      avatar: 'ND',
      distributorId: 'DST-001',
    ),
    AppUser(
      id: 'USR-005',
      name: 'Partner Referral',
      email: 'partner_referral@msv.demo',
      password: 'channel',
      role: 'channel_partner',
      avatar: 'PR',
      channelPartnerId: 'CHP-001',
    ),
    AppUser(
      name: 'Ravi Kumar',
      email: 'customer@msv.demo',
      password: 'cust',
      role: 'customer',
      avatar: 'RK',
    ),
    AppUser(
      name: 'Tech Singh',
      email: 'tech@msv.demo',
      password: 'tech',
      role: 'technician',
      avatar: 'TS',
    ),
  ];

  static const roles = {
    'main_admin': RoleInfo(
      'Main Admin',
      Color(0xFFF59E0B),
      [
        'dashboard',
        'leads',
        'customers',
        'projects',
        'dealers',
        'distributors',
        'channel_partners',
        'employees',
        'technicians',
        'task_management',
        'calendar',
        'master_inventory',
        'stock_requests',
        'installations',
        'loans',
        'service',
        'subsidies',
        'finance_module',
        'document_center',
        'approval_engine',
        'notification_center',
        'audit_log',
        'ai_operations',
        'n8n_automation',
        'communication_center',
        'knowledge_base',
        'analytics',
        'reports',
        'settings',
      ],
    ),
    'employee': RoleInfo(
      'Employee',
      Color(0xFF3B82F6),
      [
        'dashboard',
        'leads',
        'customers',
        'projects',
        'master_inventory',
        'stock_requests',
        'installations',
        'loans',
        'service',
        'subsidies',
        'task_management',
        'calendar',
        'document_center',
        'notification_center',
        'approval_engine',
      ],
    ),
    'dealer': RoleInfo(
      'Dealer',
      Color(0xFF10B981),
      [
        'dashboard',
        'leads',
        'projects',
        'master_inventory',
        'stock_requests',
        'installations',
        'task_management',
        'calendar',
        'document_center',
        'approval_engine',
        'notification_center',
        'reports',
      ],
    ),
    'distributor': RoleInfo(
      'Distributor',
      Color(0xFF8B5CF6),
      [
        'dashboard',
        'dealers',
        'channel_partners',
        'leads',
        'projects',
        'master_inventory',
        'stock_requests',
        'notification_center',
        'reports',
      ],
    ),
    'channel_partner': RoleInfo(
      'Channel Partner',
      Color(0xFFEC4899),
      ['dashboard', 'leads', 'projects'],
    ),
    'customer': RoleInfo(
      'Customer',
      Color(0xFF06B6D4),
      ['customer_portal'],
    ),
    'technician': RoleInfo(
      'Technician',
      Color(0xFF14B8A6),
      ['technician_portal'],
    ),
  };

  static const modules = {
    'dashboard': ModuleInfo('Dashboard', Icons.dashboard_outlined),
    'leads': ModuleInfo('Leads', Icons.groups_outlined),
    'customers': ModuleInfo('Customers', Icons.people_alt_outlined),
    'projects': ModuleInfo('Projects', Icons.folder_outlined),
    'dealers': ModuleInfo('Dealers', Icons.storefront_outlined),
    'distributors': ModuleInfo('Distributors', Icons.account_tree_outlined),
    'channel_partners': ModuleInfo('Partners', Icons.handshake_outlined),
    'employees': ModuleInfo('Employees', Icons.badge_outlined),
    'technicians': ModuleInfo('Technicians', Icons.engineering_outlined),
    'task_management': ModuleInfo('Tasks', Icons.task_alt_outlined),
    'calendar': ModuleInfo('Calendar', Icons.calendar_month_outlined),
    'master_inventory': ModuleInfo('Inventory', Icons.inventory_2_outlined),
    'stock_requests': ModuleInfo('Stock Requests', Icons.assignment_outlined),
    'installations': ModuleInfo('Installations', Icons.construction_outlined),
    'loans': ModuleInfo('Loans', Icons.account_balance_outlined),
    'service': ModuleInfo('Service', Icons.support_agent_outlined),
    'subsidies': ModuleInfo('Subsidies', Icons.credit_card_outlined),
    'finance_module': ModuleInfo('Finance', Icons.attach_money),
    'document_center': ModuleInfo('Documents', Icons.description_outlined),
    'approval_engine': ModuleInfo('Approvals', Icons.verified_outlined),
    'notification_center':
        ModuleInfo('Notifications', Icons.notifications_outlined),
    'audit_log': ModuleInfo('Audit Log', Icons.manage_search_outlined),
    'ai_operations': ModuleInfo('AI / Retell', Icons.auto_awesome_outlined),
    'n8n_automation': ModuleInfo('Automation', Icons.bolt_outlined),
    'communication_center':
        ModuleInfo('Communication', Icons.chat_bubble_outline),
    'knowledge_base': ModuleInfo('Knowledge Base', Icons.menu_book_outlined),
    'analytics': ModuleInfo('Analytics', Icons.analytics_outlined),
    'reports': ModuleInfo('Reports', Icons.bar_chart_outlined),
    'settings': ModuleInfo('Settings', Icons.settings_outlined),
    'customer_portal': ModuleInfo('My Project', Icons.home_work_outlined),
    'technician_portal':
        ModuleInfo('My Work Orders', Icons.engineering_outlined),
  };

  static const moduleGroups = [
    ModuleGroup(null, ['dashboard']),
    ModuleGroup('CRM', ['leads', 'customers', 'projects']),
    ModuleGroup('Operations', [
      'dealers',
      'distributors',
      'channel_partners',
      'employees',
      'technicians',
      'task_management',
      'calendar',
    ]),
    ModuleGroup('Finance', ['loans', 'subsidies', 'finance_module', 'service']),
    ModuleGroup(
        'Inventory', ['master_inventory', 'stock_requests', 'installations']),
    ModuleGroup('AI', ['ai_operations', 'n8n_automation']),
    ModuleGroup(
        'Communication', ['communication_center', 'notification_center']),
    ModuleGroup(
        'Documents', ['document_center', 'approval_engine', 'knowledge_base']),
    ModuleGroup('System', ['audit_log', 'reports', 'analytics', 'settings']),
    ModuleGroup('Portal', ['customer_portal', 'technician_portal']),
  ];

  static const leadStatuses = [
    LeadStatus('new', 'New', Color(0xFF3B82F6)),
    LeadStatus('contacted', 'Contacted', Color(0xFFF59E0B)),
    LeadStatus('qualified', 'Qualified', Color(0xFF8B5CF6)),
    LeadStatus('in-progress', 'In Progress', Color(0xFF06B6D4)),
    LeadStatus('converted', 'Converted', Color(0xFF10B981)),
    LeadStatus('lost', 'Lost', Color(0xFFEF4444)),
  ];

  static const leads = [
    Lead(
      id: 'LED-NP-APEPD26-13814291',
      name: 'THOTA SIVA NAGA RAJU',
      email: 'contact@example.com',
      phone: '9490172987',
      source: 'Direct',
      status: 'converted',
      priority: 'high',
      city: 'Eluru',
      state: 'AP',
      systemSize: '5.000 kWp',
      value: 330000,
      createdAt: '2026-07-17',
      dealerId: 'DLR-001',
    ),
    Lead(
      id: 'LED-NP-APEPD26-13811597',
      name: 'KOPPULA ARUNA',
      email: 'contact@example.com',
      phone: '9491554274',
      source: 'Direct',
      status: 'qualified',
      priority: 'high',
      city: 'Eluru',
      state: 'AP',
      systemSize: '4.000 kWp',
      value: 240000,
      createdAt: '2026-07-17',
      dealerId: 'DLR-001',
    ),
    Lead(
      id: 'LED-NP-APEPD26-13795298',
      name: 'V VEERA VENKATA SATYANARAYANA',
      email: 'contact@example.com',
      phone: '9652742299',
      source: 'Direct',
      status: 'in-progress',
      priority: 'high',
      city: 'Eluru',
      state: 'AP',
      systemSize: '4.000 kWp',
      value: 240000,
      createdAt: '2026-07-16',
      dealerId: 'DLR-001',
    ),
    Lead(
      id: 'LED-NP-APEPD26-13774208',
      name: 'V RAMASURYANARAYANAMURTHY',
      email: 'contact@example.com',
      phone: '9490884642',
      source: 'Direct',
      status: 'contacted',
      priority: 'medium',
      city: 'Eluru',
      state: 'AP',
      systemSize: '3.000 kWp',
      value: 200000,
      createdAt: '2026-07-15',
      dealerId: 'DLR-001',
    ),
    Lead(
      id: 'LED-NP-APEPD26-13751273',
      name: 'TOTA PADDARAJU',
      email: 'contact@example.com',
      phone: '9912553396',
      source: 'Direct',
      status: 'new',
      priority: 'high',
      city: 'Eluru',
      state: 'AP',
      systemSize: '3.000 kWp',
      value: 200000,
      createdAt: '2026-07-14',
      dealerId: 'DLR-001',
    ),
    Lead(
      id: 'LED-NP-APEPD26-13741565',
      name: 'Thota Trimurthulu',
      email: 'contact@example.com',
      phone: '9963086399',
      source: 'Referral',
      status: 'converted',
      priority: 'medium',
      city: 'Konaseema',
      state: 'AP',
      systemSize: '3.000 kWp',
      value: 200000,
      createdAt: '2026-07-13',
      dealerId: 'DLR-002',
      channelPartnerId: 'CHP-001',
    ),
    Lead(
      id: 'LED-NP-APEPD26-13704631',
      name: 'Gali Jyothi',
      email: 'contact@example.com',
      phone: '9100224474',
      source: 'Direct',
      status: 'lost',
      priority: 'low',
      city: 'Krishna',
      state: 'AP',
      systemSize: '3.000 kWp',
      value: 200000,
      createdAt: '2026-07-11',
      dealerId: 'DLR-002',
    ),
  ];

  static const projects = [
    Project(
      id: 'NP-APEPD26-13814291',
      customerName: 'THOTA SIVA NAGA RAJU',
      phone: '9490172987',
      systemSize: '5.000 kWp',
      status: 'in-progress',
      progress: 62,
      totalValue: 330000,
      city: 'Eluru',
      dealerId: 'DLR-001',
      startDate: '2026-07-17',
      milestones: [
        'Site Survey',
        'Design Approval',
        'Material Dispatch',
        'Installation',
        'Inspection',
        'Grid Connection',
      ],
    ),
    Project(
      id: 'NP-APEPD26-13811597',
      customerName: 'KOPPULA ARUNA',
      phone: '9491554274',
      systemSize: '4.000 kWp',
      status: 'planning',
      progress: 35,
      totalValue: 240000,
      city: 'Eluru',
      dealerId: 'DLR-001',
      startDate: '2026-07-17',
      milestones: [
        'Site Survey',
        'Design Approval',
        'Material Dispatch',
        'Installation',
        'Inspection',
        'Grid Connection',
      ],
    ),
    Project(
      id: 'NP-APEPD26-13741565',
      customerName: 'Thota Trimurthulu',
      phone: '9963086399',
      systemSize: '3.000 kWp',
      status: 'completed',
      progress: 100,
      totalValue: 200000,
      city: 'Konaseema',
      dealerId: 'DLR-002',
      channelPartnerId: 'CHP-001',
      startDate: '2026-07-13',
      milestones: [
        'Site Survey',
        'Design Approval',
        'Material Dispatch',
        'Installation',
        'Inspection',
        'Grid Connection',
      ],
    ),
    Project(
      id: 'NP-APEPD26-13392586',
      customerName: 'CHINTA BHASKAR NARAYANA',
      phone: '9700726648',
      systemSize: '3.000 kWp',
      status: 'in-progress',
      progress: 50,
      totalValue: 200000,
      city: 'Kakinada',
      dealerId: 'DLR-002',
      startDate: '2026-06-23',
      milestones: [
        'Site Survey',
        'Design Approval',
        'Material Dispatch',
        'Installation',
        'Inspection',
        'Grid Connection',
      ],
    ),
  ];

  static final List<InventoryItem> inventory = [
    InventoryItem(
      id: 'PAN-MSV-440',
      itemName: 'Solar Panels',
      category: 'Panels',
      brand: 'MSV',
      unit: 'Pieces',
      purchasePrice: 12000,
      globalStock: 1000,
      adminWarehouse: 500,
      minStock: 50,
      distributorStock: {'DST-001': 300},
      dealerStock: {'DLR-001': 100, 'DLR-002': 100},
    ),
    InventoryItem(
      id: 'INV-GRO-5KW',
      itemName: 'Solar Inverter',
      category: 'Inverters',
      brand: 'Growatt',
      unit: 'Pieces',
      purchasePrice: 35000,
      globalStock: 1000,
      adminWarehouse: 500,
      minStock: 50,
      distributorStock: {'DST-001': 300},
      dealerStock: {'DLR-001': 100, 'DLR-002': 100},
    ),
    InventoryItem(
      id: 'STR-LEG-01',
      itemName: 'Structure Legs',
      category: 'Structure',
      brand: 'Generic',
      unit: 'Pieces',
      purchasePrice: 500,
      globalStock: 1000,
      adminWarehouse: 500,
      minStock: 50,
      distributorStock: {'DST-001': 300},
      dealerStock: {'DLR-001': 100, 'DLR-002': 100},
    ),
    InventoryItem(
      id: 'CAB-DC-4BK',
      itemName: 'DC Cable 4 sq.mm Black',
      category: 'Electrical',
      brand: 'Polycab',
      unit: 'Meters',
      purchasePrice: 40,
      globalStock: 1000,
      adminWarehouse: 500,
      minStock: 50,
      distributorStock: {'DST-001': 300},
      dealerStock: {'DLR-001': 100, 'DLR-002': 100},
    ),
  ];

  static const activities = [
    ActivityItem(
        'Lead converted to project NP-APEPD26-13814291', 'Today, 10:30 AM'),
    ActivityItem(
        'Material dispatch approved for Eluru site', 'Yesterday, 4:15 PM'),
    ActivityItem('Service ticket assigned to field team', 'Tuesday, 2:05 PM'),
  ];

  static final List<StockRequest> stockRequests = [
    StockRequest(
      reqId: 'REQ-001',
      date: '2026-07-28T10:00:00Z',
      requesterId: 'DLR-001',
      providerId: 'DST-001',
      itemId: 'PAN-MSV-440',
      qty: 50,
      status: 'PENDING',
      remarks: 'Urgent for new project',
    ),
    StockRequest(
      reqId: 'REQ-002',
      date: '2026-07-27T14:30:00Z',
      requesterId: 'DLR-002',
      providerId: 'adminWarehouse',
      itemId: 'INV-GRO-5KW',
      qty: 2,
      status: 'APPROVED',
    ),
  ];

  static final List<TaskModel> tasks = [
    TaskModel(
      id: 'TSK-001',
      title: 'Follow up with bank for loan status',
      description:
          'Check the status of the loan application for project NP-APEPD26-13814291',
      assigneeId: 'USR-002',
      assigneeName: 'Office Ops',
      assigneeRole: 'employee',
      priority: 'high',
      status: 'pending',
      category: 'loan',
      dueDate: '2026-07-31',
      projectId: 'NP-APEPD26-13814291',
      createdAt: '2026-07-29T09:00:00Z',
    ),
    TaskModel(
      id: 'TSK-002',
      title: 'Site survey for KOPPULA ARUNA',
      description: 'Perform site survey and generate report.',
      assigneeId: 'USR-003',
      assigneeName: 'City Dealer',
      assigneeRole: 'dealer',
      priority: 'medium',
      status: 'in_progress',
      category: 'survey',
      dueDate: '2026-07-30',
      projectId: 'NP-APEPD26-13811597',
      createdAt: '2026-07-28T11:00:00Z',
    ),
  ];

  static final List<CalendarEvent> calendarEvents = [
    CalendarEvent(
      id: 'CAL-001',
      title: 'Site Visit — KOPPULA ARUNA',
      type: 'site_visit',
      date: '2026-07-30',
      startTime: '10:00',
      endTime: '12:00',
      projectId: 'NP-APEPD26-13811597',
      notes: 'Initial measurement and shading analysis.',
      createdBy: 'USR-003',
    ),
    CalendarEvent(
      id: 'CAL-002',
      title: 'Grid Connection — THOTA SIVA',
      type: 'inspection',
      date: '2026-07-31',
      startTime: '14:00',
      endTime: '16:00',
      projectId: 'NP-APEPD26-13814291',
      notes: 'CEIG inspection scheduled.',
      createdBy: 'USR-001',
    ),
  ];

  static final List<MonthlyRevenue> monthlyRevenue = [
    MonthlyRevenue(
        month: 'May 2026',
        revenue: 1500000,
        expenses: 800000,
        commissions: 75000),
    MonthlyRevenue(
        month: 'Jun 2026',
        revenue: 2100000,
        expenses: 950000,
        commissions: 105000),
    MonthlyRevenue(
        month: 'Jul 2026',
        revenue: 2850000,
        expenses: 1100000,
        commissions: 142500),
  ];

  static final List<Expense> expenses = [
    Expense(
        category: 'Marketing',
        description: 'Facebook Ads',
        amount: 50000,
        date: '2026-07-15'),
    Expense(
        category: 'Logistics',
        description: 'Transport to Vizag',
        amount: 35000,
        date: '2026-07-18'),
  ];

  static final List<Invoice> invoices = [
    Invoice(
      id: 'INV-2026-042',
      customer: 'KOPPULA ARUNA',
      projectId: 'NP-APEPD26-13811597',
      taxableAmount: 279661,
      gstAmount: 50339,
      totalAmount: 330000,
      date: '2026-07-28',
      status: 'paid',
      dueDate: '2026-08-28',
    ),
  ];

  static final List<PaymentRecord> payments = [
    PaymentRecord(
        customer: 'KOPPULA ARUNA',
        amount: 150000,
        method: 'Bank Transfer',
        date: '2026-07-28',
        status: 'paid'),
    PaymentRecord(
        customer: 'THOTA SIVA',
        amount: 50000,
        method: 'UPI',
        date: '2026-07-25',
        status: 'paid'),
  ];

  static final List<Subsidy> subsidies = [
    Subsidy(
      id: 'SUB-2026-001',
      customerName: 'KOPPULA ARUNA',
      projectId: 'NP-APEPD26-13811597',
      scheme: 'PM Surya Ghar',
      systemSize: '5 kW',
      subsidyAmount: 78000,
      status: 'approved',
      applicationDate: '2026-07-15',
      approvalDate: '2026-07-25',
    ),
  ];

  static final List<Loan> loans = [
    Loan(
      id: 'LON-2026-001',
      customerName: 'THOTA SIVA',
      bankName: 'SBI',
      loanAmount: 250000,
      interestRate: 8.5,
      tenure: 60,
      emi: 5129,
      status: 'processing',
      applicationDate: '2026-07-20',
    ),
  ];

  static final List<Dealer> dealers = [
    Dealer(
      id: 'DLR-001',
      name: 'SunPower Energy',
      contactPerson: 'Ramesh Babu',
      email: 'ramesh@sunpower.com',
      territory: 'Vizag',
      rating: 4.8,
      status: 'active',
      totalLeads: 150,
      convertedLeads: 45,
      revenue: 5500000,
      commission: 275000,
      joinedAt: '2025-01-10',
    ),
  ];

  static final List<Employee> employees = [
    Employee(
      id: 'EMP-101',
      name: 'Kiran Kumar',
      designation: 'Sales Manager',
      department: 'Sales',
      email: 'kiran@msvcrm.com',
      phone: '9876543210',
      status: 'active',
      tasks: 25,
      completedTasks: 20,
      joinedAt: '2024-11-01',
    ),
  ];

  static final List<Distributor> distributors = [
    Distributor(
      id: 'DST-001',
      name: 'Solar Hub South',
      contactPerson: 'Venkat Rao',
      territory: 'South India Region',
      totalDealers: 45,
      revenue: 12500000,
      status: 'active',
    ),
  ];

  static final List<Technician> technicians = [
    Technician(
      id: 'TCH-001',
      name: 'Ravi Teja',
      phone: '9988776655',
      skills: ['Installation', 'Wiring'],
      rating: 4.9,
      completedProjects: 85,
      status: 'active',
    ),
  ];

  static final List<ChannelPartner> channelPartners = [
    ChannelPartner(
      id: 'CHP-001',
      name: 'Eco Builders',
      contactPerson: 'Srinivas',
      referrals: 12,
      converted: 8,
      commissionEarned: 45000,
      status: 'active',
    ),
  ];

  static final List<ServiceTicket> serviceTickets = [
    ServiceTicket(
        id: 'SVC-001',
        issue: 'Inverter fault',
        status: 'open',
        createdAt: '2026-07-28'),
    ServiceTicket(
        id: 'SVC-002',
        issue: 'Panel cleaning required',
        status: 'resolved',
        createdAt: '2026-07-20'),
  ];

  static final WarrantyRecord warrantyRecord = WarrantyRecord(
    panelWarranty: '25 Years',
    panelExpiry: '2051-07-01',
    inverterWarranty: '5 Years',
    inverterExpiry: '2031-07-01',
    workmanshipWarranty: '1 Year',
    workmanshipExpiry: '2027-07-01',
  );

  static final List<ActivityLog> activityLogs = [
    ActivityLog(
        action: 'Installation Update: Panel Fixing',
        details: 'In Progress — Panels mounted on south roof',
        timestamp: '2026-07-30T10:00:00Z'),
    ActivityLog(
        action: 'GPS Check-in: Site Arrival',
        details: 'Location: 17.6868, 83.2185',
        timestamp: '2026-07-30T09:00:00Z'),
    ActivityLog(
        action: 'Photos Uploaded',
        details: 'Installation photos uploaded from field',
        timestamp: '2026-07-29T16:00:00Z'),
  ];

  static final List<AppDocument> documents = [
    AppDocument(
        filename: 'Site_Photos_1.jpg',
        type: 'Site Visit',
        size: '2.4 MB',
        version: 'v1',
        uploadedAt: '2026-07-29',
        previewType: 'image'),
    AppDocument(
        filename: 'Quotation_Final.pdf',
        type: 'Sales',
        size: '1.2 MB',
        version: 'v1.2',
        uploadedAt: '2026-07-25',
        previewType: 'pdf'),
  ];

  static const notifications = [
    NotificationItem(
      'Low stock alert',
      'GI Mounting Structure is below minimum stock.',
      Icons.warning_amber_outlined,
      Color(0xFFEF4444),
    ),
    NotificationItem(
      'Approval pending',
      'Dealer stock request needs review.',
      Icons.verified_outlined,
      Color(0xFFF59E0B),
    ),
    NotificationItem(
      'New lead received',
      'A direct enquiry was added for Eluru.',
      Icons.groups_outlined,
      Color(0xFF0EA5E9),
    ),
  ];

  static const badges = {
    'leads': 1,
    'service': 7,
    'approval_engine': 3,
    'notification_center': 5,
    'task_management': 4,
  };

  static final List<Installation> installations = [
    Installation(
      id: 'INST-001',
      customerName: 'KOPPULA ARUNA',
      systemSize: '5 kW',
      address: 'Eluru, AP',
      technicianName: 'Ravi Teja',
      status: 'scheduled',
      scheduledDate: '2026-07-30',
      notes: 'Initial site check completed',
    ),
    Installation(
      id: 'INST-002',
      customerName: 'Thota Trimurthulu',
      systemSize: '3 kW',
      address: 'Konaseema, AP',
      technicianName: 'Tech Singh',
      status: 'completed',
      scheduledDate: '2026-07-15',
    ),
  ];

  static final List<ApprovalRequest> approvalRequests = [
    ApprovalRequest(
      id: 'APR-001',
      type: 'Stock Request',
      customerName: 'N/A',
      status: 'pending',
      submittedByName: 'City Dealer',
      submittedAt: '2026-07-30T09:15:00Z',
      chain: [
        {'step': 'Dealer Request', 'status': 'done', 'by': 'City Dealer'},
        {'step': 'Distributor Approval', 'status': 'active'},
        {'step': 'Warehouse Dispatch', 'status': 'waiting'},
      ],
      comments: ['Urgent stock needed'],
    ),
    ApprovalRequest(
      id: 'APR-002',
      type: 'Loan Application',
      customerName: 'KOPPULA ARUNA',
      status: 'approved',
      submittedByName: 'Kiran Kumar',
      submittedAt: '2026-07-28T14:30:00Z',
      chain: [
        {'step': 'Submission', 'status': 'done', 'by': 'Kiran Kumar'},
        {'step': 'Bank Verification', 'status': 'done', 'by': 'SBI'},
        {'step': 'Sanction', 'status': 'done'},
      ],
      comments: [],
    ),
  ];

  static final List<AuditLogEvent> auditLogs = [
    AuditLogEvent(
      date: '2026-07-30T10:15:00Z',
      user: 'Balaji Peruri',
      role: 'main_admin',
      action: 'APPROVE',
      entity: 'StockRequest',
      entityId: 'REQ-002',
      details: 'Approved 2 Growatt Inverters',
      ipAddress: '192.168.1.100',
    ),
    AuditLogEvent(
      date: '2026-07-29T16:00:00Z',
      user: 'Office Ops',
      role: 'employee',
      action: 'UPDATE',
      entity: 'Project',
      entityId: 'NP-APEPD26-13814291',
      oldValue: 'status: pending',
      newValue: 'status: in-progress',
      ipAddress: '192.168.1.102',
    ),
  ];

  static final List<AICall> aiCalls = [
    AICall(
      id: 'CALL_1001',
      customerPhone: '+91 9876543210',
      agentId: 'Sarah (Qualifier)',
      callType: 'Lead Qualification',
      duration: 125,
      sentiment: 'positive',
      startTime: '2026-07-30T10:30:00Z',
      status: 'completed',
      summary: 'Customer interested in 5kW system. Sent quotation.',
    ),
    AICall(
      id: 'CALL_1002',
      customerPhone: '+91 9988776655',
      agentId: 'Finance Bot',
      callType: 'Payment Follow-up',
      duration: 45,
      sentiment: 'neutral',
      startTime: '2026-07-30T11:00:00Z',
      status: 'in_progress',
    ),
  ];

  static final List<AutomationLog> automationLogs = [
    AutomationLog(
      id: 'EXEC-1001',
      workflow: 'New Lead Onboarding',
      trigger: 'Webhook /lead-capture',
      status: 'success',
      timestamp: '2026-07-30T09:15:00Z',
    ),
    AutomationLog(
      id: 'EXEC-1002',
      workflow: 'Support Auto-responder',
      trigger: 'Meta Graph API',
      status: 'failed',
      timestamp: '2026-07-30T10:22:11Z',
      error: 'Timeout waiting for response from API',
    ),
  ];

  static final List<KBArticle> kbArticles = [
    KBArticle(
        id: 'kb1',
        category: 'Government Rules',
        title: 'PM Surya Ghar Subsidy Guidelines 2026',
        author: 'Admin',
        date: '2026-01-15',
        readTime: '5 min'),
    KBArticle(
        id: 'kb2',
        category: 'Solar Products',
        title: 'Mono PERC vs TopCon Panels Comparison',
        author: 'Technical Team',
        date: '2026-03-22',
        readTime: '8 min'),
    KBArticle(
        id: 'kb3',
        category: 'Policies',
        title: 'Return & Replacement Policy',
        author: 'Operations',
        date: '2026-02-10',
        readTime: '3 min'),
    KBArticle(
        id: 'kb4',
        category: 'Dealer Manual',
        title: 'Step-by-Step Installation Checklists',
        author: 'Admin',
        date: '2026-04-05',
        readTime: '12 min'),
    KBArticle(
        id: 'kb5',
        category: 'Employee Manual',
        title: 'CRM Standard Operating Procedures (SOP)',
        author: 'HR',
        date: '2026-05-18',
        readTime: '10 min'),
    KBArticle(
        id: 'kb6',
        category: 'FAQs',
        title: 'How to troubleshoot Deye Inverter Wi-Fi connection',
        author: 'Support',
        date: '2026-06-01',
        readTime: '4 min'),
  ];
}
