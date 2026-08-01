import 'package:flutter/material.dart';
import '../models/models.dart';
import '../core/utils.dart';
import '../widgets/ui_components.dart';
import 'project_details_page.dart';

class ProjectsPage extends StatelessWidget {
  const ProjectsPage({super.key, required this.projects});

  final List<Project> projects;

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        HeaderBlock(
          icon: Icons.folder_outlined,
          title: 'Projects',
          subtitle:
              'Installation pipeline, milestones, assigned teams, and project value.',
        ),
        const SizedBox(height: 18),
        for (final project in projects)
          InkWell(
            onTap: () {
              Navigator.push(
                context,
                MaterialPageRoute(
                  builder: (_) => ProjectDetailsPage(project: project),
                ),
              );
            },
            child: Card(
            margin: const EdgeInsets.only(bottom: 12),
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    children: [
                      Expanded(
                        child: Text(
                          project.customerName,
                          style: Theme.of(context).textTheme.titleMedium,
                        ),
                      ),
                      StatusChip(
                        label: project.status,
                        color: statusColor(project.status),
                      ),
                    ],
                  ),
                  const SizedBox(height: 8),
                  Text(
                      '${project.id} - ${project.city} - ${project.systemSize}'),
                  const SizedBox(height: 12),
                  LinearProgressIndicator(value: project.progress / 100),
                  const SizedBox(height: 8),
                  Wrap(
                    spacing: 8,
                    runSpacing: 8,
                    children: [
                      InfoChip(
                          icon: Icons.phone_outlined, label: project.phone),
                      InfoChip(
                          icon: Icons.attach_money,
                          label: money(project.totalValue)),
                      InfoChip(
                          icon: Icons.calendar_month_outlined,
                          label: project.startDate),
                    ],
                  ),
                ],
              ),
            ),
          ),
          ),
      ],
    );
  }
}
