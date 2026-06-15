/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Snowflake, Trash2, ShieldAlert, Sparkles, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Particle {
  id: string;
  type: 'snowflake' | 'balloon';
  x: number; // horizontal placement %
  size: number; // width in pixels
  duration: number; // time to cross screen
  drift: number; // horizontal variance
  color?: string; // colorful properties for balloons
}

export default function App() {
  const [activeEffect, setActiveEffect] = useState<'snowflake' | 'balloon' | null>(null);
  const [timeLeft, setTimeLeft] = useState<number>(0);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [effectTrigger, setEffectTrigger] = useState<number>(0);

  // Analytics for the physics panel
  const [stats, setStats] = useState({
    totalGenerated: 0,
    snowflakesGenerated: 0,
    balloonsGenerated: 0,
  });

  // Handle particle spawning and active countdown timer
  useEffect(() => {
    if (!activeEffect) return;

    setTimeLeft(5.0);

    // Spawning interval clock
    const spawnTimer = setInterval(() => {
      const id = `${activeEffect}-${Math.random().toString(36).substring(2, 9)}`;
      const x = Math.random() * 95; // bound left to 95% to avoid horizontal scroll overflows
      
      if (activeEffect === 'snowflake') {
        const size = 18 + Math.random() * 12; // Medium snowflakes (18px - 30px)
        const duration = 4.5 + Math.random() * 2; // Time to fall
        const drift = -15 + Math.random() * 30; // Horizontal drift range (-15 to +15vw)
        
        setParticles(prev => [
          ...prev,
          { id, type: 'snowflake', x, size, duration, drift }
        ]);
        setStats(prev => ({
          ...prev,
          totalGenerated: prev.totalGenerated + 1,
          snowflakesGenerated: prev.snowflakesGenerated + 1,
        }));
      } else {
        const size = 36 + Math.random() * 14; // Medium balloons (36px - 50px)
        const duration = 5.0 + Math.random() * 2; // Time to float up
        const drift = -10 + Math.random() * 20; // Horizontal drift range (-10 to +10vw)
        
        const balloonColors = [
          '#dc2626', // Crimson Red
          '#2563eb', // Royal Blue
          '#16a34a', // Emerald Green
          '#ea580c', // Dark Orange
          '#7c3aed', // Amethyst Violet
          '#0891b2', // Teal Blue
          '#db2777', // Rose Pink
        ];
        const color = balloonColors[Math.floor(Math.random() * balloonColors.length)];

        setParticles(prev => [
          ...prev,
          { id, type: 'balloon', x, size, duration, drift, color }
        ]);
        setStats(prev => ({
          ...prev,
          totalGenerated: prev.totalGenerated + 1,
          balloonsGenerated: prev.balloonsGenerated + 1,
        }));
      }
    }, 100); // Trigger a new particle every 100ms for continuous flow

    // 100ms precise visual timer ticking
    const countdownTimer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 0.1) {
          setActiveEffect(null);
          return 0;
        }
        return parseFloat((prev - 0.1).toFixed(1));
      });
    }, 100);

    return () => {
      clearInterval(spawnTimer);
      clearInterval(countdownTimer);
    };
  }, [activeEffect, effectTrigger]);

  const triggerEffect = (type: 'snowflake' | 'balloon') => {
    setActiveEffect(type);
    setEffectTrigger(prev => prev + 1);
  };

  const clearCanvas = () => {
    setParticles([]);
    setActiveEffect(null);
    setTimeLeft(0);
  };

  return (
    <div className="relative min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col justify-between overflow-hidden selection:bg-slate-200">
      
      {/* Drafting table background grid to emphasize the formal blueprint/design aesthetic */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f00d_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f00d_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none z-0" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100/20 rounded-full blur-3xl pointer-events-none z-0" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-rose-100/10 rounded-full blur-3xl pointer-events-none z-0" />

      {/* HEADER SECTION */}
      <header className="relative z-10 border-b border-slate-200/60 bg-white/60 backdrop-blur-md px-6 py-4 flex items-center justify-between shadow-xs">
        <div id="header-brand" className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-slate-900 flex items-center justify-center text-white">
            <Sparkles size={16} />
          </div>
          <div>
            <h1 className="text-base font-semibold text-slate-800 tracking-tight font-display">
              Atmosphere Dynamics Studio
            </h1>
            <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider -mt-0.5">
              Refined Particle Rendering Preview
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs font-mono font-medium text-slate-500 bg-slate-100 px-2.5 py-1 rounded-md border border-slate-200">
            Render Mode: Framer Motion
          </span>
        </div>
      </header>

      {/* MAIN LAYOUT WRAPPER */}
      <main className="relative flex-1 flex flex-col items-center justify-center p-6 z-10">
        
        {/* INTERACTIVE CONTROLLER CARD */}
        <div 
          id="control-center" 
          className="w-full max-w-md bg-white border border-slate-200/80 rounded-2xl shadow-xl shadow-slate-100/60 p-8 relative z-30 transition-transform hover:shadow-2xl hover:shadow-slate-100 duration-300"
        >
          {/* Card Top Border Accent */}
          <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-sky-400 via-indigo-400 to-rose-400 rounded-t-2xl" />

          <div className="mb-6">
            <h2 className="text-xl font-semibold text-slate-800 font-display">
              Particle Control Console
            </h2>
            <p className="text-sm text-slate-500 mt-1 leading-relaxed">
              Demonstrate state-driven visual effects on demand. Select an element below to generate corresponding medium-sized particles.
            </p>
          </div>

          {/* SIMULATOR BUTTONS PANEL */}
          <div className="grid grid-cols-2 gap-4 my-6">
            
            {/* SNOWFLAKE EMITTER TRIGGER */}
            <button
              id="btn-trigger-snowflakes"
              onClick={() => triggerEffect('snowflake')}
              className={`group relative flex flex-col items-center justify-center gap-3 px-5 py-6 rounded-xl border-2 transition-all duration-300 h-32 cursor-pointer ${
                activeEffect === 'snowflake'
                  ? 'border-sky-500 bg-sky-50/50 shadow-inner'
                  : 'border-slate-200/70 hover:border-sky-300 hover:bg-slate-50/80'
              }`}
            >
              <div className={`p-3 rounded-lg transition-transform duration-300 group-hover:scale-110 ${
                activeEffect === 'snowflake' ? 'bg-sky-500 text-white shadow-md shadow-sky-100' : 'bg-slate-100 text-slate-600'
              }`}>
                <Snowflake className={activeEffect === 'snowflake' ? 'animate-spin' : ''} size={24} style={{ animationDuration: '6s' }} />
              </div>
              <span className="text-sm font-semibold tracking-tight text-slate-700">
                Snowflakes
              </span>
              <span className="text-[10px] text-slate-400 font-medium font-mono">
                Top-to-Bottom
              </span>
            </button>

            {/* BALLOON EMITTER TRIGGER */}
            <button
              id="btn-trigger-balloons"
              onClick={() => triggerEffect('balloon')}
              className={`group relative flex flex-col items-center justify-center gap-3 px-5 py-6 rounded-xl border-2 transition-all duration-300 h-32 cursor-pointer ${
                activeEffect === 'balloon'
                  ? 'border-rose-500 bg-rose-50/50 shadow-inner'
                  : 'border-slate-200/70 hover:border-rose-300 hover:bg-slate-50/80'
              }`}
            >
              <div className={`p-3 rounded-lg transition-transform duration-300 group-hover:scale-110 ${
                activeEffect === 'balloon' ? 'bg-rose-500 text-white shadow-md shadow-rose-100' : 'bg-slate-100 text-slate-600'
              }`}>
                {/* Embedded sleek custom balloon icon */}
                <svg viewBox="0 0 100 120" className="w-6 h-6 fill-current">
                  <ellipse cx="50" cy="45" rx="36" ry="43" />
                  <polygon points="46,92 54,92 50,85" />
                  <path d="M 50 92 C 46 104, 52 110, 50 120" stroke="currentColor" strokeWidth="6" strokeLinecap="round" fill="none" />
                </svg>
              </div>
              <span className="text-sm font-semibold tracking-tight text-slate-700">
                Balloons
              </span>
              <span className="text-[10px] text-slate-400 font-medium font-mono">
                Bottom-to-Top
              </span>
            </button>

          </div>

          {/* VISUAL REINFORCER COUNTDOWN TIMER */}
          <div className="bg-slate-50 border border-slate-150 rounded-xl p-4 mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block font-mono">
                Emitter Timeline
              </span>
              <span className="text-xs font-bold text-slate-600 font-mono">
                {activeEffect ? `${timeLeft.toFixed(1)}s remaining` : 'Idle'}
              </span>
            </div>

            {/* Countdown Slider Bar */}
            <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
              <motion.div 
                className={`h-full ${
                  activeEffect === 'snowflake' ? 'bg-sky-500' : 'bg-rose-500'
                }`}
                initial={{ width: '0%' }}
                animate={{ width: activeEffect ? `${(timeLeft / 5) * 100}%` : '0%' }}
                transition={{ duration: 0.1, ease: 'linear' }}
              />
            </div>
            
            {/* Brief feedback hint */}
            <p className="text-[11px] text-slate-400 mt-2 text-center">
              {activeEffect 
                ? `Actively spawning dynamic ${activeEffect}s. Generation completes shortly.`
                : "Select an emitter above to witness a 5.0 second simulation stream."
              }
            </p>
          </div>

          {/* TELEMETRY & LIVE STATISTICS TABLE */}
          <div className="border-t border-slate-150 pt-5 space-y-3">
            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider font-mono">
              Simulation Metrics
            </h4>
            
            <div className="grid grid-cols-2 gap-y-2 gap-x-6 text-xs text-slate-500">
              <div className="flex justify-between border-b border-dashed border-slate-100 py-1 font-mono">
                <span>Active Density:</span>
                <span className="font-bold text-slate-700">{particles.length} units</span>
              </div>
              <div className="flex justify-between border-b border-dashed border-slate-100 py-1 font-mono">
                <span>Total Spawned:</span>
                <span className="font-bold text-slate-700">{stats.totalGenerated}</span>
              </div>
              <div className="flex justify-between border-b border-dashed border-slate-100 py-1 font-mono">
                <span>Snowflakes:</span>
                <span className="font-bold text-sky-600">{stats.snowflakesGenerated}</span>
              </div>
              <div className="flex justify-between border-b border-dashed border-slate-100 py-1 font-mono">
                <span>Balloons:</span>
                <span className="font-bold text-rose-600">{stats.balloonsGenerated}</span>
              </div>
            </div>

            {particles.length > 0 && (
              <div className="flex justify-end pt-2">
                <button
                  id="btn-clear-canvas"
                  onClick={clearCanvas}
                  className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-rose-500 font-medium px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-rose-50/50 hover:border-rose-100 transition-colors cursor-pointer"
                >
                  <Trash2 size={12} />
                  Clear Screen Environment
                </button>
              </div>
            )}
          </div>

        </div>

      </main>

      {/* IMMERSIVE ANIMATION LAYER */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-20">
        <AnimatePresence>
          {particles.map((p) => {
            if (p.type === 'snowflake') {
              return (
                <motion.div
                  key={p.id}
                  initial={{ y: "-10vh", x: `${p.x}vw`, opacity: 0, rotate: 0 }}
                  animate={{
                    y: "110vh",
                    x: `${p.x + p.drift}vw`,
                    opacity: [0, 1, 1, 0.8, 0],
                    rotate: p.drift * 12,
                  }}
                  exit={{ opacity: 0 }}
                  onAnimationComplete={() => {
                    // Splice completed particles from memory context
                    setParticles(prev => prev.filter(item => item.id !== p.id));
                  }}
                  transition={{
                    duration: p.duration,
                    ease: "linear",
                  }}
                  style={{
                    position: "absolute",
                    width: p.size,
                    height: p.size,
                  }}
                  className="text-sky-300 drop-shadow-[0_2px_6px_rgba(186,230,253,0.5)] flex items-center justify-center"
                >
                  <Snowflake size={p.size} strokeWidth={1.8} />
                </motion.div>
              );
            } else {
              return (
                <motion.div
                  key={p.id}
                  initial={{ y: "110vh", x: `${p.x}vw`, opacity: 0 }}
                  animate={{
                    y: "-20vh",
                    x: `${p.x + p.drift}vw`,
                    opacity: [0, 1, 1, 1, 0],
                  }}
                  exit={{ opacity: 0 }}
                  onAnimationComplete={() => {
                    // Splice completed particles from memory context
                    setParticles(prev => prev.filter(item => item.id !== p.id));
                  }}
                  transition={{
                    duration: p.duration,
                    ease: "easeOut",
                  }}
                  style={{
                    position: "absolute",
                  }}
                  className="flex items-center justify-center"
                >
                  {/* Highly polished custom organic balloon design */}
                  <motion.div 
                    style={{ width: p.size, height: p.size * 1.35 }}
                    animate={{
                      rotate: [p.drift > 0 ? -15 : 15, p.drift > 0 ? 15 : -15],
                    }}
                    transition={{
                      repeat: Infinity,
                      repeatType: "reverse",
                      duration: 2.5 + Math.random() * 1.5,
                      ease: "easeInOut",
                    }}
                    className="relative"
                  >
                    <svg viewBox="0 0 100 135" className="w-full h-full filter drop-shadow-[0_4px_10px_rgba(0,0,0,0.15)] overflow-visible">
                      {/* Standard structural body definition */}
                      <ellipse
                        cx="50"
                        cy="50"
                        rx="35"
                        ry="43"
                        fill={p.color}
                        opacity="0.9"
                      />
                      {/* Highlight reflective element curve */}
                      <path
                        d="M 32 30 A 15 18 0 0 1 48 15"
                        stroke="white"
                        strokeWidth="4"
                        strokeLinecap="round"
                        fill="none"
                        opacity="0.5"
                      />
                      {/* Knot base representation */}
                      <polygon
                        points="46,96 54,96 50,89"
                        fill={p.color}
                      />
                      {/* Splayed physical string path */}
                      <path
                        d="M 50 95 C 47 107, 53 118, 50 132"
                        stroke="#94a3b8"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        fill="none"
                        opacity="0.8"
                      />
                    </svg>
                  </motion.div>
                </motion.div>
              );
            }
          })}
        </AnimatePresence>
      </div>

      {/* FOOTER METRIC BRANDING */}
      <footer className="relative z-10 py-5 px-6 border-t border-slate-200/60 bg-white/40 backdrop-blur-xs flex flex-col sm:flex-row items-center justify-between gap-3 shadow-inner">
        <span className="text-[11px] font-medium text-slate-400">
          Client Graphics Environment. No server assets required.
        </span>
        <div className="flex items-center gap-2 text-[11px] text-slate-400">
          <HelpCircle size={12} />
          <span>Double-tapping acts to extend or reset the emitter duration.</span>
        </div>
      </footer>

    </div>
  );
}
