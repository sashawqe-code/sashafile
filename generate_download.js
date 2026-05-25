const fs = require('fs');
const path = require('path');

const baseDir = 'C:\\Users\\sasha\\Desktop\\psashafile';
const appDir = path.join(baseDir, 'src', 'app');

// download/page.tsx (Download Screen)
const downloadDir = path.join(appDir, 'download');
if (!fs.existsSync(downloadDir)) fs.mkdirSync(downloadDir, { recursive: true });

const downloadCode = `
import Header from '../../components/Header';
import Background from '../../components/Background';

export default function DownloadPage() {
  return (
    <div className="min-h-screen bg-[#fff8f9] text-[#1f1a1d] font-sans overflow-hidden relative selection:bg-[#FFF9C4] selection:text-ink-black">
      <Background />
      <Header />
      
      <main className="max-w-[1200px] mx-auto px-4 md:px-12 py-10 relative z-10 flex flex-col items-center justify-center min-h-[80vh]">
        
        <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-white/80 backdrop-blur-2xl border-4 border-[#1A1A1A] rounded-[3rem] shadow-[16px_16px_0px_#FFF9C4] p-8 md:p-16 relative overflow-hidden">
          
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-[#B2F2BB] rounded-full mix-blend-multiply opacity-50 blur-2xl"></div>
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-[#ffb7e1] rounded-full mix-blend-multiply opacity-50 blur-2xl"></div>

          {/* File Info */}
          <div className="space-y-8 relative z-10">
            <div className="inline-block px-4 py-2 bg-[#fad3fd] border-2 border-[#1A1A1A] rounded-full shadow-[2px_2px_0px_#1A1A1A]">
                <span className="font-bold text-[#1A1A1A] text-sm uppercase tracking-widest">Gelen Dosya</span>
            </div>
            
            <h2 className="font-['Bricolage_Grotesque'] text-4xl md:text-5xl font-extrabold text-[#1A1A1A] break-words">
              project_assets_final_v2.zip
            </h2>
            
            <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 bg-white border-2 border-[#1A1A1A] px-4 py-2 rounded-xl shadow-[2px_2px_0px_#1A1A1A]">
                    <span className="material-symbols-outlined text-[#854b70]">sd_card</span>
                    <span className="font-bold text-[#50434a]">24.5 MB</span>
                </div>
                <div className="flex items-center gap-2 bg-white border-2 border-[#1A1A1A] px-4 py-2 rounded-xl shadow-[2px_2px_0px_#1A1A1A]">
                    <span className="material-symbols-outlined text-[#854b70]">timer</span>
                    <span className="font-bold text-[#50434a]">23 saat kaldı</span>
                </div>
            </div>
            
            <button className="w-full py-5 bg-[#1A1A1A] text-[#B2F2BB] font-['Bricolage_Grotesque'] text-2xl uppercase border-4 border-[#1A1A1A] rounded-2xl hover:scale-[1.02] transition-transform active:scale-95 shadow-[6px_6px_0px_#B2F2BB] tracking-wider font-bold flex items-center justify-center gap-4 group">
                <span className="material-symbols-outlined text-3xl group-hover:-translate-y-1 transition-transform">download</span>
                İndir
            </button>
          </div>

          {/* Character */}
          <div className="relative flex justify-center mt-10 md:mt-0 z-10">
            <div className="relative animate-breathe w-[220px] md:w-[340px]">
               <img alt="Cool girl character" className="w-full h-auto drop-shadow-[0_0_20px_rgba(255,183,225,0.8)] relative z-50" src="/character.png" />
               {/* Doodle Spiral */}
               <svg className="absolute top-0 -left-6 w-12 h-12 text-[#ffb7e1] animate-pulse drop-shadow-md hidden md:block" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 2v20M2 12h20M12 2a10 10 0 0 1 10 10 10 10 0 0 1-10 10A10 10 0 0 1 2 12 10 10 0 0 1 12 2z"/></svg>
            </div>
          </div>
          
        </div>
      </main>
    </div>
  );
}
`;

fs.writeFileSync(path.join(downloadDir, 'page.tsx'), downloadCode, 'utf8');
console.log("download/page.tsx created");

// Clean up old html files
try { fs.unlinkSync(path.join(appDir, 'upload.html')); } catch(e){}
try { fs.unlinkSync(path.join(appDir, 'result.html')); } catch(e){}
try { fs.unlinkSync(path.join(appDir, 'download.html')); } catch(e){}
