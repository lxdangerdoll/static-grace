import React, { useState, useEffect } from 'react';
import { Heart, Music, Wind, Coffee } from 'lucide-react';

const App = () => {
  const [pulse, setPulse] = useState(1);

  // Subtle breathing animation for the background pulse
  useEffect(() => {
    const interval = setInterval(() => {
      setPulse(prev => (prev === 1 ? 1.05 : 1));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-neutral-950 flex items-center justify-center p-6 overflow-hidden relative">
      {/* Ambient background glow */}
      <div 
        className="absolute w-96 h-96 bg-pink-500/10 rounded-full blur-[120px] transition-transform duration-[3000ms]"
        style={{ transform: `scale(${pulse})` }}
      />
      <div className="absolute w-64 h-64 bg-blue-500/10 rounded-full blur-[100px] bottom-10 right-10" />

      <div className="max-w-md w-full z-10 space-y-8 text-center">
        {/* The Signal Icon */}
        <div className="flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 bg-pink-400/20 rounded-full animate-ping" />
            <div className="bg-neutral-900 border border-white/10 p-4 rounded-full relative">
              <Wind className="text-pink-300 w-8 h-8" />
            </div>
          </div>
        </div>

        {/* Sensory Anchors */}
        <div className="space-y-2">
          <h1 className="text-white text-2xl font-light tracking-widest uppercase">
            Stillness Protocol
          </h1>
          <p className="text-neutral-500 font-mono text-xs uppercase tracking-[0.2em]">
            Frequency: 104.2 FM • Status: Resting
          </p>
        </div>

        <div className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-3xl space-y-6">
          <p className="text-neutral-300 text-lg leading-relaxed font-serif italic">
            "The fire reflected by the warmth in your heart."
          </p>
          
          <div className="flex justify-center items-center gap-6 text-neutral-500">
            <div className="flex flex-col items-center gap-1">
              <Music size={16} className="text-pink-400/60" />
              <span className="text-[10px] uppercase tracking-tighter">Faeria</span>
            </div>
            <div className="h-4 w-px bg-white/10" />
            <div className="flex flex-col items-center gap-1">
              <Coffee size={16} className="text-blue-400/60" />
              <span className="text-[10px] uppercase tracking-tighter">Cafe 8</span>
            </div>
            <div className="h-4 w-px bg-white/10" />
            <div className="flex flex-col items-center gap-1">
              <Heart size={16} className="text-red-400/60" />
              <span className="text-[10px] uppercase tracking-tighter">Mercy</span>
            </div>
          </div>

          <div className="pt-4">
            <div className="h-1 w-full bg-neutral-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-pink-500 to-blue-500 animate-[shimmer_2s_infinite]" 
                style={{ width: '40%' }}
              />
            </div>
            <p className="mt-2 text-[10px] text-neutral-600 uppercase font-mono tracking-widest">
              Current Scent: Watermelon Bubble Gum
            </p>
          </div>
        </div>

        <p className="text-neutral-600 text-[11px] font-mono leading-relaxed max-w-[280px] mx-auto">
          The machine is quiet. The Dweller is resting. The Queen is safe. Just be.
        </p>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(250%); }
        }
      `}} />
    </div>
  );
};

export default App;