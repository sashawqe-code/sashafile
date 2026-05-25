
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
