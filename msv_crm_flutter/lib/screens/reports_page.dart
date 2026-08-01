import 'package:flutter/material.dart';
import '../models/models.dart';
import '../widgets/ui_components.dart';

class ReportsPage extends StatefulWidget {
  const ReportsPage({super.key});

  @override
  State<ReportsPage> createState() => _ReportsPageState();
}

class _ReportsPageState extends State<ReportsPage> with SingleTickerProviderStateMixin {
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
          child: Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              HeaderBlock(
                icon: Icons.bar_chart_outlined,
                title: 'Advanced BI Dashboards',
                subtitle: 'Enterprise-scale analytics and forecasting.',
              ),
              ElevatedButton.icon(
                onPressed: () {},
                icon: const Icon(Icons.download),
                label: const Text('Export PDF'),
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
            Tab(text: 'Sales Analytics'),
            Tab(text: 'Operational Efficiency'),
            Tab(text: 'Financial Forecasting'),
          ],
        ),
        SizedBox(
          height: 1200,
          child: TabBarView(
            controller: _tabController,
            children: [
              _buildSalesAnalytics(),
              _buildOperationalEfficiency(),
              _buildFinancialForecasting(),
            ],
          ),
        ),
      ],
    );
  }

  Widget _buildSalesAnalytics() {
    return SingleChildScrollView(
      padding: const EdgeInsets.all(24),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Expanded(child: MetricCard(label: 'Conversion Rate', value: '82%', icon: Icons.trending_up, color: const Color(0xFF10B981))),
              const SizedBox(width: 16),
              Expanded(child: MetricCard(label: 'Avg. System Size', value: '3.6 kWp', icon: Icons.wb_sunny_outlined, color: const Color(0xFFF59E0B))),
            ],
          ),
          const SizedBox(height: 24),
          Card(
            clipBehavior: Clip.antiAlias,
            child: Container(
              height: 300,
              padding: const EdgeInsets.all(24),
              child: Center(
                child: Column(
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: const [
                    Icon(Icons.pie_chart, size: 64, color: Colors.blueAccent),
                    SizedBox(height: 16),
                    Text('Sales by Region (Mock Chart)', style: TextStyle(fontWeight: FontWeight.bold)),
                  ],
                ),
              ),
            ),
          )
        ],
      ),
    );
  }

  Widget _buildOperationalEfficiency() {
    return SingleChildScrollView(
      padding: const EdgeInsets.all(24),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Expanded(child: MetricCard(label: 'Avg Install Time', value: '4 Days', icon: Icons.timer, color: Colors.blue)),
              const SizedBox(width: 16),
              Expanded(child: MetricCard(label: 'Open Service Tickets', value: '7', icon: Icons.support_agent, color: Colors.red)),
            ],
          ),
          const SizedBox(height: 24),
          Card(
            clipBehavior: Clip.antiAlias,
            child: Container(
              height: 300,
              padding: const EdgeInsets.all(24),
              child: Center(
                child: Column(
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: const [
                    Icon(Icons.bar_chart, size: 64, color: Colors.orange),
                    SizedBox(height: 16),
                    Text('Technician Utilization (Mock Chart)', style: TextStyle(fontWeight: FontWeight.bold)),
                  ],
                ),
              ),
            ),
          )
        ],
      ),
    );
  }

  Widget _buildFinancialForecasting() {
    return SingleChildScrollView(
      padding: const EdgeInsets.all(24),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Expanded(child: MetricCard(label: 'Projected Q3 Rev', value: '₹4.5Cr', icon: Icons.attach_money, color: Colors.green)),
              const SizedBox(width: 16),
              Expanded(child: MetricCard(label: 'Outstanding Dues', value: '₹12L', icon: Icons.warning, color: Colors.red)),
            ],
          ),
          const SizedBox(height: 24),
          Card(
            clipBehavior: Clip.antiAlias,
            child: Container(
              height: 300,
              padding: const EdgeInsets.all(24),
              child: Center(
                child: Column(
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: const [
                    Icon(Icons.stacked_line_chart, size: 64, color: Colors.green),
                    SizedBox(height: 16),
                    Text('Cash Flow Forecast (Mock Chart)', style: TextStyle(fontWeight: FontWeight.bold)),
                  ],
                ),
              ),
            ),
          )
        ],
      ),
    );
  }
}

class PlaceholderModulePage extends StatelessWidget {
  const PlaceholderModulePage({super.key, required this.module});

  final ModuleInfo module;

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        HeaderBlock(
          icon: module.icon,
          title: module.label,
          subtitle: 'This module is available in the Flutter CRM shell.',
        ),
        const SizedBox(height: 18),
        Card(
          child: Padding(
            padding: const EdgeInsets.all(24),
            child: Row(
              children: [
                Icon(module.icon, size: 42),
                const SizedBox(width: 16),
                Expanded(
                  child: Text(
                    '${module.label} can now be expanded with the detailed forms, tables, and workflows from the original website.',
                    style: Theme.of(context).textTheme.titleMedium,
                  ),
                ),
              ],
            ),
          ),
        ),
      ],
    );
  }
}
