const fs = require('fs');
const path = require('path');

const baseDir = 'C:\\Users\\sasha\\Desktop\\psashafile';
const layoutPath = path.join(baseDir, 'src', 'app', 'layout.tsx');

let content = fs.readFileSync(layoutPath, 'utf8');

const links = `
  <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@700;800&family=Work+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
`;

// Insert into head. If no head exists, Next.js 14/15 allows just putting it in <html> or we can export metadata.
// Actually, in app directory, putting <link> inside <head> is supported.
if (!content.includes('fonts.googleapis')) {
  // Try to insert after <body> or inside <html>
  if (content.includes('<body')) {
    content = content.replace('<body', '<head>' + links + '</head><body');
  }
  fs.writeFileSync(layoutPath, content, 'utf8');
}
console.log('layout.tsx updated');
