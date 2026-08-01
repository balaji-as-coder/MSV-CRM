import 'package:flutter/material.dart';
import '../models/models.dart';
import '../data/app_data.dart';
import '../core/utils.dart';
import '../widgets/ui_components.dart';

class DashboardPage extends StatelessWidget {
  const DashboardPage({
    super.key,
    required this.user,
    required this.leads,
    required this.allLeads,
    required this.projects,
  });

  final AppUser user;
  final List<Lead> leads;
  final List<Lead> allLeads;
  final List<Project> projects;

  @override
  Widget build(BuildContext context) {
    final totalRevenue =
        projects.fold<int>(0, (sum, project) => sum + project.totalValue);
    final lowStock = AppData.inventory
        .where((item) => item.globalStock <= item.minStock)
        .length;
    final activeProjects =
        projects.where((project) => project.status == 'in-progress').length;

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        HeaderBlock(
          icon: Icons.dashboard_outlined,
          title: '${_greeting()}, ${user.name.split(' ').first}',
          subtitle:
              'Welcome to your ${AppData.roles[user.role]!.label} dashboard.',
        ),
        const SizedBox(height: 18),
        ResponsiveGrid(
          children: [
            MetricCard(
              label: 'Total Revenue',
              value: money(totalRevenue),
              icon: Icons.attach_money,
              color: const Color(0xFFF59E0B),
            ),
            MetricCard(
              label: 'Active Leads',
              value: '${leads.length}',
              icon: Icons.groups_outlined,
              color: const Color(0xFF0EA5E9),
            ),
            MetricCard(
              label: 'Total Projects',
              value: '${projects.length}',
              icon: Icons.folder_outlined,
              color: const Color(0xFF10B981),
            ),
            MetricCard(
              label: user.role == 'dealer'
                  ? 'My Installations'
                  : 'Low Stock Items',
              value: user.role == 'dealer' ? '$activeProjects' : '$lowStock',
              icon: user.role == 'dealer'
                  ? Icons.engineering_outlined
                  : Icons.warning_amber_outlined,
              color: const Color(0xFFEF4444),
            ),
          ],
        ),
        const SizedBox(height: 20),
        Wrap(
          spacing: 20,
          runSpacing: 20,
          children: [
            SizedBox(
              width: 560,
              child: Card(
                child: Padding(
                  padding: const EdgeInsets.all(18),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        'Pipeline Snapshot',
                        style: Theme.of(context).textTheme.titleMedium,
                      ),
                      const SizedBox(height: 14),
                      for (final status in AppData.leadStatuses)
                        ProgressRow(
                          label: status.label,
                          value: allLeads
                              .where((l) => l.status == status.id)
                              .length,
                          total: allLeads.length,
                          color: status.color,
                        ),
                    ],
                  ),
                ),
              ),
            ),
            SizedBox(
              width: 420,
              child: Card(
                child: Padding(
                  padding: const EdgeInsets.all(18),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        'Recent Activity',
                        style: Theme.of(context).textTheme.titleMedium,
                      ),
                      const SizedBox(height: 8),
                      for (final activity in AppData.activities)
                        ListTile(
                          contentPadding: EdgeInsets.zero,
                          leading: CircleAvatar(
                            backgroundColor: Theme.of(context)
                                .colorScheme
                                .primary
                                .withOpacity(0.1),
                            child: const Icon(Icons.history, size: 18),
                          ),
                          title: Text(activity.title),
                          subtitle: Text(activity.time),
                        ),
                    ],
                  ),
                ),
              ),
            ),
          ],
        ),
      ],
    );
  }

  String _greeting() {
    final hour = DateTime.now().hour;
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  }
}
