const fs = require('fs');
const path = require('path');

const baseDir = 'C:\\Users\\sasha\\Desktop\\psashafile';
const appDir = path.join(baseDir, 'src', 'app');

// result/page.tsx (Result Screen)
const resultDir = path.join(appDir, 'result');
if (!fs.existsSync(resultDir)) fs.mkdirSync(resultDir, { recursive: true });

const resultCode = `
import Header from '../../components/Header';
import Background from '../../components/Background';
import Link from 'next/link';

export default function ResultPage() {
  return (
    <div className="min-h-screen bg-[#fff8f9] text-[#1f1a1d] font-sans overflow-hidden relative selection:bg-[#B2F2BB] selection:text-ink-black">
      <Background />
      <Header />
      
      <main className="max-w-[1200px] mx-auto px-4 md:px-12 py-10 relative z-10 flex flex-col items-center pb-32">
        
        <div className="text-center mb-12 space-y-4 relative w-full">
          <h2 className="font-['Bricolage_Grotesque'] text-5xl md:text-7xl text-[#854b70] uppercase font-extrabold tracking-tight" style={{ textShadow: '3px 3px 0px #1A1A1A', WebkitTextStroke: '1px #1A1A1A' }}>
            Dosyan hazır!
          </h2>
          {/* Subtle doodle star */}
          <svg className="absolute -top-6 right-1/4 w-12 h-12 text-[#ffb7e1] drop-shadow-md animate-pulse hidden md:block" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0l3 9 9 3-9 3-3 9-3-9-9-3 9-3z"/></svg>
        </div>

        <div className="w-full flex flex-col md:flex-row gap-12 items-center md:items-start justify-center relative">
          
          {/* Link and QR Card */}
          <div className="w-full max-w-2xl bg-white/80 backdrop-blur-xl border-4 border-[#1A1A1A] rounded-[2rem] p-8 md:p-14 shadow-[12px_12px_0px_#B2F2BB] relative overflow-hidden order-1">
             <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#ffb7e1] to-transparent opacity-50 rounded-bl-full"></div>
             
             <div className="flex flex-col md:flex-row gap-8 items-center">
                {/* Link Area */}
                <div className="flex-1 space-y-6 w-full">
                    <div>
                        <label className="font-bold text-[#1A1A1A] block uppercase tracking-widest text-sm mb-2">Paylaşım Linki</label>
                        <div className="flex items-center gap-2">
                            <input type="text" readOnly value="sashafile.com/f/xYz123" className="w-full py-4 px-6 bg-white border-4 border-[#1A1A1A] rounded-2xl font-bold text-[#50434a] text-lg md:text-xl shadow-[4px_4px_0px_#1A1A1A] focus:outline-none" />
                            <button className="bg-[#FFF9C4] p-4 border-4 border-[#1A1A1A] rounded-2xl shadow-[4px_4px_0px_#1A1A1A] hover:-translate-y-1 active:translate-y-0 transition-transform group">
                                <span className="material-symbols-outlined text-[#1A1A1A] text-2xl group-hover:scale-110 transition-transform">content_copy</span>
                            </button>
                        </div>
                    </div>
                    
                    <div className="space-y-4">
                        <button className="w-full py-4 bg-transparent border-4 border-[#1A1A1A] rounded-2xl font-bold text-[#1A1A1A] uppercase hover:bg-[#fad3fd] transition-colors shadow-[4px_4px_0px_#1A1A1A]">
                            WhatsApp ile Paylaş
                        </button>
                        <Link href="/" className="block w-full py-4 bg-[#854b70] text-white border-4 border-[#1A1A1A] rounded-2xl font-bold uppercase text-center hover:bg-[#1A1A1A] transition-colors shadow-[4px_4px_0px_#e2d7db]">
                            Yeni Dosya Yükle
                        </Link>
                    </div>
                </div>

                {/* QR Code */}
                <div className="flex flex-col items-center gap-4 border-t-4 md:border-t-0 md:border-l-4 border-[#1A1A1A] pt-8 md:pt-0 md:pl-8 border-dashed w-full md:w-auto">
                    <div className="w-48 h-48 bg-white border-4 border-[#1A1A1A] rounded-2xl shadow-[6px_6px_0px_#1A1A1A] p-2 hover:rotate-3 transition-transform cursor-pointer">
                        <img alt="QR Code" className="w-full h-full object-contain" src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=sashafile.com/f/xYz123" />
                    </div>
                    <button className="font-bold text-[#854b70] underline decoration-2 underline-offset-4 hover:text-[#1A1A1A] transition-colors uppercase text-sm tracking-widest">
                        QR Kodu İndir
                    </button>
                </div>
             </div>
          </div>

          {/* Character attached to result */}
          <div className="relative flex justify-center order-2 -mt-16 md:mt-0 md:-ml-8 z-20">
            <div className="relative animate-breathe w-[220px] md:w-[320px]">
               <img alt="Cool girl character" className="w-full h-auto drop-shadow-[0_0_20px_rgba(255,183,225,0.8)] relative z-50" src="/character.png" />
               <svg className="absolute -bottom-4 -left-8 w-10 h-10 text-[#ffb7e1] animate-spin-slow drop-shadow-md hidden md:block" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.4 7.4h7.6l-6 4.6 2.3 7.4-6.3-4.6-6.3 4.6 2.3-7.4-6-4.6h7.6z"/></svg>
            </div>
          </div>
          
        </div>
      </main>
    </div>
  );
}
`;

fs.writeFileSync(path.join(resultDir, 'page.tsx'), resultCode, 'utf8');
console.log("result/page.tsx created");
