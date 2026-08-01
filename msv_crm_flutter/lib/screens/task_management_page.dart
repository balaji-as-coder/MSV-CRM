import 'package:flutter/material.dart';
import '../models/models.dart';
import '../data/app_data.dart';
import '../widgets/ui_components.dart';

class TaskManagementPage extends StatefulWidget {
  final AppUser currentUser;

  const TaskManagementPage({super.key, required this.currentUser});

  @override
  State<TaskManagementPage> createState() => _TaskManagementPageState();
}

class _TaskManagementPageState extends State<TaskManagementPage> {
  final List<TaskModel> _tasks = List.from(AppData.tasks);
  String _filter = 'all';

  List<TaskModel> get _myTasks {
    final role = widget.currentUser.role;
    if (role == 'dealer') {
      return _tasks
          .where((t) => t.assigneeId == widget.currentUser.id)
          .toList();
    } else if (role == 'employee') {
      return _tasks
          .where((t) =>
              t.assigneeId == widget.currentUser.id ||
              t.assigneeRole == 'employee')
          .toList();
    }
    return _tasks;
  }

  List<TaskModel> get _filteredTasks {
    List<TaskModel> tasks = _myTasks;
    if (_filter == 'my') {
      tasks =
          tasks.where((t) => t.assigneeId == widget.currentUser.id).toList();
    } else if (_filter == 'overdue') {
      tasks = tasks
          .where((t) => t.status != 'completed' && _isOverdue(t.dueDate))
          .toList();
    } else if (_filter == 'today') {
      tasks = tasks.where((t) => _isToday(t.dueDate)).toList();
    }
    return tasks;
  }

  bool _isOverdue(String dueDate) {
    try {
      final date = DateTime.parse(dueDate);
      final now = DateTime.now();
      return date.isBefore(DateTime(now.year, now.month, now.day));
    } catch (_) {
      return false;
    }
  }

  bool _isToday(String dueDate) {
    try {
      final date = DateTime.parse(dueDate);
      final now = DateTime.now();
      return date.year == now.year &&
          date.month == now.month &&
          date.day == now.day;
    } catch (_) {
      return false;
    }
  }

  void _updateTaskStatus(TaskModel task, String status) {
    setState(() {
      task.status = status;
      if (status == 'completed') {
        task.completedAt = DateTime.now().toIso8601String();
      }
    });
    ScaffoldMessenger.of(context).showSnackBar(SnackBar(
        content: Text(
            'Task ${status == 'completed' ? 'completed' : 'started'}! ✓')));
  }

  @override
  Widget build(BuildContext context) {
    final pending = _filteredTasks.where((t) => t.status == 'pending').toList();
    final inProgress =
        _filteredTasks.where((t) => t.status == 'in_progress').toList();
    final completed =
        _filteredTasks.where((t) => t.status == 'completed').toList();

    return SingleChildScrollView(
      padding: const EdgeInsets.all(24),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              HeaderBlock(
                title: 'Task Management',
                icon: Icons.checklist_outlined,
              ),
              Row(
                children: [
                  DropdownButton<String>(
                    value: _filter,
                    items: const [
                      DropdownMenuItem(value: 'all', child: Text('All Tasks')),
                      DropdownMenuItem(value: 'my', child: Text('My Tasks')),
                      DropdownMenuItem(
                          value: 'overdue', child: Text('Overdue')),
                      DropdownMenuItem(
                          value: 'today', child: Text('Due Today')),
                    ],
                    onChanged: (val) {
                      if (val != null) setState(() => _filter = val);
                    },
                    underline: const SizedBox(),
                  ),
                  const SizedBox(width: 16),
                  if (widget.currentUser.role == 'main_admin' ||
                      widget.currentUser.role == 'employee')
                    ElevatedButton.icon(
                      onPressed: () {},
                      icon: const Icon(Icons.add, size: 18),
                      label: const Text('Add Task'),
                      style: ElevatedButton.styleFrom(
                        backgroundColor: const Color(0xFF0EA5E9),
                        foregroundColor: Colors.white,
                      ),
                    ),
                ],
              ),
            ],
          ),
          const SizedBox(height: 8),
          Text(
            '${_myTasks.length} tasks — ${pending.length} pending, ${inProgress.length} in progress',
            style: const TextStyle(color: Color(0xFF64748B)),
          ),
          const SizedBox(height: 24),
          LayoutBuilder(
            builder: (context, constraints) {
              if (constraints.maxWidth > 800) {
                return Row(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Expanded(
                        child: _buildColumn(
                            'Pending', pending, const Color(0xFF64748B))),
                    const SizedBox(width: 16),
                    Expanded(
                        child: _buildColumn('In Progress', inProgress,
                            const Color(0xFF0EA5E9))),
                    const SizedBox(width: 16),
                    Expanded(
                        child: _buildColumn(
                            'Completed', completed, const Color(0xFF10B981))),
                  ],
                );
              } else {
                return Column(
                  children: [
                    _buildColumn('Pending', pending, const Color(0xFF64748B)),
                    const SizedBox(height: 16),
                    _buildColumn(
                        'In Progress', inProgress, const Color(0xFF0EA5E9)),
                    const SizedBox(height: 16),
                    _buildColumn(
                        'Completed', completed, const Color(0xFF10B981)),
                  ],
                );
              }
            },
          ),
        ],
      ),
    );
  }

  Widget _buildColumn(String title, List<TaskModel> tasks, Color headerColor) {
    return Container(
      decoration: BoxDecoration(
        color: const Color(0xFFF8FAFC),
        borderRadius: BorderRadius.circular(12),
        border: Border.all(color: Colors.grey[200]!),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Container(
            padding: const EdgeInsets.all(16),
            decoration: BoxDecoration(
              color: Colors.white,
              borderRadius:
                  const BorderRadius.vertical(top: Radius.circular(12)),
              border: Border(bottom: BorderSide(color: Colors.grey[200]!)),
            ),
            child: Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Text(
                  title,
                  style: TextStyle(
                      fontWeight: FontWeight.bold, color: headerColor),
                ),
                Container(
                  padding:
                      const EdgeInsets.symmetric(horizontal: 8, vertical: 2),
                  decoration: BoxDecoration(
                    color: headerColor.withOpacity(0.1),
                    borderRadius: BorderRadius.circular(12),
                  ),
                  child: Text(
                    tasks.length.toString(),
                    style: TextStyle(
                        color: headerColor,
                        fontWeight: FontWeight.bold,
                        fontSize: 12),
                  ),
                ),
              ],
            ),
          ),
          Padding(
            padding: const EdgeInsets.all(8.0),
            child: Column(
              children: tasks.isEmpty
                  ? [
                      Padding(
                        padding: const EdgeInsets.all(16),
                        child: Text(
                          'No tasks here 🎉',
                          style: TextStyle(color: Colors.grey[500]),
                        ),
                      )
                    ]
                  : tasks.map((task) => _buildTaskCard(task)).toList(),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildTaskCard(TaskModel task) {
    Color priColor = task.priority == 'high'
        ? const Color(0xFFEF4444)
        : task.priority == 'medium'
            ? const Color(0xFFF59E0B)
            : const Color(0xFF10B981);

    String priIcon = task.priority == 'high'
        ? '🔴'
        : task.priority == 'medium'
            ? '🟡'
            : '🟢';

    bool overdue = _isOverdue(task.dueDate) && task.status != 'completed';
    bool today = _isToday(task.dueDate);

    return Card(
      margin: const EdgeInsets.only(bottom: 8),
      elevation: 1,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(8),
        side: BorderSide(color: Colors.grey[200]!),
      ),
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Container(
                  padding:
                      const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
                  decoration: BoxDecoration(
                    color: priColor.withOpacity(0.1),
                    border: Border.all(color: priColor.withOpacity(0.1)),
                    borderRadius: BorderRadius.circular(4),
                  ),
                  child: Text(
                    '$priIcon ${task.priority.toUpperCase()}',
                    style: TextStyle(
                        color: priColor,
                        fontSize: 10,
                        fontWeight: FontWeight.bold),
                  ),
                ),
                Container(
                  padding:
                      const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
                  decoration: BoxDecoration(
                    color: Colors.grey[200],
                    borderRadius: BorderRadius.circular(4),
                  ),
                  child: Text(
                    task.category.toUpperCase(),
                    style: TextStyle(
                        color: Colors.grey[700],
                        fontSize: 10,
                        fontWeight: FontWeight.bold),
                  ),
                ),
              ],
            ),
            const SizedBox(height: 8),
            Text(
              task.title,
              style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 14),
            ),
            const SizedBox(height: 4),
            Text(
              task.description,
              style: const TextStyle(color: Color(0xFF64748B), fontSize: 12),
              maxLines: 2,
              overflow: TextOverflow.ellipsis,
            ),
            const SizedBox(height: 12),
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Row(
                  children: [
                    CircleAvatar(
                      radius: 10,
                      backgroundColor: const Color(0xFF0EA5E9),
                      child: Text(
                        task.assigneeName.substring(0, 1),
                        style:
                            const TextStyle(color: Colors.white, fontSize: 10),
                      ),
                    ),
                    const SizedBox(width: 4),
                    Text(task.assigneeName,
                        style: const TextStyle(fontSize: 12)),
                  ],
                ),
                Text(
                  '${overdue ? '⚠️ ' : today ? '📅 ' : '📅 '}${task.dueDate}',
                  style: TextStyle(
                    fontSize: 12,
                    color: overdue
                        ? const Color(0xFFEF4444)
                        : today
                            ? const Color(0xFF0EA5E9)
                            : const Color(0xFF64748B),
                    fontWeight:
                        overdue || today ? FontWeight.bold : FontWeight.normal,
                  ),
                ),
              ],
            ),
            const SizedBox(height: 12),
            Row(
              children: [
                if (task.status != 'in_progress' && task.status != 'completed')
                  Expanded(
                    child: OutlinedButton(
                      onPressed: () => _updateTaskStatus(task, 'in_progress'),
                      style: OutlinedButton.styleFrom(
                        padding: const EdgeInsets.symmetric(vertical: 4),
                        minimumSize: Size.zero,
                        side: const BorderSide(color: Color(0xFF0EA5E9)),
                        foregroundColor: const Color(0xFF0EA5E9),
                      ),
                      child:
                          const Text('▶ Start', style: TextStyle(fontSize: 12)),
                    ),
                  ),
                if (task.status != 'in_progress' && task.status != 'completed')
                  const SizedBox(width: 8),
                if (task.status != 'completed')
                  Expanded(
                    child: ElevatedButton(
                      onPressed: () => _updateTaskStatus(task, 'completed'),
                      style: ElevatedButton.styleFrom(
                        padding: const EdgeInsets.symmetric(vertical: 4),
                        minimumSize: Size.zero,
                        backgroundColor: const Color(0xFF10B981),
                        foregroundColor: Colors.white,
                      ),
                      child:
                          const Text('✓ Done', style: TextStyle(fontSize: 12)),
                    ),
                  ),
                if (task.status == 'completed')
                  Expanded(
                    child: Container(
                      padding: const EdgeInsets.symmetric(vertical: 6),
                      decoration: BoxDecoration(
                        color: const Color(0xFF10B981).withOpacity(0.1),
                        borderRadius: BorderRadius.circular(4),
                      ),
                      child: const Center(
                        child: Text(
                          '✅ Completed',
                          style: TextStyle(
                              color: Color(0xFF10B981),
                              fontSize: 12,
                              fontWeight: FontWeight.bold),
                        ),
                      ),
                    ),
                  ),
              ],
            ),
          ],
        ),
      ),
    );
  }
}
