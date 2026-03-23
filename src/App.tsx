import React, { useState } from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { Trophy, Gamepad2, Music as MusicIcon, Zap } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  const handleScoreChange = (newScore: number) => {
    setScore(newScore);
    if (newScore > highScore) {
      setHighScore(newScore);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-cyan-500/30 overflow-x-hidden">
      {/* Background Glows */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-900/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-pink-900/20 blur-[120px] rounded-full pointer-events-none" />

      {/* Header */}
      <header className="relative z-10 border-b border-white/5 bg-black/40 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-cyan-500 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(34,211,238,0.5)]">
              <Zap size={24} className="text-black fill-black" />
            </div>
            <h1 className="text-2xl font-display font-bold tracking-tighter neon-text-cyan">
              NEON<span className="text-pink-500 neon-text-pink">BEATS</span>
            </h1>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="hidden sm:flex items-center gap-2 px-4 py-1.5 bg-zinc-900 rounded-full border border-white/5">
              <Trophy size={16} className="text-yellow-500" />
              <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest">High Score:</span>
              <span className="text-sm font-display font-bold text-white">{highScore}</span>
            </div>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-6 py-8 grid lg:grid-cols-[1fr_auto_1fr] gap-12 items-start">
        
        {/* Left Panel: Stats & Info */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-8 lg:sticky lg:top-24"
        >
          <div className="bg-zinc-900/50 border border-white/5 rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-4 text-cyan-400">
              <Gamepad2 size={20} />
              <h2 className="font-display font-bold uppercase tracking-wider">Game Stats</h2>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-end border-b border-white/5 pb-2">
                <span className="text-zinc-500 text-xs uppercase font-mono">Current Score</span>
                <span className="text-3xl font-display font-bold text-cyan-400 neon-text-cyan">{score}</span>
              </div>
              <div className="flex justify-between items-end border-b border-white/5 pb-2">
                <span className="text-zinc-500 text-xs uppercase font-mono">Multiplier</span>
                <span className="text-xl font-display font-bold text-white">x{Math.floor(score / 5) + 1}</span>
              </div>
            </div>
          </div>

          <div className="bg-zinc-900/50 border border-white/5 rounded-2xl p-6">
            <h3 className="text-xs font-mono text-zinc-500 uppercase tracking-[0.2em] mb-4">How to Play</h3>
            <ul className="space-y-3 text-sm text-zinc-400">
              <li className="flex items-center gap-2">
                <kbd className="px-2 py-1 bg-zinc-800 rounded border border-white/10 text-white text-[10px]">ARROWS</kbd>
                <span>to move the snake</span>
              </li>
              <li className="flex items-center gap-2">
                <kbd className="px-2 py-1 bg-zinc-800 rounded border border-white/10 text-white text-[10px]">SPACE</kbd>
                <span>to pause/resume</span>
              </li>
              <li className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-pink-500 shadow-[0_0_5px_#ec4899]" />
                <span>Eat pink dots to grow</span>
              </li>
            </ul>
          </div>
        </motion.div>

        {/* Center Panel: Snake Game */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center"
        >
          <div className="mb-6 text-center">
            <h2 className="text-4xl font-display font-bold mb-2 tracking-tight">SNAKE <span className="text-cyan-500">CORE</span></h2>
            <p className="text-zinc-500 text-sm font-mono uppercase tracking-widest">Arcade Protocol v2.4</p>
          </div>
          <SnakeGame onScoreChange={handleScoreChange} />
        </motion.div>

        {/* Right Panel: Music Player */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-8 lg:sticky lg:top-24"
        >
          <div className="flex items-center gap-2 mb-4 text-pink-400 lg:justify-end">
            <h2 className="font-display font-bold uppercase tracking-wider">Audio Stream</h2>
            <MusicIcon size={20} />
          </div>
          <MusicPlayer />
          
          <div className="bg-pink-500/5 border border-pink-500/20 rounded-2xl p-6">
            <p className="text-xs text-pink-400/80 leading-relaxed font-mono italic">
              "The rhythm of the grid is the rhythm of survival. Keep moving, keep pulsing."
            </p>
          </div>
        </motion.div>

      </main>

      {/* Footer */}
      <footer className="mt-20 border-t border-white/5 py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-zinc-600 text-xs font-mono uppercase tracking-widest">
            &copy; 2026 NEONBEATS ARCADE // ALL RIGHTS RESERVED
          </div>
          <div className="flex gap-8">
            {['SYSTEM', 'NETWORK', 'SECURITY', 'LOGS'].map(item => (
              <span key={item} className="text-[10px] font-mono text-zinc-700 hover:text-cyan-500 cursor-pointer transition-colors">
                {item}
              </span>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
