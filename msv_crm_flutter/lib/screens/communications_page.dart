import 'package:flutter/material.dart';
import '../models/models.dart';
import '../data/app_data.dart';
import '../widgets/ui_components.dart';

class CommunicationCenterPage extends StatefulWidget {
  const CommunicationCenterPage({super.key, required this.user});

  final AppUser user;

  @override
  State<CommunicationCenterPage> createState() =>
      _CommunicationCenterPageState();
}

class _CommunicationCenterPageState extends State<CommunicationCenterPage> {
  final List<Map<String, dynamic>> inbox = [
    {
      'name': 'Ravi Kumar',
      'platform': 'WhatsApp',
      'msg': 'I have paid the advance amount.',
      'time': '10:30 AM',
      'unread': 1
    },
    {
      'name': 'Balaji Peruri',
      'platform': 'SMS',
      'msg': 'When can you schedule the site visit?',
      'time': 'Yesterday',
      'unread': 0
    },
  ];

  int _selectedChatIndex = 0;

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
                title: 'Communication Center',
                subtitle: 'Unified Inbox (WhatsApp, SMS, Email)',
                icon: Icons.chat_bubble_outline,
              ),
              ElevatedButton.icon(
                onPressed: () {},
                icon: const Icon(Icons.campaign),
                label: const Text('Bulk Broadcast'),
                style: ElevatedButton.styleFrom(
                    backgroundColor: const Color(0xFF0EA5E9),
                    foregroundColor: Colors.white),
              ),
            ],
          ),
        ),
        Expanded(
          child: Padding(
            padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 8),
            child: Row(
              children: [
                _buildSidebar(),
                const SizedBox(width: 24),
                _buildChatWindow(),
              ],
            ),
          ),
        ),
      ],
    );
  }

  Widget _buildSidebar() {
    return Container(
      width: 300,
      decoration: BoxDecoration(
          color: Colors.white,
          borderRadius: BorderRadius.circular(12),
          border: Border.all(color: Colors.grey[200]!)),
      child: Column(
        children: [
          Padding(
            padding: const EdgeInsets.all(16),
            child: TextField(
              decoration: InputDecoration(
                hintText: 'Search chats...',
                prefixIcon: const Icon(Icons.search),
                border:
                    OutlineInputBorder(borderRadius: BorderRadius.circular(8)),
                contentPadding: EdgeInsets.zero,
              ),
            ),
          ),
          const Divider(height: 1),
          Expanded(
            child: ListView.separated(
              itemCount: inbox.length,
              separatorBuilder: (context, index) => const Divider(height: 1),
              itemBuilder: (context, index) {
                final chat = inbox[index];
                final isSelected = index == _selectedChatIndex;
                return ListTile(
                  selected: isSelected,
                  selectedTileColor: Colors.blue[50],
                  leading: CircleAvatar(
                    backgroundColor: chat['platform'] == 'WhatsApp'
                        ? Colors.green[100]
                        : Colors.blue[100],
                    child: Text(chat['name'][0],
                        style: TextStyle(
                            color: chat['platform'] == 'WhatsApp'
                                ? Colors.green[800]
                                : Colors.blue[800])),
                  ),
                  title: Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Text(chat['name'],
                          style: const TextStyle(
                              fontWeight: FontWeight.bold, fontSize: 14)),
                      Text(chat['time'],
                          style: TextStyle(
                              fontSize: 10,
                              color: isSelected ? Colors.blue : Colors.grey)),
                    ],
                  ),
                  subtitle: Text(
                    '${chat['platform'] == 'WhatsApp' ? '💬' : '📱'} ${chat['msg']}',
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                    style: TextStyle(
                        fontSize: 12,
                        color:
                            chat['unread'] > 0 ? Colors.black87 : Colors.grey),
                  ),
                  trailing: chat['unread'] > 0
                      ? CircleAvatar(
                          radius: 10,
                          backgroundColor: Colors.red,
                          child: Text('${chat['unread']}',
                              style: const TextStyle(
                                  color: Colors.white, fontSize: 10)))
                      : null,
                  onTap: () => setState(() => _selectedChatIndex = index),
                );
              },
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildChatWindow() {
    final activeChat = inbox[_selectedChatIndex];
    return Expanded(
      child: Container(
        decoration: BoxDecoration(
            color: Colors.white,
            borderRadius: BorderRadius.circular(12),
            border: Border.all(color: Colors.grey[200]!)),
        child: Column(
          children: [
            Container(
              padding: const EdgeInsets.all(16),
              decoration: BoxDecoration(
                  border: Border(bottom: BorderSide(color: Colors.grey[200]!))),
              child: Row(
                children: [
                  CircleAvatar(
                    backgroundColor: activeChat['platform'] == 'WhatsApp'
                        ? Colors.green[100]
                        : Colors.blue[100],
                    child: Text(activeChat['name'][0],
                        style: TextStyle(
                            color: activeChat['platform'] == 'WhatsApp'
                                ? Colors.green[800]
                                : Colors.blue[800])),
                  ),
                  const SizedBox(width: 16),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(activeChat['name'],
                            style: const TextStyle(
                                fontWeight: FontWeight.bold, fontSize: 16)),
                        Chip(
                            label: Text(activeChat['platform'],
                                style: const TextStyle(fontSize: 10)),
                            padding: EdgeInsets.zero,
                            visualDensity: VisualDensity.compact),
                      ],
                    ),
                  ),
                  OutlinedButton.icon(
                      onPressed: () {},
                      icon: const Icon(Icons.phone),
                      label: const Text('Call')),
                  const SizedBox(width: 8),
                  OutlinedButton.icon(
                      onPressed: () {},
                      icon: const Icon(Icons.folder),
                      label: const Text('Project')),
                ],
              ),
            ),
            Expanded(
              child: ListView(
                padding: const EdgeInsets.all(24),
                children: [
                  const Center(
                      child: Text('Today',
                          style: TextStyle(
                              color: Colors.grey,
                              fontSize: 12,
                              fontWeight: FontWeight.bold))),
                  const SizedBox(height: 16),
                  _buildMessageBubble(
                      'Hi, I wanted to know the status of my solar installation.',
                      '09:15 AM',
                      false),
                  _buildMessageBubble(
                      'Hello! The foundation work was completed yesterday. The structure mounting team will arrive tomorrow morning.',
                      '09:30 AM',
                      true),
                  _buildMessageBubble(
                      activeChat['msg'], activeChat['time'], false),
                ],
              ),
            ),
            Container(
              padding: const EdgeInsets.all(16),
              decoration: BoxDecoration(
                  border: Border(top: BorderSide(color: Colors.grey[200]!))),
              child: Row(
                children: [
                  IconButton(
                      icon: const Icon(Icons.attach_file), onPressed: () {}),
                  Expanded(
                    child: TextField(
                      decoration: InputDecoration(
                        hintText: 'Type a message...',
                        border: OutlineInputBorder(
                            borderRadius: BorderRadius.circular(24),
                            borderSide: BorderSide.none),
                        filled: true,
                        fillColor: Colors.grey[100],
                        contentPadding: const EdgeInsets.symmetric(
                            horizontal: 20, vertical: 10),
                      ),
                    ),
                  ),
                  IconButton(
                      icon: const Icon(Icons.send, color: Color(0xFF0EA5E9)),
                      onPressed: () {}),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildMessageBubble(String text, String time, bool isSent) {
    return Align(
      alignment: isSent ? Alignment.centerRight : Alignment.centerLeft,
      child: Container(
        margin: const EdgeInsets.only(bottom: 12),
        padding: const EdgeInsets.all(12),
        constraints: const BoxConstraints(maxWidth: 400),
        decoration: BoxDecoration(
          color: isSent ? const Color(0xFF0EA5E9) : Colors.grey[200],
          borderRadius: BorderRadius.circular(12).copyWith(
            bottomRight: isSent ? Radius.zero : const Radius.circular(12),
            bottomLeft: isSent ? const Radius.circular(12) : Radius.zero,
          ),
        ),
        child: Column(
          crossAxisAlignment:
              isSent ? CrossAxisAlignment.end : CrossAxisAlignment.start,
          children: [
            Text(text,
                style:
                    TextStyle(color: isSent ? Colors.white : Colors.black87)),
            const SizedBox(height: 4),
            Row(
              mainAxisSize: MainAxisSize.min,
              children: [
                Text(time,
                    style: TextStyle(
                        fontSize: 10,
                        color: isSent ? Colors.white70 : Colors.grey)),
                if (isSent) ...[
                  const SizedBox(width: 4),
                  const Icon(Icons.done_all, size: 12, color: Colors.white70)
                ],
              ],
            ),
          ],
        ),
      ),
    );
  }
}

class NotificationCenterPage extends StatefulWidget {
  const NotificationCenterPage({super.key});

  @override
  State<NotificationCenterPage> createState() => _NotificationCenterPageState();
}

class _NotificationCenterPageState extends State<NotificationCenterPage> {
  String _filter = 'All';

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
                title: 'Notification Center',
                subtitle:
                    '${AppData.notifications.length} unread of ${AppData.notifications.length} total',
                icon: Icons.notifications_outlined,
              ),
              Row(
                children: [
                  OutlinedButton(
                      onPressed: () {}, child: const Text('Mark All Read')),
                  const SizedBox(width: 8),
                  OutlinedButton(
                      onPressed: () {},
                      style:
                          OutlinedButton.styleFrom(foregroundColor: Colors.red),
                      child: const Text('Clear All')),
                ],
              ),
            ],
          ),
        ),
        Expanded(
          child: Padding(
            padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 8),
            child: Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                _buildSidebar(),
                const SizedBox(width: 24),
                _buildListPanel(),
              ],
            ),
          ),
        ),
      ],
    );
  }

  Widget _buildSidebar() {
    return Container(
      width: 250,
      decoration: BoxDecoration(
          color: Colors.white,
          borderRadius: BorderRadius.circular(12),
          border: Border.all(color: Colors.grey[200]!)),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: ['All', 'Unread', 'Action Required', 'Warnings'].map((f) {
          final isSelected = _filter == f;
          return ListTile(
            title: Text(f,
                style: TextStyle(
                    fontWeight:
                        isSelected ? FontWeight.bold : FontWeight.normal,
                    color:
                        isSelected ? const Color(0xFF0EA5E9) : Colors.black87)),
            trailing: CircleAvatar(
                radius: 12,
                backgroundColor: Colors.grey[100],
                child: Text('0',
                    style: const TextStyle(fontSize: 10, color: Colors.black))),
            selected: isSelected,
            selectedTileColor: Colors.blue[50],
            onTap: () => setState(() => _filter = f),
          );
        }).toList(),
      ),
    );
  }

  Widget _buildListPanel() {
    return Expanded(
      child: Container(
        decoration: BoxDecoration(
            color: Colors.white,
            borderRadius: BorderRadius.circular(12),
            border: Border.all(color: Colors.grey[200]!)),
        child: ListView.separated(
          itemCount: AppData.notifications.length,
          separatorBuilder: (context, index) => const Divider(height: 1),
          itemBuilder: (context, index) {
            final n = AppData.notifications[index];
            return ListTile(
              contentPadding: const EdgeInsets.all(16),
              leading: Container(
                padding: const EdgeInsets.all(12),
                decoration: BoxDecoration(
                    color: n.color.withOpacity(0.1),
                    borderRadius: BorderRadius.circular(8),
                    border: Border.all(color: n.color.withOpacity(0.1))),
                child: Icon(n.icon, color: n.color),
              ),
              title: Text(n.title,
                  style: const TextStyle(fontWeight: FontWeight.bold)),
              subtitle: Text(n.subtitle),
              trailing:
                  const Icon(Icons.circle, color: Color(0xFF0EA5E9), size: 12),
            );
          },
        ),
      ),
    );
  }
}
