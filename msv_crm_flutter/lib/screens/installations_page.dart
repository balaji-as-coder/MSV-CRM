import 'package:flutter/material.dart';
import '../data/app_data.dart';
import '../widgets/ui_components.dart';

class InstallationsPage extends StatelessWidget {
  const InstallationsPage({super.key});

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Padding(
          padding: const EdgeInsets.all(24),
          child: HeaderBlock(
            title: 'Installation Tracking',
            subtitle: 'Dashboard / Installations',
            icon: Icons.construction_outlined,
          ),
        ),
        Padding(
          padding: const EdgeInsets.symmetric(horizontal: 24),
          child: Row(
            children: [
              Expanded(
                  child: _buildStatCard(
                      'Total',
                      '${AppData.installations.length}',
                      Icons.construction_outlined,
                      const Color(0xFF0EA5E9))),
              const SizedBox(width: 16),
              Expanded(
                  child: _buildStatCard(
                      'Scheduled',
                      '${AppData.installations.where((i) => i.status == 'scheduled').length}',
                      Icons.calendar_month,
                      const Color(0xFFF59E0B))),
              const SizedBox(width: 16),
              Expanded(
                  child: _buildStatCard(
                      'Completed',
                      '${AppData.installations.where((i) => i.status == 'completed').length}',
                      Icons.check_circle,
                      const Color(0xFF10B981))),
              const SizedBox(width: 16),
              Expanded(
                  child: _buildStatCard(
                      'Pending',
                      '${AppData.installations.where((i) => i.status == 'pending').length}',
                      Icons.pending_actions,
                      const Color(0xFFEC4899))),
            ],
          ),
        ),
        const SizedBox(height: 24),
        Expanded(
          child: Padding(
            padding: const EdgeInsets.symmetric(horizontal: 24),
            child: Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Expanded(flex: 2, child: _buildInstallationSchedule()),
                const SizedBox(width: 24),
                Expanded(flex: 1, child: _buildUpcomingEvents()),
              ],
            ),
          ),
        ),
      ],
    );
  }

  Widget _buildStatCard(
      String label, String value, IconData icon, Color color) {
    return Container(
      padding: const EdgeInsets.all(20),
      decoration: BoxDecoration(
          color: Colors.white,
          borderRadius: BorderRadius.circular(12),
          border: Border.all(color: Colors.grey[200]!)),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(label,
                  style: const TextStyle(
                      color: Colors.grey, fontWeight: FontWeight.bold)),
              const SizedBox(height: 4),
              Text(value,
                  style: const TextStyle(
                      fontSize: 24, fontWeight: FontWeight.bold)),
            ],
          ),
          Container(
            padding: const EdgeInsets.all(12),
            decoration: BoxDecoration(
                color: color.withOpacity(0.1),
                borderRadius: BorderRadius.circular(12)),
            child: Icon(icon, color: color),
          ),
        ],
      ),
    );
  }

  Widget _buildInstallationSchedule() {
    return Card(
      elevation: 0,
      shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(12),
          side: BorderSide(color: Colors.grey[200]!)),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          const Padding(
            padding: EdgeInsets.all(20),
            child: Text('Installation Schedule',
                style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
          ),
          const Divider(height: 1),
          Expanded(
            child: ListView.separated(
              itemCount: AppData.installations.length,
              separatorBuilder: (context, index) => const Divider(height: 1),
              itemBuilder: (context, index) {
                final inst = AppData.installations[index];
                final color = inst.status == 'completed'
                    ? const Color(0xFF10B981)
                    : (inst.status == 'scheduled'
                        ? const Color(0xFF3B82F6)
                        : const Color(0xFFF59E0B));
                return ListTile(
                  contentPadding: const EdgeInsets.all(20),
                  leading: Container(
                    padding: const EdgeInsets.all(12),
                    decoration: BoxDecoration(
                        color: color.withOpacity(0.1),
                        borderRadius: BorderRadius.circular(8)),
                    child: Icon(
                        inst.status == 'completed'
                            ? Icons.check_circle
                            : Icons.construction,
                        color: color),
                  ),
                  title: Text(inst.customerName,
                      style: const TextStyle(fontWeight: FontWeight.bold)),
                  subtitle: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      const SizedBox(height: 4),
                      Text(
                          '${inst.systemSize} · ${inst.address} · Tech: ${inst.technicianName}'),
                      if (inst.notes != null) ...[
                        const SizedBox(height: 4),
                        Text(inst.notes!,
                            style: const TextStyle(
                                color: Colors.grey,
                                fontStyle: FontStyle.italic)),
                      ],
                    ],
                  ),
                  trailing: Column(
                    mainAxisAlignment: MainAxisAlignment.center,
                    crossAxisAlignment: CrossAxisAlignment.end,
                    children: [
                      Chip(
                        label: Text(inst.status.toUpperCase(),
                            style: TextStyle(
                                color: color,
                                fontSize: 10,
                                fontWeight: FontWeight.bold)),
                        backgroundColor: color.withOpacity(0.1),
                        side: BorderSide.none,
                      ),
                      const SizedBox(height: 4),
                      Text(inst.scheduledDate,
                          style: const TextStyle(
                              fontSize: 12, color: Colors.grey)),
                    ],
                  ),
                );
              },
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildUpcomingEvents() {
    final events = AppData.calendarEvents
        .where((e) => e.type == 'installation' || e.type == 'site_visit')
        .toList();
    return Card(
      elevation: 0,
      shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(12),
          side: BorderSide(color: Colors.grey[200]!)),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          const Padding(
            padding: EdgeInsets.all(20),
            child: Text('Upcoming Events',
                style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
          ),
          const Divider(height: 1),
          Expanded(
            child: ListView.builder(
              padding: const EdgeInsets.all(20),
              itemCount: events.length,
              itemBuilder: (context, index) {
                final e = events[index];
                return Padding(
                  padding: const EdgeInsets.only(bottom: 16),
                  child: Row(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      const Padding(
                        padding: EdgeInsets.only(top: 4, right: 12),
                        child: Icon(Icons.circle,
                            size: 10, color: Color(0xFF0EA5E9)),
                      ),
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(e.date,
                                style: const TextStyle(
                                    fontWeight: FontWeight.bold,
                                    color: Color(0xFF0EA5E9))),
                            const SizedBox(height: 4),
                            Text(e.title,
                                style: const TextStyle(
                                    fontWeight: FontWeight.bold)),
                            Text(e.type.replaceAll('_', ' '),
                                style: const TextStyle(
                                    color: Colors.grey, fontSize: 12)),
                          ],
                        ),
                      ),
                    ],
                  ),
                );
              },
            ),
          ),
        ],
      ),
    );
  }
}
