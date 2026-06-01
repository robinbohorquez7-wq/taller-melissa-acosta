"use client";

import React, { useState } from "react";
import { Play, Pause, Volume2, ShieldAlert, Sparkles } from "lucide-react";

const VideoPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(35); // simulated progress at 1:03/2:56

  const handlePlayToggle = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="relative w-full max-w-2xl mx-auto rounded-2xl overflow-hidden border border-amber-500/20 bg-neutral-950 shadow-2xl shadow-amber-500/5 group aspect-video">
      {/* Golden gradient glow backplate */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10" />

      {/* Background graphic simulation */}
      <div className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.15)_0%,transparent_70%)] bg-neutral-950">
        {/* Corporate mock video background frame */}
        <div className="absolute inset-0 opacity-40 bg-[linear-gradient(rgba(18,18,18,0.3)_1px,transparent_1px),linear-gradient(90deg,rgba(18,18,18,0.3)_1px,transparent_1px)] bg-[size:20px_20px]" />
        
        {/* Mock Speaker Avatar or Dark corporate shadow silhouette */}
        <div className="relative flex flex-col items-center text-center p-6 max-w-md z-20 transition-transform duration-500 group-hover:scale-105">
          <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-amber-600 to-amber-400 p-[1px] mb-4 shadow-lg shadow-amber-500/20 flex items-center justify-center">
            <div className="w-full h-full bg-neutral-900 rounded-full flex items-center justify-center">
              <Sparkles className="w-8 h-8 text-amber-400" />
            </div>
          </div>
          <span className="text-amber-400 text-xs font-mono tracking-widest uppercase mb-1">
            Muestra del Taller
          </span>
          <h4 className="font-serif font-bold text-neutral-100 text-base md:text-lg mb-2">
            "Cómo dejar de ser el bombero de tu PyME"
          </h4>
          <p className="text-neutral-400 text-xs line-clamp-2 max-w-sm">
            Melissa Acosta explica el cambio mental y estructural necesario para delegar de forma automatizada y sin fricciones.
          </p>
        </div>
      </div>

      {/* Play/Pause Main Central Overlay Button */}
      <div className="absolute inset-0 flex items-center justify-center z-20">
        <button
          onClick={handlePlayToggle}
          className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-gradient-to-tr from-amber-500 to-yellow-400 p-[2px] shadow-xl hover:shadow-amber-500/30 transition-all duration-300 active:scale-95 group/btn"
        >
          <div className="w-full h-full bg-neutral-950 rounded-full flex items-center justify-center transition-colors duration-300 group-hover/btn:bg-amber-500">
            {isPlaying ? (
              <Pause className="w-6 h-6 md:w-8 md:h-8 text-amber-500 group-hover/btn:text-neutral-950" />
            ) : (
              <Play className="w-6 h-6 md:w-8 md:h-8 fill-amber-500 text-amber-500 group-hover/btn:text-neutral-950 translate-x-0.5" />
            )}
          </div>
        </button>
      </div>

      {/* Video Custom Control Bar on bottom */}
      <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-neutral-950 via-neutral-950/80 to-transparent z-20 flex flex-col gap-2">
        {/* Progress Bar slider */}
        <div className="w-full h-1.5 bg-neutral-800 rounded-full overflow-hidden cursor-pointer relative group/progress">
          <div 
            className="h-full bg-gradient-to-r from-amber-600 to-amber-400 rounded-full transition-all duration-300 relative"
            style={{ width: `${progress}%` }}
          >
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow scale-0 group-hover/progress:scale-100 transition-transform duration-150" />
          </div>
        </div>

        {/* Action controls indicators */}
        <div className="flex items-center justify-between text-[11px] text-neutral-300 font-mono">
          <div className="flex items-center gap-3">
            <button onClick={handlePlayToggle} className="hover:text-amber-400 transition-colors">
              {isPlaying ? "PAUSAR" : "REPRODUCIR"}
            </button>
            <span>1:03 / 2:56</span>
          </div>

          <div className="flex items-center gap-2">
            <Volume2 className="w-3.5 h-3.5 text-neutral-400" />
            <span className="text-amber-400 flex items-center gap-1 font-sans font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
              100% PRÁCTICO
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;