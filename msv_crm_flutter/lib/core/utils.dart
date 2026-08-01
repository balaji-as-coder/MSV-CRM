import 'package:flutter/material.dart';
import '../models/models.dart';
import '../data/app_data.dart';

Color roleColor(String role) => AppData.roles[role]?.color ?? const Color(0xFF0EA5E9);

Color statusColor(String status) {
  return AppData.leadStatuses
      .firstWhere(
        (item) => item.id == status,
        orElse: () => const LeadStatus('other', 'Other', Color(0xFF64748B)),
      )
      .color;
}

Color priorityColor(String priority) {
  return switch (priority) {
    'high' => const Color(0xFFEF4444),
    'medium' => const Color(0xFFF59E0B),
    'low' => const Color(0xFF10B981),
    _ => const Color(0xFF64748B),
  };
}

Color avatarColor(String input) {
  final colors = [
    const Color(0xFFF59E0B),
    const Color(0xFF0EA5E9),
    const Color(0xFF10B981),
    const Color(0xFF8B5CF6),
    const Color(0xFFEC4899),
  ];
  final index = input.codeUnits.fold<int>(0, (sum, char) => sum + char) % colors.length;
  return colors[index];
}

String initials(String name) {
  final parts = name.trim().split(RegExp(r'\s+'));
  if (parts.isEmpty || parts.first.isEmpty) return 'MS';
  if (parts.length == 1) {
    return parts.first.substring(0, parts.first.length < 2 ? 1 : 2).toUpperCase();
  }
  return '${parts.first[0]}${parts.last[0]}'.toUpperCase();
}

String money(int amount) {
  final text = amount.toString();
  final buffer = StringBuffer();
  for (var i = 0; i < text.length; i++) {
    final position = text.length - i;
    buffer.write(text[i]);
    if (position > 1 && position % 3 == 1) buffer.write(',');
  }
  return 'INR ${buffer.toString()}';
}
