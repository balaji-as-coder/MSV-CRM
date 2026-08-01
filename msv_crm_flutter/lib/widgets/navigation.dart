import 'package:flutter/material.dart';
import '../models/models.dart';
import '../data/app_data.dart';
import '../core/utils.dart';

class SideNav extends StatelessWidget {
  const SideNav({
    super.key,
    required this.user,
    required this.selectedModule,
    required this.onSelect,
    required this.onLogout,
  });

  final AppUser user;
  final String selectedModule;
  final ValueChanged<String> onSelect;
  final VoidCallback onLogout;

  @override
  Widget build(BuildContext context) {
    final modules = AppData.roles[user.role]!.modules;
    final grouped = AppData.moduleGroups
        .map((group) => ModuleGroup(
              group.title,
              group.modules.where(modules.contains).toList(),
            ))
        .where((group) => group.modules.isNotEmpty)
        .toList();

    return Material(
      color: Theme.of(context).colorScheme.surface,
      child: SafeArea(
        child: Column(
          children: [
            Padding(
              padding: const EdgeInsets.all(20),
              child: Row(
                children: [
                  Container(
                    width: 42,
                    height: 42,
                    decoration: BoxDecoration(
                      borderRadius: BorderRadius.circular(8),
                      gradient: const LinearGradient(
                        colors: [Color(0xFFF59E0B), Color(0xFFF97316)],
                      ),
                    ),
                    child: const Icon(Icons.wb_sunny, color: Colors.white),
                  ),
                  const SizedBox(width: 12),
                  Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        'MSV',
                        style: Theme.of(context).textTheme.titleLarge?.copyWith(
                              fontWeight: FontWeight.w800,
                            ),
                      ),
                      Text(
                        'CRM',
                        style: Theme.of(context).textTheme.labelMedium,
                      ),
                    ],
                  ),
                ],
              ),
            ),
            Expanded(
              child: ListView(
                padding: const EdgeInsets.symmetric(horizontal: 12),
                children: [
                  for (final group in grouped) ...[
                    if (group.title != null)
                      Padding(
                        padding:
                            const EdgeInsets.fromLTRB(12, 18, 12, 6),
                        child: Text(
                          group.title!.toUpperCase(),
                          style: Theme.of(context).textTheme.labelSmall,
                        ),
                      ),
                    for (final moduleId in group.modules)
                      NavTile(
                        module: AppData.modules[moduleId]!,
                        selected: selectedModule == moduleId,
                        badge: AppData.badges[moduleId],
                        onTap: () => onSelect(moduleId),
                      ),
                  ],
                ],
              ),
            ),
            Padding(
              padding: const EdgeInsets.all(16),
              child: Row(
                children: [
                  CircleAvatar(
                    backgroundColor: roleColor(user.role),
                    child: Text(user.avatar),
                  ),
                  const SizedBox(width: 10),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          user.name,
                          maxLines: 1,
                          overflow: TextOverflow.ellipsis,
                          style: const TextStyle(fontWeight: FontWeight.w700),
                        ),
                        Text(
                          AppData.roles[user.role]!.label,
                          maxLines: 1,
                          overflow: TextOverflow.ellipsis,
                          style: Theme.of(context).textTheme.bodySmall,
                        ),
                      ],
                    ),
                  ),
                  IconButton(
                    tooltip: 'Sign out',
                    icon: const Icon(Icons.logout),
                    onPressed: onLogout,
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class NavTile extends StatelessWidget {
  const NavTile({
    super.key,
    required this.module,
    required this.selected,
    required this.onTap,
    this.badge,
  });

  final ModuleInfo module;
  final bool selected;
  final VoidCallback onTap;
  final int? badge;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 4),
      child: ListTile(
        selected: selected,
        selectedTileColor: Theme.of(context).colorScheme.primary.withOpacity(0.1),
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(8)),
        leading: Icon(module.icon),
        title: Text(module.label),
        trailing: badge == null
            ? null
            : Badge(
                label: Text('$badge'),
                backgroundColor: Theme.of(context).colorScheme.secondary,
              ),
        onTap: onTap,
      ),
    );
  }
}
