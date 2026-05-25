const fs = require('fs');
const path = require('path');

const baseDir = 'C:\\Users\\sasha\\Desktop\\psashafile';
const srcDir = path.join(baseDir, 'src');
const appDir = path.join(srcDir, 'app');
const componentsDir = path.join(srcDir, 'components');

// 1. Update globals.css
const globalsPath = path.join(appDir, 'globals.css');
let globalsCode = fs.readFileSync(globalsPath, 'utf8');

const groovyCss = `
@utility groovy-title {
  font-family: 'Bricolage Grotesque', sans-serif;
  color: #fad3fd; 
  -webkit-text-stroke: 3px #3e2723;
  text-shadow: 
    3px 3px 0px #3e2723,
    6px 6px 0px #ffb7e1,
    9px 9px 0px #3e2723,
    12px 12px 0px #B2F2BB,
    15px 15px 0px #3e2723;
  letter-spacing: -0.02em;
  line-height: 1.1;
}

@utility noise-bg {
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.08'/%3E%3C/svg%3E");
  background-repeat: repeat;
}

@utility text-dark-brown {
  color: #3e2723;
}

@utility border-dark-brown {
  border-color: #3e2723;
}

@keyframes float-blob {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(30px, -50px) scale(1.1); }
  66% { transform: translate(-20px, 20px) scale(0.9); }
}

.animate-float-blob {
  animation: float-blob 15s ease-in-out infinite;
}
.animate-float-blob-slow {
  animation: float-blob 20s ease-in-out infinite reverse;
}
`;

if (!globalsCode.includes('groovy-title')) {
  globalsCode += '\\n' + groovyCss;
  fs.writeFileSync(globalsPath, globalsCode, 'utf8');
}

console.log("globals.css updated");
