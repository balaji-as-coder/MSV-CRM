const fs = require('fs');
let c = fs.readFileSync('lib/screens/project_details_page.dart', 'utf8');

// I will remove lines 197 to 207 and replace them with the correct closing brackets
const lines = c.split('\n');
const fixedLines = lines.slice(0, 196).concat([
'                    ),',
'                  ],',
'                ),',
'              ),',
'            ],',
'          ),',
'        ),',
'      ),',
'    );',
'  }',
''
]).concat(lines.slice(lines.findIndex(l => l.includes('Widget _buildPhotoMock'))));
fs.writeFileSync('lib/screens/project_details_page.dart', fixedLines.join('\n'));
console.log('Fixed');
