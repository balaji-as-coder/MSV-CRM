import 'package:flutter/material.dart';
import '../models/models.dart';
import '../data/app_data.dart';
import '../widgets/ui_components.dart';

class DirectoryPage extends StatefulWidget {
  final AppUser currentUser;

  const DirectoryPage({super.key, required this.currentUser});

  @override
  State<DirectoryPage> createState() => _DirectoryPageState();
}

class _DirectoryPageState extends State<DirectoryPage>
    with SingleTickerProviderStateMixin {
  late TabController _tabController;

  @override
  void initState() {
    super.initState();
    _tabController = TabController(length: 5, vsync: this);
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
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              HeaderBlock(
                title: 'User Directories',
                icon: Icons.people_outline,
              ),
              ElevatedButton.icon(
                onPressed: () {},
                icon: const Icon(Icons.person_add, size: 18),
                label: const Text('Add User'),
                style: ElevatedButton.styleFrom(
                  backgroundColor: const Color(0xFF0EA5E9),
                  foregroundColor: Colors.white,
                ),
              ),
            ],
          ),
        ),
        TabBar(
          controller: _tabController,
          labelColor: const Color(0xFF0EA5E9),
          unselectedLabelColor: Colors.grey,
          indicatorColor: const Color(0xFF0EA5E9),
          isScrollable: true,
          tabs: const [
            Tab(text: 'Employees'),
            Tab(text: 'Dealers'),
            Tab(text: 'Distributors'),
            Tab(text: 'Technicians'),
            Tab(text: 'Channel Partners'),
          ],
        ),
        Expanded(
          child: TabBarView(
            controller: _tabController,
            children: [
              _buildEmployeesTab(),
              _buildDealersTab(),
              _buildDistributorsTab(),
              _buildTechniciansTab(),
              _buildChannelPartnersTab(),
            ],
          ),
        ),
      ],
    );
  }

  Widget _buildEmployeesTab() {
    return SingleChildScrollView(
      padding: const EdgeInsets.all(24),
      child: Card(
        elevation: 0,
        shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(12),
            side: BorderSide(color: Colors.grey[200]!)),
        child: DataTable(
          columns: const [
            DataColumn(label: Text('Employee')),
            DataColumn(label: Text('Department')),
            DataColumn(label: Text('Contact')),
            DataColumn(label: Text('Tasks')),
            DataColumn(label: Text('Status')),
          ],
          rows: AppData.employees.map((e) {
            return DataRow(cells: [
              DataCell(
                Row(
                  children: [
                    CircleAvatar(
                        backgroundColor: Colors.blue[100],
                        child: Text(e.name[0])),
                    const SizedBox(width: 8),
                    Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      mainAxisAlignment: MainAxisAlignment.center,
                      children: [
                        Text(e.name,
                            style:
                                const TextStyle(fontWeight: FontWeight.bold)),
                        Text(e.designation,
                            style: const TextStyle(
                                fontSize: 12, color: Colors.grey)),
                      ],
                    ),
                  ],
                ),
              ),
              DataCell(Text(e.department)),
              DataCell(Text(e.email)),
              DataCell(Text('${e.completedTasks}/${e.tasks}')),
              DataCell(Chip(
                  label: Text(e.status.toUpperCase(),
                      style: const TextStyle(fontSize: 10)))),
            ]);
          }).toList(),
        ),
      ),
    );
  }

  Widget _buildDealersTab() {
    return SingleChildScrollView(
      padding: const EdgeInsets.all(24),
      child: Card(
        elevation: 0,
        shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(12),
            side: BorderSide(color: Colors.grey[200]!)),
        child: DataTable(
          columns: const [
            DataColumn(label: Text('Dealer')),
            DataColumn(label: Text('Territory')),
            DataColumn(label: Text('Leads')),
            DataColumn(label: Text('Revenue')),
            DataColumn(label: Text('Rating')),
            DataColumn(label: Text('Status')),
          ],
          rows: AppData.dealers.map((d) {
            return DataRow(cells: [
              DataCell(
                Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    Text(d.name,
                        style: const TextStyle(fontWeight: FontWeight.bold)),
                    Text(d.contactPerson,
                        style:
                            const TextStyle(fontSize: 12, color: Colors.grey)),
                  ],
                ),
              ),
              DataCell(Text(d.territory)),
              DataCell(Text('${d.convertedLeads}/${d.totalLeads}')),
              DataCell(Text('₹${d.revenue}',
                  style: const TextStyle(fontWeight: FontWeight.bold))),
              DataCell(Text('⭐ ${d.rating}')),
              DataCell(Chip(
                  label: Text(d.status.toUpperCase(),
                      style: const TextStyle(fontSize: 10)))),
            ]);
          }).toList(),
        ),
      ),
    );
  }

  Widget _buildDistributorsTab() {
    return SingleChildScrollView(
      padding: const EdgeInsets.all(24),
      child: Card(
        elevation: 0,
        shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(12),
            side: BorderSide(color: Colors.grey[200]!)),
        child: DataTable(
          columns: const [
            DataColumn(label: Text('Distributor ID')),
            DataColumn(label: Text('Name')),
            DataColumn(label: Text('Region')),
            DataColumn(label: Text('Total Dealers')),
            DataColumn(label: Text('Revenue')),
            DataColumn(label: Text('Status')),
          ],
          rows: AppData.distributors.map((d) {
            return DataRow(cells: [
              DataCell(Text(d.id, style: const TextStyle(color: Colors.blue))),
              DataCell(
                Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    Text(d.name,
                        style: const TextStyle(fontWeight: FontWeight.bold)),
                    Text(d.contactPerson,
                        style:
                            const TextStyle(fontSize: 12, color: Colors.grey)),
                  ],
                ),
              ),
              DataCell(Text(d.territory)),
              DataCell(Text('${d.totalDealers}')),
              DataCell(Text('₹${d.revenue}',
                  style: const TextStyle(fontWeight: FontWeight.bold))),
              DataCell(Chip(
                  label: Text(d.status.toUpperCase(),
                      style: const TextStyle(fontSize: 10)))),
            ]);
          }).toList(),
        ),
      ),
    );
  }

  Widget _buildTechniciansTab() {
    return SingleChildScrollView(
      padding: const EdgeInsets.all(24),
      child: Card(
        elevation: 0,
        shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(12),
            side: BorderSide(color: Colors.grey[200]!)),
        child: DataTable(
          columns: const [
            DataColumn(label: Text('ID')),
            DataColumn(label: Text('Name')),
            DataColumn(label: Text('Phone')),
            DataColumn(label: Text('Skills')),
            DataColumn(label: Text('Projects')),
            DataColumn(label: Text('Rating')),
            DataColumn(label: Text('Status')),
          ],
          rows: AppData.technicians.map((t) {
            return DataRow(cells: [
              DataCell(Text(t.id, style: const TextStyle(color: Colors.blue))),
              DataCell(Text(t.name,
                  style: const TextStyle(fontWeight: FontWeight.bold))),
              DataCell(Text(t.phone)),
              DataCell(Text(t.skills.join(', '))),
              DataCell(Text('${t.completedProjects}')),
              DataCell(Text('⭐ ${t.rating}')),
              DataCell(Chip(
                  label: Text(t.status.toUpperCase(),
                      style: const TextStyle(fontSize: 10)))),
            ]);
          }).toList(),
        ),
      ),
    );
  }

  Widget _buildChannelPartnersTab() {
    return SingleChildScrollView(
      padding: const EdgeInsets.all(24),
      child: Card(
        elevation: 0,
        shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(12),
            side: BorderSide(color: Colors.grey[200]!)),
        child: DataTable(
          columns: const [
            DataColumn(label: Text('ID')),
            DataColumn(label: Text('Partner Name')),
            DataColumn(label: Text('Referrals')),
            DataColumn(label: Text('Converted')),
            DataColumn(label: Text('Commission')),
            DataColumn(label: Text('Status')),
          ],
          rows: AppData.channelPartners.map((c) {
            return DataRow(cells: [
              DataCell(Text(c.id, style: const TextStyle(color: Colors.blue))),
              DataCell(
                Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    Text(c.name,
                        style: const TextStyle(fontWeight: FontWeight.bold)),
                    Text(c.contactPerson,
                        style:
                            const TextStyle(fontSize: 12, color: Colors.grey)),
                  ],
                ),
              ),
              DataCell(Text('${c.referrals}')),
              DataCell(Text('${c.converted}')),
              DataCell(Text('₹${c.commissionEarned}',
                  style: const TextStyle(fontWeight: FontWeight.bold))),
              DataCell(Chip(
                  label: Text(c.status.toUpperCase(),
                      style: const TextStyle(fontSize: 10)))),
            ]);
          }).toList(),
        ),
      ),
    );
  }
}

class SimpleDirectoryRecord {
  final String name;
  final String subtitle;
  final String description;

  SimpleDirectoryRecord(this.name, this.subtitle, this.description);
}

class SimpleDirectoryPage extends StatelessWidget {
  final String title;
  final IconData icon;
  final List<SimpleDirectoryRecord> records;

  const SimpleDirectoryPage({
    super.key,
    required this.title,
    required this.icon,
    required this.records,
  });

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        HeaderBlock(title: title, icon: icon),
        const SizedBox(height: 24),
        Card(
          elevation: 0,
          shape: RoundedRectangleBorder(
              borderRadius: BorderRadius.circular(12),
              side: BorderSide(color: Colors.grey[200]!)),
          child: ListView.separated(
            shrinkWrap: true,
            physics: const NeverScrollableScrollPhysics(),
            itemCount: records.length,
            separatorBuilder: (context, index) => const Divider(height: 1),
            itemBuilder: (context, index) {
              final record = records[index];
              return ListTile(
                leading: CircleAvatar(
                  backgroundColor: const Color(0xFF0EA5E9),
                  child: Text(record.name[0],
                      style: const TextStyle(color: Colors.white)),
                ),
                title: Text(record.name,
                    style: const TextStyle(fontWeight: FontWeight.bold)),
                subtitle: Text(record.subtitle),
                trailing: Text(record.description,
                    style: const TextStyle(color: Colors.grey, fontSize: 12)),
              );
            },
          ),
        ),
      ],
    );
  }
}
