import 'package:flutter/material.dart';
import '../models/models.dart';
import '../data/app_data.dart';
import '../widgets/ui_components.dart';

class StockRequestsPage extends StatefulWidget {
  final AppUser currentUser;

  const StockRequestsPage({super.key, required this.currentUser});

  @override
  State<StockRequestsPage> createState() => _StockRequestsPageState();
}

class _StockRequestsPageState extends State<StockRequestsPage> {
  String _searchQuery = '';
  final List<StockRequest> _requests = List.from(AppData.stockRequests);
  final List<InventoryItem> _inventory = List.from(AppData.inventory);

  bool get isAdmin =>
      widget.currentUser.role == 'main_admin' ||
      widget.currentUser.role == 'employee';
  bool get isDistributor => widget.currentUser.role == 'distributor';
  bool get isDealer => widget.currentUser.role == 'dealer';

  List<StockRequest> get filteredRequests {
    var reqs = _requests.where((r) {
      if (isDealer) {
        return r.requesterId == widget.currentUser.dealerId;
      } else if (isDistributor) {
        return r.providerId == widget.currentUser.distributorId ||
            r.requesterId == widget.currentUser.distributorId;
      }
      return true; // admin sees all
    }).toList();

    if (_searchQuery.isNotEmpty) {
      final q = _searchQuery.toLowerCase();
      reqs = reqs.where((r) => r.reqId.toLowerCase().contains(q)).toList();
    }

    return reqs;
  }

  void _approveRequest(StockRequest request) {
    setState(() {
      request.status = 'APPROVED';
      // In a real app we'd deduct stock from the provider and add to the requester
      // I am just changing the status here for the mockup view.
    });
    ScaffoldMessenger.of(context)
        .showSnackBar(const SnackBar(content: Text('Request approved.')));
  }

  void _rejectRequest(StockRequest request) {
    setState(() {
      request.status = 'REJECTED';
    });
    ScaffoldMessenger.of(context)
        .showSnackBar(const SnackBar(content: Text('Request rejected.')));
  }

  String _getItemName(String itemId) {
    return _inventory
        .firstWhere((i) => i.id == itemId,
            orElse: () => InventoryItem(
                id: itemId,
                itemName: itemId,
                category: '',
                brand: '',
                unit: '',
                purchasePrice: 0))
        .itemName;
  }

  @override
  Widget build(BuildContext context) {
    final data = filteredRequests;

    return SingleChildScrollView(
      padding: const EdgeInsets.all(24),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              HeaderBlock(
                title: 'Stock Requests',
                icon: Icons.assignment_outlined,
              ),
              if (isDealer || isDistributor)
                ElevatedButton.icon(
                  onPressed: () {},
                  icon: const Icon(Icons.add, size: 18),
                  label: const Text('Request Stock'),
                  style: ElevatedButton.styleFrom(
                    backgroundColor: const Color(0xFF0EA5E9),
                    foregroundColor: Colors.white,
                  ),
                ),
            ],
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
                  child: SearchField(
                    hint: 'Search requests...',
                    onChanged: (val) {
                      setState(() => _searchQuery = val);
                    },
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
                    rows: data.map((req) => _buildRow(req)).toList(),
                  ),
                ),
                if (data.isEmpty)
                  const Padding(
                    padding: EdgeInsets.all(32),
                    child: Center(
                      child: Text('No stock requests found.',
                          style: TextStyle(color: Colors.grey)),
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
      const DataColumn(label: Text('Request ID')),
      const DataColumn(label: Text('Date')),
      const DataColumn(label: Text('Requester')),
      const DataColumn(label: Text('Provider')),
      const DataColumn(label: Text('Item')),
      const DataColumn(label: Text('Quantity')),
      const DataColumn(label: Text('Status')),
    ];

    if (isAdmin || isDistributor) {
      cols.add(const DataColumn(label: Text('Actions')));
    }

    return cols;
  }

  DataRow _buildRow(StockRequest req) {
    Color statusColor;
    if (req.status == 'APPROVED' || req.status == 'DELIVERED') {
      statusColor = const Color(0xFF10B981);
    } else if (req.status == 'PENDING') {
      statusColor = const Color(0xFFF59E0B);
    } else {
      statusColor = const Color(0xFFEF4444);
    }

    List<DataCell> cells = [
      DataCell(
          Text(req.reqId, style: const TextStyle(fontWeight: FontWeight.w500))),
      DataCell(Text(req.date.split('T')[0])),
      DataCell(Text(req.requesterId)),
      DataCell(Text(req.providerId)),
      DataCell(Text(_getItemName(req.itemId))),
      DataCell(Text(req.qty.toString())),
      DataCell(
        Container(
          padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
          decoration: BoxDecoration(
            color: statusColor.withOpacity(0.1),
            borderRadius: BorderRadius.circular(12),
          ),
          child: Text(
            req.status,
            style: TextStyle(
                color: statusColor, fontSize: 12, fontWeight: FontWeight.bold),
          ),
        ),
      ),
    ];

    if (isAdmin || isDistributor) {
      if (req.status == 'PENDING') {
        cells.add(DataCell(Row(
          mainAxisSize: MainAxisSize.min,
          children: [
            TextButton(
              onPressed: () => _approveRequest(req),
              style: TextButton.styleFrom(
                  foregroundColor: const Color(0xFF10B981)),
              child: const Text('Approve'),
            ),
            TextButton(
              onPressed: () => _rejectRequest(req),
              style: TextButton.styleFrom(
                  foregroundColor: const Color(0xFFEF4444)),
              child: const Text('Reject'),
            ),
          ],
        )));
      } else {
        cells.add(const DataCell(Text('-')));
      }
    }

    return DataRow(cells: cells);
  }
}
