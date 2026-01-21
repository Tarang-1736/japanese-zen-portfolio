import React, { useState, useEffect } from 'react';

// Functional Widget: Zen Clock
const LofiClock = () => {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="text-center p-8 border-b border-black/5 reveal">
      <p className="text-[10px] tracking-[0.5em] text-gray-400 mb-2 uppercase italic">Local Time // Jaipur</p>
      <h2 className="text-5xl font-extralight tracking-tighter italic">
        {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
      </h2>
    </div>
  );
};

// Functional Widget: System Terminal
const StatusTerminal = () => (
  <div className="bg-black/5 p-6 font-mono text-[10px] leading-relaxed reveal">
    <div className="flex gap-2 mb-4">
      <div className="w-2 h-2 rounded-full bg-[#d63031]"></div>
      <div className="w-2 h-2 rounded-full bg-gray-300"></div>
      <div className="w-2 h-2 rounded-full bg-gray-300"></div>
    </div>
    <p className="text-gray-400">// System Status</p>
    <p><span className="text-[#d63031]">▶</span> Dev: BCA_Student_Yr1</p>
    <p><span className="text-[#d63031]">▶</span> Stack: [C++, Java, React]</p>
    <p className="mt-4 text-gray-400">// Project Logs</p>
    <p><span className="text-[#d63031]">▶</span> Nite_Fuel: Active_Dev</p>
    <p><span className="text-[#d63031]">▶</span> SIH_2025: Research_Phase</p>
  </div>
);

// Horizontal Scroll Progress Bar
const ScrollProgress = () => {
  const [width, setWidth] = useState(0);
  const scrollHeight = () => {
    const el = document.documentElement;
    const ScrollTop = el.scrollTop || document.body.scrollTop;
    const ScrollHeight = el.scrollHeight || document.body.scrollHeight;
    const percent = (ScrollTop / (ScrollHeight - el.clientHeight)) * 100;
    setWidth(percent);
  };

  useEffect(() => {
    window.addEventListener("scroll", scrollHeight);
    return () => window.removeEventListener("scroll", scrollHeight);
  }, []);

  return (
    <div className="fixed top-0 left-0 z-[100] h-[2px] bg-[#d63031] transition-all duration-200" style={{ width: `${width}%` }} />
  );
};

function App() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => setMousePos({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', handleMouseMove);

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add('active');
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="min-h-screen p-6 md:p-20 relative overflow-hidden">
      <div className={`ink-cursor ${isHovering ? 'cursor-hover' : ''} hidden md:block`}
           style={{ left: `${mousePos.x}px`, top: `${mousePos.y}px` }} />
      <div className="ink-cursor-outer hidden md:block"
           style={{ left: `${mousePos.x - 10}px`, top: `${mousePos.y - 10}px` }} />

      <div className="fixed left-6 top-1/2 -translate-y-1/2 flex flex-col gap-12 text-[10px] uppercase tracking-[0.6em] text-gray-200 font-bold writing-vertical pointer-events-none reveal">
        <span>ジャイプール</span> <span>プログラミング</span> <span>写真家</span>
      </div>

      <div className="paper-grain-overlay"></div>
      <ScrollProgress />

      <div className="fixed top-20 right-10 text-[18rem] font-serif text-black/[0.02] pointer-events-none select-none">道</div>

      <header className="max-w-6xl mx-auto mb-32 reveal">
        <div className="w-12 h-12 bg-[#d63031] text-white flex items-center justify-center font-serif text-2xl font-bold mb-8">印</div>
        <h1 className="text-7xl font-extralight tracking-tighter uppercase mb-4 leading-none italic">The Path</h1>
        <p className="text-gray-400 tracking-[0.4em] uppercase text-[10px]">1st Year BCA Student • Photographer • Jaipur, IN</p>
      </header>

      <main className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-16">
        <section className="md:col-span-7 space-y-20">
          <div className="japanese-card reveal" onMouseEnter={() => setIsHovering(true)} onMouseLeave={() => setIsHovering(false)}>
            <span className="text-[#d63031] font-serif italic text-sm mb-6 block">— Project 01</span>
            <h2 className="text-5xl font-light mb-8 italic">Nite Fuel</h2>
            <p className="text-xl leading-relaxed text-gray-600 mb-10">A specialized study platform combining Pomodoro timers with food delivery to fuel academic focus.</p>
            <div className="flex gap-6 border-t border-black/5 pt-8 text-[10px] uppercase tracking-[0.3em] text-gray-400 font-bold">
              <span>React</span> <span>Node.js</span> <span>Tailwind</span>
            </div>
          </div>

          <div className="japanese-card reveal" onMouseEnter={() => setIsHovering(true)} onMouseLeave={() => setIsHovering(false)}>
            <span className="text-[#d63031] font-serif italic text-sm mb-6 block">— Project 02</span>
            <h2 className="text-5xl font-light mb-8 italic">SIH 2025</h2>
            <p className="text-xl leading-relaxed text-gray-600">Innovative digital solutions for the Smart India Hackathon.</p>
          </div>

          <div className="japanese-card reveal text-center font-mono text-sm text-gray-700 leading-relaxed italic p-6">
            <span className="text-[#d63031] font-serif text-sm mb-4 block">— Code Haiku</span>
            <p className="mb-2">void main() {"{"}</p>
            <p className="mb-2">  // Path unfolds</p>
            <p className="mb-2">  cout &lt;&lt; "Zen";</p>
            <p>{"}"}</p>
            <p className="mt-6 text-[9px] uppercase tracking-[0.4em] text-gray-400">C++ // Philosophy</p>
          </div>
        </section>

        <aside className="md:col-span-5 space-y-16">
          <LofiClock />
          <StatusTerminal />
          <div className="reveal border-t border-black/10 pt-16">
            <h3 className="text-[10px] uppercase tracking-[0.5em] text-gray-400 mb-10 italic">Core Disciplines</h3>
            <ul className="space-y-6 text-gray-700">
              <li className="flex justify-between border-b border-black/5 pb-4">
                <span className="text-lg font-light uppercase tracking-widest italic text-gray-500">C++ / Java</span>
                <span className="text-[10px] italic text-gray-400">Mastery</span>
              </li>
              <li className="flex justify-between border-b border-black/5 pb-4">
                <span className="text-lg font-light uppercase tracking-widest italic text-gray-500">Modern Web</span>
                <span className="text-[10px] italic text-gray-400">Vite / React</span>
              </li>
            </ul>
          </div>
        </aside>
      </main>

      <footer className="max-w-6xl mx-auto mt-40 pb-20 text-center reveal border-t border-black/5 pt-12">
        <p className="text-[10px] tracking-[0.6em] text-gray-300 uppercase">Built with Zen & Vite — 2026</p>
      </footer>
    </div>
  );
}

export default App;