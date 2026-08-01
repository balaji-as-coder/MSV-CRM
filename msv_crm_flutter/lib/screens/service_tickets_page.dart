import 'package:flutter/material.dart';
import '../widgets/ui_components.dart';

// Dummy data for Service Tickets
final List<Map<String, dynamic>> dummyTickets = [
  {
    'id': 'TCK-1029',
    'customerName': 'Ramesh Kumar',
    'issue': 'Inverter offline (WiFi disconnected)',
    'type': 'Complaint',
    'status': 'Open',
    'priority': 'Medium',
    'assignedTo': null,
    'date': '2024-08-12',
  },
  {
    'id': 'TCK-1030',
    'customerName': 'Srinivas Rao',
    'issue': 'Annual Maintenance Check',
    'type': 'AMC',
    'status': 'Assigned',
    'priority': 'Low',
    'assignedTo': 'Tech. Mahesh',
    'date': '2024-08-13',
  },
  {
    'id': 'TCK-1031',
    'customerName': 'KV Sharma',
    'issue': 'Panel physical damage reported',
    'type': 'Warranty',
    'status': 'In Progress',
    'priority': 'High',
    'assignedTo': 'Tech. Suresh',
    'date': '2024-08-14',
  },
];

class ServiceTicketsPage extends StatefulWidget {
  const ServiceTicketsPage({super.key});

  @override
  State<ServiceTicketsPage> createState() => _ServiceTicketsPageState();
}

class _ServiceTicketsPageState extends State<ServiceTicketsPage> {
  final List<String> _statuses = ['Open', 'Assigned', 'In Progress', 'Resolved'];

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        HeaderBlock(
          icon: Icons.support_agent_outlined,
          title: 'Service & Support Tickets',
          subtitle: 'Manage Complaints, AMCs, Warranty claims, and Field assignments.',
          actions: [
            ElevatedButton.icon(
              onPressed: () {},
              icon: const Icon(Icons.add),
              label: const Text('Create Ticket'),
            ),
          ],
        ),
        const SizedBox(height: 18),
        ResponsiveGrid(
          children: [
            MetricCard(
              title: 'Open Tickets',
              value: '${dummyTickets.where((t) => t['status'] == 'Open').length}',
              icon: Icons.warning_amber_rounded,
              color: Colors.red,
            ),
            MetricCard(
              title: 'Active AMCs',
              value: '142',
              icon: Icons.verified_user_outlined,
              color: Colors.blue,
            ),
            MetricCard(
              title: 'Avg Resolution Time',
              value: '2.4 Days',
              icon: Icons.timer_outlined,
              color: Colors.green,
            ),
          ],
        ),
        const SizedBox(height: 24),
        SingleChildScrollView(
          scrollDirection: Axis.horizontal,
          child: Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: _statuses.map((status) => _buildKanbanColumn(status)).toList(),
          ),
        ),
      ],
    );
  }

  Widget _buildKanbanColumn(String status) {
    final tickets = dummyTickets.where((t) => t['status'] == status).toList();
    Color statusColor;
    switch (status) {
      case 'Open':
        statusColor = Colors.red;
        break;
      case 'Assigned':
        statusColor = Colors.orange;
        break;
      case 'In Progress':
        statusColor = Colors.blue;
        break;
      case 'Resolved':
        statusColor = Colors.green;
        break;
      default:
        statusColor = Colors.grey;
    }

    return SizedBox(
      width: 320,
      child: Card(
        margin: const EdgeInsets.only(right: 16),
        color: Theme.of(context).colorScheme.surfaceContainerHighest,
        child: Padding(
          padding: const EdgeInsets.all(16.0),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                children: [
                  Icon(Icons.circle, size: 12, color: statusColor),
                  const SizedBox(width: 8),
                  Text(
                    status.toUpperCase(),
                    style: const TextStyle(fontWeight: FontWeight.bold),
                  ),
                  const Spacer(),
                  Container(
                    padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 2),
                    decoration: BoxDecoration(
                      color: statusColor.withOpacity(0.1),
                      borderRadius: BorderRadius.circular(12),
                    ),
                    child: Text('${tickets.length}', style: TextStyle(color: statusColor, fontWeight: FontWeight.bold)),
                  ),
                ],
              ),
              const SizedBox(height: 16),
              for (var ticket in tickets)
                Card(
                  margin: const EdgeInsets.only(bottom: 12),
                  child: Padding(
                    padding: const EdgeInsets.all(16.0),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Row(
                          mainAxisAlignment: MainAxisAlignment.spaceBetween,
                          children: [
                            Text(ticket['id'], style: const TextStyle(color: Colors.grey, fontSize: 12)),
                            StatusChip(status: ticket['priority']),
                          ],
                        ),
                        const SizedBox(height: 8),
                        Text(ticket['customerName'], style: const TextStyle(fontWeight: FontWeight.bold)),
                        const SizedBox(height: 4),
                        Text(ticket['issue'], maxLines: 2, overflow: TextOverflow.ellipsis),
                        const SizedBox(height: 12),
                        Row(
                          children: [
                            Icon(Icons.label_outline, size: 14, color: Theme.of(context).colorScheme.primary),
                            const SizedBox(width: 4),
                            Text(ticket['type'], style: const TextStyle(fontSize: 12)),
                          ],
                        ),
                        if (ticket['assignedTo'] != null) ...[
                          const SizedBox(height: 8),
                          Row(
                            children: [
                              const Icon(Icons.person_outline, size: 14),
                              const SizedBox(width: 4),
                              Text('Assigned to: ${ticket['assignedTo']}', style: const TextStyle(fontSize: 12)),
                            ],
                          ),
                        ],
                        if (status == 'Open') ...[
                          const SizedBox(height: 12),
                          SizedBox(
                            width: double.infinity,
                            child: OutlinedButton(
                              onPressed: () {},
                              child: const Text('Assign Technician'),
                            ),
                          ),
                        ],
                      ],
                    ),
                  ),
                ),
            ],
          ),
        ),
      ),
    );
  }
}
