const fs = require('fs');
const path = require('path');

const libDir = 'c:/Users/BALAJI/Desktop/MSV - CRM WEBSITE/msv_crm_flutter/lib';

function walkDir(dir) {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach(file => {
        file = path.join(dir, file);
        const stat = fs.statSync(file);
        if (stat && stat.isDirectory()) {
            results = results.concat(walkDir(file));
        } else if (file.endsWith('.dart')) {
            results.push(file);
        }
    });
    return results;
}

const files = walkDir(libDir);

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    const originalContent = content;
    
    // Fix withOpacity()
    content = content.replace(/withOpacity\(\)/g, 'withOpacity(0.1)');
    
    // Fix unused imports
    if (file.endsWith('documents_page.dart')) {
        content = content.replace('import \\'../models/models.dart\\';', '');
    }
    if (file.endsWith('portals_page.dart')) {
        content = content.replace('import \\'../widgets/ui_components.dart\\';', '');
    }
    if (file.endsWith('service_tickets_page.dart')) {
        content = content.replace('import \\'../models/models.dart\\';', '');
        content = content.replace('import \\'../data/app_data.dart\\';', '');
    }
    
    // Fix unused variable in calendar_page
    if (file.endsWith('calendar_page.dart')) {
        content = content.replace('final int totalCells = 42;', '');
    }
    
    if (content !== originalContent) {
        fs.writeFileSync(file, content, 'utf8');
    }
});
console.log('Fixed opacity executed.');
