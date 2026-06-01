"use client";

import React from "react";
import { AlertCircle, BookOpen } from "lucide-react";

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
    <section className="py-20 md:py-28 bg-neutral-50 border-t border-neutral-200 relative">
      <div className="absolute top-0 bottom-0 left-[10%] md:left-1/2 w-[1px] bg-gradient-to-b from-neutral-300 via-neutral-200 to-transparent pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 relative z-10">
        
        {/* Title Block */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-24">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 border border-red-200 text-xs text-red-700 font-mono uppercase tracking-wider mb-4 font-bold">
            <AlertCircle className="w-4 h-4 text-red-500" />
            <span>CERO EXPLICACIONES ABURRIDAS</span>
          </div>
          
          <h2 className="font-serif font-black text-3xl md:text-5xl text-neutral-900 tracking-tight leading-none mb-4">
            Sin diapositivas aburridas ni solo teoría.
          </h2>
          <p className="text-lg text-amber-700 font-serif italic">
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
              {/* Step counter */}
              <div className="flex items-center md:flex-col gap-4 md:gap-0 relative z-10">
                <div className="flex-shrink-0 w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-white border border-neutral-200 group-hover:border-amber-300 flex items-center justify-center font-serif font-black text-2xl md:text-3xl text-amber-600 shadow-sm transition-all">
                  {step.num}
                </div>
                <div className="h-[1px] md:h-16 w-8 md:w-[1px] bg-neutral-200 md:mt-2 hidden md:block" />
              </div>

              {/* Step Detail Card */}
              <div className="flex-1 p-6 md:p-8 rounded-2xl bg-white border border-neutral-200 group-hover:border-amber-200 hover:shadow-md transition-all duration-300 relative">
                <span className="text-[10px] uppercase font-mono tracking-widest text-amber-700 font-bold block mb-2">
                  MODULO PRÁCTICO EN VIVO
                </span>
                <h3 className="font-serif font-black text-lg md:text-xl text-neutral-800 mb-3 transition-colors">
                  {step.title}
                </h3>
                <p className="text-neutral-600 text-sm md:text-base leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Final motivation banner */}
        <div className="mt-16 p-6 rounded-2xl bg-amber-50 border border-amber-200 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <div className="flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-amber-600" />
            <div>
              <p className="text-sm font-serif font-bold text-neutral-800">
                Acceso a la plantilla de Operación Sistémica incluido
              </p>
              <p className="text-xs text-neutral-500">
                Herramientas reales para aplicar desde el minuto uno.
              </p>
            </div>
          </div>
          <span className="text-xs font-mono uppercase tracking-widest text-amber-800 px-3 py-1 rounded-full bg-white border border-amber-200 font-bold">
            Valorada en 97€ gratis
          </span>
        </div>

      </div>
    </section>
  );
};

export default Roadmap;