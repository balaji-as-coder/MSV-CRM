import 'package:flutter/material.dart';
import '../data/app_data.dart';
import '../widgets/ui_components.dart';

class DocumentCenterPage extends StatefulWidget {
  const DocumentCenterPage({super.key});

  @override
  State<DocumentCenterPage> createState() => _DocumentCenterPageState();
}

class _DocumentCenterPageState extends State<DocumentCenterPage> {
  String _activeTypeFilter = 'All';
  String _activeStatusFilter = 'All';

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
                title: 'Document Center',
                subtitle: '${AppData.documents.length} documents total',
                icon: Icons.folder_copy_outlined,
              ),
              ElevatedButton.icon(
                onPressed: () {},
                icon: const Icon(Icons.upload_file),
                label: const Text('Upload Document'),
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
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                _buildSidebar(),
                const SizedBox(width: 24),
                _buildGrid(),
              ],
            ),
          ),
        ),
      ],
    );
  }

  Widget _buildSidebar() {
    return SizedBox(
      width: 250,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          _buildFilterSection(
              'Document Type',
              ['All', 'Identity', 'Bank', 'Site', 'Technical', 'Compliance'],
              _activeTypeFilter,
              (v) => setState(() => _activeTypeFilter = v)),
          const SizedBox(height: 24),
          _buildFilterSection(
              'Status',
              ['All', 'Valid', 'Expiring Soon', 'Expired'],
              _activeStatusFilter,
              (v) => setState(() => _activeStatusFilter = v)),
        ],
      ),
    );
  }

  Widget _buildFilterSection(String title, List<String> options,
      String activeValue, ValueChanged<String> onChanged) {
    return Container(
      decoration: BoxDecoration(
          color: Colors.white,
          borderRadius: BorderRadius.circular(12),
          border: Border.all(color: Colors.grey[200]!)),
      padding: const EdgeInsets.all(16),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(title,
              style: const TextStyle(
                  fontWeight: FontWeight.bold, color: Colors.grey)),
          const SizedBox(height: 12),
          ...options.map((opt) {
            final isSelected = opt == activeValue;
            return InkWell(
              onTap: () => onChanged(opt),
              child: Container(
                padding:
                    const EdgeInsets.symmetric(vertical: 8, horizontal: 12),
                margin: const EdgeInsets.only(bottom: 4),
                decoration: BoxDecoration(
                    color: isSelected ? Colors.blue[50] : Colors.transparent,
                    borderRadius: BorderRadius.circular(8)),
                child: Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Text(opt,
                        style: TextStyle(
                            color: isSelected
                                ? const Color(0xFF0EA5E9)
                                : Colors.black87,
                            fontWeight: isSelected
                                ? FontWeight.bold
                                : FontWeight.normal)),
                    if (opt == 'All')
                      Text('${AppData.documents.length}',
                          style: const TextStyle(
                              color: Colors.grey, fontSize: 12)),
                  ],
                ),
              ),
            );
          }),
        ],
      ),
    );
  }

  Widget _buildGrid() {
    return Expanded(
      child: GridView.builder(
        gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
          crossAxisCount: 3,
          crossAxisSpacing: 16,
          mainAxisSpacing: 16,
          childAspectRatio: 1.2,
        ),
        itemCount: AppData.documents.length,
        itemBuilder: (context, index) {
          final doc = AppData.documents[index];
          return Card(
            elevation: 0,
            shape: RoundedRectangleBorder(
                borderRadius: BorderRadius.circular(12),
                side: BorderSide(color: Colors.grey[200]!)),
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    children: [
                      Container(
                        padding: const EdgeInsets.all(12),
                        decoration: BoxDecoration(
                            color: Colors.blue[50],
                            borderRadius: BorderRadius.circular(8)),
                        child: Text(doc.previewType == 'pdf' ? '📄' : '🖼️',
                            style: const TextStyle(fontSize: 24)),
                      ),
                      const SizedBox(width: 12),
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(doc.filename,
                                style: const TextStyle(
                                    fontWeight: FontWeight.bold, fontSize: 14),
                                maxLines: 1,
                                overflow: TextOverflow.ellipsis),
                            const SizedBox(height: 4),
                            Wrap(
                              spacing: 8,
                              children: [
                                Chip(
                                    label: Text(doc.type,
                                        style: const TextStyle(fontSize: 10)),
                                    padding: EdgeInsets.zero,
                                    visualDensity: VisualDensity.compact),
                                Text(doc.version,
                                    style: const TextStyle(
                                        fontSize: 12, color: Colors.grey)),
                                Text(doc.size,
                                    style: const TextStyle(
                                        fontSize: 12, color: Colors.grey)),
                              ],
                            ),
                          ],
                        ),
                      ),
                    ],
                  ),
                  const Spacer(),
                  Text('Uploaded by Admin · ${doc.uploadedAt}',
                      style: const TextStyle(fontSize: 12, color: Colors.grey)),
                  const SizedBox(height: 12),
                  const Divider(height: 1),
                  const SizedBox(height: 12),
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceAround,
                    children: [
                      TextButton.icon(
                          onPressed: () {},
                          icon: const Icon(Icons.visibility, size: 16),
                          label: const Text('Preview')),
                      TextButton.icon(
                          onPressed: () {},
                          icon: const Icon(Icons.download, size: 16),
                          label: const Text('Download')),
                    ],
                  ),
                ],
              ),
            ),
          );
        },
      ),
    );
  }
}
