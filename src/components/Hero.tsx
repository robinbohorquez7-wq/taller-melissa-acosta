"use client";

import React from "react";
import { ArrowRight, Video, Star } from "lucide-react";
import VideoPlayer from "./VideoPlayer";
import CountdownTimer from "./CountdownTimer";

interface HeroProps {
  onOpenCheckout: () => void;
}

const Hero: React.FC<HeroProps> = ({ onOpenCheckout }) => {
  return (
    <section className="relative overflow-hidden py-16 md:py-24 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-50 via-white to-white">
      
      {/* Decorative ambient lighting glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[70%] h-[300px] bg-amber-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
        
        {/* Urgent Live Event Tag */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-xs text-amber-800 font-mono tracking-wider uppercase mb-6 shadow-sm">
          <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
          <span>SÁBADO 20 DE JUNIO EN VIVO VÍA ZOOM</span>
        </div>

        {/* Big Premium Header */}
        <h1 className="font-serif font-black text-4xl md:text-6xl text-neutral-900 tracking-tight leading-tight md:leading-none mb-6">
          Elimina el caos empresarial de tu PyME en{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 via-amber-700 to-yellow-600 italic">
            8 semanas
          </span>{" "}
          sin frenar tu crecimiento.
        </h1>

        {/* Dynamic target text */}
        <p className="text-xs md:text-sm text-amber-700 font-mono tracking-widest uppercase mb-10 max-w-2xl mx-auto font-bold">
          Exclusivo para empresarios, gerentes y estrategas de negocio
        </p>

        {/* Featured Key Workshop info block */}
        <div className="relative p-6 md:p-8 rounded-2xl bg-white border border-amber-200 max-w-2xl mx-auto mb-12 shadow-md">
          <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-amber-400/40 to-transparent" />
          
          <p className="text-neutral-700 text-sm md:text-base leading-relaxed text-center font-serif italic">
            "Un <strong className="text-amber-700 font-sans not-italic font-bold">taller en vivo de 2 horas</strong>, 100% práctico y basado en casos de estudio reales para estructurar un <strong className="text-amber-700 font-sans not-italic font-bold">equipo autónomo</strong>, frenar las quejas de tus clientes y dejar de ser el bombero de tu propia operación."
          </p>
        </div>

        {/* Interactive Video Player */}
        <div className="mb-14">
          <VideoPlayer />
        </div>

        {/* Quick Trust / Social proof elements */}
        <div className="flex flex-wrap items-center justify-center gap-6 mb-12">
          <div className="flex items-center gap-1.5">
            {[...Array(5)].map((_, idx) => (
              <Star key={idx} className="w-4 h-4 fill-amber-500 text-amber-500" />
            ))}
            <span className="text-xs text-neutral-600 font-mono ml-1">Valorado con 4.9/5</span>
          </div>
          <div className="h-4 w-[1px] bg-neutral-200 hidden sm:block" />
          <div className="flex items-center gap-2 text-xs text-neutral-600 font-mono">
            <Video className="w-4 h-4 text-amber-600" />
            <span>Capacidad limitada para 100 participantes</span>
          </div>
        </div>

        {/* Dynamic Call to action with premium countdown beneath */}
        <div className="space-y-8 max-w-xl mx-auto">
          <button
            onClick={onOpenCheckout}
            className="w-full relative overflow-hidden group py-4 md:py-5 px-8 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 text-white text-base md:text-lg font-black tracking-wider transition-all duration-300 hover:scale-102 hover:shadow-xl hover:shadow-amber-500/20 active:scale-98"
          >
            <span className="relative z-10 flex items-center justify-center gap-3">
              ASEGURAR MI CUPO POR SOLO 14 EUROS
              <ArrowRight className="w-5 h-5 text-white group-hover:translate-x-1.5 transition-transform" />
            </span>
            <div className="absolute inset-0 translate-y-[100%] bg-gradient-to-r from-yellow-500 to-amber-500 transition-transform duration-300 group-hover:translate-y-0" />
          </button>

          <CountdownTimer />
        </div>

      </div>
    </section>
  );
};

export default Hero;