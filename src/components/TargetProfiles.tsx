"use client";

import React from "react";
import { Check, Target, UserCheck, Award, Briefcase } from "lucide-react";

const TargetProfiles: React.FC = () => {
  const profiles = [
    {
      title: "El Fundador Atrapado (CEO)",
      icon: <Briefcase className="w-6 h-6 text-amber-400" />,
      detail:
        "Tu pyme crece, pero a costa de tu salud y reputación. Estás harto de quejas repetitivas de clientes, de un equipo que no sigue instrucciones y de saber que si te desconectas 3 días, todo colapsa.",
      tag: "Ideal si trabajas 12+ horas/día",
    },
    {
      title: "Líderes Internos",
      icon: <UserCheck className="w-6 h-6 text-amber-400" />,
      detail:
        "Gerentes o directores operativos atrapados entre un CEO visionario pero caótico y un equipo que no responde. Estás agotado de apagar incendios ajenos y necesitas autoridad real sin caer en el agotamiento.",
      tag: "Ideal para mandos intermedios",
    },
    {
      title: "Consultores Aliados",
      icon: <Award className="w-6 h-6 text-amber-400" />,
      detail:
        "Profesionales independientes que dominan la teoría, pero les cuesta dar resultados en empresas desordenadas. Estás cansado de que te regateen las tarifas por no tener una metodología de resultados.",
      tag: "Ideal para consultores de PyMEs",
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-neutral-950 border-t border-amber-500/10 relative">
      {/* Decorative vertical golden strip line */}
      <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[1px] bg-gradient-to-b from-amber-500/10 via-amber-500/5 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
          <div className="inline-flex items-center gap-1 text-amber-400 text-xs font-mono uppercase tracking-widest mb-3">
            <Target className="w-4 h-4" />
            <span>Público Objetivo</span>
          </div>
          <h2 className="font-serif font-black text-3xl md:text-5xl text-white tracking-tight">
            Este taller está diseñado exclusivamente para{" "}
            <span className="text-amber-400 italic">3 perfiles:</span>
          </h2>
        </div>

        {/* Grid of Profile Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {profiles.map((profile, idx) => (
            <div
              key={idx}
              className="group relative flex flex-col justify-between p-6 md:p-8 rounded-2xl bg-gradient-to-b from-neutral-900/60 to-neutral-950 border border-neutral-800 hover:border-amber-500/25 transition-all duration-300 hover:-translate-y-1.5 shadow-lg shadow-black/40"
            >
              {/* Card top soft golden linear glow */}
              <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-amber-500/0 to-transparent group-hover:via-amber-400/40 transition-all duration-500" />

              <div>
                {/* Header Icon + tag */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-amber-500/5 border border-amber-500/10 flex items-center justify-center group-hover:bg-amber-500/10 group-hover:border-amber-500/30 transition-all">
                    {profile.icon}
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 bg-neutral-900 px-2.5 py-1 rounded-full border border-neutral-800">
                    {profile.tag}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-serif font-bold text-xl text-neutral-100 group-hover:text-amber-400 transition-colors duration-300 mb-4 flex items-center gap-2">
                  <Check className="w-5 h-5 text-amber-500 flex-shrink-0" />
                  {profile.title}
                </h3>

                {/* Detail */}
                <p className="text-neutral-400 text-sm leading-relaxed mb-6">
                  {profile.detail}
                </p>
              </div>

              {/* Bottom tag indicator action line */}
              <div className="mt-4 pt-4 border-t border-neutral-800/60 flex items-center gap-2 text-xs text-amber-500/80 font-mono tracking-wider uppercase group-hover:text-amber-400 transition-colors">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                Solución Garantizada
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TargetProfiles;