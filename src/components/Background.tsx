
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
