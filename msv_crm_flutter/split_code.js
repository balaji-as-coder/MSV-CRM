const fs = require('fs');
const path = require('path');

const baseDir = "C:\\Users\\BALAJI\\Desktop\\MSV - CRM WEBSITE\\msv_crm_flutter\\lib";
const mainFile = path.join(baseDir, "main.dart");

const content = fs.readFileSync(mainFile, 'utf8');
const lines = content.split('\n');

const dirs = ["core", "models", "data", "screens", "widgets"];
dirs.forEach(d => {
    fs.mkdirSync(path.join(baseDir, d), { recursive: true });
});

function writeFile(filePath, startLine, endLine, imports = []) {
    const slice = lines.slice(startLine - 1, endLine).join('\n');
    let out = '';
    if (imports.length > 0) {
        out = imports.join('\n') + '\n\n';
    }
    out += slice;
    fs.writeFileSync(path.join(baseDir, filePath), out, 'utf8');
}

function appendFile(filePath, startLine, endLine) {
    const slice = lines.slice(startLine - 1, endLine).join('\n');
    fs.appendFileSync(path.join(baseDir, filePath), '\n' + slice, 'utf8');
}

// models/models.dart
writeFile("models/models.dart", 1801, 1956, ["import 'package:flutter/material.dart';"]);

// data/app_data.dart
writeFile("data/app_data.dart", 1958, 2424, [
    "import 'package:flutter/material.dart';",
    "import '../models/models.dart';"
]);

// core/utils.dart
writeFile("core/utils.dart", 2426, 2477, [
    "import 'package:flutter/material.dart';",
    "import '../models/models.dart';",
    "import '../data/app_data.dart';"
]);

// core/theme.dart
writeFile("core/theme.dart", 33, 71, ["import 'package:flutter/material.dart';"]);

// widgets/ui_components.dart
writeFile("widgets/ui_components.dart", 1601, 1799, ["import 'package:flutter/material.dart';"]);
appendFile("widgets/ui_components.dart", 481, 554); // BrandPanel, FeaturePill
appendFile("widgets/ui_components.dart", 724, 744); // SearchField

// widgets/navigation.dart
writeFile("widgets/navigation.dart", 556, 722, [
    "import 'package:flutter/material.dart';",
    "import '../models/models.dart';",
    "import '../data/app_data.dart';",
    "import '../core/utils.dart';"
]);

// screens/login_screen.dart
writeFile("screens/login_screen.dart", 299, 479, [
    "import 'package:flutter/material.dart';",
    "import '../models/models.dart';",
    "import '../data/app_data.dart';",
    "import '../core/utils.dart';",
    "import '../widgets/ui_components.dart';"
]);

// screens/dashboard_page.dart
writeFile("screens/dashboard_page.dart", 809, 943, [
    "import 'package:flutter/material.dart';",
    "import '../models/models.dart';",
    "import '../data/app_data.dart';",
    "import '../core/utils.dart';",
    "import '../widgets/ui_components.dart';"
]);

// screens/leads_page.dart
writeFile("screens/leads_page.dart", 945, 1268, [
    "import 'package:flutter/material.dart';",
    "import '../models/models.dart';",
    "import '../data/app_data.dart';",
    "import '../core/utils.dart';",
    "import '../widgets/ui_components.dart';"
]);

// screens/projects_page.dart
writeFile("screens/projects_page.dart", 1270, 1329, [
    "import 'package:flutter/material.dart';",
    "import '../models/models.dart';",
    "import '../data/app_data.dart';",
    "import '../core/utils.dart';",
    "import '../widgets/ui_components.dart';"
]);

// screens/portals_page.dart
writeFile("screens/portals_page.dart", 1331, 1419, [
    "import 'package:flutter/material.dart';",
    "import '../models/models.dart';",
    "import '../data/app_data.dart';",
    "import '../core/utils.dart';",
    "import '../widgets/ui_components.dart';"
]);

// screens/inventory_page.dart
writeFile("screens/inventory_page.dart", 1421, 1475, [
    "import 'package:flutter/material.dart';",
    "import '../models/models.dart';",
    "import '../data/app_data.dart';",
    "import '../core/utils.dart';",
    "import '../widgets/ui_components.dart';"
]);

// screens/directory_page.dart
writeFile("screens/directory_page.dart", 1477, 1520, [
    "import 'package:flutter/material.dart';",
    "import '../models/models.dart';",
    "import '../data/app_data.dart';",
    "import '../core/utils.dart';",
    "import '../widgets/ui_components.dart';"
]);

// screens/reports_page.dart
writeFile("screens/reports_page.dart", 1522, 1598, [
    "import 'package:flutter/material.dart';",
    "import '../models/models.dart';",
    "import '../data/app_data.dart';",
    "import '../core/utils.dart';",
    "import '../widgets/ui_components.dart';"
]);

// screens/module_host.dart
writeFile("screens/module_host.dart", 746, 807, [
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
]);

// screens/home_screen.dart
writeFile("screens/home_screen.dart", 73, 297, [
    "import 'package:flutter/material.dart';",
    "import '../models/models.dart';",
    "import '../data/app_data.dart';",
    "import '../core/utils.dart';",
    "import '../widgets/navigation.dart';",
    "import '../widgets/ui_components.dart';",
    "import 'login_screen.dart';",
    "import 'module_host.dart';"
]);

// main.dart (rewrite)
const mainTop = `import 'package:flutter/material.dart';
import 'core/theme.dart';
import 'screens/home_screen.dart';

void main() {
  runApp(const MsvCrmApp());
}
`;
const mainBottom = lines.slice(6, 31).join('\n');
fs.writeFileSync(mainFile, mainTop + '\n' + mainBottom, 'utf8');

console.log("Code split successfully.");
