import 'package:flutter/material.dart';

ThemeData buildTheme(Brightness brightness) {
  final isDark = brightness == Brightness.dark;
  final scheme = ColorScheme.fromSeed(
    seedColor: const Color(0xFF0EA5E9),
    brightness: brightness,
    primary: const Color(0xFF0EA5E9),
    secondary: const Color(0xFFF59E0B),
    surface: isDark ? const Color(0xFF111827) : const Color(0xFFF8FAFC),
  );

  return ThemeData(
    useMaterial3: true,
    colorScheme: scheme,
    scaffoldBackgroundColor:
        isDark ? const Color(0xFF0F172A) : const Color(0xFFF1F5F9),
    fontFamily: 'Arial',
    cardTheme: CardTheme(
      elevation: 0,
      color: isDark ? const Color(0xFF111827) : Colors.white,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(8),
        side: BorderSide(
          color: isDark ? const Color(0xFF243244) : const Color(0xFFE2E8F0),
        ),
      ),
    ),
    inputDecorationTheme: InputDecorationTheme(
      filled: true,
      fillColor: isDark ? const Color(0xFF0B1220) : Colors.white,
      border: OutlineInputBorder(borderRadius: BorderRadius.circular(8)),
      enabledBorder: OutlineInputBorder(
        borderRadius: BorderRadius.circular(8),
        borderSide: BorderSide(
          color: isDark ? const Color(0xFF263445) : const Color(0xFFCBD5E1),
        ),
      ),
    ),
  );
}
