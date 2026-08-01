import 'package:flutter/material.dart';
import '../models/models.dart';
import '../data/app_data.dart';
import '../widgets/ui_components.dart';

class CalendarPage extends StatefulWidget {
  final AppUser currentUser;

  const CalendarPage({super.key, required this.currentUser});

  @override
  State<CalendarPage> createState() => _CalendarPageState();
}

class _CalendarPageState extends State<CalendarPage> {
  DateTime _currentDate = DateTime.now();
  String _view = 'month'; // month, week, day
  final List<CalendarEvent> _events = List.from(AppData.calendarEvents);

  void _previous() {
    setState(() {
      if (_view == 'month') {
        _currentDate = DateTime(_currentDate.year, _currentDate.month - 1, 1);
      } else if (_view == 'week') {
        _currentDate = _currentDate.subtract(const Duration(days: 7));
      } else {
        _currentDate = _currentDate.subtract(const Duration(days: 1));
      }
    });
  }

  void _next() {
    setState(() {
      if (_view == 'month') {
        _currentDate = DateTime(_currentDate.year, _currentDate.month + 1, 1);
      } else if (_view == 'week') {
        _currentDate = _currentDate.add(const Duration(days: 7));
      } else {
        _currentDate = _currentDate.add(const Duration(days: 1));
      }
    });
  }

  void _today() {
    setState(() {
      _currentDate = DateTime.now();
    });
  }

  List<CalendarEvent> _eventsForDate(DateTime date) {
    final dateStr =
        '${date.year}-${date.month.toString().padLeft(2, '0')}-${date.day.toString().padLeft(2, '0')}';
    return _events.where((e) => e.date == dateStr).toList();
  }

  @override
  Widget build(BuildContext context) {
    return SingleChildScrollView(
      padding: const EdgeInsets.all(24),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              HeaderBlock(
                title: 'Calendar',
                icon: Icons.calendar_month_outlined,
              ),
              ElevatedButton.icon(
                onPressed: () {},
                icon: const Icon(Icons.add, size: 18),
                label: const Text('Add Event'),
                style: ElevatedButton.styleFrom(
                  backgroundColor: const Color(0xFF0EA5E9),
                  foregroundColor: Colors.white,
                ),
              ),
            ],
          ),
          const SizedBox(height: 24),
          Card(
            elevation: 0,
            shape: RoundedRectangleBorder(
              borderRadius: BorderRadius.circular(12),
              side: BorderSide(color: Colors.grey[200]!),
            ),
            child: Column(
              children: [
                Padding(
                  padding: const EdgeInsets.all(16),
                  child: Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Row(
                        children: [
                          IconButton(
                              onPressed: _previous,
                              icon: const Icon(Icons.chevron_left)),
                          Text(
                            _view == 'month'
                                ? '${_monthName(_currentDate.month)} ${_currentDate.year}'
                                : _view == 'week'
                                    ? 'Week of ${_monthName(_currentDate.month)} ${_currentDate.day}'
                                    : '${_currentDate.day} ${_monthName(_currentDate.month)} ${_currentDate.year}',
                            style: const TextStyle(
                                fontWeight: FontWeight.bold, fontSize: 16),
                          ),
                          IconButton(
                              onPressed: _next,
                              icon: const Icon(Icons.chevron_right)),
                          TextButton(
                              onPressed: _today, child: const Text('Today')),
                        ],
                      ),
                      SegmentedButton<String>(
                        segments: const [
                          ButtonSegment(value: 'month', label: Text('Month')),
                          ButtonSegment(value: 'week', label: Text('Week')),
                          ButtonSegment(value: 'day', label: Text('Day')),
                        ],
                        selected: {_view},
                        onSelectionChanged: (set) {
                          setState(() => _view = set.first);
                        },
                      ),
                    ],
                  ),
                ),
                Divider(height: 1, color: Colors.grey[200]),
                Padding(
                  padding: const EdgeInsets.all(16),
                  child: _view == 'month'
                      ? _buildMonthView()
                      : _view == 'week'
                          ? _buildWeekView()
                          : _buildDayView(),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildMonthView() {
    final firstDay = DateTime(_currentDate.year, _currentDate.month, 1);
    final lastDay = DateTime(_currentDate.year, _currentDate.month + 1, 0);
    final startingWeekday =
        firstDay.weekday == 7 ? 0 : firstDay.weekday; // 0 for Sunday

    int currentDay = 1 - startingWeekday;

    return Column(
      children: [
        Row(
          children: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
              .map((d) => Expanded(
                    child: Center(
                      child: Padding(
                        padding: const EdgeInsets.all(8.0),
                        child: Text(d,
                            style: const TextStyle(
                                fontWeight: FontWeight.bold,
                                color: Color(0xFF64748B))),
                      ),
                    ),
                  ))
              .toList(),
        ),
        GridView.builder(
          shrinkWrap: true,
          physics: const NeverScrollableScrollPhysics(),
          gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
            crossAxisCount: 7,
            childAspectRatio: 1,
          ),
          itemCount: 35, // typically 5 weeks
          itemBuilder: (context, index) {
            final date =
                DateTime(_currentDate.year, _currentDate.month, currentDay++);
            final isCurrentMonth = date.month == _currentDate.month;
            final isToday = date.year == DateTime.now().year &&
                date.month == DateTime.now().month &&
                date.day == DateTime.now().day;
            final events = _eventsForDate(date);

            return Container(
              decoration: BoxDecoration(
                border: Border.all(color: Colors.grey[200]!),
                color: isToday ? const Color(0xFFF0F9FF) : Colors.white,
              ),
              padding: const EdgeInsets.all(4),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Container(
                    padding: const EdgeInsets.all(4),
                    decoration: isToday
                        ? const BoxDecoration(
                            shape: BoxShape.circle, color: Color(0xFF0EA5E9))
                        : null,
                    child: Text(
                      '${date.day}',
                      style: TextStyle(
                        color: isToday
                            ? Colors.white
                            : isCurrentMonth
                                ? Colors.black
                                : Colors.grey[400],
                        fontWeight:
                            isToday ? FontWeight.bold : FontWeight.normal,
                      ),
                    ),
                  ),
                  Expanded(
                    child: SingleChildScrollView(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.stretch,
                        children: events.map((e) {
                          Color color = _getColor(e.type);
                          return Container(
                            margin: const EdgeInsets.only(bottom: 2),
                            padding: const EdgeInsets.symmetric(
                                horizontal: 4, vertical: 2),
                            decoration: BoxDecoration(
                              color: color.withOpacity(0.1),
                              border: Border(
                                  left: BorderSide(color: color, width: 2)),
                            ),
                            child: Text(
                              e.title,
                              style: TextStyle(fontSize: 10, color: color),
                              maxLines: 1,
                              overflow: TextOverflow.ellipsis,
                            ),
                          );
                        }).toList(),
                      ),
                    ),
                  ),
                ],
              ),
            );
          },
        ),
      ],
    );
  }

  Widget _buildWeekView() {
    return const SizedBox(
      height: 400,
      child: Center(
        child: Text('Week view is not fully implemented in this mockup.'),
      ),
    );
  }

  Widget _buildDayView() {
    final events = _eventsForDate(_currentDate);
    if (events.isEmpty) {
      return const SizedBox(
        height: 200,
        child: Center(
            child: Text('No events for this day.',
                style: TextStyle(color: Colors.grey))),
      );
    }
    return Column(
      children: events.map((e) {
        Color color = _getColor(e.type);
        return Card(
          margin: const EdgeInsets.only(bottom: 8),
          elevation: 0,
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(8),
            side: BorderSide(color: Colors.grey[200]!),
          ),
          child: IntrinsicHeight(
            child: Row(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                Container(
                  width: 4,
                  decoration: BoxDecoration(
                    color: color,
                    borderRadius: const BorderRadius.only(
                        topLeft: Radius.circular(8),
                        bottomLeft: Radius.circular(8)),
                  ),
                ),
                Expanded(
                  child: Padding(
                    padding: const EdgeInsets.all(16),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          '${e.startTime} - ${e.endTime}',
                          style: TextStyle(
                              color: color, fontWeight: FontWeight.bold),
                        ),
                        const SizedBox(height: 4),
                        Text(e.title,
                            style: const TextStyle(
                                fontWeight: FontWeight.bold, fontSize: 16)),
                        if (e.notes != null && e.notes!.isNotEmpty) ...[
                          const SizedBox(height: 4),
                          Text(e.notes!,
                              style: const TextStyle(color: Color(0xFF64748B))),
                        ],
                      ],
                    ),
                  ),
                ),
              ],
            ),
          ),
        );
      }).toList(),
    );
  }

  Color _getColor(String type) {
    switch (type) {
      case 'site_visit':
        return const Color(0xFF3B82F6);
      case 'installation':
        return const Color(0xFFF59E0B);
      case 'inspection':
        return const Color(0xFF8B5CF6);
      case 'loan_followup':
        return const Color(0xFFEC4899);
      case 'subsidy':
        return const Color(0xFF10B981);
      default:
        return const Color(0xFF9CA3AF);
    }
  }

  String _monthName(int month) {
    const months = [
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'May',
      'Jun',
      'Jul',
      'Aug',
      'Sep',
      'Oct',
      'Nov',
      'Dec'
    ];
    return months[month - 1];
  }
}
