"use client";

import React, { useState } from "react";
import { Slider } from "@/components/ui/slider";
import { Sparkles, Gauge, Hourglass, ShieldAlert, CheckCircle2, ArrowRight } from "lucide-react";

const ChaosCalculator: React.FC = () => {
  const [hoursFirefighting, setHoursFirefighting] = useState<number>(4);
  const [teamSize, setTeamSize] = useState<number>(3);
  const [hasStandardOps, setHasStandardOps] = useState<boolean>(false);
  const [delegatesWell, setDelegatesWell] = useState<boolean>(false);
  const [customerComplaints, setCustomerComplaints] = useState<boolean>(true);

  // Calculate Chaos Index (0 to 100)
  const calculateChaos = () => {
    let score = 20; // base score
    score += hoursFirefighting * 12; // up to 96
    score += teamSize * 2; // larger team without systems = more chaos
    if (!hasStandardOps) score += 15;
    if (!delegatesWell) score += 15;
    if (customerComplaints) score += 15;
    
    return Math.min(Math.round(score), 100);
  };

  // Calculate Potential Saved Hours per week after 8 weeks
  const calculateSavedHours = () => {
    const weeklyWaste = hoursFirefighting * 5;
    let savingsFactor = 0.4; // 40% base savings
    if (!hasStandardOps) savingsFactor += 0.15;
    if (!delegatesWell) savingsFactor += 0.15;
    if (customerComplaints) savingsFactor += 0.1;

    return Math.min(Math.round(weeklyWaste * savingsFactor), 40);
  };

  const chaosScore = calculateChaos();
  const savedHours = calculateSavedHours();

  const getChaosLevel = (score: number) => {
    if (score > 75) return { text: "Caos Crítico (Bombero Permanente)", color: "text-red-400 animate-pulse", bg: "bg-red-500/10 border-red-500/20" };
    if (score > 45) return { text: "Alerta Naranja (Operación Inestable)", color: "text-amber-400", bg: "bg-amber-500/10 border-amber-500/20" };
    return { text: "Estable con Fugas (Listo para Escalar)", color: "text-emerald-400", bg: "bg-emerald-500/10 border-emerald-500/20" };
  };

  const level = getChaosLevel(chaosScore);

  return (
    <section className="py-20 md:py-28 bg-neutral-950 border-t border-amber-500/10 relative overflow-hidden">
      {/* Background glow styling matching vilma.ai */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-amber-500/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 relative z-10">
        
        {/* Title Block */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/5 border border-amber-500/20 text-xs text-amber-400 font-mono uppercase tracking-wider mb-4">
            <Gauge className="w-4 h-4" />
            <span>Herramienta Interactiva</span>
          </div>
          <h2 className="font-serif font-black text-3xl md:text-5xl text-white tracking-tight mb-4">
            Mide tu <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-500">Índice de Caos</span> Operativo
          </h2>
          <p className="text-neutral-400 text-sm md:text-base max-w-lg mx-auto">
            Descubre exactamente cuántas horas semanales estás perdiendo por no tener procesos estructurados y un equipo autónomo.
          </p>
        </div>

        {/* Calculator Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Column 1: Interactive Sliders & Options */}
          <div className="lg:col-span-7 p-6 md:p-8 rounded-2xl bg-neutral-900/60 border border-neutral-800 flex flex-col justify-between gap-6">
            
            {/* Slider 1: Firefighting hours */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-sm font-semibold text-neutral-200 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                  Horas al día "apagando incendios" / urgencias:
                </label>
                <span className="text-amber-400 font-mono text-base font-bold bg-neutral-950 px-3 py-1 rounded-lg border border-neutral-800">
                  {hoursFirefighting} hrs
                </span>
              </div>
              <p className="text-xs text-neutral-500">
                Tiempo invertido en responder chats de urgencia, corregir errores del equipo o atender clientes enojados.
              </p>
              <div className="pt-2">
                <Slider
                  defaultValue={[hoursFirefighting]}
                  max={12}
                  min={1}
                  step={1}
                  onValueChange={(val) => setHoursFirefighting(val[0])}
                  className="[&_[role=slider]]:bg-amber-500 [&_[role=slider]]:border-amber-400 [&_.bg-primary]:bg-amber-500 cursor-pointer"
                />
              </div>
            </div>

            {/* Slider 2: Team Size */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-sm font-semibold text-neutral-200 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                  Número de colaboradores / equipo directo:
                </label>
                <span className="text-amber-400 font-mono text-base font-bold bg-neutral-950 px-3 py-1 rounded-lg border border-neutral-800">
                  {teamSize} personas
                </span>
              </div>
              <div className="pt-2">
                <Slider
                  defaultValue={[teamSize]}
                  max={25}
                  min={1}
                  step={1}
                  onValueChange={(val) => setTeamSize(val[0])}
                  className="[&_[role=slider]]:bg-amber-500 [&_[role=slider]]:border-amber-400 [&_.bg-primary]:bg-amber-500 cursor-pointer"
                />
              </div>
            </div>

            {/* Checkbox Options */}
            <div className="space-y-4 pt-4 border-t border-neutral-800">
              <span className="text-xs uppercase font-mono tracking-wider text-neutral-400 block mb-2">
                Condiciones Actuales del Negocio:
              </span>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {/* Checkbox 1 */}
                <button
                  type="button"
                  onClick={() => setHasStandardOps(!hasStandardOps)}
                  className={`flex items-center gap-3 p-3 rounded-xl border text-left text-xs transition-all ${
                    hasStandardOps
                      ? "bg-amber-500/10 border-amber-500/30 text-amber-200"
                      : "bg-neutral-950 border-neutral-800 text-neutral-400 hover:border-neutral-700"
                  }`}
                >
                  <div className={`w-4 h-4 rounded flex items-center justify-center border ${hasStandardOps ? "bg-amber-500 border-amber-400" : "border-neutral-700"}`}>
                    {hasStandardOps && <CheckCircle2 className="w-3.5 h-3.5 text-neutral-950 stroke-[3]" />}
                  </div>
                  <span>¿Tienes procesos por escrito/documentados?</span>
                </button>

                {/* Checkbox 2 */}
                <button
                  type="button"
                  onClick={() => setDelegatesWell(!delegatesWell)}
                  className={`flex items-center gap-3 p-3 rounded-xl border text-left text-xs transition-all ${
                    delegatesWell
                      ? "bg-amber-500/10 border-amber-500/30 text-amber-200"
                      : "bg-neutral-950 border-neutral-800 text-neutral-400 hover:border-neutral-700"
                  }`}
                >
                  <div className={`w-4 h-4 rounded flex items-center justify-center border ${delegatesWell ? "bg-amber-500 border-amber-400" : "border-neutral-700"}`}>
                    {delegatesWell && <CheckCircle2 className="w-3.5 h-3.5 text-neutral-950 stroke-[3]" />}
                  </div>
                  <span>¿Tu equipo toma decisiones sin consultarte?</span>
                </button>

                {/* Checkbox 3 */}
                <button
                  type="button"
                  onClick={() => setCustomerComplaints(!customerComplaints)}
                  className={`flex items-center gap-3 p-3 rounded-xl border text-left text-xs transition-all md:col-span-2 ${
                    customerComplaints
                      ? "bg-amber-500/10 border-amber-500/30 text-amber-200"
                      : "bg-neutral-950 border-neutral-800 text-neutral-400 hover:border-neutral-700"
                  }`}
                >
                  <div className={`w-4 h-4 rounded flex items-center justify-center border ${customerComplaints ? "bg-amber-500 border-amber-400" : "border-neutral-700"}`}>
                    {customerComplaints && <CheckCircle2 className="w-3.5 h-3.5 text-neutral-950 stroke-[3]" />}
                  </div>
                  <span>¿Suelen repetirse los mismos errores operativos en la semana?</span>
                </button>
              </div>
            </div>

          </div>

          {/* Column 2: Dashboard / Results Showcase */}
          <div className="lg:col-span-5 p-6 md:p-8 rounded-2xl bg-neutral-900 border border-amber-500/10 flex flex-col justify-between relative overflow-hidden shadow-2xl">
            {/* Top gold shimmer border */}
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-amber-600 via-amber-400 to-yellow-500" />

            <div className="space-y-6">
              <span className="text-[10px] font-mono uppercase tracking-widest text-amber-500">
                Resultado de Diagnóstico instantáneo
              </span>

              {/* Chaos Gauge Visual Block */}
              <div className="text-center py-4 relative">
                <div className="inline-block relative">
                  <div className="w-36 h-36 rounded-full border-4 border-dashed border-neutral-800 flex flex-col items-center justify-center relative">
                    <span className="text-4xl font-serif font-black text-white tracking-tight">
                      {chaosScore}%
                    </span>
                    <span className="text-[9px] font-mono uppercase text-neutral-500 mt-1">
                      Nivel de Caos
                    </span>
                  </div>
                </div>

                <div className={`mt-4 px-3 py-1.5 rounded-full border text-xs font-mono inline-block font-semibold ${level.bg} ${level.color}`}>
                  {level.text}
                </div>
              </div>

              {/* Savings metrics analysis block */}
              <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 space-y-3.5">
                <div className="flex items-start gap-3">
                  <Hourglass className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-wider text-neutral-400">
                      Horas recuperables con el taller:
                    </h4>
                    <p className="text-2xl font-serif font-black text-white mt-1">
                      {savedHours} hrs <span className="text-xs font-sans text-amber-400 font-bold">/ semana</span>
                    </p>
                    <p className="text-xs text-neutral-500 mt-1">
                      Equivalente a <strong className="text-neutral-300">{(savedHours * 4)} horas de libertad</strong> extras al mes para dedicar a la estrategia o a tu familia.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Call to action action note */}
            <div className="pt-6 border-t border-neutral-800/60 mt-6 space-y-4">
              <p className="text-xs text-neutral-400 text-center leading-relaxed">
                El taller <strong className="text-amber-200">Operación Sistémica de Melissa Acosta</strong> está estructurado específicamente para reducir este índice de caos a menos del 15% en solo 8 semanas.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default ChaosCalculator;