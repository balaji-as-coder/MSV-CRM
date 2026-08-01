import os

base_dir = r"C:\Users\BALAJI\Desktop\MSV - CRM WEBSITE\msv_crm_flutter\lib"
main_file = os.path.join(base_dir, "main.dart")

with open(main_file, "r", encoding="utf-8") as f:
    lines = f.readlines()

# Ensure directories exist
dirs = ["core", "models", "data", "screens", "widgets"]
for d in dirs:
    os.makedirs(os.path.join(base_dir, d), exist_ok=True)

def write_file(path, start, end, imports=[]):
    content = "".join(lines[start-1:end])
    with open(os.path.join(base_dir, path), "w", encoding="utf-8") as f:
        for imp in imports:
            f.write(imp + "\n")
        if imports:
            f.write("\n")
        f.write(content)

# models/models.dart
write_file("models/models.dart", 1801, 1956, ["import 'package:flutter/material.dart';"])

# data/app_data.dart
write_file("data/app_data.dart", 1958, 2424, [
    "import 'package:flutter/material.dart';",
    "import '../models/models.dart';"
])

# core/utils.dart
write_file("core/utils.dart", 2426, 2477, [
    "import 'package:flutter/material.dart';",
    "import '../models/models.dart';",
    "import '../data/app_data.dart';"
])

# core/theme.dart
write_file("core/theme.dart", 33, 71, ["import 'package:flutter/material.dart';"])

# widgets/ui_components.dart
write_file("widgets/ui_components.dart", 1601, 1799, ["import 'package:flutter/material.dart';"])
with open(os.path.join(base_dir, "widgets/ui_components.dart"), "a", encoding="utf-8") as f:
    f.write("".join(lines[480:554])) # BrandPanel, FeaturePill
    f.write("".join(lines[723:744])) # SearchField

# widgets/navigation.dart
write_file("widgets/navigation.dart", 556, 722, [
    "import 'package:flutter/material.dart';",
    "import '../models/models.dart';",
    "import '../data/app_data.dart';",
    "import '../core/utils.dart';"
])

# screens/login_screen.dart
write_file("screens/login_screen.dart", 299, 479, [
    "import 'package:flutter/material.dart';",
    "import '../models/models.dart';",
    "import '../data/app_data.dart';",
    "import '../core/utils.dart';",
    "import '../widgets/ui_components.dart';"
])

# screens/dashboard_page.dart
write_file("screens/dashboard_page.dart", 809, 943, [
    "import 'package:flutter/material.dart';",
    "import '../models/models.dart';",
    "import '../data/app_data.dart';",
    "import '../core/utils.dart';",
    "import '../widgets/ui_components.dart';"
])

# screens/leads_page.dart
write_file("screens/leads_page.dart", 945, 1268, [
    "import 'package:flutter/material.dart';",
    "import '../models/models.dart';",
    "import '../data/app_data.dart';",
    "import '../core/utils.dart';",
    "import '../widgets/ui_components.dart';"
])

# screens/projects_page.dart
write_file("screens/projects_page.dart", 1270, 1329, [
    "import 'package:flutter/material.dart';",
    "import '../models/models.dart';",
    "import '../data/app_data.dart';",
    "import '../core/utils.dart';",
    "import '../widgets/ui_components.dart';"
])

# screens/portals_page.dart
write_file("screens/portals_page.dart", 1331, 1419, [
    "import 'package:flutter/material.dart';",
    "import '../models/models.dart';",
    "import '../data/app_data.dart';",
    "import '../core/utils.dart';",
    "import '../widgets/ui_components.dart';"
])

# screens/inventory_page.dart
write_file("screens/inventory_page.dart", 1421, 1475, [
    "import 'package:flutter/material.dart';",
    "import '../models/models.dart';",
    "import '../data/app_data.dart';",
    "import '../core/utils.dart';",
    "import '../widgets/ui_components.dart';"
])

# screens/directory_page.dart
write_file("screens/directory_page.dart", 1477, 1520, [
    "import 'package:flutter/material.dart';",
    "import '../models/models.dart';",
    "import '../data/app_data.dart';",
    "import '../core/utils.dart';",
    "import '../widgets/ui_components.dart';"
])

# screens/reports_page.dart
write_file("screens/reports_page.dart", 1522, 1598, [
    "import 'package:flutter/material.dart';",
    "import '../models/models.dart';",
    "import '../data/app_data.dart';",
    "import '../core/utils.dart';",
    "import '../widgets/ui_components.dart';"
])

# screens/module_host.dart
write_file("screens/module_host.dart", 746, 807, [
    "import 'package:flutter/material.dart';",
    "import '../models/models.dart';",
    "import '../data/app_data.dart';",
    "import 'dashboard_page.dart';",
    "import 'leads_page.dart';",
    "import 'projects_page.dart';",
    "import 'portals_page.dart';",
    "import 'inventory_page.dart';",
    "import 'directory_page.dart';",
    "import 'reports_page.dart';"
])

# screens/home_screen.dart
write_file("screens/home_screen.dart", 73, 297, [
    "import 'package:flutter/material.dart';",
    "import '../models/models.dart';",
    "import '../data/app_data.dart';",
    "import '../core/utils.dart';",
    "import '../widgets/navigation.dart';",
    "import '../widgets/ui_components.dart';",
    "import 'login_screen.dart';",
    "import 'module_host.dart';"
])

# main.dart (rewrite)
write_file("main.dart", 4, 31, [
    "import 'package:flutter/material.dart';",
    "import 'core/theme.dart';",
    "import 'screens/home_screen.dart';"
])
with open(os.path.join(base_dir, "main.dart"), "r+", encoding="utf-8") as f:
    content = f.read()
    f.seek(0)
    f.write("import 'package:flutter/material.dart';\nimport 'core/theme.dart';\nimport 'screens/home_screen.dart';\n\nvoid main() {\n  runApp(const MsvCrmApp());\n}\n\n" + "\n".join(lines[6:31]))

print("Code split successfully.")
