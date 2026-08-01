import 'package:flutter/material.dart';
import '../widgets/ui_components.dart';

class CustomerCrmPage extends StatefulWidget {
  final String customerId;
  const CustomerCrmPage({super.key, required this.customerId});

  @override
  State<CustomerCrmPage> createState() => _CustomerCrmPageState();
}

class _CustomerCrmPageState extends State<CustomerCrmPage>
    with SingleTickerProviderStateMixin {
  late TabController _tabController;

  @override
  void initState() {
    super.initState();
    _tabController = TabController(length: 4, vsync: this);
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFFF8FAFC),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(24),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                IconButton(
                  icon: const Icon(Icons.arrow_back),
                  onPressed: () => Navigator.of(context).pop(),
                ),
                const SizedBox(width: 8),
                HeaderBlock(
                  icon: Icons.person_outline,
                  title: 'Rakesh Sharma - CRM Profile',
                  subtitle: 'Lead ID: ${widget.customerId} | Status: Quote Sent',
                  actions: [
                    ElevatedButton.icon(
                      onPressed: () {},
                      icon: const Icon(Icons.request_quote_outlined),
                      label: const Text('Generate Quote'),
                    ),
                    OutlinedButton.icon(
                      onPressed: () {},
                      icon: const Icon(Icons.handshake_outlined),
                      label: const Text('Convert to Project'),
                    ),
                  ],
                ),
              ],
            ),
            const SizedBox(height: 24),
            Card(
              child: Column(
                children: [
                  TabBar(
                    controller: _tabController,
                    tabs: const [
                      Tab(text: 'Profile & Property'),
                      Tab(text: 'Quotes & Proposals'),
                      Tab(text: 'Loan & Subsidy'),
                      Tab(text: 'Documents'),
                    ],
                  ),
                  SizedBox(
                    height: 600,
                    child: TabBarView(
                      controller: _tabController,
                      children: [
                        // Profile & Property Tab
                        Padding(
                          padding: const EdgeInsets.all(24.0),
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text('Customer Details',
                                  style: Theme.of(context).textTheme.titleLarge),
                              const SizedBox(height: 16),
                              const Text('Phone: 9876543210'),
                              const Text('Email: rakesh.sharma@example.com'),
                              const SizedBox(height: 24),
                              Text('Property Details',
                                  style: Theme.of(context).textTheme.titleLarge),
                              const SizedBox(height: 16),
                              const Text('Address: Plot 45, Jubilee Hills, Hyderabad'),
                              const Text('Electricity Bill: ₹4,500/month avg'),
                              const Text('Recommended System Size: 5 kW'),
                              const Text('Roof Type: Flat RCC'),
                            ],
                          ),
                        ),
                        // Quotes Tab
                        Padding(
                          padding: const EdgeInsets.all(24.0),
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text('Recent Proposals',
                                  style: Theme.of(context).textTheme.titleLarge),
                              const SizedBox(height: 16),
                              ListTile(
                                leading: const Icon(Icons.description),
                                title: const Text('Quote #Q-2024-089'),
                                subtitle: const Text('5kW Premium System - ₹2,80,000'),
                                trailing: StatusChip(status: 'Sent'),
                              ),
                              ListTile(
                                leading: const Icon(Icons.description),
                                title: const Text('Quote #Q-2024-090'),
                                subtitle: const Text('5kW Standard System - ₹2,50,000'),
                                trailing: StatusChip(status: 'Draft'),
                              )
                            ],
                          ),
                        ),
                        // Loan & Subsidy Tab
                        Padding(
                          padding: const EdgeInsets.all(24.0),
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text('PM Surya Ghar Subsidy Status',
                                  style: Theme.of(context).textTheme.titleLarge),
                              const SizedBox(height: 16),
                              ListTile(
                                leading: const Icon(Icons.account_balance),
                                title: const Text('Application #SUB-88712'),
                                subtitle: const Text('Expected Amount: ₹78,000'),
                                trailing: StatusChip(status: 'Pending Approval'),
                              ),
                              const Divider(),
                              Text('Financing',
                                  style: Theme.of(context).textTheme.titleLarge),
                              const SizedBox(height: 16),
                              ListTile(
                                leading: const Icon(Icons.credit_card),
                                title: const Text('SBI Solar Loan'),
                                subtitle: const Text('Amount: ₹2,00,000 @ 8.5% p.a.'),
                                trailing: StatusChip(status: 'Approved'),
                              ),
                            ],
                          ),
                        ),
                        // Documents Tab
                        const Center(child: Text('Document Management Vault (Aadhaar, PAN, Bills)')),
                      ],
                    ),
                  )
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}
