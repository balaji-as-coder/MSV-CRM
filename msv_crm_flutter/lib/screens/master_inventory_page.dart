import 'package:flutter/material.dart';
import '../models/models.dart';
import '../data/app_data.dart';
import '../core/utils.dart';
import '../widgets/ui_components.dart';

class MasterInventoryPage extends StatefulWidget {
  final AppUser currentUser;

  const MasterInventoryPage({super.key, required this.currentUser});

  @override
  State<MasterInventoryPage> createState() => _MasterInventoryPageState();
}

class _MasterInventoryPageState extends State<MasterInventoryPage> {
  String _searchQuery = '';
  final List<InventoryItem> _inventory =
      List.from(AppData.inventory); // Mutable local copy

  bool get isAdmin =>
      widget.currentUser.role == 'main_admin' ||
      widget.currentUser.role == 'employee';
  bool get isDistributor => widget.currentUser.role == 'distributor';
  bool get isDealer => widget.currentUser.role == 'dealer';

  @override
  Widget build(BuildContext context) {
    int totalGlobalValue = _inventory.fold(
        0, (sum, item) => sum + (item.globalStock * item.purchasePrice));
    int lowStockItems =
        _inventory.where((item) => item.globalStock <= item.minStock).length;
    int adminStock =
        _inventory.fold(0, (sum, item) => sum + item.adminWarehouse);

    final filteredData = _inventory.where((item) {
      final q = _searchQuery.toLowerCase();
      return item.itemName.toLowerCase().contains(q) ||
          item.id.toLowerCase().contains(q);
    }).toList();

    return SingleChildScrollView(
      padding: const EdgeInsets.all(24),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              HeaderBlock(
                title: 'Enterprise Inventory & Warehouse',
                icon: Icons.inventory_2_outlined,
              ),
              if (isAdmin)
                ElevatedButton.icon(
                  onPressed: () {},
                  icon: const Icon(Icons.add, size: 18),
                  label: const Text('Add / Purchase Stock'),
                  style: ElevatedButton.styleFrom(
                    backgroundColor: const Color(0xFF0EA5E9),
                    foregroundColor: Colors.white,
                  ),
                ),
            ],
          ),
          const SizedBox(height: 24),
          if (isAdmin)
            ResponsiveGrid(
              children: [
                MetricCard(
                  title: 'Total Global Value',
                  value: money(totalGlobalValue),
                  icon: Icons.account_balance_wallet_outlined,
                  color: const Color(0xFF10B981),
                ),
                MetricCard(
                  title: 'Low Stock Alerts',
                  value: lowStockItems.toString(),
                  icon: Icons.warning_amber_outlined,
                  color: const Color(0xFFEF4444),
                ),
                MetricCard(
                  title: 'Admin Warehouse Stock',
                  value: '$adminStock Units',
                  icon: Icons.warehouse_outlined,
                  color: const Color(0xFF0EA5E9),
                ),
                MetricCard(
                  title: 'Total Items Tracked',
                  value: _inventory.length.toString(),
                  icon: Icons.category_outlined,
                  color: const Color(0xFF8B5CF6),
                ),
              ],
            )
          else
            Container(
              padding: const EdgeInsets.all(16),
              margin: const EdgeInsets.only(bottom: 24),
              decoration: BoxDecoration(
                color: const Color(0xFFF0F9FF),
                border: Border.all(color: const Color(0xFFBAE6FD)),
                borderRadius: BorderRadius.circular(8),
              ),
              child: const Row(
                children: [
                  Icon(Icons.info_outline, color: Color(0xFF0284C7)),
                  SizedBox(width: 8),
                  Expanded(
                    child: Text(
                      'Notice: This is your local inventory view. Material is automatically deducted from your stock when installations are completed.',
                      style: TextStyle(color: Color(0xFF0369A1)),
                    ),
                  ),
                ],
              ),
            ),
          const SizedBox(height: 24),
          Card(
            elevation: 0,
            shape: RoundedRectangleBorder(
              borderRadius: BorderRadius.circular(12),
              side: BorderSide(color: Colors.grey[200]!),
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                Padding(
                  padding: const EdgeInsets.all(16),
                  child: Row(
                    children: [
                      Expanded(
                        child: SearchField(
                          value: _searchQuery,
                          hint: 'Search inventory by name or code...',
                          onChanged: (val) {
                            setState(() => _searchQuery = val);
                          },
                        ),
                      ),
                      const SizedBox(width: 16),
                      if (isAdmin || isDistributor) ...[
                        ElevatedButton(
                          onPressed: () {},
                          style: ElevatedButton.styleFrom(
                            backgroundColor: const Color(0xFF0EA5E9),
                            foregroundColor: Colors.white,
                          ),
                          child: const Text('Bulk Transfer'),
                        ),
                        const SizedBox(width: 8),
                      ],
                      OutlinedButton(
                        onPressed: () {},
                        child: const Text('Export Excel'),
                      ),
                    ],
                  ),
                ),
                SingleChildScrollView(
                  scrollDirection: Axis.horizontal,
                  child: DataTable(
                    headingTextStyle: const TextStyle(
                      fontWeight: FontWeight.w600,
                      color: Color(0xFF64748B),
                    ),
                    columns: _buildColumns(),
                    rows: filteredData.map((item) => _buildRow(item)).toList(),
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }

  List<DataColumn> _buildColumns() {
    List<DataColumn> cols = [
      const DataColumn(label: Text('Item Code')),
      const DataColumn(label: Text('Item & Details')),
    ];

    if (isAdmin) {
      cols.addAll([
        const DataColumn(label: Text('Global Stock')),
        const DataColumn(label: Text('Admin WH')),
        const DataColumn(label: Text('Distributor Stock')),
        const DataColumn(label: Text('Dealer Stock')),
        const DataColumn(label: Text('Base Value')),
        const DataColumn(label: Text('Transfer')),
      ]);
    } else if (isDistributor) {
      cols.addAll([
        const DataColumn(label: Text('My Stock')),
        const DataColumn(label: Text('With Sub-Dealers')),
        const DataColumn(label: Text('Action')),
      ]);
    } else if (isDealer) {
      cols.addAll([
        const DataColumn(label: Text('My Warehouse Stock')),
        const DataColumn(label: Text('Action')),
      ]);
    } else {
      cols.add(const DataColumn(label: Text('Availability')));
    }

    return cols;
  }

  DataRow _buildRow(InventoryItem item) {
    List<DataCell> cells = [
      DataCell(Text(item.id,
          style: const TextStyle(
              color: Color(0xFF0EA5E9), fontWeight: FontWeight.w500))),
      DataCell(Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          Text(item.itemName,
              style: const TextStyle(fontWeight: FontWeight.w600)),
          Text('${item.brand} · ${item.category}',
              style: const TextStyle(fontSize: 12, color: Color(0xFF64748B))),
        ],
      )),
    ];

    if (isAdmin) {
      int distSum = item.distributorStock.values.fold(0, (a, b) => a + b);
      int dealSum = item.dealerStock.values.fold(0, (a, b) => a + b);

      cells.addAll([
        DataCell(Text('${item.globalStock} ${item.unit}',
            style: TextStyle(
              fontWeight: FontWeight.bold,
              color: item.globalStock <= item.minStock
                  ? const Color(0xFFEF4444)
                  : const Color(0xFF0F172A),
            ))),
        DataCell(Text(item.adminWarehouse.toString(),
            style: const TextStyle(color: Color(0xFF64748B)))),
        DataCell(Text(distSum.toString(),
            style: const TextStyle(color: Color(0xFF64748B)))),
        DataCell(Text(dealSum.toString(),
            style: const TextStyle(color: Color(0xFF64748B)))),
        DataCell(Text(money(item.purchasePrice))),
        DataCell(OutlinedButton(
          onPressed: () {},
          style: OutlinedButton.styleFrom(
            padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
            minimumSize: Size.zero,
          ),
          child: const Text('Transfer'),
        )),
      ]);
    } else if (isDistributor) {
      int myStock =
          item.distributorStock[widget.currentUser.distributorId] ?? 0;
      int dealSum = item.dealerStock.values
          .fold(0, (a, b) => a + b); // Simplified for mock
      cells.addAll([
        DataCell(Text('$myStock ${item.unit}',
            style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 16))),
        DataCell(Text(dealSum.toString())),
        DataCell(OutlinedButton(
          onPressed: () {},
          style: OutlinedButton.styleFrom(
            padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
            minimumSize: Size.zero,
          ),
          child: const Text('Transfer to Dealer'),
        )),
      ]);
    } else if (isDealer) {
      int myStock = item.dealerStock[widget.currentUser.dealerId] ?? 0;
      cells.addAll([
        DataCell(Text('$myStock ${item.unit}',
            style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 16))),
        DataCell(OutlinedButton(
          onPressed: () {},
          style: OutlinedButton.styleFrom(
            padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
            minimumSize: Size.zero,
          ),
          child: const Text('Request Stock'),
        )),
      ]);
    } else {
      cells.add(DataCell(item.globalStock > 0
          ? const Text('Available', style: TextStyle(color: Color(0xFF10B981)))
          : const Text('Out of Stock',
              style: TextStyle(color: Color(0xFFEF4444)))));
    }

    return DataRow(cells: cells);
  }
}
