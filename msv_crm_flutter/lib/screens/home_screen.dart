import 'package:flutter/material.dart';
import '../models/models.dart';
import '../data/app_data.dart';
import '../core/utils.dart';
import '../widgets/navigation.dart';
import '../widgets/ui_components.dart';
import 'login_screen.dart';
import 'module_host.dart';

class CrmHome extends StatefulWidget {
  const CrmHome({
    super.key,
    required this.darkMode,
    required this.onThemeChanged,
  });

  final bool darkMode;
  final VoidCallback onThemeChanged;

  @override
  State<CrmHome> createState() => _CrmHomeState();
}

class _CrmHomeState extends State<CrmHome> {
  AppUser? _user;
  String _selectedModule = 'dashboard';
  String _leadView = 'list';
  String _search = '';
  late List<Lead> _leads;

  @override
  void initState() {
    super.initState();
    _leads = List.of(AppData.leads);
  }

  void _login(AppUser user) {
    setState(() {
      _user = user;
      _selectedModule = user.role == 'customer'
          ? 'customer_portal'
          : user.role == 'technician'
              ? 'technician_portal'
              : 'dashboard';
    });
  }

  void _logout() {
    setState(() {
      _user = null;
      _selectedModule = 'dashboard';
      _search = '';
    });
  }

  void _selectModule(String module) {
    setState(() => _selectedModule = module);
  }

  void _addLead(Lead lead) {
    setState(() => _leads.insert(0, lead));
  }

  @override
  Widget build(BuildContext context) {
    final user = _user;
    if (user == null) {
      return LoginScreen(onLogin: _login, darkMode: widget.darkMode);
    }

    return LayoutBuilder(
      builder: (context, constraints) {
        final desktop = constraints.maxWidth >= 1024;
        final body = Row(
          children: [
            if (desktop)
              SizedBox(
                width: 284,
                child: SideNav(
                  user: user,
                  selectedModule: _selectedModule,
                  onSelect: _selectModule,
                  onLogout: _logout,
                ),
              ),
            Expanded(
              child: Scaffold(
                drawer: desktop
                    ? null
                    : Drawer(
                        width: 300,
                        child: SideNav(
                          user: user,
                          selectedModule: _selectedModule,
                          onSelect: (module) {
                            Navigator.of(context).pop();
                            _selectModule(module);
                          },
                          onLogout: () {
                            Navigator.of(context).pop();
                            _logout();
                          },
                        ),
                      ),
                appBar: AppBar(
                  elevation: 0,
                  titleSpacing: desktop ? 24 : 0,
                  leading: desktop
                      ? null
                      : Builder(
                          builder: (context) => IconButton(
                            icon: const Icon(Icons.menu),
                            tooltip: 'Menu',
                            onPressed: () => Scaffold.of(context).openDrawer(),
                          ),
                        ),
                  title: SearchField(
                    value: _search,
                    onChanged: (value) => setState(() => _search = value),
                  ),
                  actions: [
                    IconButton(
                      tooltip: 'Switch theme',
                      icon: Icon(
                        widget.darkMode ? Icons.light_mode : Icons.dark_mode,
                      ),
                      onPressed: widget.onThemeChanged,
                    ),
                    IconButton(
                      tooltip: 'Notifications',
                      icon: Badge(
                        label: Text('${AppData.notifications.length}'),
                        child: const Icon(Icons.notifications_outlined),
                      ),
                      onPressed: () => _showNotifications(context),
                    ),
                    Padding(
                      padding: const EdgeInsets.only(right: 16),
                      child: CircleAvatar(
                        backgroundColor: roleColor(user.role),
                        child: Text(user.avatar),
                      ),
                    ),
                  ],
                ),
                body: ModuleHost(
                  module: _selectedModule,
                  user: user,
                  leads: _filteredLeads(user, _search),
                  allLeads: _leads,
                  projects: _filteredProjects(user, _search),
                  search: _search,
                  leadView: _leadView,
                  onLeadViewChanged: (value) => setState(() => _leadView = value),
                  onAddLead: _addLead,
                ),
              ),
            ),
          ],
        );

        return body;
      },
    );
  }

  List<Lead> _filteredLeads(AppUser user, String search) {
    var result = _leads.where((lead) {
      if (user.role == 'dealer') return lead.dealerId == user.dealerId;
      if (user.role == 'distributor') {
        return AppData.dealers
            .where((dealer) => dealer.distributorId == user.distributorId)
            .map((dealer) => dealer.id)
            .contains(lead.dealerId);
      }
      if (user.role == 'channel_partner') {
        return lead.channelPartnerId == user.channelPartnerId;
      }
      return true;
    }).toList();

    if (search.trim().isEmpty) return result;
    final query = search.toLowerCase();
    return result.where((lead) {
      return lead.name.toLowerCase().contains(query) ||
          lead.phone.contains(query) ||
          lead.city.toLowerCase().contains(query) ||
          lead.id.toLowerCase().contains(query);
    }).toList();
  }

  List<Project> _filteredProjects(AppUser user, String search) {
    var result = AppData.projects.where((project) {
      if (user.role == 'dealer') return project.dealerId == user.dealerId;
      if (user.role == 'channel_partner') {
        return project.channelPartnerId == user.channelPartnerId;
      }
      return true;
    }).toList();

    if (search.trim().isEmpty) return result;
    final query = search.toLowerCase();
    return result.where((project) {
      return project.customerName.toLowerCase().contains(query) ||
          project.phone.contains(query) ||
          project.city.toLowerCase().contains(query) ||
          project.id.toLowerCase().contains(query);
    }).toList();
  }

  void _showNotifications(BuildContext context) {
    showModalBottomSheet<void>(
      context: context,
      showDragHandle: true,
      builder: (context) => ListView(
        padding: const EdgeInsets.fromLTRB(20, 0, 20, 24),
        children: [
          Text('Notifications', style: Theme.of(context).textTheme.titleLarge),
          const SizedBox(height: 12),
          for (final item in AppData.notifications)
            ListTile(
              contentPadding: EdgeInsets.zero,
              leading: CircleAvatar(
                backgroundColor: item.color.withOpacity(0.1),
                child: Icon(item.icon, color: item.color),
              ),
              title: Text(item.title),
              subtitle: Text(item.subtitle),
            ),
        ],
      ),
    );
  }
}
