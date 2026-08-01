import 'package:flutter/material.dart';
import '../models/models.dart';
import '../data/app_data.dart';
import '../core/utils.dart';
import '../widgets/ui_components.dart';

class LoginScreen extends StatefulWidget {
  const LoginScreen({super.key, required this.onLogin, required this.darkMode});

  final ValueChanged<AppUser> onLogin;
  final bool darkMode;

  @override
  State<LoginScreen> createState() => _LoginScreenState();
}

class _LoginScreenState extends State<LoginScreen> {
  final _email = TextEditingController();
  final _password = TextEditingController();
  bool _showPassword = false;
  String? _error;

  @override
  void dispose() {
    _email.dispose();
    _password.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final isWide = MediaQuery.sizeOf(context).width > 760;

    return Scaffold(
      body: SafeArea(
        child: Center(
          child: SingleChildScrollView(
            padding: const EdgeInsets.all(24),
            child: ConstrainedBox(
              constraints: const BoxConstraints(maxWidth: 980),
              child: isWide
                  ? Row(
                      crossAxisAlignment: CrossAxisAlignment.center,
                      children: [
                        Expanded(
                          flex: 5,
                          child: Padding(
                            padding: const EdgeInsets.only(right: 48),
                            child: BrandPanel(darkMode: widget.darkMode),
                          ),
                        ),
                        Expanded(flex: 4, child: _loginCard()),
                      ],
                    )
                  : Column(
                      crossAxisAlignment: CrossAxisAlignment.stretch,
                      children: [
                        BrandPanel(darkMode: widget.darkMode),
                        const SizedBox(height: 28),
                        _loginCard(),
                      ],
                    ),
            ),
          ),
        ),
      ),
    );
  }

  Widget _loginCard() {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(24),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          mainAxisSize: MainAxisSize.min,
          children: [
            Text(
              'Sign in',
              style: Theme.of(context).textTheme.headlineSmall,
            ),
            const SizedBox(height: 6),
            Text(
              'Access your solar CRM workspace.',
              style: Theme.of(context).textTheme.bodyMedium,
            ),
            const SizedBox(height: 24),
            TextField(
              controller: _email,
              keyboardType: TextInputType.emailAddress,
              decoration: const InputDecoration(
                labelText: 'Email address',
                prefixIcon: Icon(Icons.mail_outline),
              ),
              onSubmitted: (_) => _submit(),
            ),
            const SizedBox(height: 14),
            TextField(
              controller: _password,
              obscureText: !_showPassword,
              decoration: InputDecoration(
                labelText: 'Password',
                prefixIcon: const Icon(Icons.lock_outline),
                suffixIcon: IconButton(
                  tooltip: 'Show password',
                  icon: Icon(
                    _showPassword
                        ? Icons.visibility_off_outlined
                        : Icons.visibility_outlined,
                  ),
                  onPressed: () => setState(
                    () => _showPassword = !_showPassword,
                  ),
                ),
              ),
              onSubmitted: (_) => _submit(),
            ),
            if (_error != null) ...[
              const SizedBox(height: 12),
              Text(
                _error!,
                style: TextStyle(
                  color: Theme.of(context).colorScheme.error,
                ),
              ),
            ],
            const SizedBox(height: 18),
            FilledButton.icon(
              onPressed: _submit,
              icon: const Icon(Icons.arrow_forward),
              label: const Text('Sign In'),
            ),
            const SizedBox(height: 22),
            Row(
              children: [
                Expanded(child: Divider()),
                Padding(
                  padding: const EdgeInsets.symmetric(horizontal: 12),
                  child: Text(
                    'Demo accounts',
                    style: Theme.of(context).textTheme.labelMedium,
                  ),
                ),
                Expanded(child: Divider()),
              ],
            ),
            const SizedBox(height: 16),
            Wrap(
              spacing: 8,
              runSpacing: 8,
              children: [
                for (final demoUser in AppData.users)
                  ActionChip(
                    avatar: CircleAvatar(
                      backgroundColor: roleColor(demoUser.role),
                      child: Text(
                        demoUser.avatar,
                        style: const TextStyle(fontSize: 11),
                      ),
                    ),
                    label: Text(AppData.roles[demoUser.role]!.label),
                    onPressed: () => widget.onLogin(demoUser),
                  ),
              ],
            ),
          ],
        ),
      ),
    );
  }

  void _submit() {
    AppUser? user;
    for (final item in AppData.users) {
      if (item.email == _email.text.trim() && item.password == _password.text) {
        user = item;
        break;
      }
    }

    if (user == null) {
      setState(() => _error = 'Invalid email or password');
      return;
    }
    widget.onLogin(user);
  }
}
