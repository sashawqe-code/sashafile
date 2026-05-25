'use client'

import { useState, useRef } from 'react';
import Header from '../components/Header';
import Background from '../components/Background';
import { supabase } from '../lib/supabase';
import { uploadAndSaveFile } from '../actions/fileActions';
import { nanoid } from 'nanoid';
import { useRouter } from 'next/navigation';

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [duration, setDuration] = useState<number>(24);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const validateFile = (selectedFile: File) => {
    setErrorMsg(null);
    const MAX_SIZE = 50 * 1024 * 1024;
    if (selectedFile.size > MAX_SIZE) {
      setErrorMsg("Dosya boyutu çok büyük. Maksimum 50 MB yükleyebilirsiniz.");
      return false;
    }

    const blockedExtensions = ['.exe', '.bat', '.cmd', '.scr', '.js', '.vbs', '.msi'];
    const fileNameLower = selectedFile.name.toLowerCase();
    if (blockedExtensions.some(ext => fileNameLower.endsWith(ext))) {
      setErrorMsg("Güvenlik nedeniyle bu dosya türü desteklenmiyor.");
      return false;
    }
    return true;
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const selectedFile = e.target.files[0];
      if (validateFile(selectedFile)) {
        setFile(selectedFile);
      } else {
        setFile(null);
      }
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const selectedFile = e.dataTransfer.files[0];
      if (validateFile(selectedFile)) {
        setFile(selectedFile);
      } else {
        setFile(null);
      }
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleUpload = async () => {
    if (!file) return;
    setUploading(true);
    setProgress(10);

    try {
      const public_code = nanoid(6);
      const filename = file.name;
      const size = file.size;
      const fileType = file.type || 'application/octet-stream';
      // Use just the public code for storage path to prevent 'Invalid path' errors from special characters
      const storagePath = public_code;

      // Simulate progress for UI feedback
      const interval = setInterval(() => {
         setProgress((prev) => (prev < 90 ? prev + 10 : prev));
      }, 300);

      const expiresAt = new Date();
      expiresAt.setHours(expiresAt.getHours() + duration);

      const recordData = {
        original_name: filename,
        file_size: size,
        file_type: fileType,
        storage_path: storagePath,
        public_code: public_code,
        expires_at: expiresAt.toISOString(),
      };

      const formData = new FormData();
      formData.append('file', file);
      formData.append('record', JSON.stringify(recordData));

      // Upload and Save to Database via Server Action (bypasses RLS)
      await uploadAndSaveFile(formData);

      clearInterval(interval);
      setProgress(100);
      router.push(`/result?code=${public_code}`);

    } catch (error: any) {
      console.error(error);
      alert("Hata: " + (error.message || "Yükleme basarisiz oldu."));
      setUploading(false);
      setProgress(0);
    }
  };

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
        <div className="w-full flex flex-col md:flex-row items-center justify-center relative mt-8 z-40 max-w-5xl mx-auto md:gap-8 lg:gap-12">
          
          {/* Character placed outside the card as a sibling */}
          <div className="relative order-1 z-50 pointer-events-none flex justify-center w-full md:w-auto mb-[-2rem] md:mb-0 md:-mr-16 lg:-mr-24">
            <div className="relative animate-breathe w-[320px] sm:w-[350px] md:w-[450px] lg:w-[500px] xl:w-[600px] mx-auto">
               <div className="absolute inset-0 bg-[#ffb7e1] opacity-50 blur-[50px] rounded-full"></div>
               <img alt="Cool girl character" className="w-full h-auto drop-shadow-[0_0_15px_rgba(255,183,225,0.6)] relative z-50 transform md:-scale-x-100" src="/character.png" />
               <svg className="absolute top-10 -left-6 w-10 h-10 text-[#FFF9C4] drop-shadow-[2px_2px_0_#3e2723] animate-pulse z-50" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0l3 9 9 3-9 3-3 9-3-9-9-3 9-3z"/></svg>
            </div>
          </div>

          {/* Premium Upload Card */}
          <div 
             className="w-full max-w-2xl bg-white/80 backdrop-blur-2xl border-4 border-[#3e2723] rounded-[2.5rem] p-8 md:p-12 shadow-[12px_12px_0px_#fad3fd] transition-all duration-300 flex flex-col items-center text-center relative z-40 mx-auto order-2"
             onDrop={handleDrop}
             onDragOver={handleDragOver}
          >
            <input type="file" ref={fileInputRef} className="hidden" onChange={handleFileChange} />

            {file ? (
                <div className="flex flex-col items-center mb-8 mt-12 md:mt-0 w-full bg-[#fad3fd] border-4 border-[#3e2723] rounded-3xl p-6 shadow-[4px_4px_0px_#3e2723]">
                  <span className="material-symbols-outlined text-[#3e2723] text-5xl mb-2">draft</span>
                  <h3 className="font-['Bricolage_Grotesque'] text-2xl font-extrabold text-[#3e2723] mb-1 tracking-tight truncate max-w-[200px] md:max-w-xs">{file.name}</h3>
                  <p className="text-[#3e2723] font-medium text-sm">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                  {!uploading && (
                    <button onClick={() => { setFile(null); setErrorMsg(null); }} className="mt-4 text-sm font-bold underline decoration-2 underline-offset-2 text-red-500 hover:text-red-700 transition-colors">İptal Et</button>
                  )}
                </div>
            ) : (
                <>
                  <div 
                    className="mb-6 mt-12 md:mt-0 p-5 bg-[#B2F2BB] rounded-[2rem] border-4 border-[#3e2723] shadow-[4px_4px_0px_#3e2723] rotate-2 relative z-10 hover:rotate-6 hover:scale-110 transition-transform cursor-pointer"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <span className="material-symbols-outlined text-[#3e2723] text-5xl">cloud_upload</span>
                  </div>
                  
                  <h3 className="font-['Bricolage_Grotesque'] text-3xl md:text-4xl font-extrabold text-[#3e2723] mb-2 tracking-tight">Dosyaları sürükle</h3>
                  <p className="text-[#3e2723] font-medium text-lg mb-8">veya <span onClick={() => fileInputRef.current?.click()} className="font-bold underline decoration-[#ffb7e1] decoration-4 underline-offset-4 cursor-pointer hover:text-[#ffb7e1] transition-colors">cihazından seç</span></p>
                </>
            )}
            
            <div className="w-full space-y-8 relative z-10">
              <div className="space-y-4 text-left">
                <label className="font-bold text-[#3e2723] block uppercase tracking-widest text-sm ml-2">Link Süresi</label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {[
                    { label: '1 saat', val: 1 },
                    { label: '24 saat', val: 24 },
                    { label: '7 gün', val: 168 },
                    { label: '30 gün', val: 720 },
                  ].map((opt) => (
                     <button 
                        key={opt.val}
                        onClick={() => setDuration(opt.val)}
                        disabled={uploading}
                        className={`py-2.5 px-4 border-2 border-[#3e2723] rounded-full font-bold text-sm hover:-translate-y-0.5 transition-all ${duration === opt.val ? 'bg-[#FFF9C4] shadow-[3px_3px_0px_#3e2723] text-[#3e2723]' : 'bg-white hover:bg-[#fad3fd] hover:shadow-[3px_3px_0px_#3e2723] text-gray-500 hover:text-[#3e2723]'}`}
                     >
                        {opt.label}
                     </button>
                  ))}
                </div>
              </div>
              
              {errorMsg && (
                <div className="w-full p-4 bg-[#ffb7e1] border-4 border-[#3e2723] rounded-2xl shadow-[4px_4px_0px_#3e2723] flex items-center justify-center gap-3 animate-pulse">
                  <span className="material-symbols-outlined text-[#3e2723]">error</span>
                  <span className="font-bold text-[#3e2723] text-sm md:text-base">{errorMsg}</span>
                </div>
              )}

              <button 
                 onClick={handleUpload}
                 disabled={!file || uploading}
                 className={`w-full py-4 bg-[#ffb7e1] text-[#3e2723] font-['Bricolage_Grotesque'] text-2xl uppercase border-4 border-[#3e2723] rounded-2xl tracking-widest font-black relative overflow-hidden group/btn transition-all ${(!file || uploading) ? 'opacity-50 cursor-not-allowed shadow-[4px_4px_0px_#3e2723]' : 'animate-shine shadow-[6px_6px_0px_#3e2723] hover:shadow-[4px_4px_0px_#3e2723] hover:translate-y-[2px] hover:translate-x-[2px]'}`}
              >
                  <span className="relative z-10">{uploading ? `YÜKLENIYOR... %${progress}` : 'Link Oluştur'}</span>
                  {uploading && (
                      <div className="absolute left-0 top-0 h-full bg-[#fad3fd] z-0 transition-all duration-300" style={{ width: `${progress}%` }}></div>
                  )}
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
              <span className="material-symbols-outlined mb-6 text-[#ffb7e1] text-5xl drop-shadow-[2px_2px_0_#3e2723] block w-max group-hover:scale-110 transition-transform">timer</span>
              <h4 className="font-['Bricolage_Grotesque'] font-black text-[#3e2723] uppercase text-xl mb-2 tracking-tight">Süreli link</h4>
              <p className="text-[#3e2723] font-medium leading-relaxed">Linkin ne kadar yaşayacağını sen seç. Süresi dolunca erişim kapanır.</p>
            </div>

            <div className="bg-white/80 backdrop-blur-lg border-4 border-[#3e2723] p-8 rounded-[2rem] shadow-[6px_6px_0px_#B2F2BB] hover:-translate-y-2 hover:shadow-[8px_8px_0px_#B2F2BB] transition-all duration-300 group">
              <span className="material-symbols-outlined mb-6 text-[#B2F2BB] text-5xl drop-shadow-[2px_2px_0_#3e2723] block w-max group-hover:scale-110 transition-transform">qr_code</span>
              <h4 className="font-['Bricolage_Grotesque'] font-black text-[#3e2723] uppercase text-xl mb-2 tracking-tight">QR kod</h4>
              <p className="text-[#3e2723] font-medium leading-relaxed">Linkin otomatik QR'a dönüşür. Telefonda paylaşmak saniyeler sürer.</p>
            </div>

            <div className="bg-white/80 backdrop-blur-lg border-4 border-[#3e2723] p-8 rounded-[2rem] shadow-[6px_6px_0px_#FFF9C4] hover:-translate-y-2 hover:shadow-[8px_8px_0px_#FFF9C4] transition-all duration-300 group">
              <span className="material-symbols-outlined mb-6 text-[#e5db61] text-5xl drop-shadow-[2px_2px_0_#3e2723] block w-max group-hover:scale-110 transition-transform">ads_click</span>
              <h4 className="font-['Bricolage_Grotesque'] font-black text-[#3e2723] uppercase text-xl mb-2 tracking-tight">Reklamsız</h4>
              <p className="text-[#3e2723] font-medium leading-relaxed">Bekleme ekranı, pop-up ve karmaşa yok. Sadece dosyan ve linkin.</p>
            </div>

            <div className="bg-white/80 backdrop-blur-lg border-4 border-[#3e2723] p-8 rounded-[2rem] shadow-[6px_6px_0px_#fad3fd] hover:-translate-y-2 hover:shadow-[8px_8px_0px_#fad3fd] transition-all duration-300 group">
              <span className="material-symbols-outlined mb-6 text-[#fad3fd] text-5xl drop-shadow-[2px_2px_0_#3e2723] block w-max group-hover:scale-110 transition-transform">auto_delete</span>
              <h4 className="font-['Bricolage_Grotesque'] font-black text-[#3e2723] uppercase text-xl mb-2 tracking-tight">Otomatik silme</h4>
              <p className="text-[#3e2723] font-medium leading-relaxed">Süre bitince dosya otomatik silinir. Kontrol sende kalır.</p>
            </div>
          </div>
        </section>
        
      </main>
    </div>
  );
}
