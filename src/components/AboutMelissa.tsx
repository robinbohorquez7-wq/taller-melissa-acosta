"use client";

import React from "react";
import { Quote, Sparkles, MapPin, Users, Video } from "lucide-react";

interface AboutMelissaProps {
  onOpenCheckout: () => void;
}

const AboutMelissa: React.FC<AboutMelissaProps> = ({ onOpenCheckout }) => {
  return (
    <section className="py-20 md:py-28 bg-neutral-50 border-t border-neutral-200 relative overflow-hidden">
      
      {/* Decorative background grid pattern */}
      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(rgba(18,18,18,0.3)_1px,transparent_1px),linear-gradient(90deg,rgba(18,18,18,0.3)_1px,transparent_1px)] bg-[size:30px_30px]" />

      <div className="max-w-5xl mx-auto px-4 relative z-10">
        
        {/* Intro Market Callout box */}
        <div className="mb-16 p-6 md:p-8 rounded-2xl bg-white border border-neutral-200 text-center max-w-3xl mx-auto shadow-sm">
          <p className="text-sm md:text-base text-neutral-700 font-serif leading-relaxed italic">
            "El mercado está lleno de consultores teóricos que nunca han operado bajo presión. Las PyMEs reales no necesitan más manuales de escritorio; <strong className="text-amber-700 font-sans not-italic font-bold">necesitan soluciones reales.</strong>"
          </p>
        </div>

        {/* Section title */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <h2 className="font-serif font-black text-3xl md:text-5xl text-neutral-900 tracking-tight leading-tight">
            ¿Quién abre la caja secreta de los negocios?
          </h2>
          <div className="h-[2px] w-24 bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto mt-4" />
        </div>

        {/* Grid: Photo & Bio */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center mb-20">
          
          {/* Avatar Container */}
          <div className="md:col-span-5 relative group">
            <div className="absolute inset-0 bg-gradient-to-tr from-amber-500 to-yellow-400 rounded-3xl blur-[10px] opacity-10" />
            
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-neutral-200 bg-white shadow-lg">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(217,119,6,0.04),transparent_60%)]" />
              
              <div className="absolute inset-0 flex flex-col justify-end p-6 bg-gradient-to-t from-neutral-900 via-neutral-900/40 to-transparent z-10">
                <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 block mb-1 font-bold">
                  FUNDADORA & CONFERENCISTA
                </span>
                <h4 className="font-serif font-bold text-2xl text-white">
                  Melissa Acosta
                </h4>
                <p className="text-xs text-white/80 flex items-center gap-1 mt-1">
                  <MapPin className="w-3.5 h-3.5 text-amber-400" />
                  América Latina & Europa
                </p>
              </div>

              {/* Graphic Mock avatar inside frame */}
              <div className="w-full h-full flex items-center justify-center">
                <div className="relative w-48 h-48 rounded-full bg-neutral-100 border border-neutral-200 flex items-center justify-center p-1">
                  <div className="w-full h-full bg-white rounded-full flex flex-col items-center justify-center p-4 text-center shadow-inner">
                    <Quote className="w-8 h-8 text-amber-500/20 mb-2 rotate-180" />
                    <span className="text-xs font-serif font-black text-amber-600 tracking-wider">MAS</span>
                    <span className="text-[9px] font-mono uppercase text-neutral-400 tracking-widest mt-1 font-bold">15+ Años</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Biography Text block */}
          <div className="md:col-span-7 space-y-6 text-left">
            <span className="text-[11px] font-mono uppercase tracking-widest text-amber-800 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full font-bold">
              ESTRATEGA DE NEGOCIOS Y EXPERTA
            </span>
            
            <p className="text-neutral-800 text-lg font-serif leading-relaxed italic">
              "Soy Melissa Acosta, estratega de negocios y experta en liderazgo empresarial. Llevo más de 15 años operando directamente en el núcleo de las empresas, diseñando y escalando sus estructuras desde adentro, tanto en América Latina como en Europa."
            </p>

            <p className="text-neutral-600 text-sm md:text-base leading-relaxed">
              Aquí no verás teoría de libros de administración; te llevarás la metodología exacta que aplico en el día a día para convertir el caos operativo en una organización predecible.
            </p>

            {/* Quick stats list */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-neutral-200">
              <div>
                <span className="block text-2xl font-serif font-black text-amber-600">15+</span>
                <span className="text-[11px] text-neutral-500 font-mono uppercase tracking-wider font-bold">Años de experiencia</span>
              </div>
              <div>
                <span className="block text-2xl font-serif font-black text-amber-600">100+</span>
                <span className="text-[11px] text-neutral-500 font-mono uppercase tracking-wider font-bold">PyMEs automatizadas</span>
              </div>
            </div>
          </div>

        </div>

        {/* Live Audience placeholder card */}
        <div className="relative rounded-2xl overflow-hidden border border-neutral-200 shadow-lg">
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-900/40 to-transparent z-10" />
          
          <div className="relative aspect-[16/9] w-full bg-neutral-100 flex flex-col justify-end p-6 md:p-10 z-20">
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,rgba(217,119,6,0.15)_0%,transparent_100%)] flex items-center justify-center">
              <Users className="w-32 h-32 text-amber-500" />
            </div>

            <div className="max-w-md relative z-30 text-left">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 border border-emerald-200 text-[10px] text-emerald-800 font-mono uppercase tracking-wider mb-3 font-bold">
                <Video className="w-3 h-3 text-emerald-600" />
                <span>Nos vemos el Sábado 20 de Junio!</span>
              </span>
              
              <h3 className="font-serif font-black text-xl md:text-3xl text-white tracking-tight mb-2">
                ¡La comunidad de estrategas se une en vivo!
              </h3>
              <p className="text-white/80 text-xs md:text-sm">
                No te quedes por fuera de la mesa de consultores que están listos para pasar de la teoría a resultados tangibles.
              </p>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="text-center mt-12">
          <button
            onClick={onOpenCheckout}
            className="inline-flex items-center gap-2 relative overflow-hidden group py-4 px-10 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-white text-sm font-bold tracking-wider transition-all duration-300 hover:shadow-lg"
          >
            <span>ASEGURAR MI CUPO POR SOLO 14 EUROS</span>
            <Sparkles className="w-4 h-4 fill-current" />
          </button>
        </div>

      </div>
    </section>
  );
};

export default AboutMelissa;