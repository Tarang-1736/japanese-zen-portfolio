import React, { useState, useEffect, useRef } from 'react';

// 🏮 Component: Zen Loading Screen
const LoadingScreen = () => (
  <div className="loading-screen">
    <div className="w-12 h-12 bg-[#d63031] mb-8 shadow-lg"></div>
    <p className="font-serif italic text-gray-400 animate-pulse uppercase tracking-[0.5em] text-xs">
      "The path is made by walking."
    </p>
  </div>
);

// 🌸 Component: Sakura Petals
const SakuraPetals = () => {
  const [petals, setPetals] = useState([]);
  useEffect(() => {
    const interval = setInterval(() => {
      const newPetal = { id: Math.random(), left: Math.random() * 100, duration: Math.random() * 10 + 5, size: Math.random() * 6 + 4 };
      setPetals((prev) => [...prev, newPetal]);
      setTimeout(() => setPetals((prev) => prev.filter(p => p.id !== newPetal.id)), 15000);
    }, 2000);
    return () => clearInterval(interval);
  }, []);
  return <>{petals.map(p => (<div key={p.id} className="sakura-petal" style={{ left: `${p.left}%`, width: `${p.size}px`, height: `${p.size}px`, animationDuration: `${p.duration}s`, top: '-20px' }} />))}</>;
};

// 🎵 Component: Zen Music Player
const ZenMusicPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);
  const toggleMusic = () => {
    isPlaying ? audioRef.current.pause() : audioRef.current.play();
    setIsPlaying(!isPlaying);
  };
  return (
    <div className="japanese-card reveal flex flex-col items-center">
      <div className="ink-wash"></div>
      <audio ref={audioRef} src="https://stream.zeno.fm/0r0xa792kwzuv" loop />
      <span className="text-[#d63031] font-serif italic text-sm mb-6 block w-full text-left">— 音楽 (Music)</span>
      <div className={`w-24 h-24 rounded-full bg-[#1a1a1a] mb-6 flex items-center justify-center border-4 border-black/5 ${isPlaying ? 'vinyl-rotate' : ''}`}>
        <div className="w-8 h-8 rounded-full bg-[#d63031] flex items-center justify-center">
          <div className="w-2 h-2 rounded-full bg-white"></div>
        </div>
      </div>
      <button onClick={toggleMusic} className="px-6 py-2 border border-black/10 text-[10px] uppercase tracking-[0.4em] hover:bg-black hover:text-white transition-all">
        {isPlaying ? '停止 (Stop)' : '再生 (Play)'}
      </button>
    </div>
  );
};

function App() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isNightMode, setIsNightMode] = useState(false);

  useEffect(() => {
    window.addEventListener('mousemove', (e) => setMousePos({ x: e.clientX, y: e.clientY }));
    
    // Automatic Jaipur Night Mode Logic
    const hour = new Date().getHours();
    if (hour >= 19 || hour < 6) setIsNightMode(true);
    document.body.classList.toggle('night-mode', isNightMode);

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) entry.target.classList.add('active'); });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
  }, [isNightMode]);

  return (
    <div className="min-h-screen p-6 md:p-20 relative overflow-hidden">
      <LoadingScreen />
      <SakuraPetals />
      
      {/* 🖌️ Custom Ink Cursor */}
      <div className="fixed w-5 h-5 bg-[#2c2c2c] rounded-full pointer-events-none z-[9000] mix-blend-multiply blur-[2px] hidden md:block" 
           style={{ left: `${mousePos.x}px`, top: `${mousePos.y}px`, transform: 'translate(-50%, -50%)' }} />

      <header className="max-w-6xl mx-auto mb-32 reveal">
        <div className="w-14 h-14 bg-[#d63031] mb-8 shadow-md"></div>
        <h1 className="text-7xl font-extralight tracking-tighter uppercase mb-4 italic leading-none text-[var(--sumi-ink)]">The Path</h1>
        <p className="text-gray-400 tracking-[0.4em] uppercase text-[10px]">BCA Student • Developer • Jaipur, IN</p>
      </header>

      <main className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-16">
        <section className="md:col-span-7 space-y-24">
          <div className="japanese-card reveal">
            <div className="ink-wash"></div>
            <span className="text-[#d63031] font-serif italic text-sm mb-6 block">— Project 01</span>
            <h2 className="text-5xl font-light mb-8 italic">Nite Fuel</h2>
            <p className="text-xl leading-relaxed text-gray-600">A nocturnal study platform built with React and Pomodoro logic.</p>
          </div>

          <div className="japanese-card reveal">
            <div className="ink-wash"></div>
            <span className="text-[#d63031] font-serif italic text-sm mb-6 block">— Project 02</span>
            <h2 className="text-5xl font-light mb-8 italic">SIH 2025</h2>
            <p className="text-xl leading-relaxed text-gray-600">Architecting national-level digital solutions for Smart India Hackathon.</p>
          </div>

          <div className="japanese-card reveal">
            <div className="ink-wash"></div>
            <span className="text-[#d63031] font-serif italic text-sm mb-4 block">— Code Philosophy</span>
            <div className="font-mono text-xs text-gray-400 italic mt-4 space-y-1">
              <p>void main() {"{"}</p>
              <p>{"  "}// BCA Year 01 Path</p>
              <p>{"  "}cout &lt;&lt; "Zen";</p>
              <p>{"}"}</p>
            </div>
          </div>
        </section>

        <aside className="md:col-span-5 space-y-16">
          <ZenMusicPlayer />
          <div className="bg-black/5 p-8 border border-black/5 font-mono text-[10px] leading-relaxed reveal">
            <p className="text-gray-400 mb-4 uppercase tracking-[0.2em]">// System_Status</p>
            <p className="mb-2"><span className="text-[#d63031]">▶</span> Dev: BCA_Yr1_2026</p>
            <p className="mb-2"><span className="text-[#d63031]">▶</span> Stack: [C++, Java, React]</p>
            <p><span className="text-[#d63031]">▶</span> Location: Jaipur_India</p>
          </div>
        </aside>
      </main>

      <footer className="max-w-6xl mx-auto mt-40 pb-20 text-center reveal border-t border-black/5 pt-12">
        <p className="text-[10px] tracking-[0.8em] text-gray-300 uppercase italic">Built with Zen & Vite — 2026</p>
      </footer>
    </div>
  );
}

export default App;