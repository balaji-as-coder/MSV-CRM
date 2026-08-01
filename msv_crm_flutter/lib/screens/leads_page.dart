import 'package:flutter/material.dart';
import '../models/models.dart';
import '../data/app_data.dart';
import '../core/utils.dart';
import '../widgets/ui_components.dart';
import 'customer_crm_page.dart';

class LeadsPage extends StatelessWidget {
  const LeadsPage({
    super.key,
    required this.leads,
    required this.view,
    required this.onViewChanged,
    required this.onAddLead,
  });

  final List<Lead> leads;
  final String view;
  final ValueChanged<String> onViewChanged;
  final ValueChanged<Lead> onAddLead;

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        HeaderBlock(
          icon: Icons.groups_outlined,
          title: 'Lead Management',
          subtitle: 'Track enquiries, assignments, site details, and conversion status.',
          actions: [
            SegmentedButton<String>(
              segments: const [
                ButtonSegment(
                  value: 'list',
                  icon: Icon(Icons.view_list_outlined),
                  label: Text('List'),
                ),
                ButtonSegment(
                  value: 'kanban',
                  icon: Icon(Icons.view_kanban_outlined),
                  label: Text('Kanban'),
                ),
              ],
              selected: {view},
              onSelectionChanged: (value) => onViewChanged(value.first),
            ),
            FilledButton.icon(
              onPressed: () => _showAddLead(context),
              icon: const Icon(Icons.add),
              label: const Text('Add Lead'),
            ),
          ],
        ),
        const SizedBox(height: 18),
        ResponsiveGrid(
          children: [
            for (final status in AppData.leadStatuses)
              MetricCard(
                label: status.label,
                value: '${leads.where((lead) => lead.status == status.id).length}',
                icon: Icons.circle,
                color: status.color,
              ),
          ],
        ),
        const SizedBox(height: 20),
        if (view == 'list') LeadsTable(leads: leads) else LeadsKanban(leads: leads),
      ],
    );
  }

  void _showAddLead(BuildContext context) {
    showDialog<void>(
      context: context,
      builder: (context) => AddLeadDialog(onAddLead: onAddLead),
    );
  }
}

class LeadsTable extends StatelessWidget {
  const LeadsTable({super.key, required this.leads});

  final List<Lead> leads;

  @override
  Widget build(BuildContext context) {
    return Card(
      child: SingleChildScrollView(
        scrollDirection: Axis.horizontal,
        child: DataTable(
          columns: const [
            DataColumn(label: Text('Lead')),
            DataColumn(label: Text('City')),
            DataColumn(label: Text('System')),
            DataColumn(label: Text('Status')),
            DataColumn(label: Text('Priority')),
            DataColumn(label: Text('Value')),
            DataColumn(label: Text('Date')),
          ],
          rows: [
            for (final lead in leads)
              DataRow(
                onSelectChanged: (_) {
                  Navigator.push(
                    context,
                    MaterialPageRoute(
                      builder: (_) => CustomerCrmPage(customerId: lead.id),
                    ),
                  );
                },
                cells: [
                  DataCell(
                    SizedBox(
                      width: 250,
                      child: Row(
                        children: [
                          CircleAvatar(
                            radius: 16,
                            backgroundColor: avatarColor(lead.name),
                            child: Text(initials(lead.name)),
                          ),
                          const SizedBox(width: 10),
                          Expanded(
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              mainAxisAlignment: MainAxisAlignment.center,
                              children: [
                                Text(
                                  lead.name,
                                  maxLines: 1,
                                  overflow: TextOverflow.ellipsis,
                                  style: const TextStyle(fontWeight: FontWeight.w700),
                                ),
                                Text(lead.phone),
                              ],
                            ),
                          ),
                        ],
                      ),
                    ),
                  ),
                  DataCell(Text(lead.city)),
                  DataCell(Text(lead.systemSize)),
                  DataCell(StatusChip(label: lead.status, color: statusColor(lead.status))),
                  DataCell(StatusChip(label: lead.priority, color: priorityColor(lead.priority))),
                  DataCell(Text(money(lead.value))),
                  DataCell(Text(lead.createdAt)),
                ],
              ),
          ],
        ),
      ),
    );
  }
}

class LeadsKanban extends StatelessWidget {
  const LeadsKanban({super.key, required this.leads});

  final List<Lead> leads;

  @override
  Widget build(BuildContext context) {
    return SingleChildScrollView(
      scrollDirection: Axis.horizontal,
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          for (final status in AppData.leadStatuses)
            SizedBox(
              width: 290,
              child: Card(
                margin: const EdgeInsets.only(right: 14),
                child: Padding(
                  padding: const EdgeInsets.all(14),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Row(
                        children: [
                          Icon(Icons.circle, size: 10, color: status.color),
                          const SizedBox(width: 8),
                          Expanded(
                            child: Text(
                              status.label,
                              style: const TextStyle(fontWeight: FontWeight.w800),
                            ),
                          ),
                          Text('${leads.where((l) => l.status == status.id).length}'),
                        ],
                      ),
                      const SizedBox(height: 12),
                      for (final lead in leads.where((l) => l.status == status.id))
                        InkWell(
                          onTap: () {
                            Navigator.push(
                              context,
                              MaterialPageRoute(
                                builder: (_) => CustomerCrmPage(customerId: lead.id),
                              ),
                            );
                          },
                          child: Container(
                            margin: const EdgeInsets.only(bottom: 10),
                            padding: const EdgeInsets.all(12),
                            decoration: BoxDecoration(
                              borderRadius: BorderRadius.circular(8),
                              border: Border.all(color: Theme.of(context).dividerColor),
                            ),
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                Text(
                                  lead.name,
                                  maxLines: 2,
                                  overflow: TextOverflow.ellipsis,
                                  style: const TextStyle(fontWeight: FontWeight.w700),
                                ),
                                const SizedBox(height: 6),
                                Text('${lead.systemSize} - ${lead.city}'),
                                const SizedBox(height: 10),
                                Row(
                                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                                  children: [
                                    Text(money(lead.value)),
                                    CircleAvatar(
                                      radius: 15,
                                      backgroundColor: avatarColor(lead.name),
                                      child: Text(initials(lead.name)),
                                    ),
                                  ],
                                ),
                              ],
                            ),
                          ),
                        ),
                    ],
                  ),
                ),
              ),
            ),
        ],
      ),
    );
  }
}

class AddLeadDialog extends StatefulWidget {
  const AddLeadDialog({super.key, required this.onAddLead});

  final ValueChanged<Lead> onAddLead;

  @override
  State<AddLeadDialog> createState() => _AddLeadDialogState();
}

class _AddLeadDialogState extends State<AddLeadDialog> {
  final _name = TextEditingController();
  final _phone = TextEditingController();
  final _city = TextEditingController(text: 'Eluru');
  final _systemSize = TextEditingController(text: '3.000 kWp');
  String _priority = 'high';

  @override
  void dispose() {
    _name.dispose();
    _phone.dispose();
    _city.dispose();
    _systemSize.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return AlertDialog(
      title: const Text('Add New Lead'),
      content: SizedBox(
        width: 460,
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            TextField(
              controller: _name,
              decoration: const InputDecoration(labelText: 'Customer name'),
            ),
            const SizedBox(height: 12),
            TextField(
              controller: _phone,
              keyboardType: TextInputType.phone,
              decoration: const InputDecoration(labelText: 'Phone'),
            ),
            const SizedBox(height: 12),
            TextField(
              controller: _city,
              decoration: const InputDecoration(labelText: 'City'),
            ),
            const SizedBox(height: 12),
            TextField(
              controller: _systemSize,
              decoration: const InputDecoration(labelText: 'System size'),
            ),
            const SizedBox(height: 12),
            DropdownButtonFormField<String>(
              value: _priority,
              decoration: const InputDecoration(labelText: 'Priority'),
              items: ['low', 'medium', 'high']
                  .map((value) => DropdownMenuItem(value: value, child: Text(value)))
                  .toList(),
              onChanged: (value) => setState(() => _priority = value ?? 'high'),
            ),
          ],
        ),
      ),
      actions: [
        TextButton(
          onPressed: () => Navigator.of(context).pop(),
          child: const Text('Cancel'),
        ),
        FilledButton(
          onPressed: _save,
          child: const Text('Save Lead'),
        ),
      ],
    );
  }

  void _save() {
    if (_name.text.trim().isEmpty || _phone.text.trim().isEmpty) return;
    widget.onAddLead(
      Lead(
        id: 'LED-${DateTime.now().millisecondsSinceEpoch}',
        name: _name.text.trim(),
        email: 'contact@example.com',
        phone: _phone.text.trim(),
        source: 'Direct',
        status: 'new',
        priority: _priority,
        city: _city.text.trim(),
        state: 'AP',
        systemSize: _systemSize.text.trim(),
        value: 210000,
        createdAt: DateTime.now().toIso8601String().substring(0, 10),
        dealerId: 'DLR-001',
      ),
    );
    Navigator.of(context).pop();
  }
}
