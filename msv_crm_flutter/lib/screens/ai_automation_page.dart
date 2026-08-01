import 'package:flutter/material.dart';
import '../models/models.dart';
import '../data/app_data.dart';
import '../widgets/ui_components.dart';

class AIOperationsPage extends StatefulWidget {
  const AIOperationsPage({super.key});

  @override
  State<AIOperationsPage> createState() => _AIOperationsPageState();
}

class _AIOperationsPageState extends State<AIOperationsPage> with SingleTickerProviderStateMixin {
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
                title: 'AI & Operations Center',
                subtitle: 'AI Agents, Analytics & Fleet Management',
                icon: Icons.auto_awesome_outlined,
              ),
              ElevatedButton.icon(
                onPressed: () {},
                icon: const Icon(Icons.psychology),
                label: const Text('Prompt Manager'),
                style: ElevatedButton.styleFrom(backgroundColor: const Color(0xFF0EA5E9), foregroundColor: Colors.white),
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
            Tab(text: 'Voice Agents'),
            Tab(text: 'Predictive Analytics'),
            Tab(text: 'Mobile App Sync'),
          ],
        ),
        SizedBox(
          height: 800,
          child: TabBarView(
            controller: _tabController,
            children: [
              _buildVoiceAgentsTab(),
              _buildPredictiveAnalyticsTab(),
              _buildMobileSyncTab(),
            ],
          ),
        ),
      ],
    );
  }

  Widget _buildVoiceAgentsTab() {
    final activeCalls = AppData.aiCalls.where((c) => c.status == 'in_progress').toList();
    final completedCalls = AppData.aiCalls.where((c) => c.status == 'completed').toList();

    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Padding(
          padding: const EdgeInsets.all(24),
          child: Row(
            children: [
              Expanded(child: _buildStatCard('Total AI Calls', '${AppData.aiCalls.length}')),
              const SizedBox(width: 16),
              Expanded(child: _buildStatCard('Active Calls Now', '${activeCalls.length}', color: const Color(0xFF0EA5E9))),
              const SizedBox(width: 16),
              Expanded(child: _buildStatCard('Avg Duration', '2m 5s')),
              const SizedBox(width: 16),
              Expanded(child: _buildStatCard('Positive Sentiment', '85%', color: Colors.green)),
            ],
          ),
        ),
        SizedBox(
          height: 500,
          child: Padding(
            padding: const EdgeInsets.symmetric(horizontal: 24),
            child: Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Expanded(flex: 1, child: _buildLiveMonitor(activeCalls)),
                const SizedBox(width: 24),
                Expanded(flex: 2, child: _buildCallLogs(completedCalls)),
              ],
            ),
          ),
        ),
      ],
    );
  }

  Widget _buildStatCard(String label, String value, {Color? color}) {
    return Container(
      padding: const EdgeInsets.all(20),
      decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(12), border: Border.all(color: Colors.grey[200]!)),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(value, style: TextStyle(fontSize: 24, fontWeight: FontWeight.bold, color: color ?? Colors.black87)),
          const SizedBox(height: 4),
          Text(label, style: const TextStyle(color: Colors.grey, fontWeight: FontWeight.bold)),
        ],
      ),
    );
  }

  Widget _buildLiveMonitor(List<AICall> active) {
    return Card(
      elevation: 0,
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12), side: BorderSide(color: Colors.grey[200]!)),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          const Padding(
            padding: EdgeInsets.all(20),
            child: Text('🔴 Live Calls Monitor', style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold)),
          ),
          const Divider(height: 1),
          if (active.isEmpty)
            const Padding(padding: EdgeInsets.all(20), child: Text('No live calls at the moment.', style: TextStyle(color: Colors.grey)))
          else
            Expanded(
              child: ListView.separated(
                itemCount: active.length,
                separatorBuilder: (context, index) => const Divider(height: 1),
                itemBuilder: (context, index) {
                  final call = active[index];
                  return ListTile(
                    leading: const Icon(Icons.record_voice_over, color: Colors.red),
                    title: Text(call.customerPhone, style: const TextStyle(fontWeight: FontWeight.bold)),
                    subtitle: Text('Agent: ${call.agentId}'),
                    trailing: OutlinedButton(onPressed: () {}, child: const Text('Listen In')),
                  );
                },
              ),
            ),
        ],
      ),
    );
  }

  Widget _buildCallLogs(List<AICall> completed) {
    return Card(
      elevation: 0,
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12), side: BorderSide(color: Colors.grey[200]!)),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Padding(
            padding: const EdgeInsets.all(20),
            child: Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                const Text('Call Recordings & Transcripts', style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold)),
                DropdownButton<String>(
                  value: 'All Calls',
                  items: const [DropdownMenuItem(value: 'All Calls', child: Text('All Calls'))],
                  onChanged: (v) {},
                ),
              ],
            ),
          ),
          const Divider(height: 1),
          Expanded(
            child: ListView.separated(
              itemCount: completed.length,
              separatorBuilder: (context, index) => const Divider(height: 1),
              itemBuilder: (context, index) {
                final call = completed[index];
                final isPositive = call.sentiment == 'positive';
                return ListTile(
                  title: Row(
                    children: [
                      Text(call.id, style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 12, color: Colors.grey)),
                      const SizedBox(width: 8),
                      Text(call.customerPhone, style: const TextStyle(fontWeight: FontWeight.bold)),
                      const SizedBox(width: 8),
                      Chip(label: Text(call.callType, style: const TextStyle(fontSize: 10)), visualDensity: VisualDensity.compact, padding: EdgeInsets.zero),
                    ],
                  ),
                  subtitle: Text('Duration: ${call.duration}s · Date: ${call.startTime.substring(0, 10)}'),
                  trailing: Chip(
                    label: Text(call.sentiment, style: TextStyle(fontSize: 10, color: isPositive ? Colors.green : Colors.orange)),
                    backgroundColor: (isPositive ? Colors.green : Colors.orange).withOpacity(0.1),
                    side: BorderSide.none,
                  ),
                  onTap: () {},
                );
              },
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildPredictiveAnalyticsTab() {
    return SingleChildScrollView(
      padding: const EdgeInsets.all(24),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Expanded(child: _buildStatCard('Predicted Conversions', '142 Leads', color: Colors.purple)),
              const SizedBox(width: 16),
              Expanded(child: _buildStatCard('Churn Risk Alerts', '3 Customers', color: Colors.red)),
              const SizedBox(width: 16),
              Expanded(child: _buildStatCard('Inventory Shortage', 'Inverters (2 Weeks)', color: Colors.orange)),
            ],
          ),
          const SizedBox(height: 24),
          Card(
            clipBehavior: Clip.antiAlias,
            child: DataTable(
              headingRowColor: WidgetStateProperty.all(Theme.of(context).colorScheme.surfaceContainerHighest),
              columns: const [
                DataColumn(label: Text('Lead Name')),
                DataColumn(label: Text('AI Conversion Probability')),
                DataColumn(label: Text('Suggested Action')),
              ],
              rows: [
                DataRow(cells: [
                  DataCell(Text('Srinivas Rao')),
                  DataCell(Text('92% (High)', style: TextStyle(color: Colors.green, fontWeight: FontWeight.bold))),
                  DataCell(Text('Follow up with EMI offer')),
                ]),
                DataRow(cells: [
                  DataCell(Text('KV Sharma')),
                  DataCell(Text('45% (Low)', style: TextStyle(color: Colors.red, fontWeight: FontWeight.bold))),
                  DataCell(Text('Send technical case study')),
                ]),
              ],
            ),
          )
        ],
      ),
    );
  }

  Widget _buildMobileSyncTab() {
    return SingleChildScrollView(
      padding: const EdgeInsets.all(24),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const Text('Field Technician Mobile Sync Status', style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
          const SizedBox(height: 16),
          Card(
            clipBehavior: Clip.antiAlias,
            child: DataTable(
              headingRowColor: WidgetStateProperty.all(Theme.of(context).colorScheme.surfaceContainerHighest),
              columns: const [
                DataColumn(label: Text('Technician')),
                DataColumn(label: Text('Device OS')),
                DataColumn(label: Text('Last Sync Time')),
                DataColumn(label: Text('Status')),
                DataColumn(label: Text('Pending Uploads')),
              ],
              rows: [
                DataRow(cells: [
                  DataCell(Text('Vikram S')),
                  DataCell(Text('Android 14')),
                  DataCell(Text('10 mins ago')),
                  DataCell(StatusChip(status: 'Online')),
                  DataCell(Text('0 files')),
                ]),
                DataRow(cells: [
                  DataCell(Text('Suresh K')),
                  DataCell(Text('iOS 17')),
                  DataCell(Text('2 hours ago')),
                  DataCell(StatusChip(status: 'Offline')),
                  DataCell(Text('12 site photos', style: TextStyle(color: Colors.orange))),
                ]),
              ],
            ),
          )
        ],
      ),
    );
  }
}


class N8nAutomationPage extends StatelessWidget {
  const N8nAutomationPage({super.key});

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
                title: 'n8n Automation Center ⚡',
                subtitle: 'Workflow execution, webhook monitoring',
                icon: Icons.bolt_outlined,
              ),
              ElevatedButton.icon(
                onPressed: () {},
                icon: const Icon(Icons.radar),
                label: const Text('Webhook Monitor'),
                style: ElevatedButton.styleFrom(backgroundColor: const Color(0xFF0EA5E9), foregroundColor: Colors.white),
              ),
            ],
          ),
        ),
        Padding(
          padding: const EdgeInsets.symmetric(horizontal: 24),
          child: Row(
            children: [
              Expanded(child: _buildStatCard('Total Executions', '${AppData.automationLogs.length}')),
              const SizedBox(width: 16),
              Expanded(child: _buildStatCard('Success Rate', '50%', color: Colors.green)),
              const SizedBox(width: 16),
              Expanded(child: _buildStatCard('Failed Workflows', '${AppData.automationLogs.where((l) => l.status == 'failed').length}', color: Colors.red)),
            ],
          ),
        ),
        const SizedBox(height: 24),
        Expanded(
          child: Padding(
            padding: const EdgeInsets.symmetric(horizontal: 24),
            child: Card(
              elevation: 0,
              shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12), side: BorderSide(color: Colors.grey[200]!)),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.stretch,
                children: [
                  Padding(
                    padding: const EdgeInsets.all(20),
                    child: Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        const Text('Workflow Execution Logs', style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold)),
                        DropdownButton<String>(
                          value: 'All Executions',
                          items: const [DropdownMenuItem(value: 'All Executions', child: Text('All Executions'))],
                          onChanged: (v) {},
                        ),
                      ],
                    ),
                  ),
                  const Divider(height: 1),
                  Expanded(
                    child: ListView.separated(
                      itemCount: AppData.automationLogs.length,
                      separatorBuilder: (context, index) => const Divider(height: 1),
                      itemBuilder: (context, index) {
                        final log = AppData.automationLogs[index];
                        
                        return ListTile(
                          contentPadding: const EdgeInsets.symmetric(horizontal: 20, vertical: 8),
                          title: Row(
                            children: [
                              Text(log.id, style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 12, color: Colors.grey)),
                              const SizedBox(width: 8),
                              Text(log.workflow, style: const TextStyle(fontWeight: FontWeight.bold)),
                              const SizedBox(width: 8),
                              Chip(label: Text(log.trigger, style: const TextStyle(fontSize: 10)), visualDensity: VisualDensity.compact, padding: EdgeInsets.zero),
                            ],
                          ),
                          subtitle: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              const SizedBox(height: 4),
                              Text('Timestamp: ${log.timestamp}'),
                              if (log.error != null)
                                Text(log.error!, style: const TextStyle(color: Colors.red, fontSize: 12)),
                            ],
                          ),
                          trailing: Row(
                            mainAxisSize: MainAxisSize.min,
                            children: [
                              StatusChip(status: log.status),
                              const SizedBox(width: 8),
                              OutlinedButton(onPressed: () {}, child: const Text('Details')),
                            ],
                          ),
                        );
                      },
                    ),
                  ),
                ],
              ),
            ),
          ),
        ),
      ],
    );
  }

  Widget _buildStatCard(String label, String value, {Color? color}) {
    return Container(
      padding: const EdgeInsets.all(20),
      decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(12), border: Border.all(color: Colors.grey[200]!)),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(value, style: TextStyle(fontSize: 24, fontWeight: FontWeight.bold, color: color ?? Colors.black87)),
          const SizedBox(height: 4),
          Text(label, style: const TextStyle(color: Colors.grey, fontWeight: FontWeight.bold)),
        ],
      ),
    );
  }
}
