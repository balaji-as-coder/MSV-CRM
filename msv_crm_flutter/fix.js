const fs = require('fs');
let c = fs.readFileSync('lib/screens/project_details_page.dart', 'utf8');
const lines = c.split('\n');
const fixedLines = lines.slice(0, 196).concat([
'                    ),',
'                  ],',
'                ),',
'              )',
'            ],',
'          ),',
'        ),',
'      ),',
'    );',
'  }',
''
]).concat(lines.slice(206));
fs.writeFileSync('lib/screens/project_details_page.dart', fixedLines.join('\n'));

