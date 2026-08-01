const fs = require('fs');

const content = import 'package:flutter/material.dart';
import '../models/models.dart';
import '../widgets/ui_components.dart';

class ProjectDetailsPage extends StatefulWidget {
  final Project project;
  const ProjectDetailsPage({super.key, required this.project});

  @override
  State<ProjectDetailsPage> createState() => _ProjectDetailsPageState();
}

class _ProjectDetailsPageState extends State<ProjectDetailsPage>
    with SingleTickerProviderStateMixin {
  late TabController _tabController;
  int _currentStep = 2;

  @override
  void initState() {
    super.initState();
    _tabController = TabController(length: 3, vsync: this);
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFFF8FAFC),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(24),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                IconButton(
                  icon: const Icon(Icons.arrow_back),
                  onPressed: () => Navigator.of(context).pop(),
                ),
                const SizedBox(width: 8),
                HeaderBlock(
                  icon: Icons.precision_manufacturing_outlined,
                  title: '\\\ - \\\',
                  subtitle: 'Project ID: \\\ | Location: \\\',
                  actions: [
                    StatusChip(
                      label: widget.project.status,
                      color: const Color(0xFF3B82F6),
                    ),
                    ElevatedButton.icon(
                      onPressed: () {},
                      icon: const Icon(Icons.print_outlined),
                      label: const Text('Generate Report'),
                    ),
                  ],
                ),
              ],
            ),
            const SizedBox(height: 24),
            Card(
              child: Padding(
                padding: const EdgeInsets.all(24.0),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text('Project Execution Timeline', style: Theme.of(context).textTheme.titleLarge),
                    const SizedBox(height: 16),
                    Row(
                      children: [
                        _buildStep(0, 'Site Survey', 'Done'),
                        _buildStep(1, 'Design & Approvals', 'Done'),
                        _buildStep(2, 'Material Dispatch', 'In Progress'),
                        _buildStep(3, 'Installation', 'Pending'),
                        _buildStep(4, 'Commissioning', 'Pending'),
                      ],
                    ),
                  ],
                ),
              ),
            ),
            const SizedBox(height: 24),
            Card(
              child: Column(
                children: [
                  TabBar(
                    controller: _tabController,
                    tabs: const [
                      Tab(text: 'Tasks & Checklist'),
                      Tab(text: 'Inventory/BOM'),
                      Tab(text: 'Photos & Docs'),
                    ],
                  ),
                  SizedBox(
                    height: 500,
                    child: TabBarView(
                      controller: _tabController,
                      children: [
                        const Center(child: Text('Tasks View')),
                        const Center(child: Text('BOM View')),
                        const Center(child: Text('Photos View')),
                      ],
                    ),
                  )
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildStep(int index, String title, String status) {
    bool isActive = index == _currentStep;
    bool isPast = index < _currentStep;
    return Expanded(
      child: Row(
        children: [
          Column(
            children: [
              CircleAvatar(
                radius: 15,
                backgroundColor: isPast ? Colors.green : (isActive ? Colors.blue : Colors.grey[300]),
                child: isPast ? const Icon(Icons.check, size: 16, color: Colors.white) : Text('\\\', style: const TextStyle(fontSize: 12, color: Colors.white)),
              ),
              const SizedBox(height: 8),
              Text(title, style: TextStyle(fontWeight: isActive ? FontWeight.bold : FontWeight.normal, fontSize: 12)),
              Text(status, style: TextStyle(color: isPast ? Colors.green : Colors.grey, fontSize: 10)),
            ],
          ),
          if (index < 4) Expanded(child: Divider(color: isPast ? Colors.green : Colors.grey[300], thickness: 2)),
        ],
      ),
    );
  }
}
\;

fs.writeFileSync('lib/screens/project_details_page.dart', content);
console.log('Fixed completely');
