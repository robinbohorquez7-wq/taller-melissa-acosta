"use client";

import React, { useState } from "react";
import { Slider } from "@/components/ui/slider";
import { Gauge, Hourglass, CheckCircle2 } from "lucide-react";

const ChaosCalculator: React.FC = () => {
  const [hoursFirefighting, setHoursFirefighting] = useState<number>(4);
  const [teamSize, setTeamSize] = useState<number>(3);
  const [hasStandardOps, setHasStandardOps] = useState<boolean>(false);
  const [delegatesWell, setDelegatesWell] = useState<boolean>(false);
  const [customerComplaints, setCustomerComplaints] = useState<boolean>(true);

  const calculateChaos = () => {
    let score = 20;
    score += hoursFirefighting * 12;
    score += teamSize * 2;
    if (!hasStandardOps) score += 15;
    if (!delegatesWell) score += 15;
    if (customerComplaints) score += 15;
    
    return Math.min(Math.round(score), 100);
  };

  const calculateSavedHours = () => {
    const weeklyWaste = hoursFirefighting * 5;
    let savingsFactor = 0.4;
    if (!hasStandardOps) savingsFactor += 0.15;
    if (!delegatesWell) savingsFactor += 0.15;
    if (customerComplaints) savingsFactor += 0.1;

    return Math.min(Math.round(weeklyWaste * savingsFactor), 40);
  };

  const chaosScore = calculateChaos();
  const savedHours = calculateSavedHours();

  const getChaosLevel = (score: number) => {
    if (score > 75) return { text: "Caos Crítico (Bombero Permanente)", color: "text-red-700", bg: "bg-red-50 border-red-200" };
    if (score > 45) return { text: "Alerta Media (Operación Inestable)", color: "text-amber-800", bg: "bg-amber-50 border-amber-200" };
    return { text: "Estable con Fugas (Listo para Escalar)", color: "text-emerald-700", bg: "bg-emerald-50 border-emerald-200" };
  };

  const level = getChaosLevel(chaosScore);

  return (
    <section className="py-20 md:py-28 bg-white border-t border-neutral-200 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-amber-500/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 relative z-10">
        
        {/* Title Block */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-xs text-amber-800 font-mono uppercase tracking-wider mb-4 font-bold">
            <Gauge className="w-4 h-4" />
            <span>Herramienta Interactiva</span>
          </div>
          <h2 className="font-serif font-black text-3xl md:text-5xl text-neutral-900 tracking-tight mb-4">
            Mide tu <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 via-amber-700 to-yellow-600">Índice de Caos</span> Operativo
          </h2>
          <p className="text-neutral-600 text-sm md:text-base max-w-lg mx-auto">
            Descubre exactamente cuántas horas semanales estás perdiendo por no tener procesos estructurados y un equipo autónomo.
          </p>
        </div>

        {/* Calculator Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Column 1: Interactive Sliders */}
          <div className="lg:col-span-7 p-6 md:p-8 rounded-2xl bg-neutral-50 border border-neutral-200 flex flex-col justify-between gap-6">
            
            {/* Slider 1 */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-sm font-semibold text-neutral-800 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                  Horas al día "apagando incendios":
                </label>
                <span className="text-amber-700 font-mono text-base font-bold bg-white px-3 py-1 rounded-lg border border-neutral-200">
                  {hoursFirefighting} hrs
                </span>
              </div>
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

            {/* Slider 2 */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-sm font-semibold text-neutral-800 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                  Número de colaboradores en tu equipo:
                </label>
                <span className="text-amber-700 font-mono text-base font-bold bg-white px-3 py-1 rounded-lg border border-neutral-200">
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

            {/* Options */}
            <div className="space-y-4 pt-4 border-t border-neutral-200">
              <span className="text-xs uppercase font-mono tracking-wider text-neutral-500 block mb-2 font-bold">
                Condiciones Actuales:
              </span>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setHasStandardOps(!hasStandardOps)}
                  className={`flex items-center gap-3 p-3 rounded-xl border text-left text-xs transition-all ${
                    hasStandardOps
                      ? "bg-amber-50 border-amber-200 text-amber-950"
                      : "bg-white border-neutral-200 text-neutral-600 hover:border-neutral-300"
                  }`}
                >
                  <div className={`w-4 h-4 rounded flex items-center justify-center border ${hasStandardOps ? "bg-amber-500 border-amber-400" : "border-neutral-300"}`}>
                    {hasStandardOps && <CheckCircle2 className="w-3.5 h-3.5 text-white stroke-[3]" />}
                  </div>
                  <span>¿Tienes procesos documentados?</span>
                </button>

                <button
                  type="button"
                  onClick={() => setDelegatesWell(!delegatesWell)}
                  className={`flex items-center gap-3 p-3 rounded-xl border text-left text-xs transition-all ${
                    delegatesWell
                      ? "bg-amber-50 border-amber-200 text-amber-950"
                      : "bg-white border-neutral-200 text-neutral-600 hover:border-neutral-300"
                  }`}
                >
                  <div className={`w-4 h-4 rounded flex items-center justify-center border ${delegatesWell ? "bg-amber-500 border-amber-400" : "border-neutral-300"}`}>
                    {delegatesWell && <CheckCircle2 className="w-3.5 h-3.5 text-white stroke-[3]" />}
                  </div>
                  <span>¿Tu equipo toma decisiones solo?</span>
                </button>

                <button
                  type="button"
                  onClick={() => setCustomerComplaints(!customerComplaints)}
                  className={`flex items-center gap-3 p-3 rounded-xl border text-left text-xs transition-all md:col-span-2 ${
                    customerComplaints
                      ? "bg-amber-50 border-amber-200 text-amber-950"
                      : "bg-white border-neutral-200 text-neutral-600 hover:border-neutral-300"
                  }`}
                >
                  <div className={`w-4 h-4 rounded flex items-center justify-center border ${customerComplaints ? "bg-amber-500 border-amber-400" : "border-neutral-300"}`}>
                    {customerComplaints && <CheckCircle2 className="w-3.5 h-3.5 text-white stroke-[3]" />}
                  </div>
                  <span>¿Suelen repetirse los mismos errores operativos en la semana?</span>
                </button>
              </div>
            </div>

          </div>

          {/* Column 2: Dashboard */}
          <div className="lg:col-span-5 p-6 md:p-8 rounded-2xl bg-amber-50/40 border border-amber-200 flex flex-col justify-between relative overflow-hidden shadow-md">
            <div className="space-y-6">
              <span className="text-[10px] font-mono uppercase tracking-widest text-amber-700 font-bold">
                Resultado de Diagnóstico instantáneo
              </span>

              <div className="text-center py-4 relative">
                <div className="inline-block relative">
                  <div className="w-36 h-36 rounded-full border-4 border-dashed border-neutral-200 flex flex-col items-center justify-center bg-white">
                    <span className="text-4xl font-serif font-black text-neutral-800 tracking-tight">
                      {chaosScore}%
                    </span>
                    <span className="text-[9px] font-mono uppercase text-neutral-500 mt-1">
                      Nivel de Caos
                    </span>
                  </div>
                </div>

                <div className={`mt-4 px-3 py-1.5 rounded-full border text-xs font-mono inline-block font-bold ${level.bg} ${level.color}`}>
                  {level.text}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white border border-amber-200 space-y-3.5 shadow-sm">
                <div className="flex items-start gap-3">
                  <Hourglass className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                  <div className="text-left">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-neutral-500 font-bold">
                      Horas recuperables con el taller:
                    </h4>
                    <p className="text-2xl font-serif font-black text-neutral-900 mt-1">
                      {savedHours} hrs <span className="text-xs font-sans text-amber-600 font-bold">/ semana</span>
                    </p>
                    <p className="text-xs text-neutral-500 mt-1">
                      Equivalente a <strong className="text-neutral-700">{(savedHours * 4)} horas libres</strong> extras al mes para dedicar a la estrategia.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-neutral-200 mt-6 text-center">
              <p className="text-xs text-neutral-500 leading-relaxed">
                El taller de <strong className="text-amber-800">Melissa Acosta</strong> reduce este índice drásticamente en 8 semanas.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default ChaosCalculator;