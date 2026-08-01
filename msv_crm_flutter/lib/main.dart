import 'package:flutter/material.dart';
import 'core/theme.dart';
import 'screens/home_screen.dart';

void main() {
  runApp(const MsvCrmApp());
}

class MsvCrmApp extends StatefulWidget {
  const MsvCrmApp({super.key});

  @override
  State<MsvCrmApp> createState() => _MsvCrmAppState();
}

class _MsvCrmAppState extends State<MsvCrmApp> {
  bool _darkMode = true;

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'MSV CRM',
      debugShowCheckedModeBanner: false,
      themeMode: _darkMode ? ThemeMode.dark : ThemeMode.light,
      theme: buildTheme(Brightness.light),
      darkTheme: buildTheme(Brightness.dark),
      home: CrmHome(
        darkMode: _darkMode,
        onThemeChanged: () => setState(() => _darkMode = !_darkMode),
      ),
    );
  }
}
