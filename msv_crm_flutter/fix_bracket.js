const fs = require('fs');
let content = fs.readFileSync('lib/screens/project_details_page.dart', 'utf8');
content = content.replace(/\]\,\n\s*\],\n\s*\),\n\s*\),\n\s*\);/, '],\n          ),\n        ),\n      ],\n    ),\n    ),\n    );\n');
fs.writeFileSync('lib/screens/project_details_page.dart', content);
console.log('Fixed');
