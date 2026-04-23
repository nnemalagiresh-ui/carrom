/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Music, Disc } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Track {
  id: number;
  title: string;
  artist: string;
  duration: string;
  color: string;
  cover: string;
}

const DUMMY_TRACKS: Track[] = [
  {
    id: 1,
    title: "Midnight Cipher",
    artist: "Synth-One AI",
    duration: "3:42",
    color: "#ff00ff", // Neon Pink
    cover: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=200&h=200&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "Data Stream",
    artist: "Neural Beatz",
    duration: "4:15",
    color: "#00ffff", // Neon Cyan
    cover: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=200&h=200&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "Vapor Echo",
    artist: "Chrome Dreams",
    duration: "2:58",
    color: "#39ff14", // Neon Green
    cover: "https://images.unsplash.com/photo-1633545505437-023961502f6a?q=80&w=200&h=200&auto=format&fit=crop"
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  // Simulating playback progress
  useEffect(() => {
    let interval: number | undefined;
    if (isPlaying) {
      interval = window.setInterval(() => {
        setProgress(prev => (prev >= 100 ? 0 : prev + 0.2));
      }, 100);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const handleNext = () => {
    setCurrentTrackIndex(prev => (prev + 1) % DUMMY_TRACKS.length);
    setProgress(0);
  };

  const handlePrev = () => {
    setCurrentTrackIndex(prev => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
    setProgress(0);
  };

  return (
    <div className="w-full max-w-sm flex flex-col gap-6 p-6 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
      <div className="relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentTrack.id}
            initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 1.1, rotate: 5 }}
            className="aspect-square w-full rounded-3xl overflow-hidden shadow-[0_0_40px_rgba(0,0,0,0.4)] relative group"
          >
            <img 
              src={currentTrack.cover} 
              alt={currentTrack.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div 
              className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" 
              style={{ boxShadow: `inset 0 -20px 60px ${currentTrack.color}15` }}
            />
            
            {/* Animated Disc inside cover on hover/play */}
            <motion.div 
               animate={{ rotate: isPlaying ? 360 : 0 }}
               transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
               className="absolute bottom-4 right-4"
            >
              <Disc className="w-8 h-8 text-white/40" />
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex flex-col items-center">
        <motion.h3 
          key={currentTrack.title}
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-xl font-bold text-white tracking-tight"
        >
          {currentTrack.title}
        </motion.h3>
        <p className="text-white/40 text-sm font-medium">{currentTrack.artist}</p>
      </div>

      <div className="space-y-4">
        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden relative">
            <motion.div 
              className="absolute inset-y-0 left-0 rounded-full"
              style={{ 
                width: `${progress}%`, 
                backgroundColor: currentTrack.color,
                boxShadow: `0 0 15px ${currentTrack.color}`
              }}
              transition={{ type: "spring", bounce: 0, duration: 0.2 }}
            />
          </div>
          <div className="flex justify-between text-[10px] uppercase font-mono tracking-widest text-white/30">
            <span>0:45</span>
            <span>{currentTrack.duration}</span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between px-2">
          <button 
            onClick={handlePrev}
            className="p-3 text-white/60 hover:text-white hover:bg-white/10 rounded-full transition-all"
          >
            <SkipBack className="w-5 h-5 fill-current" />
          </button>
          
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-16 h-16 flex items-center justify-center rounded-full bg-white text-black hover:scale-105 active:scale-95 transition-all shadow-xl"
            style={{ boxShadow: `0 10px 25px ${currentTrack.color}40` }}
          >
            {isPlaying ? (
              <Pause className="w-7 h-7 fill-current" />
            ) : (
              <Play className="w-7 h-7 fill-current ml-1" />
            )}
          </button>

          <button 
            onClick={handleNext}
            className="p-3 text-white/60 hover:text-white hover:bg-white/10 rounded-full transition-all"
          >
            <SkipForward className="w-5 h-5 fill-current" />
          </button>
        </div>

        {/* Volume & Details */}
        <div className="flex items-center justify-between pt-2 border-t border-white/5">
          <div className="flex items-center gap-3 text-white/40 group cursor-pointer hover:text-white/80 transition-colors">
            <Volume2 className="w-4 h-4" />
            <div className="w-16 h-1 bg-white/10 rounded-full overflow-hidden">
              <div className="w-3/4 h-full bg-white/40" />
            </div>
          </div>
          <motion.div 
            animate={{ opacity: isPlaying ? [0.3, 1, 0.3] : 0.3 }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex items-center gap-2 text-[10px] font-mono tracking-tighter text-white/40"
          >
            <Music className="w-3 h-3" />
            STREAMING_LIVE
          </motion.div>
        </div>
      </div>
    </div>
  );
}
