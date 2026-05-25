const fs = require('fs');
const path = require('path');

const baseDir = 'C:\\Users\\sasha\\Desktop\\psashafile';
const appDir = path.join(baseDir, 'src', 'app');

// page.tsx (Upload Screen)
const pageCode = `
import Header from '../components/Header';
import Background from '../components/Background';

export default function UploadPage() {
  return (
    <div className="min-h-screen bg-[#fff8f9] text-[#1f1a1d] font-sans overflow-hidden relative selection:bg-[#ffb7e1] selection:text-ink-black">
      <Background />
      <Header />
      
      <main className="max-w-[1200px] mx-auto px-4 md:px-12 py-10 relative z-10 flex flex-col items-center pb-32">
        
        {/* Hero Section */}
        <div className="text-center mb-16 space-y-4 relative w-full">
          <h2 className="font-['Bricolage_Grotesque'] text-5xl md:text-7xl text-[#854b70] uppercase font-extrabold tracking-tight" style={{ textShadow: '3px 3px 0px #1A1A1A', WebkitTextStroke: '1px #1A1A1A' }}>
            Dosyanı yükle, <br/> linkini oluştur.
          </h2>
          <p className="text-xl md:text-2xl text-[#50434a] max-w-2xl mx-auto font-medium">
            Reklamsız, hızlı ve QR kod destekli paylaşım.
          </p>
          {/* Subtle doodle star */}
          <svg className="absolute -top-8 left-1/4 w-16 h-16 text-[#FFF9C4] drop-shadow-md animate-pulse hidden md:block" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0l3 9 9 3-9 3-3 9-3-9-9-3 9-3z"/></svg>
        </div>

        {/* Interaction Area */}
        <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-8 items-center relative">
          
          {/* Character */}
          <div className="md:col-span-5 relative flex justify-center order-2 md:order-1 mt-10 md:mt-0">
            <div className="relative animate-breathe w-[240px] md:w-[420px]">
               <img alt="Cool girl character" className="w-full h-auto drop-shadow-[0_0_25px_rgba(255,183,225,0.9)] relative z-50" src="/character.png" />
               <svg className="absolute top-10 -right-8 w-12 h-12 text-[#B2F2BB] drop-shadow-md hidden md:block" style={{animation: 'spin 10s linear infinite'}} viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9v-2h2v2zm0-4H9V7h2v5z"/></svg>
            </div>
          </div>

          {/* Upload Card */}
          <div className="col-span-1 md:col-span-7 order-1 md:order-2">
            <div className="bg-white/80 backdrop-blur-xl border-4 border-[#1A1A1A] rounded-[2rem] p-8 md:p-14 shadow-[12px_12px_0px_#fad3fd] transition-all duration-300 flex flex-col items-center justify-center text-center group cursor-pointer hover:shadow-[16px_16px_0px_#B2F2BB] hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-4 bg-gradient-to-r from-[#ffb7e1] via-[#FFF9C4] to-[#B2F2BB]"></div>
              
              <div className="mb-8 p-6 bg-[#B2F2BB] rounded-full border-2 border-[#1A1A1A] group-hover:scale-110 transition-transform shadow-[4px_4px_0px_#1A1A1A]">
                <span className="material-symbols-outlined text-[#1A1A1A] text-5xl">cloud_upload</span>
              </div>
              <h3 className="font-['Bricolage_Grotesque'] text-3xl md:text-4xl font-bold text-[#1A1A1A] mb-3">Dosyaları buraya sürükle</h3>
              <p className="text-[#50434a] text-lg mb-10">veya <span className="text-[#854b70] font-bold underline decoration-4 underline-offset-4 cursor-pointer hover:text-[#1A1A1A]">cihazından seç</span></p>
              
              <div className="w-full max-w-lg space-y-8">
                <div className="space-y-4">
                  <label className="font-bold text-[#1A1A1A] block uppercase tracking-widest text-sm">Link Süresi</label>
                  <div className="grid grid-cols-4 gap-2 md:gap-3">
                    <button className="py-2 md:py-3 border-2 border-[#1A1A1A] rounded-xl font-bold bg-[#FFF9C4] shadow-[4px_4px_0px_#1A1A1A] hover:-translate-y-1 transition-all active:translate-y-0 text-sm md:text-base">1 saat</button>
                    <button className="py-2 md:py-3 border-2 border-[#1A1A1A] rounded-xl font-bold bg-white/50 hover:-translate-y-1 transition-all active:translate-y-0 hover:bg-[#fad3fd] hover:shadow-[4px_4px_0px_#1A1A1A] text-sm md:text-base">24 saat</button>
                    <button className="py-2 md:py-3 border-2 border-[#1A1A1A] rounded-xl font-bold bg-white/50 hover:-translate-y-1 transition-all active:translate-y-0 hover:bg-[#fad3fd] hover:shadow-[4px_4px_0px_#1A1A1A] text-sm md:text-base">7 gün</button>
                    <button className="py-2 md:py-3 border-2 border-[#1A1A1A] rounded-xl font-bold bg-white/50 hover:-translate-y-1 transition-all active:translate-y-0 hover:bg-[#fad3fd] hover:shadow-[4px_4px_0px_#1A1A1A] text-sm md:text-base">30 gün</button>
                  </div>
                </div>
                
                <button className="w-full py-5 bg-[#854b70] text-white font-['Bricolage_Grotesque'] text-2xl uppercase border-4 border-[#1A1A1A] rounded-2xl hover:scale-[1.02] transition-transform active:scale-95 shadow-[6px_6px_0px_#e2d7db] tracking-wider font-bold relative overflow-hidden group/btn">
                    <span className="relative z-10">Link Oluştur</span>
                    <div className="absolute inset-0 h-full w-0 bg-[#1A1A1A] transition-all duration-300 ease-out group-hover/btn:w-full z-0"></div>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Features Bento Grid */}
        <section className="w-full mt-32">
          <h3 className="font-['Bricolage_Grotesque'] text-4xl font-bold text-[#1A1A1A] mb-12 text-center" style={{ textShadow: '2px 2px 0px #FFF9C4' }}>Neden sashafile?</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-[#ffb7e1] border-4 border-[#1A1A1A] p-8 rounded-[2rem] shadow-[8px_8px_0px_#1A1A1A] hover:-rotate-3 transition-transform duration-300 relative overflow-hidden">
              <span className="material-symbols-outlined mb-4 text-[#1A1A1A] text-4xl bg-white p-3 rounded-full border-2 border-[#1A1A1A] relative z-10">timer</span>
              <h4 className="font-bold text-[#1A1A1A] uppercase text-xl mb-2 relative z-10">Süreli link</h4>
              <p className="text-[#1A1A1A] font-medium leading-relaxed relative z-10">Dosyalarınız belirlediğiniz süre sonunda iz bırakmadan yok olur.</p>
              <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-white/20 rounded-full blur-xl"></div>
            </div>
            <div className="bg-[#B2F2BB] border-4 border-[#1A1A1A] p-8 rounded-[2rem] shadow-[8px_8px_0px_#1A1A1A] hover:rotate-3 transition-transform duration-300 md:translate-y-4">
              <span className="material-symbols-outlined mb-4 text-[#1A1A1A] text-4xl bg-white p-3 rounded-full border-2 border-[#1A1A1A]">qr_code</span>
              <h4 className="font-bold text-[#1A1A1A] uppercase text-xl mb-2">QR kod</h4>
              <p className="text-[#1A1A1A] font-medium leading-relaxed">Mobil cihazlardan anında erişim için otomatik QR kodu oluşur.</p>
            </div>
            <div className="bg-[#FFF9C4] border-4 border-[#1A1A1A] p-8 rounded-[2rem] shadow-[8px_8px_0px_#1A1A1A] hover:-rotate-2 transition-transform duration-300">
              <span className="material-symbols-outlined mb-4 text-[#1A1A1A] text-4xl bg-white p-3 rounded-full border-2 border-[#1A1A1A]">ads_click</span>
              <h4 className="font-bold text-[#1A1A1A] uppercase text-xl mb-2">Reklamsız</h4>
              <p className="text-[#1A1A1A] font-medium leading-relaxed">Sıkıcı pop-uplar, gizli butonlar yok. Sadece saf hız var.</p>
            </div>
            <div className="bg-[#fad3fd] border-4 border-[#1A1A1A] p-8 rounded-[2rem] shadow-[8px_8px_0px_#1A1A1A] hover:rotate-2 transition-transform duration-300 md:translate-y-4">
              <span className="material-symbols-outlined mb-4 text-[#1A1A1A] text-4xl bg-white p-3 rounded-full border-2 border-[#1A1A1A]">auto_delete</span>
              <h4 className="font-bold text-[#1A1A1A] uppercase text-xl mb-2">Otomatik silme</h4>
              <p className="text-[#1A1A1A] font-medium leading-relaxed">İndirildikten sonra anında silinmesini sağlayabilirsiniz.</p>
            </div>
          </div>
        </section>
        
      </main>
    </div>
  );
}
`;

fs.writeFileSync(path.join(appDir, 'page.tsx'), pageCode, 'utf8');
console.log("page.tsx created");
