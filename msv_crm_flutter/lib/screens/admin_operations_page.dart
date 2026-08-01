import 'package:flutter/material.dart';
import '../models/models.dart';
import '../data/app_data.dart';
import '../widgets/ui_components.dart';

class ApprovalEnginePage extends StatefulWidget {
  const ApprovalEnginePage({super.key});

  @override
  State<ApprovalEnginePage> createState() => _ApprovalEnginePageState();
}

class _ApprovalEnginePageState extends State<ApprovalEnginePage> {
  String _tab = 'pending';

  @override
  Widget build(BuildContext context) {
    final pending =
        AppData.approvalRequests.where((a) => a.status == 'pending').toList();
    final history =
        AppData.approvalRequests.where((a) => a.status != 'pending').toList();

    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Padding(
          padding: const EdgeInsets.all(24),
          child: HeaderBlock(
            title: 'Approval Engine',
            subtitle: '${pending.length} pending approvals',
            icon: Icons.verified_outlined,
          ),
        ),
        Padding(
          padding: const EdgeInsets.symmetric(horizontal: 24),
          child: Row(
            children: [
              _buildTab('pending', 'Pending Queue', pending.length),
              const SizedBox(width: 12),
              _buildTab('history', 'History', history.length),
            ],
          ),
        ),
        const SizedBox(height: 24),
        Expanded(
          child: Padding(
            padding: const EdgeInsets.symmetric(horizontal: 24),
            child: _tab == 'pending'
                ? _buildPendingView(pending)
                : _buildHistoryView(history),
          ),
        ),
      ],
    );
  }

  Widget _buildTab(String id, String label, int count) {
    final isActive = _tab == id;
    return InkWell(
      onTap: () => setState(() => _tab = id),
      child: Container(
        padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
        decoration: BoxDecoration(
          color: isActive ? Colors.blue[50] : Colors.transparent,
          borderRadius: BorderRadius.circular(20),
        ),
        child: Row(
          children: [
            Text(label,
                style: TextStyle(
                    fontWeight: isActive ? FontWeight.bold : FontWeight.normal,
                    color:
                        isActive ? const Color(0xFF0EA5E9) : Colors.black87)),
            const SizedBox(width: 8),
            CircleAvatar(
                radius: 10,
                backgroundColor:
                    isActive ? const Color(0xFF0EA5E9) : Colors.grey[200],
                child: Text('$count',
                    style: TextStyle(
                        fontSize: 10,
                        color: isActive ? Colors.white : Colors.black87))),
          ],
        ),
      ),
    );
  }

  Widget _buildPendingView(List<ApprovalRequest> requests) {
    if (requests.isEmpty) {
      return const Center(
          child: Text('All Caught Up!',
              style: TextStyle(
                  fontSize: 24,
                  fontWeight: FontWeight.bold,
                  color: Colors.grey)));
    }
    return ListView.separated(
      itemCount: requests.length,
      separatorBuilder: (context, index) => const SizedBox(height: 16),
      itemBuilder: (context, index) {
        final req = requests[index];
        return Card(
          elevation: 0,
          shape: RoundedRectangleBorder(
              borderRadius: BorderRadius.circular(12),
              side: BorderSide(color: Colors.grey[200]!)),
          child: Padding(
            padding: const EdgeInsets.all(20),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(req.id,
                            style: const TextStyle(
                                fontWeight: FontWeight.bold,
                                color: Colors.grey,
                                fontSize: 12)),
                        const SizedBox(height: 4),
                        Text(req.type,
                            style: const TextStyle(
                                fontWeight: FontWeight.bold, fontSize: 16)),
                        Text('👤 ${req.customerName}',
                            style: const TextStyle(color: Colors.grey)),
                      ],
                    ),
                    Column(
                      crossAxisAlignment: CrossAxisAlignment.end,
                      children: [
                        StatusChip(status: 'pending'),
                        const SizedBox(height: 4),
                        Text('by ${req.submittedByName}',
                            style: const TextStyle(fontSize: 12)),
                      ],
                    ),
                  ],
                ),
                const SizedBox(height: 16),
                _buildApprovalChain(req.chain),
                const SizedBox(height: 16),
                const Divider(height: 1),
                const SizedBox(height: 16),
                Row(
                  children: [
                    Expanded(
                      child: TextField(
                        decoration: InputDecoration(
                          hintText: 'Add comment (optional)...',
                          isDense: true,
                          border: OutlineInputBorder(
                              borderRadius: BorderRadius.circular(8)),
                        ),
                      ),
                    ),
                    const SizedBox(width: 12),
                    ElevatedButton.icon(
                      onPressed: () {},
                      icon: const Icon(Icons.check),
                      label: const Text('Approve'),
                      style: ElevatedButton.styleFrom(
                          backgroundColor: const Color(0xFF10B981),
                          foregroundColor: Colors.white),
                    ),
                    const SizedBox(width: 8),
                    ElevatedButton.icon(
                      onPressed: () {},
                      icon: const Icon(Icons.close),
                      label: const Text('Reject'),
                      style: ElevatedButton.styleFrom(
                          backgroundColor: Colors.red,
                          foregroundColor: Colors.white),
                    ),
                  ],
                ),
              ],
            ),
          ),
        );
      },
    );
  }

  Widget _buildHistoryView(List<ApprovalRequest> requests) {
    return Card(
      elevation: 0,
      shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(12),
          side: BorderSide(color: Colors.grey[200]!)),
      child: ListView.separated(
        itemCount: requests.length,
        separatorBuilder: (context, index) => const Divider(height: 1),
        itemBuilder: (context, index) {
          final req = requests[index];
          return ListTile(
            contentPadding:
                const EdgeInsets.symmetric(horizontal: 20, vertical: 8),
            leading: const Icon(Icons.verified_outlined, color: Colors.grey),
            title: Row(
              children: [
                Text(req.id,
                    style: const TextStyle(
                        fontWeight: FontWeight.bold,
                        fontSize: 12,
                        color: Colors.grey)),
                const SizedBox(width: 12),
                Text(req.type,
                    style: const TextStyle(fontWeight: FontWeight.bold)),
              ],
            ),
            subtitle: Text(
                '👤 ${req.customerName} · Submitted: ${req.submittedAt.substring(0, 10)}'),
            trailing: StatusChip(status: req.status),
          );
        },
      ),
    );
  }

  Widget _buildApprovalChain(List<Map<String, dynamic>> chain) {
    return Row(
      children: chain.asMap().entries.map((entry) {
        final step = entry.value;
        final isLast = entry.key == chain.length - 1;
        final icon = step['status'] == 'done'
            ? Icons.check_circle
            : (step['status'] == 'active'
                ? Icons.hourglass_bottom
                : Icons.circle_outlined);
        final color = step['status'] == 'done'
            ? Colors.green
            : (step['status'] == 'active' ? Colors.orange : Colors.grey);
        return Expanded(
          child: Row(
            children: [
              Expanded(
                child: Container(
                  padding: const EdgeInsets.all(8),
                  decoration: BoxDecoration(
                      color: color.withOpacity(0.1),
                      borderRadius: BorderRadius.circular(8),
                      border: Border.all(color: color.withOpacity(0.1))),
                  child: Column(
                    children: [
                      Icon(icon, color: color, size: 16),
                      const SizedBox(height: 4),
                      Text(step['step'],
                          style: const TextStyle(
                              fontSize: 10, fontWeight: FontWeight.bold),
                          textAlign: TextAlign.center),
                      if (step['by'] != null)
                        Text('by ${step['by']}',
                            style: const TextStyle(
                                fontSize: 9, color: Colors.grey),
                            textAlign: TextAlign.center),
                    ],
                  ),
                ),
              ),
              if (!isLast)
                const Padding(
                    padding: EdgeInsets.symmetric(horizontal: 4),
                    child: Icon(Icons.arrow_forward,
                        size: 16, color: Colors.grey)),
            ],
          ),
        );
      }).toList(),
    );
  }
}

class AuditLogPage extends StatelessWidget {
  const AuditLogPage({super.key});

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
                title: 'Audit Log',
                subtitle: '${AppData.auditLogs.length} audit events',
                icon: Icons.manage_search_outlined,
              ),
              ElevatedButton.icon(
                onPressed: () {},
                icon: const Icon(Icons.download),
                label: const Text('Export CSV'),
                style: ElevatedButton.styleFrom(
                    backgroundColor: Colors.white,
                    foregroundColor: Colors.black87),
              ),
            ],
          ),
        ),
        Expanded(
          child: Padding(
            padding: const EdgeInsets.symmetric(horizontal: 24),
            child: Card(
              elevation: 0,
              shape: RoundedRectangleBorder(
                  borderRadius: BorderRadius.circular(12),
                  side: BorderSide(color: Colors.grey[200]!)),
              child: ListView.separated(
                itemCount: AppData.auditLogs.length,
                separatorBuilder: (context, index) => const Divider(height: 1),
                itemBuilder: (context, index) {
                  final log = AppData.auditLogs[index];
                  final isUpdate = log.action == 'UPDATE';
                  return ListTile(
                    contentPadding:
                        const EdgeInsets.symmetric(horizontal: 20, vertical: 8),
                    leading: Column(
                      mainAxisAlignment: MainAxisAlignment.center,
                      children: [
                        Text(log.date.substring(0, 10),
                            style: const TextStyle(
                                fontSize: 10, color: Colors.grey)),
                        Text(log.date.substring(11, 16),
                            style:
                                const TextStyle(fontWeight: FontWeight.bold)),
                      ],
                    ),
                    title: Row(
                      children: [
                        Text(log.user,
                            style:
                                const TextStyle(fontWeight: FontWeight.bold)),
                        const SizedBox(width: 8),
                        Chip(
                            label: Text(log.role,
                                style: const TextStyle(fontSize: 9)),
                            visualDensity: VisualDensity.compact,
                            padding: EdgeInsets.zero),
                        const SizedBox(width: 8),
                        Chip(
                          label: Text(log.action,
                              style: TextStyle(
                                  fontSize: 10,
                                  color:
                                      isUpdate ? Colors.orange : Colors.green)),
                          backgroundColor:
                              (isUpdate ? Colors.orange : Colors.green)
                                  .withOpacity(0.1),
                          side: BorderSide.none,
                          visualDensity: VisualDensity.compact,
                          padding: EdgeInsets.zero,
                        ),
                      ],
                    ),
                    subtitle: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        const SizedBox(height: 4),
                        Text('${log.entity} (${log.entityId})',
                            style: const TextStyle(
                                fontWeight: FontWeight.bold,
                                color: Colors.black87)),
                        if (log.details != null) Text(log.details!),
                        if (log.oldValue != null && log.newValue != null)
                          Container(
                            margin: const EdgeInsets.only(top: 4),
                            padding: const EdgeInsets.all(8),
                            decoration: BoxDecoration(
                                color: Colors.grey[100],
                                borderRadius: BorderRadius.circular(4)),
                            child: Row(
                              children: [
                                Text(log.oldValue!,
                                    style: const TextStyle(
                                        color: Colors.red, fontSize: 12)),
                                const Padding(
                                    padding:
                                        EdgeInsets.symmetric(horizontal: 8),
                                    child: Icon(Icons.arrow_forward, size: 12)),
                                Text(log.newValue!,
                                    style: const TextStyle(
                                        color: Colors.green, fontSize: 12)),
                              ],
                            ),
                          ),
                      ],
                    ),
                    trailing: Text(log.ipAddress ?? '',
                        style:
                            const TextStyle(fontSize: 10, color: Colors.grey)),
                  );
                },
              ),
            ),
          ),
        ),
      ],
    );
  }
}

class SettingsPage extends StatefulWidget {
  const SettingsPage({super.key});

  @override
  State<SettingsPage> createState() => _SettingsPageState();
}

class _SettingsPageState extends State<SettingsPage> {
  String _activeTab = 'General System';

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Padding(
          padding: const EdgeInsets.all(24),
          child: HeaderBlock(
            title: 'Enterprise Settings',
            subtitle: 'Configure system parameters and rules',
            icon: Icons.settings_outlined,
          ),
        ),
        SizedBox(
          height: 800,
          child: Padding(
            padding: const EdgeInsets.symmetric(horizontal: 24),
            child: Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Container(
                  width: 250,
                  decoration: BoxDecoration(
                      color: Colors.white,
                      borderRadius: BorderRadius.circular(12),
                      border: Border.all(color: Colors.grey[200]!)),
                  child: Column(
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      _buildMenuItem('⚙️', 'General System'),
                      _buildMenuItem('🗺️', 'Multi-State / Regions'),
                      _buildMenuItem('📦', 'Products & Inventory'),
                      _buildMenuItem('🏦', 'Banks & Interest Rates'),
                      _buildMenuItem('💰', 'Subsidy Rules'),
                      _buildMenuItem('🔔', 'Notification Templates'),
                      _buildMenuItem('🔐', 'User Roles & Permissions'),
                      _buildMenuItem('🔌', 'API Ecosystem'),
                    ],
                  ),
                ),
                const SizedBox(width: 24),
                Expanded(
                  child: Card(
                    elevation: 0,
                    shape: RoundedRectangleBorder(
                        borderRadius: BorderRadius.circular(12),
                        side: BorderSide(color: Colors.grey[200]!)),
                    child: Padding(
                      padding: const EdgeInsets.all(32),
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          if (_activeTab == 'General System') ..._buildGeneralSystem(),
                          if (_activeTab == 'Multi-State / Regions') ..._buildMultiState(),
                          if (_activeTab == 'API Ecosystem') ..._buildApiEcosystem(),
                          if (_activeTab == 'Products & Inventory') ..._buildProductsInventory(),
                          if (_activeTab == 'Banks & Interest Rates') ..._buildBanks(),
                          if (_activeTab == 'Subsidy Rules') ..._buildSubsidyRules(),
                          if (_activeTab == 'Notification Templates') ..._buildNotifications(),
                          if (_activeTab == 'User Roles & Permissions') ..._buildUserRoles(),
                        ],
                      ),
                    ),
                  ),
                ),
              ],
            ),
          ),
        ),
      ],
    );
  }

  Widget _buildMenuItem(String emoji, String title) {
    bool isActive = _activeTab == title;
    return ListTile(
      selected: isActive,
      selectedTileColor: Colors.blue[50],
      leading: Text(emoji, style: const TextStyle(fontSize: 16)),
      title: Text(title,
          style: TextStyle(
              fontWeight: isActive ? FontWeight.bold : FontWeight.normal,
              color: isActive ? const Color(0xFF0EA5E9) : Colors.black87)),
      onTap: () => setState(() => _activeTab = title),
    );
  }

  List<Widget> _buildGeneralSystem() {
    return [
      const Text('General Settings', style: TextStyle(fontSize: 20, fontWeight: FontWeight.bold)),
      const SizedBox(height: 24),
      const Text('Company Name', style: TextStyle(fontWeight: FontWeight.bold, color: Colors.grey)),
      const SizedBox(height: 8),
      TextField(
        controller: TextEditingController(text: 'Mirror Solar Vision'),
        decoration: InputDecoration(border: OutlineInputBorder(borderRadius: BorderRadius.circular(8))),
      ),
      const SizedBox(height: 24),
      const SizedBox(height: 24),
      const Divider(),
      const SizedBox(height: 16),
      ElevatedButton(
        onPressed: () {},
        style: ElevatedButton.styleFrom(backgroundColor: const Color(0xFF0EA5E9), foregroundColor: Colors.white, padding: const EdgeInsets.symmetric(horizontal: 32, vertical: 16)),
        child: const Text('Save Changes'),
      ),
    ];
  }

  List<Widget> _buildMultiState() {
    return [
      const Text('Multi-State Operations', style: TextStyle(fontSize: 20, fontWeight: FontWeight.bold)),
      const SizedBox(height: 8),
      const Text('Configure data silos and operations for different states.', style: TextStyle(color: Colors.grey)),
      const SizedBox(height: 24),
      ListTile(
        title: const Text('Andhra Pradesh', style: TextStyle(fontWeight: FontWeight.bold)),
        subtitle: const Text('Active · Headquarters'),
        trailing: const Icon(Icons.check_circle, color: Colors.green),
        tileColor: Colors.grey[50],
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(8)),
      ),
      const SizedBox(height: 12),
      ListTile(
        title: const Text('Telangana', style: TextStyle(fontWeight: FontWeight.bold)),
        subtitle: const Text('Onboarding · 12 Franchises'),
        trailing: OutlinedButton(onPressed: () {}, child: const Text('Configure')),
        tileColor: Colors.grey[50],
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(8)),
      ),
      const SizedBox(height: 24),
      ElevatedButton.icon(
        onPressed: () {},
        icon: const Icon(Icons.add),
        label: const Text('Add New State'),
      )
    ];
  }

  List<Widget> _buildApiEcosystem() {
    return [
      const Text('API Ecosystem', style: TextStyle(fontSize: 20, fontWeight: FontWeight.bold)),
      const SizedBox(height: 8),
      const Text('Manage third-party API keys and webhooks (Banking, Logistics).', style: TextStyle(color: Colors.grey)),
      const SizedBox(height: 24),
      ListTile(
        title: const Text('HDFC Bank API (Subsidies/Loans)'),
        subtitle: const Text('Key: sk_live_849...'),
        trailing: const Icon(Icons.check_circle, color: Colors.green),
      ),
      ListTile(
        title: const Text('Delhivery Logistics (Material Tracker)'),
        subtitle: const Text('Key: dlh_test_12...'),
        trailing: const Icon(Icons.warning, color: Colors.orange),
      ),
      const SizedBox(height: 24),
      ElevatedButton.icon(
        onPressed: () {},
        icon: const Icon(Icons.vpn_key),
        label: const Text('Generate New Key'),
      )
    ];
  }
  List<Widget> _buildProductsInventory() {
    return [
      const Text('Products & Inventory', style: TextStyle(fontSize: 20, fontWeight: FontWeight.bold)),
      const SizedBox(height: 24),
      ListTile(
        title: const Text('Solar Panels (500W Monocrystalline)'),
        subtitle: const Text('Stock: 1,450 units | Reorder Level: 200'),
        trailing: OutlinedButton(onPressed: () {}, child: const Text('Manage')),
      ),
      ListTile(
        title: const Text('Inverters (5kW Hybrid)'),
        subtitle: const Text('Stock: 120 units | Reorder Level: 50'),
        trailing: OutlinedButton(onPressed: () {}, child: const Text('Manage')),
      ),
    ];
  }

  List<Widget> _buildBanks() {
    return [
      const Text('Banks & Interest Rates', style: TextStyle(fontSize: 20, fontWeight: FontWeight.bold)),
      const SizedBox(height: 24),
      ListTile(
        title: const Text('SBI Solar Finance'),
        subtitle: const Text('Interest Rate: 8.5% p.a. | Max Tenure: 10 Years'),
        trailing: OutlinedButton(onPressed: () {}, child: const Text('Edit')),
      ),
      ListTile(
        title: const Text('HDFC Green EMI'),
        subtitle: const Text('Interest Rate: 9.0% p.a. | Max Tenure: 7 Years'),
        trailing: OutlinedButton(onPressed: () {}, child: const Text('Edit')),
      ),
    ];
  }

  List<Widget> _buildSubsidyRules() {
    return [
      const Text('Subsidy Rules (PM Surya Ghar)', style: TextStyle(fontSize: 20, fontWeight: FontWeight.bold)),
      const SizedBox(height: 24),
      ListTile(
        title: const Text('Up to 2 kW'),
        subtitle: const Text('Subsidy: ₹30,000 per kW'),
      ),
      ListTile(
        title: const Text('Additional 1 kW (up to 3 kW)'),
        subtitle: const Text('Subsidy: ₹18,000 for the additional kW'),
      ),
      ListTile(
        title: const Text('Above 3 kW'),
        subtitle: const Text('Max Subsidy: ₹78,000'),
      ),
    ];
  }

  List<Widget> _buildNotifications() {
    return [
      const Text('Notification Templates', style: TextStyle(fontSize: 20, fontWeight: FontWeight.bold)),
      const SizedBox(height: 24),
      ListTile(
        title: const Text('Quote Sent (WhatsApp)'),
        subtitle: const Text('Template: "Hi {{name}}, your solar quote #{{quote_id}} is ready..."'),
        trailing: const Icon(Icons.edit),
      ),
      ListTile(
        title: const Text('Installation Scheduled (Email)'),
        subtitle: const Text('Template: "Your installation is scheduled for {{date}}..."'),
        trailing: const Icon(Icons.edit),
      ),
    ];
  }

  List<Widget> _buildUserRoles() {
    return [
      const Text('User Roles & Permissions', style: TextStyle(fontSize: 20, fontWeight: FontWeight.bold)),
      const SizedBox(height: 24),
      ListTile(
        title: const Text('Super Admin'),
        subtitle: const Text('Full system access'),
        trailing: OutlinedButton(onPressed: () {}, child: const Text('Manage Users')),
      ),
      ListTile(
        title: const Text('State Manager'),
        subtitle: const Text('Access restricted to assigned state data'),
        trailing: OutlinedButton(onPressed: () {}, child: const Text('Manage Users')),
      ),
    ];
  }
}
