"use client";

import React from "react";
import { Sparkles, Calendar, Video } from "lucide-react";

interface HeaderProps {
  onOpenCheckout: () => void;
}

const Header: React.FC<HeaderProps> = ({ onOpenCheckout }) => {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-black/60 border-b border-amber-500/10 transition-all duration-300">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Brand / Logo */}
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-tr from-amber-600 via-amber-500 to-yellow-300 p-[1px]">
            <div className="w-full h-full bg-neutral-950 rounded-full flex items-center justify-center">
              <span className="font-serif font-black text-amber-400 text-lg tracking-widest">MAS</span>
            </div>
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full animate-ping" />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full border border-neutral-950" />
          </div>
          <div>
            <h1 className="font-serif font-bold text-neutral-100 text-sm md:text-base tracking-wide leading-none">
              MELISSA ACOSTA
            </h1>
            <p className="text-[10px] text-amber-500/80 font-mono uppercase tracking-widest mt-1">
              Estrategia de Operación
            </p>
          </div>
        </div>

        {/* Action and quick info badges */}
        <div className="flex items-center gap-2 md:gap-4">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/5 border border-amber-500/20 text-xs text-amber-200">
            <Video className="w-3.5 h-3.5 text-amber-400" />
            <span>Vivo vía Zoom</span>
          </div>
          
          <button
            onClick={onOpenCheckout}
            className="relative overflow-hidden group px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-neutral-950 text-xs md:text-sm font-semibold tracking-wide transition-all duration-300 hover:shadow-lg hover:shadow-amber-500/20 active:scale-95"
          >
            <span className="relative z-10 flex items-center gap-1.5">
              Reservar Cupo
              <Sparkles className="w-3.5 h-3.5 fill-current" />
            </span>
            <div className="absolute inset-0 translate-y-[100%] bg-gradient-to-r from-yellow-300 to-amber-400 transition-transform duration-300 group-hover:translate-y-0" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;