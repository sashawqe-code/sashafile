const fs = require('fs');
const path = require('path');

const baseDir = 'C:\\Users\\sasha\\Desktop\\psashafile';
const srcDir = path.join(baseDir, 'src');
const componentsDir = path.join(srcDir, 'components');
const appDir = path.join(srcDir, 'app');

// Background.tsx
const backgroundCode = `
'use client';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function Background() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;
    
    const w = window.innerWidth;
    const h = window.innerHeight;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, w / h, 1, 3000);
    camera.position.z = 1000;
    
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); 
    mountRef.current.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    const torusGeo = new THREE.TorusGeometry(450, 250, 12, 12, Math.PI * 2);
    const particleCount = torusGeo.attributes.position.count;
    
    // Vibrant Palette
    const colors = [0xEA80B0, 0x80EAB0, 0xEAB080, 0x80B0EA];
    
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);

    const posAttr = torusGeo.attributes.position;
    for (let i = 0; i < particleCount; i++) {
        positions[i*3] = 0;
        positions[i*3+1] = 0;
        positions[i*3+2] = 0;
        
        const c = new THREE.Color(colors[Math.floor(Math.random() * colors.length)]);
        particleColors[i*3] = c.r;
        particleColors[i*3+1] = c.g;
        particleColors[i*3+2] = c.b;
    }
    
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));
    
    const canvas = document.createElement('canvas');
    canvas.width = 32;
    canvas.height = 32;
    const ctx = canvas.getContext('2d');
    if (ctx) {
        ctx.beginPath();
        ctx.arc(16, 16, 16, 0, Math.PI * 2);
        ctx.fillStyle = 'white';
        ctx.fill();
    }
    const texture = new THREE.CanvasTexture(canvas);
    
    const material = new THREE.PointsMaterial({
        size: 30,
        vertexColors: true,
        map: texture,
        transparent: true,
        opacity: 0.8,
        depthWrite: false
    });
    
    const points = new THREE.Points(geometry, material);
    group.add(points);

    let frameId: number;
    const targets = posAttr.array;
    const durations = new Float32Array(particleCount);
    const starts = new Float32Array(particleCount);
    for(let i=0; i<particleCount; i++){
        durations[i] = 40 + (i % 60); 
        starts[i] = 0;
    }

    let mouseX = 0;
    let mouseY = 0;
    
    const handleMouseMove = (e: MouseEvent) => {
        mouseX = e.clientX - window.innerWidth / 2;
        mouseY = e.clientY - window.innerHeight / 2;
    };
    window.addEventListener('mousemove', handleMouseMove);

    const handleResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    const animate = () => {
        frameId = requestAnimationFrame(animate);
        
        const pos = geometry.attributes.position.array as Float32Array;
        for(let i=0; i<particleCount; i++){
            if(starts[i] < durations[i]){
                starts[i] += 1;
                const t = starts[i] / durations[i];
                const ease = t * (2 - t);
                pos[i*3] = targets[i*3] * ease;
                pos[i*3+1] = targets[i*3+1] * ease;
                pos[i*3+2] = targets[i*3+2] * ease;
            }
        }
        geometry.attributes.position.needsUpdate = true;

        camera.position.x += (mouseX - camera.position.x) * 0.05;
        camera.position.y += (-mouseY - camera.position.y) * 0.05;
        camera.lookAt(scene.position);
        
        group.rotation.x += 0.003;
        group.rotation.y += 0.005;
        
        renderer.render(scene, camera);
    };
    animate();

    return () => {
        cancelAnimationFrame(frameId);
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('resize', handleResize);
        if(mountRef.current) mountRef.current.removeChild(renderer.domElement);
        geometry.dispose();
        material.dispose();
    };
  }, []);

  return (
    <div className="fixed inset-0 z-[-10] overflow-hidden pointer-events-none">
      {/* Noise Texture */}
      <div className="absolute inset-0 z-10 noise-bg mix-blend-overlay opacity-50"></div>
      
      {/* Three.js Canvas Container */}
      <div ref={mountRef} className="absolute inset-0 z-0 opacity-80" />
      
      {/* Floating Soft Blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-[#ffb7e1] rounded-full mix-blend-multiply filter blur-[100px] opacity-40 animate-float-blob"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] bg-[#B2F2BB] rounded-full mix-blend-multiply filter blur-[120px] opacity-40 animate-float-blob-slow"></div>
      <div className="absolute top-[40%] left-[60%] w-[40vw] h-[40vw] bg-[#FFF9C4] rounded-full mix-blend-multiply filter blur-[90px] opacity-40 animate-float-blob"></div>
    </div>
  );
}
`;
fs.writeFileSync(path.join(componentsDir, 'Background.tsx'), backgroundCode, 'utf8');

// page.tsx (Hero & Features)
const pageCode = `
import Header from '../components/Header';
import Background from '../components/Background';

export default function UploadPage() {
  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#3e2723] font-sans relative selection:bg-[#ffb7e1] selection:text-[#3e2723] pb-32">
      <Background />
      <Header />
      
      <main className="max-w-[1200px] mx-auto px-4 md:px-12 py-10 relative z-10 flex flex-col items-center">
        
        {/* Groovy Hero Section */}
        <div className="text-center mb-16 relative w-full flex flex-col items-center z-30">
          <h2 className="groovy-title text-6xl md:text-8xl md:leading-[1.1] uppercase font-black transform -rotate-2 relative inline-block z-20">
            Dosyanı yükle,<br/>linkini oluştur.
          </h2>
          
          <p className="text-xl md:text-2xl text-[#3e2723] max-w-2xl mx-auto font-bold mt-8 bg-white/50 backdrop-blur-sm px-6 py-2 rounded-full border-2 border-[#3e2723] shadow-[4px_4px_0px_#ffb7e1] inline-block transform rotate-1">
            Reklamsız, hızlı ve QR kod destekli paylaşım.
          </p>

          {/* Doodles */}
          <svg className="absolute top-0 right-1/4 w-16 h-16 text-[#FFF9C4] drop-shadow-[2px_2px_0_#3e2723] animate-pulse hidden md:block z-10" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0l3 9 9 3-9 3-3 9-3-9-9-3 9-3z"/></svg>
          <svg className="absolute -bottom-8 left-1/4 w-12 h-12 text-[#B2F2BB] drop-shadow-[2px_2px_0_#3e2723] animate-spin-slow hidden md:block z-10" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9v-2h2v2zm0-4H9V7h2v5z"/></svg>
        </div>

        {/* Interaction Area: Integrated Character & Card */}
        <div className="w-full flex flex-col md:flex-row items-center justify-center relative mt-8 z-40">
          
          {/* Character overlapping card */}
          <div className="md:absolute md:-left-16 lg:-left-24 md:top-1/2 md:-translate-y-1/2 z-50 mb-[-4rem] md:mb-0">
            <div className="relative animate-breathe w-[260px] md:w-[380px] lg:w-[450px]">
               <div className="absolute inset-0 bg-[#ffb7e1] opacity-40 blur-[40px] rounded-full"></div>
               <img alt="Cool girl character" className="w-full h-auto drop-shadow-[0_0_15px_rgba(255,183,225,1)] relative z-50" src="/character.png" />
               <svg className="absolute top-10 -left-6 w-10 h-10 text-[#FFF9C4] drop-shadow-[2px_2px_0_#3e2723] animate-pulse z-50" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0l3 9 9 3-9 3-3 9-3-9-9-3 9-3z"/></svg>
            </div>
          </div>

          {/* Premium Upload Card */}
          <div className="w-full max-w-2xl bg-white/70 backdrop-blur-2xl border-4 border-[#3e2723] rounded-[2.5rem] p-8 md:p-14 shadow-[16px_16px_0px_#fad3fd] transition-all duration-300 flex flex-col items-center text-center group relative z-40 md:ml-[15rem] lg:ml-[20rem]">
            {/* Inner sticker highlight */}
            <div className="absolute top-4 left-4 right-4 bottom-4 border-2 border-dashed border-[#3e2723]/20 rounded-[2rem] pointer-events-none"></div>

            <div className="mb-6 p-5 bg-[#B2F2BB] rounded-[2rem] border-4 border-[#3e2723] group-hover:scale-110 group-hover:-rotate-3 transition-transform shadow-[6px_6px_0px_#3e2723] rotate-2 relative z-10">
              <span className="material-symbols-outlined text-[#3e2723] text-6xl">cloud_upload</span>
            </div>
            
            <h3 className="font-['Bricolage_Grotesque'] text-4xl font-extrabold text-[#3e2723] mb-2 tracking-tight">Dosyaları sürükle</h3>
            <p className="text-[#3e2723] font-medium text-lg mb-8">veya <span className="font-bold underline decoration-[#ffb7e1] decoration-4 underline-offset-4 cursor-pointer hover:text-[#ffb7e1] transition-colors">cihazından seç</span></p>
            
            <div className="w-full max-w-lg space-y-8 relative z-10">
              <div className="space-y-4 text-left">
                <label className="font-bold text-[#3e2723] block uppercase tracking-widest text-sm ml-2">Link Süresi</label>
                <div className="grid grid-cols-4 gap-2">
                  <button className="py-2 border-2 border-[#3e2723] rounded-full font-bold bg-[#FFF9C4] shadow-[4px_4px_0px_#3e2723] hover:-translate-y-1 transition-all text-sm md:text-base">1 saat</button>
                  <button className="py-2 border-2 border-[#3e2723] rounded-full font-bold bg-white hover:-translate-y-1 transition-all hover:bg-[#fad3fd] hover:shadow-[4px_4px_0px_#3e2723] text-sm md:text-base">24 saat</button>
                  <button className="py-2 border-2 border-[#3e2723] rounded-full font-bold bg-white hover:-translate-y-1 transition-all hover:bg-[#fad3fd] hover:shadow-[4px_4px_0px_#3e2723] text-sm md:text-base">7 gün</button>
                  <button className="py-2 border-2 border-[#3e2723] rounded-full font-bold bg-white hover:-translate-y-1 transition-all hover:bg-[#fad3fd] hover:shadow-[4px_4px_0px_#3e2723] text-sm md:text-base">30 gün</button>
                </div>
              </div>
              
              <button className="w-full py-5 bg-gradient-to-r from-[#ffb7e1] to-[#fad3fd] text-[#3e2723] font-['Bricolage_Grotesque'] text-3xl uppercase border-4 border-[#3e2723] rounded-2xl hover:-translate-y-1 transition-transform active:translate-y-1 shadow-[8px_8px_0px_#3e2723] tracking-widest font-black relative overflow-hidden group/btn">
                  <span className="relative z-10 group-hover/btn:text-white transition-colors">Link Oluştur</span>
                  <div className="absolute inset-0 h-full w-0 bg-[#3e2723] transition-all duration-300 ease-out group-hover/btn:w-full z-0"></div>
              </button>
            </div>
          </div>
        </div>

        {/* Features Bento Grid */}
        <section className="w-full mt-40 relative z-30">
          <div className="text-center mb-16 relative inline-block left-1/2 -translate-x-1/2">
            <h3 className="font-['Bricolage_Grotesque'] text-5xl md:text-6xl font-black text-[#3e2723] uppercase" style={{ textShadow: '4px 4px 0px #FFF9C4', WebkitTextStroke: '2px #3e2723' }}>Neden sashafile?</h3>
            <svg className="absolute -top-4 -right-12 w-10 h-10 text-[#ffb7e1] drop-shadow-[2px_2px_0_#3e2723]" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.4 7.4h7.6l-6 4.6 2.3 7.4-6.3-4.6-6.3 4.6 2.3-7.4-6-4.6h7.6z"/></svg>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-[#ffb7e1] border-4 border-[#3e2723] p-8 rounded-[2rem] shadow-[8px_8px_0px_#3e2723] hover:-translate-y-3 hover:-rotate-2 transition-all duration-300 relative overflow-hidden group">
              <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <span className="material-symbols-outlined mb-6 text-[#3e2723] text-4xl bg-white p-4 rounded-full border-4 border-[#3e2723] inline-block transform -rotate-6 shadow-[4px_4px_0px_#3e2723]">timer</span>
              <h4 className="font-['Bricolage_Grotesque'] font-black text-[#3e2723] uppercase text-2xl mb-3 tracking-tight">Süreli link</h4>
              <p className="text-[#3e2723] font-medium leading-relaxed text-lg">Linkin ne kadar yaşayacağını sen seç. Süresi dolunca erişim kapanır.</p>
            </div>

            <div className="bg-[#B2F2BB] border-4 border-[#3e2723] p-8 rounded-[2rem] shadow-[8px_8px_0px_#3e2723] hover:-translate-y-3 hover:rotate-2 transition-all duration-300 relative overflow-hidden group md:translate-y-6">
              <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <span className="material-symbols-outlined mb-6 text-[#3e2723] text-4xl bg-white p-4 rounded-full border-4 border-[#3e2723] inline-block transform rotate-6 shadow-[4px_4px_0px_#3e2723]">qr_code</span>
              <h4 className="font-['Bricolage_Grotesque'] font-black text-[#3e2723] uppercase text-2xl mb-3 tracking-tight">QR kod</h4>
              <p className="text-[#3e2723] font-medium leading-relaxed text-lg">Linkin otomatik QR'a dönüşür. Telefonda paylaşmak saniyeler sürer.</p>
            </div>

            <div className="bg-[#FFF9C4] border-4 border-[#3e2723] p-8 rounded-[2rem] shadow-[8px_8px_0px_#3e2723] hover:-translate-y-3 hover:-rotate-1 transition-all duration-300 relative overflow-hidden group">
              <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <span className="material-symbols-outlined mb-6 text-[#3e2723] text-4xl bg-white p-4 rounded-full border-4 border-[#3e2723] inline-block transform -rotate-3 shadow-[4px_4px_0px_#3e2723]">ads_click</span>
              <h4 className="font-['Bricolage_Grotesque'] font-black text-[#3e2723] uppercase text-2xl mb-3 tracking-tight">Reklamsız</h4>
              <p className="text-[#3e2723] font-medium leading-relaxed text-lg">Bekleme ekranı, pop-up ve karmaşa yok. Sadece dosyan ve linkin.</p>
            </div>

            <div className="bg-[#fad3fd] border-4 border-[#3e2723] p-8 rounded-[2rem] shadow-[8px_8px_0px_#3e2723] hover:-translate-y-3 hover:rotate-2 transition-all duration-300 relative overflow-hidden group md:translate-y-6">
              <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <span className="material-symbols-outlined mb-6 text-[#3e2723] text-4xl bg-white p-4 rounded-full border-4 border-[#3e2723] inline-block transform rotate-3 shadow-[4px_4px_0px_#3e2723]">auto_delete</span>
              <h4 className="font-['Bricolage_Grotesque'] font-black text-[#3e2723] uppercase text-2xl mb-3 tracking-tight">Otomatik silme</h4>
              <p className="text-[#3e2723] font-medium leading-relaxed text-lg">Süre bitince dosya otomatik silinir. Kontrol sende kalır.</p>
            </div>
          </div>
        </section>
        
      </main>
    </div>
  );
}
`;
fs.writeFileSync(path.join(appDir, 'page.tsx'), pageCode, 'utf8');

// result/page.tsx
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
        
        <div className="text-center mb-16 relative w-full z-30">
          <h2 className="groovy-title text-6xl md:text-8xl uppercase font-black inline-block transform rotate-1">
            DOSYAN HAZIR!
          </h2>
          <svg className="absolute -top-6 right-1/4 w-16 h-16 text-[#FFF9C4] drop-shadow-[2px_2px_0_#3e2723] animate-pulse hidden md:block" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0l3 9 9 3-9 3-3 9-3-9-9-3 9-3z"/></svg>
        </div>

        <div className="w-full flex flex-col md:flex-row items-center justify-center relative mt-4 z-40">
          
          <div className="w-full max-w-3xl bg-white/80 backdrop-blur-2xl border-4 border-[#3e2723] rounded-[3rem] p-8 md:p-14 shadow-[16px_16px_0px_#B2F2BB] relative overflow-hidden order-1 z-40 md:mr-[10rem]">
             <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-[#ffb7e1] to-transparent opacity-60 rounded-bl-full pointer-events-none"></div>
             
             <div className="flex flex-col md:flex-row gap-10 items-center relative z-10">
                <div className="flex-1 space-y-8 w-full">
                    <div>
                        <label className="font-bold text-[#3e2723] block uppercase tracking-widest text-sm ml-2 mb-3">Paylaşım Linki</label>
                        <div className="flex items-center gap-3">
                            <input type="text" readOnly value="sashafile.com/f/xYz123" className="w-full py-4 px-6 bg-white border-4 border-[#3e2723] rounded-2xl font-bold text-[#3e2723] text-xl shadow-[4px_4px_0px_#3e2723] focus:outline-none focus:bg-[#FFF9C4] transition-colors" />
                            <button className="bg-[#B2F2BB] p-4 border-4 border-[#3e2723] rounded-2xl shadow-[4px_4px_0px_#3e2723] hover:-translate-y-1 active:translate-y-1 transition-all group">
                                <span className="material-symbols-outlined text-[#3e2723] text-3xl group-hover:scale-110 transition-transform">content_copy</span>
                            </button>
                        </div>
                    </div>
                    
                    <div className="space-y-4">
                        <button className="w-full py-4 bg-[#FFF9C4] border-4 border-[#3e2723] rounded-2xl font-black text-[#3e2723] uppercase hover:-translate-y-1 transition-all shadow-[6px_6px_0px_#3e2723] active:translate-y-1 text-lg tracking-widest">
                            WhatsApp ile Paylaş
                        </button>
                        <Link href="/" className="block w-full py-4 bg-gradient-to-r from-[#ffb7e1] to-[#fad3fd] text-[#3e2723] border-4 border-[#3e2723] rounded-2xl font-black uppercase text-center hover:-translate-y-1 transition-all shadow-[6px_6px_0px_#3e2723] active:translate-y-1 text-lg tracking-widest">
                            Yeni Dosya Yükle
                        </Link>
                    </div>
                </div>

                <div className="flex flex-col items-center gap-6 border-t-4 md:border-t-0 md:border-l-4 border-[#3e2723] border-dashed pt-10 md:pt-0 md:pl-10 w-full md:w-auto">
                    <div className="w-56 h-56 bg-white border-4 border-[#3e2723] rounded-3xl shadow-[8px_8px_0px_#3e2723] p-4 hover:rotate-3 transition-transform cursor-pointer transform -rotate-2">
                        <img alt="QR Code" className="w-full h-full object-contain" src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=sashafile.com/f/xYz123" />
                    </div>
                    <button className="font-bold text-[#3e2723] bg-white border-2 border-[#3e2723] px-6 py-2 rounded-full shadow-[2px_2px_0px_#3e2723] hover:bg-[#ffb7e1] transition-colors uppercase text-sm tracking-widest hover:-translate-y-1 active:translate-y-0">
                        QR İndir
                    </button>
                </div>
             </div>
          </div>

          <div className="md:absolute md:-right-10 lg:-right-4 md:top-1/2 md:-translate-y-1/2 z-50 mt-10 md:mt-0">
            <div className="relative animate-breathe w-[240px] md:w-[350px]">
               <div className="absolute inset-0 bg-[#B2F2BB] opacity-40 blur-[40px] rounded-full"></div>
               <img alt="Cool girl character" className="w-full h-auto drop-shadow-[0_0_15px_rgba(255,183,225,1)] relative z-50 transform md:-scale-x-100" src="/character.png" />
               <svg className="absolute -bottom-6 -left-6 w-12 h-12 text-[#ffb7e1] drop-shadow-[2px_2px_0_#3e2723] animate-spin-slow z-50" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.4 7.4h7.6l-6 4.6 2.3 7.4-6.3-4.6-6.3 4.6 2.3-7.4-6-4.6h7.6z"/></svg>
            </div>
          </div>
          
        </div>
      </main>
    </div>
  );
}
`;
fs.writeFileSync(path.join(appDir, 'result', 'page.tsx'), resultCode, 'utf8');

// download/page.tsx
const downloadCode = `
import Header from '../../components/Header';
import Background from '../../components/Background';

export default function DownloadPage() {
  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#3e2723] font-sans relative selection:bg-[#FFF9C4] selection:text-[#3e2723] pb-32">
      <Background />
      <Header />
      
      <main className="max-w-[1200px] mx-auto px-4 md:px-12 py-10 relative z-10 flex flex-col items-center justify-center min-h-[75vh]">
        
        <div className="w-full flex flex-col md:flex-row items-center justify-center relative mt-4 z-40 gap-10">
          
          <div className="w-full max-w-2xl bg-white/80 backdrop-blur-3xl border-4 border-[#3e2723] rounded-[3rem] shadow-[16px_16px_0px_#FFF9C4] p-10 md:p-16 relative overflow-hidden order-1 md:order-2">
            
            <div className="absolute -top-10 -right-10 w-48 h-48 bg-[#B2F2BB] rounded-full mix-blend-multiply opacity-50 blur-3xl"></div>

            <div className="space-y-10 relative z-10 text-center md:text-left">
              <div className="inline-block px-5 py-2 bg-[#fad3fd] border-4 border-[#3e2723] rounded-full shadow-[4px_4px_0px_#3e2723] transform -rotate-2">
                  <span className="font-black text-[#3e2723] text-sm uppercase tracking-widest">Gelen Dosya</span>
              </div>
              
              <h2 className="font-['Bricolage_Grotesque'] text-5xl md:text-6xl font-black text-[#3e2723] break-words tracking-tight" style={{ WebkitTextStroke: '1px #3e2723' }}>
                project_assets_final_v2.zip
              </h2>
              
              <div className="flex flex-wrap justify-center md:justify-start gap-4">
                  <div className="flex items-center gap-2 bg-white border-4 border-[#3e2723] px-5 py-3 rounded-2xl shadow-[4px_4px_0px_#3e2723]">
                      <span className="material-symbols-outlined text-[#3e2723]">sd_card</span>
                      <span className="font-black text-[#3e2723] text-lg">24.5 MB</span>
                  </div>
                  <div className="flex items-center gap-2 bg-[#FFF9C4] border-4 border-[#3e2723] px-5 py-3 rounded-2xl shadow-[4px_4px_0px_#3e2723]">
                      <span className="material-symbols-outlined text-[#3e2723]">timer</span>
                      <span className="font-black text-[#3e2723] text-lg">23 saat kaldı</span>
                  </div>
              </div>
              
              <button className="w-full py-6 bg-[#3e2723] text-[#B2F2BB] font-['Bricolage_Grotesque'] text-3xl uppercase border-4 border-[#3e2723] rounded-2xl hover:-translate-y-1 transition-all active:translate-y-1 shadow-[8px_8px_0px_#B2F2BB] tracking-widest font-black flex items-center justify-center gap-4 group">
                  <span className="material-symbols-outlined text-4xl group-hover:-translate-y-2 transition-transform">download</span>
                  İndir
              </button>
            </div>
          </div>

          <div className="relative flex justify-center order-2 md:order-1 z-50">
            <div className="relative animate-breathe w-[260px] md:w-[400px]">
               <div className="absolute inset-0 bg-[#FFF9C4] opacity-50 blur-[50px] rounded-full"></div>
               <img alt="Cool girl character" className="w-full h-auto drop-shadow-[0_0_15px_rgba(255,183,225,1)] relative z-50" src="/character.png" />
               <svg className="absolute top-10 -right-6 w-14 h-14 text-[#ffb7e1] animate-pulse drop-shadow-[2px_2px_0_#3e2723] z-50" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.4 7.4h7.6l-6 4.6 2.3 7.4-6.3-4.6-6.3 4.6 2.3-7.4-6-4.6h7.6z"/></svg>
            </div>
          </div>
          
        </div>
      </main>
    </div>
  );
}
`;
fs.writeFileSync(path.join(appDir, 'download', 'page.tsx'), downloadCode, 'utf8');

// Header component fix for dark brown color
const headerCode = `
export default function Header() {
  return (
    <header className="flex justify-between items-center w-full px-6 md:px-12 h-24 relative z-50">
      <div className="flex items-center gap-3 group cursor-pointer">
        <span className="material-symbols-outlined text-[#3e2723] text-5xl group-hover:rotate-12 transition-transform">bubble_chart</span>
        <h1 className="font-['Bricolage_Grotesque'] text-4xl md:text-5xl text-[#fad3fd] italic font-black tracking-tighter" style={{ textShadow: '4px 4px 0px #3e2723', WebkitTextStroke: '2px #3e2723' }}>
          sashafile
        </h1>
      </div>
      <button className="hover:scale-110 transition-transform active:scale-95 duration-100 bg-[#B2F2BB] p-3 rounded-full border-4 border-[#3e2723] shadow-[4px_4px_0px_#3e2723]">
        <span className="material-symbols-outlined text-[#3e2723] text-3xl block">settings</span>
      </button>
    </header>
  );
}
`;
fs.writeFileSync(path.join(componentsDir, 'Header.tsx'), headerCode, 'utf8');

console.log("Pages updated.");
