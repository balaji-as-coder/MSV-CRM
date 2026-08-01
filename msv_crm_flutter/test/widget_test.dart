import 'package:flutter_test/flutter_test.dart';
import 'package:msv_crm_flutter/main.dart';

void main() {
  testWidgets('MSV CRM shows login and demo accounts', (tester) async {
    await tester.pumpWidget(const MsvCrmApp());

    expect(find.text('Mirror Solar Vision'), findsOneWidget);
    expect(find.text('Enterprise CRM Platform'), findsOneWidget);
    expect(find.text('Main Admin'), findsOneWidget);
    expect(find.text('Dealer'), findsOneWidget);
  });
}
