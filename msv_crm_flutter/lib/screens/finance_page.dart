import 'package:flutter/material.dart';
import '../models/models.dart';
import '../data/app_data.dart';
import '../widgets/ui_components.dart';

class FinancePage extends StatefulWidget {
  final AppUser currentUser;

  const FinancePage({super.key, required this.currentUser});

  @override
  State<FinancePage> createState() => _FinancePageState();
}

class _FinancePageState extends State<FinancePage> with SingleTickerProviderStateMixin {
  late TabController _tabController;

  @override
  void initState() {
    super.initState();
    _tabController = TabController(length: 7, vsync: this);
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
                title: 'Finance & Subsidies',
                icon: Icons.account_balance_wallet_outlined,
              ),
              ElevatedButton.icon(
                onPressed: () {},
                icon: const Icon(Icons.download, size: 18),
                label: const Text('Export Report'),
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
            Tab(text: 'Revenue Overview'),
            Tab(text: 'Expenses & GST'),
            Tab(text: 'Invoices'),
            Tab(text: 'Subsidies'),
            Tab(text: 'Loans'),
            Tab(text: 'Partner Commissions'),
            Tab(text: 'Profit & Loss'),
          ],
        ),
        Expanded(
          child: TabBarView(
            controller: _tabController,
            children: [
              _buildRevenueTab(),
              _buildExpensesTab(),
              _buildInvoicesTab(),
              _buildSubsidiesTab(),
              _buildLoansTab(),
              _buildCommissionsTab(),
              _buildProfitAnalysisTab(),
            ],
          ),
        ),
      ],
    );
  }

  Widget _buildRevenueTab() {
    final monthly = AppData.monthlyRevenue;
    double totalRev = monthly.fold(0.0, (s, m) => s + m.revenue);
    double thisMonth = monthly.isNotEmpty ? monthly.last.revenue : 0;
    double lastMonth = monthly.length > 1 ? monthly[monthly.length - 2].revenue : 0;
    double growth = lastMonth > 0 ? ((thisMonth - lastMonth) / lastMonth) * 100 : 0;

    return SingleChildScrollView(
      padding: const EdgeInsets.all(24),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Expanded(child: _buildStatCard('Total Revenue', '₹${(totalRev / 100000).toStringAsFixed(2)}L')),
              const SizedBox(width: 16),
              Expanded(child: _buildStatCard('This Month', '₹${(thisMonth / 100000).toStringAsFixed(2)}L')),
              const SizedBox(width: 16),
              Expanded(child: _buildStatCard('Last Month', '₹${(lastMonth / 100000).toStringAsFixed(2)}L')),
              const SizedBox(width: 16),
              Expanded(
                child: _buildStatCard(
                  'MoM Growth',
                  '${growth >= 0 ? '+' : ''}${growth.toStringAsFixed(1)}%',
                  color: growth >= 0 ? const Color(0xFF10B981) : const Color(0xFFEF4444),
                ),
              ),
            ],
          ),
          const SizedBox(height: 24),
          Card(
            elevation: 0,
            shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12), side: BorderSide(color: Colors.grey[200]!)),
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const Text('Monthly Revenue Trend', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 16)),
                  const SizedBox(height: 24),
                  SizedBox(
                    height: 200,
                    child: Row(
                      crossAxisAlignment: CrossAxisAlignment.end,
                      mainAxisAlignment: MainAxisAlignment.spaceEvenly,
                      children: monthly.map((m) {
                        double maxRev = monthly.map((e) => e.revenue).reduce((a, b) => a > b ? a : b);
                        double pct = (m.revenue / maxRev) * 100;
                        return Column(
                          mainAxisAlignment: MainAxisAlignment.end,
                          children: [
                            Text('₹${(m.revenue / 100000).toStringAsFixed(1)}L', style: const TextStyle(fontSize: 10, color: Colors.grey)),
                            const SizedBox(height: 4),
                            Container(
                              width: 40,
                              height: (pct / 100) * 150,
                              decoration: BoxDecoration(
                                color: const Color(0xFF0EA5E9),
                                borderRadius: BorderRadius.circular(4),
                              ),
                            ),
                            const SizedBox(height: 8),
                            Text(m.month.split(' ')[0], style: const TextStyle(fontSize: 12, fontWeight: FontWeight.bold)),
                          ],
                        );
                      }).toList(),
                    ),
                  ),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildExpensesTab() {
    double totalExp = AppData.expenses.fold(0.0, (s, e) => s + e.amount);
    return SingleChildScrollView(
      padding: const EdgeInsets.all(24),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Expanded(child: _buildStatCard('Total Expenses', '₹${totalExp.toStringAsFixed(0)}')),
              const SizedBox(width: 16),
              Expanded(child: _buildStatCard('Marketing', '₹50000')),
              const SizedBox(width: 16),
              Expanded(child: _buildStatCard('Logistics', '₹35000')),
            ],
          ),
          const SizedBox(height: 24),
          Card(
            elevation: 0,
            shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12), side: BorderSide(color: Colors.grey[200]!)),
            child: ListView(
              shrinkWrap: true,
              physics: const NeverScrollableScrollPhysics(),
              children: [
                const ListTile(
                  title: Text('Expense Records', style: TextStyle(fontWeight: FontWeight.bold)),
                ),
                const Divider(height: 1),
                DataTable(
                  columns: const [
                    DataColumn(label: Text('Category')),
                    DataColumn(label: Text('Description')),
                    DataColumn(label: Text('Amount')),
                    DataColumn(label: Text('Date')),
                  ],
                  rows: AppData.expenses.map((e) {
                    return DataRow(cells: [
                      DataCell(Chip(label: Text(e.category, style: const TextStyle(fontSize: 10)))),
                      DataCell(Text(e.description)),
                      DataCell(Text('₹${e.amount}')),
                      DataCell(Text(e.date)),
                    ]);
                  }).toList(),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildInvoicesTab() {
    return SingleChildScrollView(
      padding: const EdgeInsets.all(24),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            mainAxisAlignment: MainAxisAlignment.end,
            children: [
              ElevatedButton.icon(
                onPressed: () {},
                icon: const Icon(Icons.add, size: 16),
                label: const Text('Generate Invoice'),
                style: ElevatedButton.styleFrom(backgroundColor: const Color(0xFF10B981), foregroundColor: Colors.white),
              )
            ],
          ),
          const SizedBox(height: 16),
          Wrap(
            spacing: 16,
            runSpacing: 16,
            children: AppData.invoices.map((inv) {
              return Container(
                width: 350,
                padding: const EdgeInsets.all(16),
                decoration: BoxDecoration(
                  border: Border.all(color: Colors.grey[200]!),
                  borderRadius: BorderRadius.circular(12),
                  color: Colors.white,
                ),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(inv.id, style: const TextStyle(fontWeight: FontWeight.bold, color: Color(0xFF0EA5E9))),
                            Text(inv.customer, style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 16)),
                          ],
                        ),
                        Chip(
                          label: Text(inv.status.toUpperCase(), style: const TextStyle(color: Colors.white, fontSize: 10)),
                          backgroundColor: inv.status == 'paid' ? const Color(0xFF10B981) : Colors.orange,
                        )
                      ],
                    ),
                    const SizedBox(height: 16),
                    Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [const Text('Taxable:'), Text('₹${inv.taxableAmount}')]),
                    const SizedBox(height: 4),
                    Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [const Text('GST (18%):'), Text('₹${inv.gstAmount}')]),
                    const Divider(),
                    Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [const Text('Total:', style: TextStyle(fontWeight: FontWeight.bold)), Text('₹${inv.totalAmount}', style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 16))]),
                    const SizedBox(height: 16),
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Text('Due: ${inv.dueDate}', style: const TextStyle(color: Colors.grey, fontSize: 12)),
                        TextButton.icon(onPressed: () {}, icon: const Icon(Icons.print, size: 14), label: const Text('Print')),
                      ],
                    ),
                  ],
                ),
              );
            }).toList(),
          ),
        ],
      ),
    );
  }

  Widget _buildSubsidiesTab() {
    double totalSubsidy = AppData.subsidies.fold(0.0, (s, e) => s + e.subsidyAmount);
    return SingleChildScrollView(
      padding: const EdgeInsets.all(24),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Expanded(child: _buildStatCard('Total Subsidies', '₹${totalSubsidy.toStringAsFixed(0)}')),
              const SizedBox(width: 16),
              Expanded(child: _buildStatCard('Approved', '${AppData.subsidies.where((s) => s.status == 'approved').length}')),
            ],
          ),
          const SizedBox(height: 24),
          Card(
            elevation: 0,
            shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12), side: BorderSide(color: Colors.grey[200]!)),
            child: DataTable(
              columns: const [
                DataColumn(label: Text('Customer')),
                DataColumn(label: Text('Scheme')),
                DataColumn(label: Text('System')),
                DataColumn(label: Text('Amount')),
                DataColumn(label: Text('Status')),
              ],
              rows: AppData.subsidies.map((s) {
                return DataRow(cells: [
                  DataCell(Text(s.customerName, style: const TextStyle(fontWeight: FontWeight.bold))),
                  DataCell(Text(s.scheme)),
                  DataCell(Text(s.systemSize)),
                  DataCell(Text('₹${s.subsidyAmount}', style: const TextStyle(color: Color(0xFF10B981), fontWeight: FontWeight.bold))),
                  DataCell(Chip(label: Text(s.status.toUpperCase(), style: const TextStyle(fontSize: 10)))),
                ]);
              }).toList(),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildLoansTab() {
    return SingleChildScrollView(
      padding: const EdgeInsets.all(24),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Card(
            elevation: 0,
            shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12), side: BorderSide(color: Colors.grey[200]!)),
            child: DataTable(
              columns: const [
                DataColumn(label: Text('Customer')),
                DataColumn(label: Text('Bank')),
                DataColumn(label: Text('Amount')),
                DataColumn(label: Text('EMI')),
                DataColumn(label: Text('Status')),
              ],
              rows: AppData.loans.map((l) {
                return DataRow(cells: [
                  DataCell(Text(l.customerName, style: const TextStyle(fontWeight: FontWeight.bold))),
                  DataCell(Text(l.bankName)),
                  DataCell(Text('₹${l.loanAmount}', style: const TextStyle(fontWeight: FontWeight.bold))),
                  DataCell(Text('₹${l.emi}')),
                  DataCell(Chip(label: Text(l.status.toUpperCase(), style: const TextStyle(fontSize: 10)))),
                ]);
              }).toList(),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildStatCard(String label, String value, {Color? color}) {
    return Card(
      elevation: 0,
      color: Colors.white,
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12), side: BorderSide(color: Colors.grey[200]!)),
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(value, style: TextStyle(fontSize: 24, fontWeight: FontWeight.bold, color: color ?? Colors.black87)),
            const SizedBox(height: 8),
            Text(label, style: const TextStyle(color: Color(0xFF64748B), fontSize: 14)),
          ],
        ),
      ),
    );
  }

  Widget _buildCommissionsTab() {
    return SingleChildScrollView(
      padding: const EdgeInsets.all(24),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Expanded(child: _buildStatCard('Pending Payouts', '₹4,50,000', color: Colors.orange)),
              const SizedBox(width: 16),
              Expanded(child: _buildStatCard('Total Paid (YTD)', '₹12,40,000', color: Colors.green)),
            ],
          ),
          const SizedBox(height: 24),
          Card(
            clipBehavior: Clip.antiAlias,
            child: DataTable(
              headingRowColor: WidgetStateProperty.all(Theme.of(context).colorScheme.surfaceContainerHighest),
              columns: const [
                DataColumn(label: Text('Partner')),
                DataColumn(label: Text('Type')),
                DataColumn(label: Text('Linked Project')),
                DataColumn(label: Text('Amount')),
                DataColumn(label: Text('Status')),
              ],
              rows: [
                DataRow(cells: [
                  DataCell(Text('Gajuwaka Solar Partners')),
                  DataCell(Text('City Partner')),
                  DataCell(Text('PRJ-2024-912')),
                  DataCell(Text('₹45,000')),
                  DataCell(StatusChip(status: 'Pending')),
                ]),
                DataRow(cells: [
                  DataCell(Text('Sunshine Electricals')),
                  DataCell(Text('Dealer')),
                  DataCell(Text('PRJ-2024-913')),
                  DataCell(Text('₹12,500')),
                  DataCell(StatusChip(status: 'Paid')),
                ]),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildProfitAnalysisTab() {
    return SingleChildScrollView(
      padding: const EdgeInsets.all(24),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.center,
        children: [
          const Icon(Icons.analytics_outlined, size: 64, color: Colors.grey),
          const SizedBox(height: 16),
          Text('Profit & Loss Statement (P&L)', style: Theme.of(context).textTheme.headlineSmall),
          const SizedBox(height: 8),
          const Text('Advanced financial analytics and ledger integration will appear here.', style: TextStyle(color: Colors.grey)),
          const SizedBox(height: 24),
          ElevatedButton.icon(
            onPressed: () {},
            icon: const Icon(Icons.calculate),
            label: const Text('Generate Quarterly P&L'),
          ),
        ],
      ),
    );
  }
}
