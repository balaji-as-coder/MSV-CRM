import 'package:flutter/material.dart';
import '../models/models.dart';
import '../widgets/ui_components.dart';

// Dummy data for Franchise Partners
final List<FranchisePartner> dummyPartners = [
  FranchisePartner(
    id: 'STATE-01',
    name: 'Andhra Pradesh HQ',
    type: 'State',
    contactPerson: 'Srinivas Rao',
    phone: '9876543210',
    email: 'ap@msv.com',
    territory: 'Andhra Pradesh',
    status: 'Active',
    parentId: null,
    teamSize: 45,
    installations: 1200,
    revenue: 55000000.0,
    joinedAt: '2022-01-15',
  ),
  FranchisePartner(
    id: 'DIST-01',
    name: 'Vizag Operations',
    type: 'District',
    contactPerson: 'Ramesh V',
    phone: '9876543211',
    email: 'vizag@msv.com',
    territory: 'Visakhapatnam',
    status: 'Active',
    parentId: 'STATE-01',
    teamSize: 12,
    installations: 300,
    revenue: 12000000.0,
    joinedAt: '2022-03-10',
  ),
  FranchisePartner(
    id: 'CITY-01',
    name: 'Gajuwaka Solar Partners',
    type: 'City',
    contactPerson: 'Kiran K',
    phone: '9876543212',
    email: 'gajuwaka@msv.com',
    territory: 'Gajuwaka',
    status: 'Active',
    parentId: 'DIST-01',
    teamSize: 5,
    installations: 80,
    revenue: 3500000.0,
    joinedAt: '2023-05-22',
  ),
  FranchisePartner(
    id: 'DLR-01',
    name: 'Sunshine Electricals',
    type: 'Dealer',
    contactPerson: 'Prakash M',
    phone: '9876543213',
    email: 'sunshine@msv.com',
    territory: 'Gajuwaka West',
    status: 'Active',
    parentId: 'CITY-01',
    teamSize: 2,
    installations: 15,
    revenue: 800000.0,
    joinedAt: '2024-01-05',
  ),
];

class FranchiseManagementPage extends StatefulWidget {
  const FranchiseManagementPage({super.key});

  @override
  State<FranchiseManagementPage> createState() =>
      _FranchiseManagementPageState();
}

class _FranchiseManagementPageState extends State<FranchiseManagementPage> {
  String _searchQuery = '';

  @override
  Widget build(BuildContext context) {
    final filteredPartners = dummyPartners
        .where((p) =>
            p.name.toLowerCase().contains(_searchQuery.toLowerCase()) ||
            p.type.toLowerCase().contains(_searchQuery.toLowerCase()) ||
            p.territory.toLowerCase().contains(_searchQuery.toLowerCase()))
        .toList();

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        HeaderBlock(
          icon: Icons.account_tree_outlined,
          title: 'Franchise & Partner Network',
          subtitle:
              'Manage Referral Partners, Dealers, City Partners, and State Offices.',
          actions: [
            ElevatedButton.icon(
              onPressed: () {},
              icon: const Icon(Icons.add),
              label: const Text('Onboard Partner'),
            ),
          ],
        ),
        const SizedBox(height: 24),
        ResponsiveGrid(
          children: [
            MetricCard(
              title: 'Total Partners',
              value: '${dummyPartners.length}',
              icon: Icons.people_outline,
              color: Colors.blue,
            ),
            MetricCard(
              title: 'Total Network Revenue',
              value: '₹ 71.3M',
              icon: Icons.currency_rupee,
              color: Colors.green,
            ),
            MetricCard(
              title: 'Active Installations',
              value: '1,595',
              icon: Icons.solar_power_outlined,
              color: Colors.orange,
            ),
          ],
        ),
        const SizedBox(height: 24),
        SearchField(
          value: _searchQuery,
          hint: 'Search by partner name, type, or territory...',
          onChanged: (v) => setState(() => _searchQuery = v),
        ),
        const SizedBox(height: 16),
        Card(
          clipBehavior: Clip.antiAlias,
          child: SingleChildScrollView(
            scrollDirection: Axis.horizontal,
            child: DataTable(
              headingRowColor: WidgetStateProperty.all(
                Theme.of(context).colorScheme.surfaceContainerHighest,
              ),
              columns: const [
                DataColumn(label: Text('Partner Name')),
                DataColumn(label: Text('Type')),
                DataColumn(label: Text('Territory')),
                DataColumn(label: Text('Contact')),
                DataColumn(label: Text('Revenue')),
                DataColumn(label: Text('Status')),
              ],
              rows: filteredPartners.map((partner) {
                return DataRow(
                  cells: [
                    DataCell(
                      Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        mainAxisAlignment: MainAxisAlignment.center,
                        children: [
                          Text(partner.name,
                              style:
                                  const TextStyle(fontWeight: FontWeight.bold)),
                          Text(partner.id,
                              style: TextStyle(
                                  fontSize: 12,
                                  color: Theme.of(context)
                                      .textTheme
                                      .bodySmall
                                      ?.color)),
                        ],
                      ),
                    ),
                    DataCell(Text(partner.type)),
                    DataCell(Text(partner.territory)),
                    DataCell(
                      Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        mainAxisAlignment: MainAxisAlignment.center,
                        children: [
                          Text(partner.contactPerson),
                          Text(partner.phone,
                              style: const TextStyle(fontSize: 12)),
                        ],
                      ),
                    ),
                    DataCell(Text('₹${(partner.revenue / 100000).toStringAsFixed(1)}L')),
                    DataCell(StatusChip(status: partner.status)),
                  ],
                );
              }).toList(),
            ),
          ),
        ),
      ],
    );
  }
}
