import Header from '../../../components/Header';
import Background from '../../../components/Background';
import { getFileByCode, getSignedDownloadUrl } from '../../../actions/fileActions';
import { supabase } from '../../../lib/supabase';
import Link from 'next/link';

export default async function DownloadDynamicPage({ params }: { params: Promise<{ id: string }> }) {
  const p = await params;
  const { id } = p;
  
  console.log(`[UI Render] /f/[code] erisimi. Code: ${id}`);
  
  const file = await getFileByCode(id);

  if (!file) {
    console.log(`[UI Render] Kayit bulunamadi veya RLS/ServiceRole sorunu. Code: ${id}`);
    return (
      <div className="min-h-screen bg-[#FDFBF7] text-[#3e2723] font-sans relative pb-32 flex flex-col">
        <Background />
        <Header />
        <main className="flex-1 flex flex-col items-center justify-center relative z-10 text-center px-4">
           <h2 className="groovy-title text-4xl md:text-6xl mb-4">Üzgünüz :(</h2>
           <p className="text-xl font-bold bg-white/80 p-4 border-4 border-[#3e2723] rounded-2xl shadow-[4px_4px_0px_#3e2723]">
             Dosya bulunamadı veya silinmiş olabilir.
           </p>
           <Link href="/" className="mt-8 px-8 py-4 bg-[#ffb7e1] font-bold uppercase border-4 border-[#3e2723] rounded-xl shadow-[4px_4px_0px_#3e2723] hover:translate-y-1 hover:translate-x-1 hover:shadow-[2px_2px_0px_#3e2723] transition-all">
             Yeni Dosya Yükle
           </Link>
        </main>
      </div>
    );
  }

  const expiresAt = new Date(file.expires_at);
  const now = new Date();
  
  if (now > expiresAt) {
     return (
      <div className="min-h-screen bg-[#FDFBF7] text-[#3e2723] font-sans relative pb-32 flex flex-col">
        <Background />
        <Header />
        <main className="flex-1 flex flex-col items-center justify-center relative z-10 text-center px-4">
           <h2 className="groovy-title text-4xl md:text-6xl mb-4">Süresi Dolmuş</h2>
           <p className="text-xl font-bold bg-white/80 p-4 border-4 border-[#3e2723] rounded-2xl shadow-[4px_4px_0px_#3e2723]">
             Bu dosyanın yaşam süresi bitmiş ve silinmiş.
           </p>
           <Link href="/" className="mt-8 px-8 py-4 bg-[#ffb7e1] font-bold uppercase border-4 border-[#3e2723] rounded-xl shadow-[4px_4px_0px_#3e2723] hover:translate-y-1 hover:translate-x-1 hover:shadow-[2px_2px_0px_#3e2723] transition-all">
             Yeni Dosya Yükle
           </Link>
        </main>
      </div>
    );
  }

  const diffHours = Math.max(0, Math.floor((expiresAt.getTime() - now.getTime()) / (1000 * 60 * 60)));
  const diffText = diffHours > 0 ? `${diffHours} saat kaldı` : '1 saatten az kaldı';
  const sizeMB = (file.file_size / 1024 / 1024).toFixed(2);

  const downloadUrl = `/api/download/${id}`;
  
  console.log(`[UI Render] UI basariyla olusturuldu. Download URL: ${downloadUrl}`);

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
              
              <h2 className="font-['Bricolage_Grotesque'] text-3xl md:text-5xl font-black text-[#3e2723] break-words tracking-tight">
                {file.original_name}
              </h2>
              
              <div className="flex flex-wrap justify-center md:justify-start gap-3">
                  <div className="flex items-center gap-2 bg-white border-2 border-[#3e2723] px-4 py-2 rounded-xl shadow-[3px_3px_0px_#3e2723]">
                      <span className="material-symbols-outlined text-[#3e2723] text-sm">sd_card</span>
                      <span className="font-black text-[#3e2723] text-sm">{sizeMB} MB</span>
                  </div>
                  <div className="flex items-center gap-2 bg-[#FFF9C4] border-2 border-[#3e2723] px-4 py-2 rounded-xl shadow-[3px_3px_0px_#3e2723]">
                      <span className="material-symbols-outlined text-[#3e2723] text-sm">timer</span>
                      <span className="font-black text-[#3e2723] text-sm">{diffText}</span>
                  </div>
              </div>
              
              <a href={downloadUrl} className="w-full py-4 bg-[#ffb7e1] text-[#3e2723] font-['Bricolage_Grotesque'] text-2xl uppercase border-4 border-[#3e2723] rounded-2xl hover:shadow-[4px_4px_0px_#3e2723] hover:translate-y-[2px] hover:translate-x-[2px] transition-all shadow-[6px_6px_0px_#3e2723] tracking-widest font-black flex items-center justify-center gap-3 group relative overflow-hidden animate-shine">
                  <span className="material-symbols-outlined text-3xl group-hover:-translate-y-1 transition-transform relative z-10">download</span>
                  <span className="relative z-10">İndir</span>
              </a>
            </div>
          </div>

          <div className="relative flex justify-center order-2 md:order-1 z-50 pointer-events-none md:-ml-12 lg:-ml-24 mt-6 md:mt-0">
            <div className="relative animate-breathe w-[320px] sm:w-[350px] md:w-[450px] lg:w-[550px]">
               <div className="absolute inset-0 bg-[#FFF9C4] opacity-50 blur-[50px] rounded-full"></div>
               <img alt="Cool girl character" className="w-full h-auto drop-shadow-[0_0_15px_rgba(255,183,225,0.7)] relative z-50 transform md:-scale-x-100" src="/character.png" />
               <svg className="absolute top-10 -left-4 w-10 h-10 text-[#ffb7e1] animate-pulse drop-shadow-[2px_2px_0_#3e2723] z-50" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.4 7.4h7.6l-6 4.6 2.3 7.4-6.3-4.6-6.3 4.6 2.3-7.4-6-4.6h7.6z"/></svg>
            </div>
          </div>
          
        </div>
      </main>
    </div>
  );
}
