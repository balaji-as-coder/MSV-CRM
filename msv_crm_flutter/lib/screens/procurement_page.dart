import 'package:flutter/material.dart';
import '../widgets/ui_components.dart';

// Dummy data for Procurement
final List<Map<String, dynamic>> dummyVendors = [
  {'id': 'V-001', 'name': 'Waaree Energies Ltd', 'category': 'Panels', 'rating': 4.8, 'status': 'Approved'},
  {'id': 'V-002', 'name': 'Growatt India', 'category': 'Inverters', 'rating': 4.5, 'status': 'Approved'},
  {'id': 'V-003', 'name': 'Havells Cables', 'category': 'Cables & Wires', 'rating': 4.9, 'status': 'Approved'},
];

final List<Map<String, dynamic>> dummyPOs = [
  {'id': 'PO-2024-882', 'vendor': 'Waaree Energies Ltd', 'date': '2024-08-10', 'amount': 1500000.0, 'status': 'Dispatched'},
  {'id': 'PO-2024-883', 'vendor': 'Growatt India', 'date': '2024-08-11', 'amount': 450000.0, 'status': 'Pending Approval'},
];

final List<Map<String, dynamic>> dummyGRNs = [
  {'id': 'GRN-2024-112', 'poId': 'PO-2024-880', 'date': '2024-08-09', 'receivedBy': 'Warehouse A', 'status': 'Quality Check'},
];

class ProcurementPage extends StatefulWidget {
  const ProcurementPage({super.key});

  @override
  State<ProcurementPage> createState() => _ProcurementPageState();
}

class _ProcurementPageState extends State<ProcurementPage> with SingleTickerProviderStateMixin {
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
            icon: Icons.local_shipping_outlined,
            title: 'Procurement & Supply Chain',
            subtitle: 'Manage Vendors, Purchase Orders, and Material Receipts.',
            actions: [
              ElevatedButton.icon(
                onPressed: () {},
                icon: const Icon(Icons.add_shopping_cart),
                label: const Text('Create PO'),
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
            Tab(text: 'Purchase Orders (PO)'),
            Tab(text: 'Goods Receipt Notes (GRN)'),
            Tab(text: 'Vendor Management'),
          ],
        ),
        Expanded(
          child: TabBarView(
            controller: _tabController,
            children: [
              _buildPOTab(),
              _buildGRNTab(),
              _buildVendorTab(),
            ],
          ),
        ),
      ],
    );
  }

  Widget _buildPOTab() {
    return SingleChildScrollView(
      padding: const EdgeInsets.all(24),
      child: Card(
        clipBehavior: Clip.antiAlias,
        child: DataTable(
          headingRowColor: WidgetStateProperty.all(Theme.of(context).colorScheme.surfaceContainerHighest),
          columns: const [
            DataColumn(label: Text('PO Number')),
            DataColumn(label: Text('Vendor')),
            DataColumn(label: Text('Date')),
            DataColumn(label: Text('Amount')),
            DataColumn(label: Text('Status')),
          ],
          rows: dummyPOs.map((po) {
            return DataRow(cells: [
              DataCell(Text(po['id'], style: const TextStyle(fontWeight: FontWeight.bold))),
              DataCell(Text(po['vendor'])),
              DataCell(Text(po['date'])),
              DataCell(Text('₹${(po['amount'] / 100000).toStringAsFixed(2)}L')),
              DataCell(StatusChip(status: po['status'])),
            ]);
          }).toList(),
        ),
      ),
    );
  }

  Widget _buildGRNTab() {
    return SingleChildScrollView(
      padding: const EdgeInsets.all(24),
      child: Card(
        clipBehavior: Clip.antiAlias,
        child: DataTable(
          headingRowColor: WidgetStateProperty.all(Theme.of(context).colorScheme.surfaceContainerHighest),
          columns: const [
            DataColumn(label: Text('GRN Number')),
            DataColumn(label: Text('Linked PO')),
            DataColumn(label: Text('Date')),
            DataColumn(label: Text('Received Location')),
            DataColumn(label: Text('Status')),
          ],
          rows: dummyGRNs.map((grn) {
            return DataRow(cells: [
              DataCell(Text(grn['id'], style: const TextStyle(fontWeight: FontWeight.bold))),
              DataCell(Text(grn['poId'])),
              DataCell(Text(grn['date'])),
              DataCell(Text(grn['receivedBy'])),
              DataCell(StatusChip(status: grn['status'])),
            ]);
          }).toList(),
        ),
      ),
    );
  }

  Widget _buildVendorTab() {
    return SingleChildScrollView(
      padding: const EdgeInsets.all(24),
      child: Card(
        clipBehavior: Clip.antiAlias,
        child: DataTable(
          headingRowColor: WidgetStateProperty.all(Theme.of(context).colorScheme.surfaceContainerHighest),
          columns: const [
            DataColumn(label: Text('Vendor ID')),
            DataColumn(label: Text('Company Name')),
            DataColumn(label: Text('Category')),
            DataColumn(label: Text('Rating')),
            DataColumn(label: Text('Status')),
          ],
          rows: dummyVendors.map((vendor) {
            return DataRow(cells: [
              DataCell(Text(vendor['id'], style: const TextStyle(color: Colors.grey, fontSize: 12))),
              DataCell(Text(vendor['name'], style: const TextStyle(fontWeight: FontWeight.bold))),
              DataCell(Text(vendor['category'])),
              DataCell(Row(
                children: [
                  const Icon(Icons.star, color: Colors.amber, size: 16),
                  const SizedBox(width: 4),
                  Text('${vendor['rating']}'),
                ],
              )),
              DataCell(StatusChip(status: vendor['status'])),
            ]);
          }).toList(),
        ),
      ),
    );
  }
}
