const fs = require('fs');
const path = require('path');

const baseDir = 'C:\\Users\\sasha\\Desktop\\psashafile';
const configPath = path.join(baseDir, 'tailwind.config.ts');

if (fs.existsSync(configPath)) {
  let content = fs.readFileSync(configPath, 'utf8');

  if (!content.includes('breathe:')) {
    const extendMatch = content.match(/extend:\s*\{/);
    if (extendMatch) {
      const insertion = `
      animation: {
        'breathe': 'breathe 4s ease-in-out infinite',
        'spin-slow': 'spin 12s linear infinite',
      },
      keyframes: {
        breathe: {
          '0%, 100%': { transform: 'scale(1) translateY(0)' },
          '50%': { transform: 'scale(1.02) translateY(-10px)' },
        }
      },`;
      content = content.replace(/extend:\s*\{/, 'extend: {' + insertion);
      fs.writeFileSync(configPath, content, 'utf8');
      console.log('tailwind.config.ts updated');
    }
  }
}
