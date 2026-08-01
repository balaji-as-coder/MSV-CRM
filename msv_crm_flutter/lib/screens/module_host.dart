import 'package:flutter/material.dart';
import '../models/models.dart';
import '../data/app_data.dart';
import 'dashboard_page.dart';
import 'leads_page.dart';
import 'projects_page.dart';
import 'portals_page.dart';
import 'directory_page.dart';
import 'reports_page.dart';
import 'master_inventory_page.dart';
import 'stock_requests_page.dart';
import 'task_management_page.dart';
import 'calendar_page.dart';
import 'finance_page.dart';
import 'communications_page.dart';
import 'documents_page.dart';
import 'installations_page.dart';
import 'admin_operations_page.dart';
import 'ai_automation_page.dart';
import 'knowledge_base_page.dart';
import 'franchise_management_page.dart';
import 'service_tickets_page.dart';
import 'procurement_page.dart';
import 'hr_management_page.dart';

class ModuleHost extends StatelessWidget {
  const ModuleHost({
    super.key,
    required this.module,
    required this.user,
    required this.leads,
    required this.allLeads,
    required this.projects,
    required this.search,
    required this.leadView,
    required this.onLeadViewChanged,
    required this.onAddLead,
  });

  final String module;
  final AppUser user;
  final List<Lead> leads;
  final List<Lead> allLeads;
  final List<Project> projects;
  final String search;
  final String leadView;
  final ValueChanged<String> onLeadViewChanged;
  final ValueChanged<Lead> onAddLead;

  @override
  Widget build(BuildContext context) {
    return SingleChildScrollView(
      padding: const EdgeInsets.all(24),
      child: switch (module) {
        'dashboard' => DashboardPage(
            user: user,
            leads: leads,
            allLeads: allLeads,
            projects: projects,
          ),
        'leads' => LeadsPage(
            leads: leads,
            view: leadView,
            onViewChanged: onLeadViewChanged,
            onAddLead: onAddLead,
          ),
        'projects' => ProjectsPage(projects: projects),
        'customer_portal' => CustomerPortalPage(user: user),
        'technician_portal' => TechnicianPortalPage(user: user),
        'customers' => SimpleDirectoryPage(
            title: 'Customers',
            icon: Icons.people_alt_outlined,
            records: projects
                .map((project) => SimpleDirectoryRecord(
                      project.customerName,
                      project.phone,
                      '${project.city} - ${project.systemSize}',
                    ))
                .toList(),
          ),
        'master_inventory' => MasterInventoryPage(currentUser: user),
        'stock_requests' => StockRequestsPage(currentUser: user),
        'task_management' => TaskManagementPage(currentUser: user),
        'calendar' => CalendarPage(currentUser: user),
        'finance' || 'subsidies' || 'loans' => FinancePage(currentUser: user),
        'dealers' ||
        'distributors' ||
        'employees' ||
        'technicians' ||
        'channel_partners' =>
          DirectoryPage(currentUser: user),
        'communication_center' => CommunicationCenterPage(user: user),
        'notification_center' => const NotificationCenterPage(),
        'document_center' => const DocumentCenterPage(),
        'installations' => const InstallationsPage(),
        'approval_engine' => const ApprovalEnginePage(),
        'audit_log' => const AuditLogPage(),
        'settings' => const SettingsPage(),
        'ai_operations' => const AIOperationsPage(),
        'n8n_automation' => const N8nAutomationPage(),
        'knowledge_base' => const KnowledgeBasePage(),
        'franchise_management' => const FranchiseManagementPage(),
        'service_tickets' => const ServiceTicketsPage(),
        'procurement' => const ProcurementPage(),
        'hr_management' => const HrManagementPage(),
        'reports' || 'analytics' => ReportsPage(),
        _ => PlaceholderModulePage(module: AppData.modules[module]!),
      },
    );
  }
}
