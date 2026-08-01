import 'package:flutter/material.dart';
import '../data/app_data.dart';
import '../widgets/ui_components.dart';

class InventoryPage extends StatelessWidget {
  const InventoryPage({super.key});

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        HeaderBlock(
          icon: Icons.inventory_2_outlined,
          title: 'Master Inventory',
          subtitle:
              'Solar modules, inverters, mounting kits, cables, and warehouse stock.',
        ),
        const SizedBox(height: 18),
        ResponsiveGrid(
          children: [
            for (final item in AppData.inventory)
              Card(
                child: Padding(
                  padding: const EdgeInsets.all(16),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Row(
                        children: [
                          Expanded(
                            child: Text(
                              item.itemName,
                              style: Theme.of(context).textTheme.titleMedium,
                            ),
                          ),
                          if (item.globalStock <= item.minStock)
                            const Icon(Icons.warning_amber,
                                color: Color(0xFFEF4444)),
                        ],
                      ),
                      const SizedBox(height: 10),
                      Text(item.category),
                      const SizedBox(height: 16),
                      Text(
                        '${item.globalStock}',
                        style:
                            Theme.of(context).textTheme.headlineSmall?.copyWith(
                                  fontWeight: FontWeight.w800,
                                ),
                      ),
                      Text('Minimum stock: ${item.minStock}'),
                    ],
                  ),
                ),
              ),
          ],
        ),
      ],
    );
  }
}
