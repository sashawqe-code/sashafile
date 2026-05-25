'use client'

import Header from '../../components/Header';
import Background from '../../components/Background';
import Link from 'next/link';
import QRCode from 'qrcode';
import { useSearchParams } from 'next/navigation';
import { useEffect, useState, Suspense } from 'react';

function ResultContent() {
  const searchParams = useSearchParams();
  const code = searchParams.get('code');
  const [qrCodeUrl, setQrCodeUrl] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const shareLink = `sashafile.com/f/${code || 'error'}`;

  useEffect(() => {
    if (code) {
      // Create a valid URL with http:// or https:// so QR scanners recognize it
      const actualUrl = `${window.location.origin}/f/${code}`;
      
      QRCode.toDataURL(actualUrl, { width: 400, margin: 2, color: { dark: '#3e2723', light: '#ffffff' } })
        .then(url => setQrCodeUrl(url))
        .catch(err => console.error(err));
    }
  }, [code]);

  const handleCopy = () => {
    const actualUrl = `${window.location.origin}/f/${code}`;
    navigator.clipboard.writeText(actualUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleWhatsApp = () => {
    const actualUrl = `${window.location.origin}/f/${code}`;
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent('Dosya gönderdim: ' + actualUrl)}`, '_blank');
  };

  if (!code) {
    return <div className="min-h-screen flex items-center justify-center font-bold text-xl">Geçersiz Link</div>;
  }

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
          
          {/* Character elegantly sitting completely outside the card */}
          <div className="relative md:absolute md:-left-40 lg:-left-64 xl:-left-[380px] md:-top-24 z-50 mb-6 md:mb-0 pointer-events-none flex justify-center w-full md:w-auto">
            <div className="relative animate-breathe w-[320px] sm:w-[350px] md:w-[350px] xl:w-[450px] mx-auto">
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
                            <input type="text" readOnly value={shareLink} className="w-full py-3.5 px-5 bg-white border-4 border-[#3e2723] rounded-2xl font-bold text-[#3e2723] text-lg shadow-[3px_3px_0px_#3e2723] focus:outline-none focus:bg-[#FFF9C4] transition-colors" />
                            <button onClick={handleCopy} className={`p-3.5 border-4 border-[#3e2723] rounded-2xl shadow-[3px_3px_0px_#3e2723] transition-all group flex items-center justify-center gap-2 ${copied ? 'bg-[#ffb7e1] translate-y-[2px] translate-x-[2px] shadow-[1px_1px_0px_#3e2723]' : 'bg-[#B2F2BB] hover:translate-y-[2px] hover:translate-x-[2px] hover:shadow-[1px_1px_0px_#3e2723]'}`}>
                                <span className={`material-symbols-outlined text-[#3e2723] text-2xl transition-transform ${copied ? 'scale-110' : 'group-hover:scale-110'}`}>
                                  {copied ? 'check_circle' : 'content_copy'}
                                </span>
                                {copied && (
                                  <span className="font-black text-[#3e2723] text-sm uppercase tracking-widest whitespace-nowrap animate-pulse">
                                    Kopyalandı!
                                  </span>
                                )}
                            </button>
                        </div>
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <button onClick={handleWhatsApp} className="w-full py-3.5 bg-[#FFF9C4] border-4 border-[#3e2723] rounded-2xl font-black text-[#3e2723] uppercase hover:shadow-[2px_2px_0px_#3e2723] hover:translate-y-[2px] hover:translate-x-[2px] transition-all shadow-[4px_4px_0px_#3e2723] text-sm tracking-widest flex items-center justify-center gap-2">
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
                        {qrCodeUrl ? (
                          <img alt="QR Code" className="w-full h-full object-contain" src={qrCodeUrl} />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center font-bold">Yükleniyor...</div>
                        )}
                    </div>
                    {qrCodeUrl && (
                      <a href={qrCodeUrl} download="sashafile-qr.png" className="font-bold text-[#3e2723] bg-white border-2 border-[#3e2723] px-5 py-2 rounded-full shadow-[2px_2px_0px_#3e2723] hover:bg-[#B2F2BB] transition-colors uppercase text-xs tracking-widest hover:translate-y-[1px] hover:translate-x-[1px] hover:shadow-[1px_1px_0px_#3e2723]">
                          QR İndir
                      </a>
                    )}
                </div>
             </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default function ResultPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#FDFBF7] flex items-center justify-center font-bold text-xl text-[#3e2723]">Yükleniyor...</div>}>
      <ResultContent />
    </Suspense>
  );
}
