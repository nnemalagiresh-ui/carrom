/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-white overflow-hidden relative flex items-center justify-center p-4 selection:bg-cyan-500/30">
      {/* Background Animated Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-pink-600/20 blur-[150px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-cyan-600/20 blur-[150px] rounded-full animate-pulse delay-1000" />
        
        {/* Retro Grid Background */}
        <div 
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage: `
              linear-gradient(to right, #ffffff0a 1px, transparent 1px),
              linear-gradient(to bottom, #ffffff0a 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px',
            transform: 'perspective(1000px) rotateX(60deg) translateY(-20%)',
            maskImage: 'linear-gradient(to bottom, transparent, black 15%, black 85%, transparent)'
          }}
        />
      </div>

      <main className="relative z-10 w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center h-full">
        {/* Left Side: Game Header or Stats (Desktop) */}
        <div className="lg:col-span-3 hidden lg:flex flex-col gap-8">
          <motion.div 
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="p-6 bg-white/5 border border-white/10 rounded-3xl backdrop-blur-md"
          >
            <h1 className="text-4xl font-black italic tracking-tighter mb-2">NEON<br />RHYTHM</h1>
            <p className="text-white/40 text-xs font-mono uppercase tracking-[0.2em] leading-relaxed">
              Cyber-Integrated Gaming Environment // Ver. 0.84-Alpha
            </p>
          </motion.div>
          
          <motion.div 
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="space-y-4"
          >
            <div className="flex items-center gap-3 text-white/60">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-ping" />
              <span className="text-[10px] font-mono uppercase tracking-widest">Network_Stable</span>
            </div>
            <div className="flex items-center gap-3 text-white/60">
              <div className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-pulse" />
              <span className="text-[10px] font-mono uppercase tracking-widest">Audio_Sync: Lock</span>
            </div>
          </motion.div>
        </div>

        {/* Center: The Game */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-6 flex justify-center"
        >
          <SnakeGame />
        </motion.div>

        {/* Right Side: Music Player */}
        <motion.div 
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-3 flex justify-center lg:justify-end"
        >
          <MusicPlayer />
        </motion.div>
      </main>

      {/* Footer Branding */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/10 font-mono text-[9px] uppercase tracking-[0.5em] pointer-events-none whitespace-nowrap">
        Crafted by AI-Sync Intelligence // DeepMind Dev-Core
      </div>
    </div>
  );
}
