"use client";

import React from "react";
import { ListChecks, AlertCircle, Sparkles, BookOpen } from "lucide-react";

const Roadmap: React.FC = () => {
  const steps = [
    {
      num: "01",
      title: "La Auditoría de la Caja Secreta",
      desc: "Abriremos y desarmaremos los flujos operativos reales de empresas que pasaron del desorden absoluto a una estructura predecible y escalable.",
    },
    {
      num: "02",
      title: "El Freno de Emergencia",
      desc: "El paso a paso exacto para detener las quejas repetitivas de tus clientes reorganizando la cadena de mando de manera inmediata.",
    },
    {
      num: "03",
      title: "Estructura de Equipos Autónomos",
      desc: "Cómo lograr que tu equipo haga lo que tiene que hacer, con el nivel de calidad que esperas, sin que tengas que estar encima supervisando cada minuto.",
    },
    {
      num: "04",
      title: "El Plan de Operación Sistémica",
      desc: "La ruta crítica para instalar orden en el negocio en solo 8 semanas mientras la máquina sigue facturando y operando día con día.",
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-gradient-to-b from-neutral-950 via-neutral-900 to-neutral-950 border-t border-amber-500/10 relative">
      <div className="absolute top-0 bottom-0 left-[10%] md:left-1/2 w-[1px] bg-gradient-to-b from-amber-500/10 via-amber-500/5 to-transparent pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 relative z-10">
        
        {/* Title Block */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-24">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/5 border border-red-500/20 text-xs text-red-400 font-mono uppercase tracking-wider mb-4">
            <AlertCircle className="w-4 h-4 text-red-500" />
            <span>CERO EXPLICACIONES ABURRIDAS</span>
          </div>
          
          <h2 className="font-serif font-black text-3xl md:text-5xl text-white tracking-tight leading-none mb-4">
            Sin diapositivas aburridas ni solo teoría.
          </h2>
          <p className="text-lg text-amber-400 font-serif italic">
            Esta es la hoja de ruta en vivo
          </p>
        </div>

        {/* Steps Grid / List Timeline */}
        <div className="space-y-12">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="relative flex flex-col md:flex-row md:items-start gap-6 md:gap-12 group"
            >
              {/* Step counter with bullet bubble */}
              <div className="flex items-center md:flex-col gap-4 md:gap-0 relative z-10">
                <div className="flex-shrink-0 w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-neutral-900 border border-amber-500/10 group-hover:border-amber-500/30 flex items-center justify-center font-serif font-black text-2xl md:text-3xl text-amber-500 group-hover:text-amber-400 shadow-md shadow-black transition-all">
                  {step.num}
                </div>
                <div className="h-[1px] md:h-16 w-8 md:w-[1px] bg-amber-500/10 md:mt-2 hidden md:block" />
              </div>

              {/* Step Detail Card */}
              <div className="flex-1 p-6 md:p-8 rounded-2xl bg-neutral-950/80 border border-neutral-800/80 hover:border-amber-500/15 transition-all duration-300 relative">
                {/* Horizontal premium top card shimmer line */}
                <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-amber-400/0 to-transparent group-hover:via-amber-400/30 transition-all duration-300" />
                
                <span className="text-[10px] uppercase font-mono tracking-widest text-amber-500/70 block mb-2">
                  MODULO PRÁCTICO EN VIVO
                </span>
                <h3 className="font-serif font-black text-lg md:text-xl text-neutral-100 mb-3 group-hover:text-white transition-colors">
                  {step.title}
                </h3>
                <p className="text-neutral-400 text-sm md:text-base leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Final motivation banner */}
        <div className="mt-16 p-6 rounded-2xl bg-amber-500/5 border border-amber-500/10 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <div className="flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-amber-400" />
            <div>
              <p className="text-sm font-serif font-bold text-neutral-100">
                Acceso a la plantilla de Operación Sistémica incluido
              </p>
              <p className="text-xs text-neutral-400">
                Herramientas reales para aplicar desde el minuto uno.
              </p>
            </div>
          </div>
          <span className="text-xs font-mono uppercase tracking-widest text-amber-400 px-3 py-1 rounded-full bg-neutral-900 border border-neutral-800">
            Valorada en 97€ gratis
          </span>
        </div>

      </div>
    </section>
  );
};

export default Roadmap;