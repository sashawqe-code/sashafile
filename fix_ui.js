const fs = require('fs');
const path = require('path');

const baseDir = 'C:\\Users\\sasha\\Desktop\\psashafile';
const files = [
  'src/app/upload.html',
  'src/app/result.html',
  'src/app/download.html'
];

files.forEach(file => {
  const filePath = path.join(baseDir, file);
  if (!fs.existsSync(filePath)) {
    console.log(`File not found: ${filePath}`);
    return;
  }
  
  let content = fs.readFileSync(filePath, 'utf8');

  // 1. Site name and Links
  content = content.replace(/UP-GRAFFITI/g, 'sashafile');
  content = content.replace(/pastel\.link\/xYz123/g, 'sashafile.com/f/xYz123');

  // 2. Turkish character fixes (robust regex to catch U+FFFD and powershell mangles)
  content = content.replace(/Dosyan\S*? y\S*?kle/g, 'Dosyanı yükle');
  content = content.replace(/olu\S*?tur/g, 'oluştur');
  content = content.replace(/Reklams\S*?z/g, 'Reklamsız');
  content = content.replace(/h\S*?zl\S*? ve/g, 'hızlı ve');
  content = content.replace(/payla\S*?m/g, 'paylaşım');
  content = content.replace(/7 g\S*?n/g, '7 gün');
  content = content.replace(/30 g\S*?n/g, '30 gün');
  content = content.replace(/QR kodu \S*?ndir/gi, 'QR Kodu İndir');
  content = content.replace(/haz\S*?r/g, 'hazır');
  content = content.replace(/İndirildikten sonra silinsin mi\? Sen karar ver\./g, 'İndirildikten sonra silinsin mi? Sen karar ver.');
  content = content.replace(/S\S*?reli link/g, 'Süreli link');

  // Replace standard powershell mangles
  content = content.replace(/Ã¼/g, 'ü').replace(/Ã§/g, 'ç').replace(/Ä±/g, 'ı')
         .replace(/ÄŸ/g, 'ğ').replace(/Ã¶/g, 'ö').replace(/ÅŸ/g, 'ş').replace(/Ä°/g, 'İ')
         .replace(/Ãœ/g, 'Ü').replace(/Ã‡/g, 'Ç').replace(/Äž/g, 'Ğ').replace(/Ã–/g, 'Ö').replace(/Åž/g, 'Ş');

  // 3. Remove bottom navigation
  content = content.replace(/<nav class="fixed bottom-0[\s\S]*?<\/nav>/g, '');

  // 4. Character size and glow adjustments
  // upload.html
  content = content.replace(
    /class="w-\[320px\] md:w-\[420px\] h-auto drop-shadow-2xl relative z-\[99\]"/g,
    'class="w-[380px] md:w-[460px] h-auto drop-shadow-[0_0_15px_rgba(255,183,225,0.8)] relative z-[99]"'
  );
  content = content.replace(
    /class="w-\[280px\] h-auto animate-breathe relative z-\[99\]"/g,
    'class="w-[200px] md:w-[240px] h-auto animate-breathe drop-shadow-[0_0_15px_rgba(255,183,225,0.8)] relative z-[99]"'
  );
  
  // result.html
  content = content.replace(
    /class="w-\[280px\] md:w-\[320px\] drop-shadow-\[10px_10px_0px_rgba\(26,26,26,0\.1\)\] relative z-\[99\]"/g,
    'class="w-[200px] md:w-[320px] drop-shadow-[0_0_15px_rgba(255,183,225,0.8)] relative z-[99]"'
  );
  
  // download.html
  content = content.replace(
    /class="w-\[280px\] md:w-\[320px\] object-contain animate-breathe relative z-\[99\]"/g,
    'class="w-[200px] md:w-[320px] object-contain animate-breathe drop-shadow-[0_0_15px_rgba(255,183,225,0.8)] relative z-[99]"'
  );

  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`Processed ${file}`);
});
