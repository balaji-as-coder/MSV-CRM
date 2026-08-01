import 'package:flutter/material.dart';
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
  int _currentStep = 2; // Dummy active step (0: Survey, 1: Design, 2: Material, 3: Install, 4: Commission)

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
                  title: '${widget.project.customerName} - ${widget.project.systemSize}',
                  subtitle: 'Project ID: ${widget.project.id} | Location: ${widget.project.city}',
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
            // Project execution timeline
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
                      Tab(text: 'Inventory / BOM'),
                      Tab(text: 'Photos & Docs'),
                    ],
                  ),
                  SizedBox(
                    height: 500,
                    child: TabBarView(
                      controller: _tabController,
                      children: [
                        _buildChecklistTab(),
                        const Center(child: Text('Bill of Materials (BOM) & Inventory Integration')),
                        _buildPhotosTab(),
                      ],
                    ),
                  )
                ],
              ),
            )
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
                child: isPast ? const Icon(Icons.check, size: 16, color: Colors.white) : Text('$index', style: const TextStyle(fontSize: 12, color: Colors.white)),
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

  Widget _buildChecklistTab() {
    return Padding(
      padding: const EdgeInsets.all(24.0),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Text('Material Dispatch Checklist', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 16)),
                const SizedBox(height: 16),
                CheckboxListTile(
                  title: const Text('Panels 5kW (10 units)'),
                  value: true,
                  onChanged: (v) {},
                ),
                CheckboxListTile(
                  title: const Text('Inverter 5kW (1 unit)'),
                  value: true,
                  onChanged: (v) {},
                ),
                CheckboxListTile(
                  title: const Text('Mounting Structure'),
                  value: false,
                  onChanged: (v) {},
                ),
                CheckboxListTile(
                  title: const Text('AC/DC Cables & Earthing Kit'),
                  value: false,
                  onChanged: (v) {},
                ),
              ],
            ),
          ),
          Expanded(
            child: Container(
              padding: const EdgeInsets.all(16),
              decoration: BoxDecoration(
                color: Colors.amber[50],
                borderRadius: BorderRadius.circular(8),
                border: Border.all(color: Colors.amber[200]!),
              ),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const Row(
                    children: [
                      Icon(Icons.warning_amber, color: Colors.amber),
                      SizedBox(width: 8),
                      Text('Action Required', style: TextStyle(fontWeight: FontWeight.bold, color: Colors.amber)),
                    ],
                  ),
                  const SizedBox(height: 8),
                  const Text('Mounting structure stock is currently low at central warehouse. Please initiate stock request to procurement.'),
                  const SizedBox(height: 16),
                  ElevatedButton(
                    onPressed: () {},
                    style: ElevatedButton.styleFrom(backgroundColor: Colors.amber),
                    child: const Text('Request Stock'),
                  )
                ],
              ),
            ),
          )
        ],
      ),
    );
  }

  Widget _buildPhotosTab() {
    return Padding(
      padding: const EdgeInsets.all(24.0),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          ElevatedButton.icon(
            onPressed: () {},
            icon: const Icon(Icons.upload_file),
            label: const Text('Upload Site Photos'),
          ),
          const SizedBox(height: 24),
          Wrap(
            spacing: 16,
            runSpacing: 16,
            children: [
              _buildPhotoMock('Roof Layout'),
              _buildPhotoMock('Shadow Analysis'),
              _buildPhotoMock('Meter Board'),
            ],
          )
        ],
      ),
    );
  }

  Widget _buildPhotoMock(String label) {
    return Container(
      width: 150,
      height: 150,
      decoration: BoxDecoration(
        color: Colors.grey[200],
        borderRadius: BorderRadius.circular(8),
        border: Border.all(color: Colors.grey[400]!),
      ),
      child: Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            const Icon(Icons.image, size: 40, color: Colors.grey),
            const SizedBox(height: 8),
            Text(label, style: const TextStyle(fontSize: 12), textAlign: TextAlign.center),
          ],
        ),
      ),
    );
  }
}
