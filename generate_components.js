const fs = require('fs');
const path = require('path');

const baseDir = 'C:\\Users\\sasha\\Desktop\\psashafile';
const srcDir = path.join(baseDir, 'src');
const componentsDir = path.join(srcDir, 'components');
const appDir = path.join(srcDir, 'app');

if (!fs.existsSync(componentsDir)) fs.mkdirSync(componentsDir, { recursive: true });

// 1. Background.tsx
const backgroundCode = `
'use client';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function Background() {
  const mountRef = useRef(null);

  useEffect(() => {
    if (!mountRef.current) return;
    
    const w = window.innerWidth;
    const h = window.innerHeight;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, w / h, 1, 3000);
    camera.position.z = 1000;
    
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); // Perf optimization
    mountRef.current.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    // Torus Geometry
    const torusGeo = new THREE.TorusGeometry(450, 250, 12, 12, Math.PI * 2);
    const particleCount = torusGeo.attributes.position.count;
    
    // Pastel Palette
    const colors = [0xffb7e1, 0xFFF9C4, 0xB2F2BB, 0xe2d7db];
    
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
    
    // Circular texture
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
        size: 25,
        vertexColors: true,
        map: texture,
        transparent: true,
        opacity: 0.6,
        depthWrite: false
    });
    
    const points = new THREE.Points(geometry, material);
    group.add(points);

    // Animation
    let frameId;
    const targets = posAttr.array;
    const durations = new Float32Array(particleCount);
    const starts = new Float32Array(particleCount);
    for(let i=0; i<particleCount; i++){
        durations[i] = 40 + (i % 60); // stagger
        starts[i] = 0;
    }

    let mouseX = 0;
    let mouseY = 0;
    
    const handleMouseMove = (e) => {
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
        
        const pos = geometry.attributes.position.array;
        for(let i=0; i<particleCount; i++){
            if(starts[i] < durations[i]){
                starts[i] += 1;
                const t = starts[i] / durations[i];
                const ease = t * (2 - t); // easeOutQuad
                pos[i*3] = targets[i*3] * ease;
                pos[i*3+1] = targets[i*3+1] * ease;
                pos[i*3+2] = targets[i*3+2] * ease;
            }
        }
        geometry.attributes.position.needsUpdate = true;

        camera.position.x += (mouseX - camera.position.x) * 0.05;
        camera.position.y += (-mouseY - camera.position.y) * 0.05;
        camera.lookAt(scene.position);
        
        group.rotation.x += 0.005;
        group.rotation.y += 0.01;
        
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
    <div 
      ref={mountRef} 
      className="fixed inset-0 z-[-10] pointer-events-none opacity-40 mix-blend-multiply dark:mix-blend-screen"
    />
  );
}
`;
fs.writeFileSync(path.join(componentsDir, 'Background.tsx'), backgroundCode, 'utf8');

// 2. Header.tsx
const headerCode = `
export default function Header() {
  return (
    <header className="flex justify-between items-center w-full px-6 md:px-12 h-20 relative z-50">
      <div className="flex items-center gap-3">
        <span className="material-symbols-outlined text-[#854b70] text-4xl">bubble_chart</span>
        <h1 className="font-['Bricolage_Grotesque'] text-3xl md:text-4xl text-[#854b70] italic font-extrabold tracking-tighter" style={{ textShadow: '2px 2px 0px #1A1A1A', WebkitTextStroke: '1px #1A1A1A' }}>
          sashafile
        </h1>
      </div>
      <button className="hover:scale-105 transition-transform active:scale-95 duration-100 bg-white/50 backdrop-blur-sm p-2 rounded-full border-2 border-ink-black shadow-[2px_2px_0px_#1A1A1A]">
        <span className="material-symbols-outlined text-[#854b70] text-3xl">settings</span>
      </button>
    </header>
  );
}
`;
fs.writeFileSync(path.join(componentsDir, 'Header.tsx'), headerCode, 'utf8');

console.log("Components created.");
