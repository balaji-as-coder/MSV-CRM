import 'package:flutter/material.dart';
import '../models/models.dart';
import '../data/app_data.dart';

class CustomerPortalPage extends StatelessWidget {
  const CustomerPortalPage({super.key, required this.user});

  final AppUser user;

  @override
  Widget build(BuildContext context) {
    final project = AppData.projects.first; // Mocking first project
    final warranty = AppData.warrantyRecord;
    final tickets = AppData.serviceTickets;
    final docs = AppData.documents;
    final activityLogs = AppData.activityLogs;

    return Scaffold(
      backgroundColor: const Color(0xFFF8FAFC),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(24),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Row(
            children: [
              CircleAvatar(
                  radius: 30,
                  backgroundColor: const Color(0xFF0EA5E9),
                  child: Text(user.name[0],
                      style:
                          const TextStyle(fontSize: 24, color: Colors.white))),
              const SizedBox(width: 16),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text('Welcome, ${user.name.split(' ')[0]}! ☀️',
                        style: const TextStyle(
                            fontSize: 24, fontWeight: FontWeight.bold)),
                    const Text('Your solar journey with Mirror Solar Vision',
                        style: TextStyle(color: Colors.grey)),
                  ],
                ),
              ),
              _buildMiniStat('System Size', project.systemSize),
              const SizedBox(width: 16),
              _buildMiniStat('Complete', '${project.progress}%'),
              const SizedBox(width: 16),
              _buildMiniStat('Location', project.city),
            ],
          ),
          const SizedBox(height: 32),
          _buildProjectStatusCard(project),
          const SizedBox(height: 24),
          Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Expanded(child: _buildLoanStatusCard()),
              const SizedBox(width: 24),
              Expanded(child: _buildSubsidyStatusCard()),
            ],
          ),
          const SizedBox(height: 24),
          Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Expanded(child: _buildWarrantyCard(warranty)),
              const SizedBox(width: 24),
              Expanded(child: _buildServiceRequestsCard(tickets)),
            ],
          ),
          const SizedBox(height: 24),
          Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Expanded(child: _buildDocumentsCard(docs)),
              const SizedBox(width: 24),
              Expanded(child: _buildActivityLogCard(activityLogs)),
            ],
          ),
        ],
      ),
      ),
    );
  }

  Widget _buildMiniStat(String label, String value) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
      decoration: BoxDecoration(
          color: Colors.white,
          borderRadius: BorderRadius.circular(8),
          border: Border.all(color: Colors.grey[200]!)),
      child: Column(
        children: [
          Text(value,
              style: const TextStyle(
                  fontWeight: FontWeight.bold,
                  fontSize: 18,
                  color: Color(0xFF0EA5E9))),
          Text(label, style: const TextStyle(fontSize: 12, color: Colors.grey)),
        ],
      ),
    );
  }

  Widget _buildProjectStatusCard(Project project) {
    return Card(
      elevation: 0,
      shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(12),
          side: BorderSide(color: Colors.grey[200]!)),
      child: Padding(
        padding: const EdgeInsets.all(24),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                const Text('📊 Project Status',
                    style:
                        TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
                Chip(
                    label: Text(project.status.toUpperCase(),
                        style: const TextStyle(fontSize: 10))),
              ],
            ),
            const SizedBox(height: 16),
            LinearProgressIndicator(
                value: project.progress / 100,
                backgroundColor: Colors.grey[200],
                color: const Color(0xFF0EA5E9),
                minHeight: 8),
            const SizedBox(height: 12),
            Text('Stage: ${project.status} — ${project.progress}% complete',
                style: const TextStyle(fontWeight: FontWeight.bold)),
            const SizedBox(height: 24),
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: project.milestones
                  .map((m) => _buildMilestoneStep(
                      m,
                      project.milestones.indexOf(m) <
                          (project.progress / 100 * project.milestones.length)
                              .floor()))
                  .toList(),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildMilestoneStep(String label, bool isDone) {
    return Column(
      children: [
        CircleAvatar(
          radius: 12,
          backgroundColor: isDone ? const Color(0xFF10B981) : Colors.grey[300],
          child: Icon(Icons.check,
              size: 14, color: isDone ? Colors.white : Colors.transparent),
        ),
        const SizedBox(height: 8),
        Text(label,
            style: TextStyle(
                fontSize: 12, color: isDone ? Colors.black : Colors.grey)),
      ],
    );
  }

  Widget _buildLoanStatusCard() {
    return Card(
      elevation: 0,
      shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(12),
          side: BorderSide(color: Colors.grey[200]!)),
      child: Padding(
        padding: const EdgeInsets.all(24),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            const Text('🏦 Loan Status',
                style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
            const SizedBox(height: 16),
            _buildInfoRow('Bank', 'State Bank of India'),
            _buildInfoRow('Loan Amount', '₹1,80,000'),
            _buildInfoRow('EMI', '₹3,200/month'),
            _buildInfoRow('Status', 'Sanctioned', isBadge: true),
          ],
        ),
      ),
    );
  }

  Widget _buildSubsidyStatusCard() {
    return Card(
      elevation: 0,
      shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(12),
          side: BorderSide(color: Colors.grey[200]!)),
      child: Padding(
        padding: const EdgeInsets.all(24),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            const Text('💰 Subsidy Status',
                style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
            const SizedBox(height: 16),
            _buildInfoRow('Scheme', 'PM Surya Ghar'),
            _buildInfoRow('Central Subsidy', '₹78,000'),
            _buildInfoRow('Total Expected', '₹88,000'),
            _buildInfoRow('Status', 'Application Pending',
                isBadge: true, badgeColor: Colors.orange),
          ],
        ),
      ),
    );
  }

  Widget _buildWarrantyCard(WarrantyRecord warranty) {
    return Card(
      elevation: 0,
      shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(12),
          side: BorderSide(color: Colors.grey[200]!)),
      child: Padding(
        padding: const EdgeInsets.all(24),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            const Text('🛡️ Warranty',
                style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
            const SizedBox(height: 16),
            _buildWarrantyItem(
                '☀️',
                'Solar Panels',
                '${warranty.panelWarranty} performance',
                'Expires: ${warranty.panelExpiry}'),
            _buildWarrantyItem(
                '⚡',
                'Inverter',
                '${warranty.inverterWarranty} product',
                'Expires: ${warranty.inverterExpiry}'),
            _buildWarrantyItem(
                '🔧',
                'Workmanship',
                '${warranty.workmanshipWarranty} installation',
                'Expires: ${warranty.workmanshipExpiry}'),
          ],
        ),
      ),
    );
  }

  Widget _buildWarrantyItem(
      String icon, String title, String desc, String expiry) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 12),
      child: Row(
        children: [
          Text(icon, style: const TextStyle(fontSize: 24)),
          const SizedBox(width: 12),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(title,
                    style: const TextStyle(fontWeight: FontWeight.bold)),
                Text(desc, style: const TextStyle(fontSize: 12)),
                Text(expiry,
                    style: const TextStyle(fontSize: 10, color: Colors.grey)),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildServiceRequestsCard(List<ServiceTicket> tickets) {
    return Card(
      elevation: 0,
      shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(12),
          side: BorderSide(color: Colors.grey[200]!)),
      child: Padding(
        padding: const EdgeInsets.all(24),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                const Text('🔧 Service Requests',
                    style:
                        TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
                TextButton(onPressed: () {}, child: const Text('+ New')),
              ],
            ),
            const SizedBox(height: 16),
            ...tickets.map((t) => ListTile(
                  contentPadding: EdgeInsets.zero,
                  title: Text(t.issue),
                  subtitle: Text(t.createdAt),
                  trailing: Chip(
                      label: Text(t.status.toUpperCase(),
                          style: const TextStyle(fontSize: 10))),
                )),
          ],
        ),
      ),
    );
  }

  Widget _buildDocumentsCard(List<AppDocument> docs) {
    return Card(
      elevation: 0,
      shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(12),
          side: BorderSide(color: Colors.grey[200]!)),
      child: Padding(
        padding: const EdgeInsets.all(24),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            const Text('📁 My Documents',
                style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
            const SizedBox(height: 16),
            ...docs.map((d) => ListTile(
                  contentPadding: EdgeInsets.zero,
                  leading: Text(d.previewType == 'pdf' ? '📄' : '🖼️',
                      style: const TextStyle(fontSize: 24)),
                  title: Text(d.filename,
                      style: const TextStyle(
                          fontWeight: FontWeight.bold, fontSize: 14)),
                  subtitle: Text('${d.type} • ${d.size}'),
                  trailing: IconButton(
                      icon: const Icon(Icons.download, size: 18),
                      onPressed: () {}),
                )),
          ],
        ),
      ),
    );
  }

  Widget _buildActivityLogCard(List<ActivityLog> logs) {
    return Card(
      elevation: 0,
      shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(12),
          side: BorderSide(color: Colors.grey[200]!)),
      child: Padding(
        padding: const EdgeInsets.all(24),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            const Text('📅 Recent Activity',
                style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
            const SizedBox(height: 16),
            ...logs.map((l) => Padding(
                  padding: const EdgeInsets.only(bottom: 12),
                  child: Row(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      const Icon(Icons.circle, size: 10, color: Colors.grey),
                      const SizedBox(width: 12),
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(l.action,
                                style: const TextStyle(
                                    fontWeight: FontWeight.bold, fontSize: 13)),
                            Text(l.details,
                                style: const TextStyle(
                                    fontSize: 12, color: Colors.grey)),
                            Text(l.timestamp,
                                style: const TextStyle(
                                    fontSize: 10, color: Colors.grey)),
                          ],
                        ),
                      ),
                    ],
                  ),
                )),
          ],
        ),
      ),
    );
  }

  Widget _buildInfoRow(String label, String value,
      {bool isBadge = false, Color badgeColor = Colors.green}) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 8),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Text(label, style: const TextStyle(color: Colors.grey)),
          isBadge
              ? Chip(
                  label: Text(value.toUpperCase(),
                      style:
                          const TextStyle(fontSize: 10, color: Colors.white)),
                  backgroundColor: badgeColor)
              : Text(value,
                  style: const TextStyle(fontWeight: FontWeight.bold)),
        ],
      ),
    );
  }
}

class TechnicianPortalPage extends StatefulWidget {
  const TechnicianPortalPage({super.key, required this.user});

  final AppUser user;

  @override
  State<TechnicianPortalPage> createState() => _TechnicianPortalPageState();
}

class _TechnicianPortalPageState extends State<TechnicianPortalPage>
    with SingleTickerProviderStateMixin {
  late TabController _tabController;

  @override
  void initState() {
    super.initState();
    _tabController = TabController(length: 3, vsync: this);
  }

  @override
  void dispose() {
    _tabController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Padding(
          padding: const EdgeInsets.all(24),
          child: Row(
            children: [
              CircleAvatar(
                  radius: 30,
                  backgroundColor: Colors.teal,
                  child: Text(widget.user.name[0],
                      style:
                          const TextStyle(fontSize: 24, color: Colors.white))),
              const SizedBox(width: 16),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text('Welcome, ${widget.user.name.split(' ')[0]}! 🔧',
                        style: const TextStyle(
                            fontSize: 24, fontWeight: FontWeight.bold)),
                    const Text('Technician Dashboard',
                        style: TextStyle(color: Colors.grey)),
                  ],
                ),
              ),
              _buildMiniStat('Completed', '85'),
              const SizedBox(width: 16),
              _buildMiniStat('Assigned', '${AppData.projects.length}'),
              const SizedBox(width: 16),
              _buildMiniStat('Rating', '4.9⭐'),
            ],
          ),
        ),
        TabBar(
          controller: _tabController,
          labelColor: Colors.teal,
          unselectedLabelColor: Colors.grey,
          indicatorColor: Colors.teal,
          tabs: const [
            Tab(text: '📋 Work Orders'),
            Tab(text: '📍 GPS Check-in'),
            Tab(text: '📦 Material Log'),
          ],
        ),
        Expanded(
          child: TabBarView(
            controller: _tabController,
            children: [
              _buildWorkOrdersTab(),
              _buildGPSCheckinTab(),
              _buildMaterialLogTab(),
            ],
          ),
        ),
      ],
    );
  }

  Widget _buildMiniStat(String label, String value) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
      decoration: BoxDecoration(
          color: Colors.white,
          borderRadius: BorderRadius.circular(8),
          border: Border.all(color: Colors.grey[200]!)),
      child: Column(
        children: [
          Text(value,
              style: const TextStyle(
                  fontWeight: FontWeight.bold,
                  fontSize: 18,
                  color: Colors.teal)),
          Text(label, style: const TextStyle(fontSize: 12, color: Colors.grey)),
        ],
      ),
    );
  }

  Widget _buildWorkOrdersTab() {
    return ListView.builder(
      padding: const EdgeInsets.all(24),
      itemCount: AppData.projects.length,
      itemBuilder: (context, index) {
        final project = AppData.projects[index];
        return Card(
          elevation: 0,
          margin: const EdgeInsets.only(bottom: 16),
          shape: RoundedRectangleBorder(
              borderRadius: BorderRadius.circular(12),
              side: BorderSide(color: Colors.grey[200]!)),
          child: Padding(
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(project.customerName,
                            style: const TextStyle(
                                fontSize: 18, fontWeight: FontWeight.bold)),
                        Text(project.id,
                            style: const TextStyle(
                                color: Colors.grey, fontFamily: 'monospace')),
                      ],
                    ),
                    Chip(
                        label: Text(project.status.toUpperCase(),
                            style: const TextStyle(fontSize: 10))),
                  ],
                ),
                const SizedBox(height: 16),
                Row(
                  children: [
                    const Icon(Icons.location_on_outlined,
                        size: 16, color: Colors.grey),
                    const SizedBox(width: 8),
                    Text(project.city),
                    const SizedBox(width: 24),
                    const Icon(Icons.bolt_outlined,
                        size: 16, color: Colors.grey),
                    const SizedBox(width: 8),
                    Text(project.systemSize),
                    const SizedBox(width: 24),
                    const Icon(Icons.phone_outlined,
                        size: 16, color: Colors.grey),
                    const SizedBox(width: 8),
                    Text(project.phone),
                  ],
                ),
                const SizedBox(height: 16),
                Row(
                  children: [
                    ElevatedButton(
                        onPressed: () {},
                        child: const Text('Update Installation')),
                    const SizedBox(width: 12),
                    OutlinedButton.icon(
                        onPressed: () {},
                        icon: const Icon(Icons.camera_alt_outlined),
                        label: const Text('Upload Photos')),
                  ],
                ),
                const SizedBox(height: 16),
                const Text('Milestones',
                    style: TextStyle(fontWeight: FontWeight.bold)),
                const SizedBox(height: 8),
                Wrap(
                  spacing: 12,
                  runSpacing: 8,
                  children: project.milestones
                      .map((m) => Row(
                            mainAxisSize: MainAxisSize.min,
                            children: [
                              Checkbox(
                                  value: project.milestones.indexOf(m) <
                                      (project.progress /
                                              100 *
                                              project.milestones.length)
                                          .floor(),
                                  onChanged: (v) {}),
                              Text(m, style: const TextStyle(fontSize: 12)),
                            ],
                          ))
                      .toList(),
                ),
              ],
            ),
          ),
        );
      },
    );
  }

  Widget _buildGPSCheckinTab() {
    return Center(
      child: Card(
        elevation: 0,
        shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(12),
            side: BorderSide(color: Colors.grey[200]!)),
        child: Container(
          width: 500,
          padding: const EdgeInsets.all(32),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              const Text('📍 GPS Check-in',
                  style: TextStyle(fontSize: 20, fontWeight: FontWeight.bold)),
              const SizedBox(height: 8),
              const Text(
                  'Record your current location for the selected project.',
                  style: TextStyle(color: Colors.grey)),
              const SizedBox(height: 24),
              const Text('Check-in Type',
                  style: TextStyle(fontWeight: FontWeight.bold)),
              const SizedBox(height: 8),
              DropdownButtonFormField<String>(
                decoration: const InputDecoration(border: OutlineInputBorder()),
                items: [
                  'Site Arrival',
                  'Work Started',
                  'Break',
                  'Work Completed',
                  'Site Departure'
                ]
                    .map((e) => DropdownMenuItem(value: e, child: Text(e)))
                    .toList(),
                onChanged: (v) {},
                value: 'Site Arrival',
              ),
              const SizedBox(height: 16),
              const Text('Notes (optional)',
                  style: TextStyle(fontWeight: FontWeight.bold)),
              const SizedBox(height: 8),
              const TextField(
                decoration: InputDecoration(
                    border: OutlineInputBorder(),
                    hintText: 'Any notes about your visit...'),
                maxLines: 3,
              ),
              const SizedBox(height: 24),
              ElevatedButton.icon(
                onPressed: () {},
                icon: const Icon(Icons.location_on),
                label: const Text('Check In Now'),
                style:
                    ElevatedButton.styleFrom(padding: const EdgeInsets.all(16)),
              ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildMaterialLogTab() {
    return Center(
      child: Card(
        elevation: 0,
        shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(12),
            side: BorderSide(color: Colors.grey[200]!)),
        child: Container(
          width: 700,
          padding: const EdgeInsets.all(32),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              const Text('📦 Material Used',
                  style: TextStyle(fontSize: 20, fontWeight: FontWeight.bold)),
              const SizedBox(height: 24),
              DataTable(
                columns: const [
                  DataColumn(label: Text('Material')),
                  DataColumn(label: Text('Allocated')),
                  DataColumn(label: Text('Used')),
                  DataColumn(label: Text('Remaining')),
                ],
                rows: const [
                  DataRow(cells: [
                    DataCell(Text('Solar Panels (440W)')),
                    DataCell(Text('12 pcs')),
                    DataCell(Text('12')),
                    DataCell(Text('0 pcs'))
                  ]),
                  DataRow(cells: [
                    DataCell(Text('Inverter')),
                    DataCell(Text('1 pcs')),
                    DataCell(Text('1')),
                    DataCell(Text('0 pcs'))
                  ]),
                  DataRow(cells: [
                    DataCell(Text('DC Cable 4mm²')),
                    DataCell(Text('48 mtrs')),
                    DataCell(Text('45')),
                    DataCell(Text('3 mtrs'))
                  ]),
                ],
              ),
              const SizedBox(height: 24),
              ElevatedButton(
                onPressed: () {},
                style:
                    ElevatedButton.styleFrom(padding: const EdgeInsets.all(16)),
                child: const Text('Submit Material Record'),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
