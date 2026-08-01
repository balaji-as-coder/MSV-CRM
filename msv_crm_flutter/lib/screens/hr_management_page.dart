import 'package:flutter/material.dart';
import '../widgets/ui_components.dart';

final List<Map<String, dynamic>> dummyEmployees = [
  {'id': 'EMP-101', 'name': 'Arjun Reddy', 'role': 'Sales Executive', 'department': 'Sales', 'status': 'Active'},
  {'id': 'EMP-102', 'name': 'Sneha P', 'role': 'Support Engineer', 'department': 'Service', 'status': 'Active'},
  {'id': 'EMP-103', 'name': 'Vikram S', 'role': 'Installation Tech', 'department': 'Operations', 'status': 'On Leave'},
];

final List<Map<String, dynamic>> dummyAttendance = [
  {'date': '2024-08-14', 'present': 45, 'absent': 2, 'onLeave': 3},
  {'date': '2024-08-13', 'present': 48, 'absent': 0, 'onLeave': 2},
];

class HrManagementPage extends StatefulWidget {
  const HrManagementPage({super.key});

  @override
  State<HrManagementPage> createState() => _HrManagementPageState();
}

class _HrManagementPageState extends State<HrManagementPage> with SingleTickerProviderStateMixin {
  late TabController _tabController;

  @override
  void initState() {
    super.initState();
    _tabController = TabController(length: 3, vsync: this);
  }

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Padding(
          padding: const EdgeInsets.all(24),
          child: HeaderBlock(
            icon: Icons.badge_outlined,
            title: 'HR & Workforce Management',
            subtitle: 'Manage Employees, Attendance, and Payroll.',
            actions: [
              ElevatedButton.icon(
                onPressed: () {},
                icon: const Icon(Icons.person_add_alt_1),
                label: const Text('Add Employee'),
              ),
            ],
          ),
        ),
        TabBar(
          controller: _tabController,
          labelColor: const Color(0xFF0EA5E9),
          unselectedLabelColor: Colors.grey,
          indicatorColor: const Color(0xFF0EA5E9),
          tabs: const [
            Tab(text: 'Employee Directory'),
            Tab(text: 'Attendance & Leaves'),
            Tab(text: 'Payroll Overview'),
          ],
        ),
        Expanded(
          child: TabBarView(
            controller: _tabController,
            children: [
              _buildDirectoryTab(),
              _buildAttendanceTab(),
              _buildPayrollTab(),
            ],
          ),
        ),
      ],
    );
  }

  Widget _buildDirectoryTab() {
    return SingleChildScrollView(
      padding: const EdgeInsets.all(24),
      child: Card(
        clipBehavior: Clip.antiAlias,
        child: DataTable(
          headingRowColor: WidgetStateProperty.all(Theme.of(context).colorScheme.surfaceContainerHighest),
          columns: const [
            DataColumn(label: Text('Employee ID')),
            DataColumn(label: Text('Name')),
            DataColumn(label: Text('Role')),
            DataColumn(label: Text('Department')),
            DataColumn(label: Text('Status')),
          ],
          rows: dummyEmployees.map((emp) {
            return DataRow(cells: [
              DataCell(Text(emp['id'], style: const TextStyle(color: Colors.grey, fontSize: 12))),
              DataCell(
                Row(
                  children: [
                    CircleAvatar(
                      radius: 12,
                      backgroundColor: Colors.blue[100],
                      child: Text(emp['name'][0], style: const TextStyle(fontSize: 10, color: Colors.blue)),
                    ),
                    const SizedBox(width: 8),
                    Text(emp['name'], style: const TextStyle(fontWeight: FontWeight.bold)),
                  ],
                ),
              ),
              DataCell(Text(emp['role'])),
              DataCell(Text(emp['department'])),
              DataCell(StatusChip(status: emp['status'])),
            ]);
          }).toList(),
        ),
      ),
    );
  }

  Widget _buildAttendanceTab() {
    return SingleChildScrollView(
      padding: const EdgeInsets.all(24),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Expanded(
                child: MetricCard(
                  title: 'Today Present',
                  value: '45',
                  icon: Icons.check_circle_outline,
                  color: Colors.green,
                ),
              ),
              const SizedBox(width: 16),
              Expanded(
                child: MetricCard(
                  title: 'On Leave',
                  value: '3',
                  icon: Icons.flight_takeoff,
                  color: Colors.orange,
                ),
              ),
            ],
          ),
          const SizedBox(height: 24),
          Card(
            clipBehavior: Clip.antiAlias,
            child: DataTable(
              headingRowColor: WidgetStateProperty.all(Theme.of(context).colorScheme.surfaceContainerHighest),
              columns: const [
                DataColumn(label: Text('Date')),
                DataColumn(label: Text('Present')),
                DataColumn(label: Text('Absent')),
                DataColumn(label: Text('On Leave')),
              ],
              rows: dummyAttendance.map((record) {
                return DataRow(cells: [
                  DataCell(Text(record['date'], style: const TextStyle(fontWeight: FontWeight.bold))),
                  DataCell(Text('${record['present']}', style: const TextStyle(color: Colors.green))),
                  DataCell(Text('${record['absent']}', style: const TextStyle(color: Colors.red))),
                  DataCell(Text('${record['onLeave']}', style: const TextStyle(color: Colors.orange))),
                ]);
              }).toList(),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildPayrollTab() {
    return Center(
      child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          const Icon(Icons.account_balance, size: 64, color: Colors.grey),
          const SizedBox(height: 16),
          Text('Payroll Processing', style: Theme.of(context).textTheme.headlineSmall),
          const SizedBox(height: 8),
          const Text('Run payroll for August 2024. Next payout date: 1st Sep.', style: TextStyle(color: Colors.grey)),
          const SizedBox(height: 24),
          ElevatedButton.icon(
            onPressed: () {},
            icon: const Icon(Icons.play_arrow),
            label: const Text('Run Payroll Calculation'),
          ),
        ],
      ),
    );
  }
}
