"use client";

import React, { useState } from "react";
import { Play, Pause, Volume2, Sparkles } from "lucide-react";

const VideoPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress] = useState(35);

  const handlePlayToggle = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="relative w-full max-w-2xl mx-auto rounded-2xl overflow-hidden border border-neutral-200 bg-neutral-100 shadow-xl group aspect-video">
      {/* Dark tint gradient overlay only at the very bottom for controls visibility */}
      <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/90 via-transparent to-transparent z-10" />

      {/* Background visual details */}
      <div className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle_at_center,rgba(217,119,6,0.06)_0%,transparent_70%)]">
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(rgba(18,18,18,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(18,18,18,0.1)_1px,transparent_1px)] bg-[size:20px_20px]" />
        
        {/* Presenter silhouette / placeholder */}
        <div className="relative flex flex-col items-center text-center p-6 max-w-sm z-10 transition-transform duration-500 group-hover:scale-103">
          <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-amber-600 to-amber-400 p-[1px] mb-4 shadow-md flex items-center justify-center">
            <div className="w-full h-full bg-white rounded-full flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-amber-500" />
            </div>
          </div>
          <span className="text-amber-700 text-xs font-mono tracking-widest uppercase mb-1 font-bold">
            Muestra del Taller
          </span>
          <h4 className="font-serif font-bold text-neutral-800 text-base md:text-lg mb-2 leading-tight">
            "Cómo dejar de ser el bombero de tu PyME"
          </h4>
          <p className="text-neutral-500 text-xs line-clamp-2">
            Melissa Acosta explica el cambio mental y estructural necesario para delegar de forma automatizada y sin fricciones.
          </p>
        </div>
      </div>

      {/* Central Play button */}
      <div className="absolute inset-0 flex items-center justify-center z-20">
        <button
          onClick={handlePlayToggle}
          className="w-16 h-16 rounded-full bg-gradient-to-tr from-amber-500 to-yellow-400 p-[2px] shadow-lg hover:shadow-amber-500/30 transition-all duration-300 active:scale-95 group/btn"
        >
          <div className="w-full h-full bg-white rounded-full flex items-center justify-center transition-colors duration-300 group-hover/btn:bg-amber-500">
            {isPlaying ? (
              <Pause className="w-5 h-5 text-amber-500 group-hover/btn:text-white" />
            ) : (
              <Play className="w-5 h-5 fill-amber-500 text-amber-500 group-hover/btn:text-white translate-x-0.5" />
            )}
          </div>
        </button>
      </div>

      {/* Video controls */}
      <div className="absolute bottom-0 inset-x-0 p-4 z-20 flex flex-col gap-2">
        <div className="w-full h-1 bg-white/20 rounded-full overflow-hidden cursor-pointer">
          <div 
            className="h-full bg-gradient-to-r from-amber-500 to-yellow-400 rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="flex items-center justify-between text-[11px] text-white/95 font-mono">
          <div className="flex items-center gap-3">
            <button onClick={handlePlayToggle} className="hover:text-amber-300 transition-colors font-bold">
              {isPlaying ? "PAUSAR" : "REPRODUCIR"}
            </button>
            <span>1:03 / 2:56</span>
          </div>

          <div className="flex items-center gap-2">
            <Volume2 className="w-3.5 h-3.5" />
            <span className="text-yellow-300 flex items-center gap-1 font-sans font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              100% PRÁCTICO
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;