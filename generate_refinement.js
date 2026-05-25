const fs = require('fs');
const path = require('path');

const baseDir = 'C:\\Users\\sasha\\Desktop\\psashafile';
const srcDir = path.join(baseDir, 'src');
const appDir = path.join(srcDir, 'app');

// 1. Update globals.css
const globalsPath = path.join(appDir, 'globals.css');
let globalsCode = `
@import "tailwindcss";

:root {
  --background: #ffffff;
  --foreground: #171717;
}

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --font-sans: var(--font-geist-sans);
  --font-mono: var(--font-geist-mono);
}

@media (prefers-color-scheme: dark) {
  :root {
    --background: #0a0a0a;
    --foreground: #ededed;
  }
}

body {
  background: var(--background);
  color: var(--foreground);
  font-family: Arial, Helvetica, sans-serif;
}

@utility groovy-title {
  font-family: 'Shrikhand', 'Chewy', cursive;
  color: #ffb7e1; 
  -webkit-text-stroke: 2px #3e2723;
  text-shadow: 
    1px 1px 0px #3e2723, 2px 2px 0px #3e2723, 3px 3px 0px #3e2723, 4px 4px 0px #3e2723, 5px 5px 0px #3e2723, 6px 6px 0px #3e2723, 7px 7px 0px #3e2723, 8px 8px 0px #3e2723;
  letter-spacing: 0.03em;
  line-height: 1.15;
  font-weight: 400;
}

@utility groovy-subtitle {
  font-family: 'Shrikhand', 'Chewy', cursive;
  color: #ffb7e1; 
  -webkit-text-stroke: 2px #3e2723;
  text-shadow: 
    1px 1px 0px #3e2723, 2px 2px 0px #3e2723, 3px 3px 0px #3e2723, 4px 4px 0px #3e2723;
  letter-spacing: 0.03em;
  line-height: 1.1;
  font-weight: 400;
}

@utility noise-bg {
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.05'/%3E%3C/svg%3E");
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

@keyframes shine {
  0% { transform: translateX(-100%) skewX(-15deg); }
  100% { transform: translateX(200%) skewX(-15deg); }
}

.animate-shine::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 50%;
  height: 100%;
  background: linear-gradient(to right, rgba(255,255,255,0) 0%, rgba(255,255,255,0.4) 50%, rgba(255,255,255,0) 100%);
  transform: translateX(-100%) skewX(-15deg);
  animation: shine 3s infinite;
}
`;
fs.writeFileSync(globalsPath, globalsCode, 'utf8');

// 2. page.tsx
const pageCode = `
import Header from '../components/Header';
import Background from '../components/Background';

export default function UploadPage() {
  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#3e2723] font-sans relative selection:bg-[#ffb7e1] selection:text-[#3e2723] pb-32">
      <Background />
      <Header />
      
      <main className="max-w-[1200px] mx-auto px-4 md:px-12 py-6 relative z-10 flex flex-col items-center">
        
        {/* Groovy Hero Section */}
        <div className="text-center mb-10 relative w-full flex flex-col items-center z-30">
          <h2 className="groovy-title text-5xl md:text-7xl lg:text-8xl uppercase transform -rotate-2 relative inline-block z-20">
            Dosyanı yükle,<br/>linkini oluştur.
          </h2>
          
          <div className="mt-6 inline-block transform rotate-1 relative z-10">
            <p className="text-lg md:text-xl text-[#3e2723] font-bold bg-white/70 backdrop-blur-md px-8 py-3 rounded-full border-2 border-[#3e2723] shadow-[4px_4px_0px_#B2F2BB]">
              Reklamsız, hızlı ve QR kod destekli paylaşım.
            </p>
          </div>

          {/* Doodles */}
          <svg className="absolute top-0 right-1/4 w-12 h-12 text-[#FFF9C4] drop-shadow-[2px_2px_0_#3e2723] animate-pulse hidden md:block z-10" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0l3 9 9 3-9 3-3 9-3-9-9-3 9-3z"/></svg>
        </div>

        {/* Interaction Area: Integrated Character & Card */}
        <div className="w-full flex flex-col md:flex-row justify-center relative mt-8 z-40">
          
          {/* Premium Upload Card */}
          <div className="w-full max-w-2xl bg-white/80 backdrop-blur-2xl border-4 border-[#3e2723] rounded-[2.5rem] p-8 md:p-12 shadow-[12px_12px_0px_#fad3fd] transition-all duration-300 flex flex-col items-center text-center relative z-40 mx-auto">
            
            {/* Character organically placed leaning on the top-left of the card */}
            <div className="md:absolute md:-left-24 md:-top-20 z-50 mb-[-4rem] md:mb-0 pointer-events-none">
              <div className="relative animate-breathe w-[220px] md:w-[320px] mx-auto">
                 <div className="absolute inset-0 bg-[#ffb7e1] opacity-50 blur-[50px] rounded-full"></div>
                 <img alt="Cool girl character" className="w-full h-auto drop-shadow-[0_0_15px_rgba(255,183,225,0.6)] relative z-50" src="/character.png" />
                 <svg className="absolute top-10 -left-6 w-8 h-8 text-[#FFF9C4] drop-shadow-[2px_2px_0_#3e2723] animate-pulse z-50" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0l3 9 9 3-9 3-3 9-3-9-9-3 9-3z"/></svg>
              </div>
            </div>

            <div className="mb-6 mt-12 md:mt-0 p-5 bg-[#B2F2BB] rounded-[2rem] border-4 border-[#3e2723] shadow-[4px_4px_0px_#3e2723] rotate-2 relative z-10 hover:rotate-6 hover:scale-110 transition-transform cursor-pointer">
              <span className="material-symbols-outlined text-[#3e2723] text-5xl">cloud_upload</span>
            </div>
            
            <h3 className="font-['Bricolage_Grotesque'] text-3xl md:text-4xl font-extrabold text-[#3e2723] mb-2 tracking-tight">Dosyaları sürükle</h3>
            <p className="text-[#3e2723] font-medium text-lg mb-8">veya <span className="font-bold underline decoration-[#ffb7e1] decoration-4 underline-offset-4 cursor-pointer hover:text-[#ffb7e1] transition-colors">cihazından seç</span></p>
            
            <div className="w-full space-y-8 relative z-10">
              <div className="space-y-4 text-left">
                <label className="font-bold text-[#3e2723] block uppercase tracking-widest text-sm ml-2">Link Süresi</label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  <button className="py-2.5 px-4 border-2 border-[#3e2723] rounded-full font-bold bg-[#FFF9C4] shadow-[3px_3px_0px_#3e2723] text-sm hover:-translate-y-0.5 transition-transform">1 saat</button>
                  <button className="py-2.5 px-4 border-2 border-[#3e2723] rounded-full font-bold bg-white hover:bg-[#fad3fd] hover:shadow-[3px_3px_0px_#3e2723] text-sm hover:-translate-y-0.5 transition-all text-gray-500 hover:text-[#3e2723]">24 saat</button>
                  <button className="py-2.5 px-4 border-2 border-[#3e2723] rounded-full font-bold bg-white hover:bg-[#fad3fd] hover:shadow-[3px_3px_0px_#3e2723] text-sm hover:-translate-y-0.5 transition-all text-gray-500 hover:text-[#3e2723]">7 gün</button>
                  <button className="py-2.5 px-4 border-2 border-[#3e2723] rounded-full font-bold bg-white hover:bg-[#fad3fd] hover:shadow-[3px_3px_0px_#3e2723] text-sm hover:-translate-y-0.5 transition-all text-gray-500 hover:text-[#3e2723]">30 gün</button>
                </div>
              </div>
              
              <button className="w-full py-4 bg-[#ffb7e1] text-[#3e2723] font-['Bricolage_Grotesque'] text-2xl uppercase border-4 border-[#3e2723] rounded-2xl shadow-[6px_6px_0px_#3e2723] hover:shadow-[4px_4px_0px_#3e2723] hover:translate-y-[2px] hover:translate-x-[2px] transition-all tracking-widest font-black relative overflow-hidden group/btn animate-shine">
                  <span className="relative z-10">Link Oluştur</span>
              </button>
            </div>
          </div>
        </div>

        {/* Features Bento Grid */}
        <section className="w-full mt-32 relative z-30">
          <div className="text-center mb-16 relative">
            <h3 className="groovy-subtitle text-4xl md:text-5xl uppercase transform rotate-1 inline-block">Neden sashafile?</h3>
            <svg className="absolute -top-6 -right-6 w-8 h-8 text-[#B2F2BB] drop-shadow-[2px_2px_0_#3e2723]" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.4 7.4h7.6l-6 4.6 2.3 7.4-6.3-4.6-6.3 4.6 2.3-7.4-6-4.6h7.6z"/></svg>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            <div className="bg-white/80 backdrop-blur-lg border-4 border-[#3e2723] p-8 rounded-[2rem] shadow-[6px_6px_0px_#ffb7e1] hover:-translate-y-2 hover:shadow-[8px_8px_0px_#ffb7e1] transition-all duration-300 group">
              <span className="material-symbols-outlined mb-6 text-[#ffb7e1] text-4xl bg-[#3e2723] p-3 rounded-2xl transform -rotate-6 shadow-[3px_3px_0px_#ffb7e1] block w-max group-hover:scale-110 transition-transform">timer</span>
              <h4 className="font-['Bricolage_Grotesque'] font-black text-[#3e2723] uppercase text-xl mb-2 tracking-tight">Süreli link</h4>
              <p className="text-[#3e2723] font-medium leading-relaxed">Linkin ne kadar yaşayacağını sen seç. Süresi dolunca erişim kapanır.</p>
            </div>

            <div className="bg-white/80 backdrop-blur-lg border-4 border-[#3e2723] p-8 rounded-[2rem] shadow-[6px_6px_0px_#B2F2BB] hover:-translate-y-2 hover:shadow-[8px_8px_0px_#B2F2BB] transition-all duration-300 group">
              <span className="material-symbols-outlined mb-6 text-[#B2F2BB] text-4xl bg-[#3e2723] p-3 rounded-2xl transform rotate-3 shadow-[3px_3px_0px_#B2F2BB] block w-max group-hover:scale-110 transition-transform">qr_code</span>
              <h4 className="font-['Bricolage_Grotesque'] font-black text-[#3e2723] uppercase text-xl mb-2 tracking-tight">QR kod</h4>
              <p className="text-[#3e2723] font-medium leading-relaxed">Linkin otomatik QR'a dönüşür. Telefonda paylaşmak saniyeler sürer.</p>
            </div>

            <div className="bg-white/80 backdrop-blur-lg border-4 border-[#3e2723] p-8 rounded-[2rem] shadow-[6px_6px_0px_#FFF9C4] hover:-translate-y-2 hover:shadow-[8px_8px_0px_#FFF9C4] transition-all duration-300 group">
              <span className="material-symbols-outlined mb-6 text-[#FFF9C4] text-4xl bg-[#3e2723] p-3 rounded-2xl transform -rotate-3 shadow-[3px_3px_0px_#FFF9C4] block w-max group-hover:scale-110 transition-transform">ads_click</span>
              <h4 className="font-['Bricolage_Grotesque'] font-black text-[#3e2723] uppercase text-xl mb-2 tracking-tight">Reklamsız</h4>
              <p className="text-[#3e2723] font-medium leading-relaxed">Bekleme ekranı, pop-up ve karmaşa yok. Sadece dosyan ve linkin.</p>
            </div>

            <div className="bg-white/80 backdrop-blur-lg border-4 border-[#3e2723] p-8 rounded-[2rem] shadow-[6px_6px_0px_#fad3fd] hover:-translate-y-2 hover:shadow-[8px_8px_0px_#fad3fd] transition-all duration-300 group">
              <span className="material-symbols-outlined mb-6 text-[#fad3fd] text-4xl bg-[#3e2723] p-3 rounded-2xl transform rotate-6 shadow-[3px_3px_0px_#fad3fd] block w-max group-hover:scale-110 transition-transform">auto_delete</span>
              <h4 className="font-['Bricolage_Grotesque'] font-black text-[#3e2723] uppercase text-xl mb-2 tracking-tight">Otomatik silme</h4>
              <p className="text-[#3e2723] font-medium leading-relaxed">Süre bitince dosya otomatik silinir. Kontrol sende kalır.</p>
            </div>
          </div>
        </section>
        
      </main>
    </div>
  );
}
`;
fs.writeFileSync(path.join(appDir, 'page.tsx'), pageCode, 'utf8');

// 3. result/page.tsx
const resultCode = `
import Header from '../../components/Header';
import Background from '../../components/Background';
import Link from 'next/link';

export default function ResultPage() {
  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#3e2723] font-sans relative selection:bg-[#B2F2BB] selection:text-[#3e2723] pb-32">
      <Background />
      <Header />
      
      <main className="max-w-[1200px] mx-auto px-4 md:px-12 py-10 relative z-10 flex flex-col items-center">
        
        <div className="text-center mb-10 relative w-full z-30">
          <h2 className="groovy-title text-5xl md:text-7xl lg:text-8xl uppercase inline-block transform rotate-1">
            DOSYAN HAZIR!
          </h2>
          <svg className="absolute -top-4 right-1/4 w-12 h-12 text-[#FFF9C4] drop-shadow-[2px_2px_0_#3e2723] animate-pulse hidden md:block" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0l3 9 9 3-9 3-3 9-3-9-9-3 9-3z"/></svg>
        </div>

        <div className="w-full flex flex-col md:flex-row items-center justify-center relative mt-4 z-40 max-w-5xl mx-auto">
          
          {/* Character elegantly sitting on top of the card */}
          <div className="md:absolute md:-right-16 md:-top-24 z-50 mb-[-4rem] md:mb-0 pointer-events-none">
            <div className="relative animate-breathe w-[220px] md:w-[320px] mx-auto">
               <div className="absolute inset-0 bg-[#B2F2BB] opacity-40 blur-[40px] rounded-full"></div>
               <img alt="Cool girl character" className="w-full h-auto drop-shadow-[0_0_15px_rgba(255,183,225,0.7)] relative z-50 transform md:-scale-x-100" src="/character.png" />
               <svg className="absolute -bottom-2 -left-2 w-8 h-8 text-[#ffb7e1] drop-shadow-[2px_2px_0_#3e2723] animate-spin-slow z-50" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.4 7.4h7.6l-6 4.6 2.3 7.4-6.3-4.6-6.3 4.6 2.3-7.4-6-4.6h7.6z"/></svg>
            </div>
          </div>

          <div className="w-full bg-white/85 backdrop-blur-2xl border-4 border-[#3e2723] rounded-[3rem] p-8 md:p-12 shadow-[12px_12px_0px_#B2F2BB] relative overflow-hidden z-40">
             
             <div className="flex flex-col md:flex-row gap-8 items-center relative z-10">
                <div className="flex-1 space-y-6 w-full">
                    <div>
                        <label className="font-bold text-[#3e2723] block uppercase tracking-widest text-sm ml-2 mb-2">Paylaşım Linki</label>
                        <div className="flex items-center gap-3">
                            <input type="text" readOnly value="sashafile.com/f/xYz123" className="w-full py-3.5 px-5 bg-white border-4 border-[#3e2723] rounded-2xl font-bold text-[#3e2723] text-lg shadow-[3px_3px_0px_#3e2723] focus:outline-none focus:bg-[#FFF9C4] transition-colors" />
                            <button className="bg-[#B2F2BB] p-3.5 border-4 border-[#3e2723] rounded-2xl shadow-[3px_3px_0px_#3e2723] hover:translate-y-[2px] hover:translate-x-[2px] hover:shadow-[1px_1px_0px_#3e2723] transition-all group">
                                <span className="material-symbols-outlined text-[#3e2723] text-2xl group-hover:scale-110 transition-transform">content_copy</span>
                            </button>
                        </div>
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <button className="w-full py-3.5 bg-[#FFF9C4] border-4 border-[#3e2723] rounded-2xl font-black text-[#3e2723] uppercase hover:shadow-[2px_2px_0px_#3e2723] hover:translate-y-[2px] hover:translate-x-[2px] transition-all shadow-[4px_4px_0px_#3e2723] text-sm tracking-widest flex items-center justify-center gap-2">
                            <span className="material-symbols-outlined text-xl">chat</span>
                            WhatsApp
                        </button>
                        <Link href="/" className="block w-full py-3.5 bg-[#ffb7e1] text-[#3e2723] border-4 border-[#3e2723] rounded-2xl font-black uppercase text-center hover:shadow-[2px_2px_0px_#3e2723] hover:translate-y-[2px] hover:translate-x-[2px] transition-all shadow-[4px_4px_0px_#3e2723] text-sm tracking-widest">
                            Yeni Dosya
                        </Link>
                    </div>
                </div>

                <div className="flex flex-col items-center gap-4 border-t-4 md:border-t-0 md:border-l-4 border-[#3e2723] border-dashed pt-8 md:pt-0 md:pl-8 w-full md:w-auto">
                    <div className="w-48 h-48 bg-white border-4 border-[#3e2723] rounded-3xl shadow-[6px_6px_0px_#3e2723] p-3 hover:rotate-3 transition-transform cursor-pointer transform -rotate-2">
                        <img alt="QR Code" className="w-full h-full object-contain" src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=sashafile.com/f/xYz123" />
                    </div>
                    <button className="font-bold text-[#3e2723] bg-white border-2 border-[#3e2723] px-5 py-2 rounded-full shadow-[2px_2px_0px_#3e2723] hover:bg-[#B2F2BB] transition-colors uppercase text-xs tracking-widest hover:translate-y-[1px] hover:translate-x-[1px] hover:shadow-[1px_1px_0px_#3e2723]">
                        QR İndir
                    </button>
                </div>
             </div>
          </div>
        </div>
      </main>
    </div>
  );
}
`;
fs.writeFileSync(path.join(appDir, 'result', 'page.tsx'), resultCode, 'utf8');

// 4. download/page.tsx
const downloadCode = `
import Header from '../../components/Header';
import Background from '../../components/Background';

export default function DownloadPage() {
  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#3e2723] font-sans relative selection:bg-[#FFF9C4] selection:text-[#3e2723] pb-32">
      <Background />
      <Header />
      
      <main className="max-w-[1200px] mx-auto px-4 md:px-12 py-10 relative z-10 flex flex-col items-center justify-center min-h-[70vh]">
        
        <div className="w-full flex flex-col md:flex-row items-center justify-center relative mt-4 z-40 max-w-4xl mx-auto gap-8">
          
          <div className="w-full bg-white/85 backdrop-blur-2xl border-4 border-[#3e2723] rounded-[3rem] shadow-[12px_12px_0px_#FFF9C4] p-8 md:p-14 relative overflow-hidden order-1 md:order-2">
            
            <div className="space-y-8 relative z-10 text-center md:text-left">
              <div className="inline-block px-4 py-1.5 bg-[#fad3fd] border-2 border-[#3e2723] rounded-full shadow-[3px_3px_0px_#3e2723] transform -rotate-2">
                  <span className="font-black text-[#3e2723] text-xs uppercase tracking-widest">Gelen Dosya</span>
              </div>
              
              <h2 className="font-['Bricolage_Grotesque'] text-4xl md:text-5xl font-black text-[#3e2723] break-words tracking-tight" style={{ WebkitTextStroke: '1px #3e2723' }}>
                project_assets_final_v2.zip
              </h2>
              
              <div className="flex flex-wrap justify-center md:justify-start gap-3">
                  <div className="flex items-center gap-2 bg-white border-2 border-[#3e2723] px-4 py-2 rounded-xl shadow-[3px_3px_0px_#3e2723]">
                      <span className="material-symbols-outlined text-[#3e2723] text-sm">sd_card</span>
                      <span className="font-black text-[#3e2723] text-sm">24.5 MB</span>
                  </div>
                  <div className="flex items-center gap-2 bg-[#FFF9C4] border-2 border-[#3e2723] px-4 py-2 rounded-xl shadow-[3px_3px_0px_#3e2723]">
                      <span className="material-symbols-outlined text-[#3e2723] text-sm">timer</span>
                      <span className="font-black text-[#3e2723] text-sm">23 saat kaldı</span>
                  </div>
              </div>
              
              <button className="w-full py-4 bg-[#3e2723] text-[#B2F2BB] font-['Bricolage_Grotesque'] text-2xl uppercase border-4 border-[#3e2723] rounded-2xl hover:shadow-[4px_4px_0px_#B2F2BB] hover:translate-y-[2px] hover:translate-x-[2px] transition-all shadow-[6px_6px_0px_#B2F2BB] tracking-widest font-black flex items-center justify-center gap-3 group relative overflow-hidden animate-shine">
                  <span className="material-symbols-outlined text-3xl group-hover:-translate-y-1 transition-transform relative z-10">download</span>
                  <span className="relative z-10">İndir</span>
              </button>
            </div>
          </div>

          <div className="relative flex justify-center order-2 md:order-1 z-50 pointer-events-none">
            <div className="relative animate-breathe w-[220px] md:w-[320px]">
               <div className="absolute inset-0 bg-[#FFF9C4] opacity-50 blur-[50px] rounded-full"></div>
               <img alt="Cool girl character" className="w-full h-auto drop-shadow-[0_0_15px_rgba(255,183,225,0.7)] relative z-50" src="/character.png" />
               <svg className="absolute top-10 -right-4 w-10 h-10 text-[#ffb7e1] animate-pulse drop-shadow-[2px_2px_0_#3e2723] z-50" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.4 7.4h7.6l-6 4.6 2.3 7.4-6.3-4.6-6.3 4.6 2.3-7.4-6-4.6h7.6z"/></svg>
            </div>
          </div>
          
        </div>
      </main>
    </div>
  );
}
`;
fs.writeFileSync(path.join(appDir, 'download', 'page.tsx'), downloadCode, 'utf8');

console.log("Files updated with premium polish.");
