"use client";

import React, { useState } from "react";
import { X, Check, ArrowRight, ShieldCheck, CreditCard, Users, Sparkles } from "lucide-react";
import { showSuccess, showError } from "@/utils/toast";

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CheckoutModal: React.FC<CheckoutModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    company: "",
    role: "Fundador Atrapado (CEO)",
  });
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email) {
      showError("Por favor completa los campos requeridos.");
      return;
    }

    setLoading(true);
    // Simulate premium payment processed
    setTimeout(() => {
      setLoading(false);
      showSuccess(`¡Felicidades ${formData.fullName}! Tu cupo ha sido reservado. Te enviamos los accesos de Zoom a ${formData.email}.`);
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      {/* Modal Container */}
      <div 
        className="relative w-full max-w-lg bg-neutral-900 border border-amber-500/20 rounded-2xl overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top gold header effect */}
        <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-amber-600 via-amber-400 to-yellow-500" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full bg-neutral-950/40 text-neutral-400 hover:text-white hover:bg-neutral-800 transition-all duration-200"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Content */}
        <div className="p-6 md:p-8">
          <div className="flex items-center gap-2 mb-2 text-amber-400 text-xs font-mono uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 fill-current" />
            <span>ACCESO EXCLUSIVO • ZOOM VIVO</span>
          </div>

          <h3 className="font-serif font-black text-white text-xl md:text-2xl tracking-wide leading-tight mb-2">
            Asegurar Mi Cupo
          </h3>
          <p className="text-neutral-400 text-sm mb-6">
            Únete al taller práctico este <strong className="text-amber-200 font-medium">Sábado 20 de Junio</strong> y elimina el caos de tu PyME.
          </p>

          {/* Pricing Info bar */}
          <div className="flex items-center justify-between p-4 rounded-xl bg-amber-500/5 border border-amber-500/10 mb-6">
            <div>
              <span className="text-[11px] text-neutral-400 font-mono block uppercase">Inversión única</span>
              <span className="font-serif font-black text-amber-400 text-3xl tracking-tight">14€</span>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-emerald-400 font-mono block bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                92% de descuento aplicado
              </span>
              <span className="text-xs text-neutral-400 block mt-1">Antes 180€</span>
            </div>
          </div>

          {/* Checkout Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-mono text-neutral-400 uppercase tracking-wider mb-1.5">
                Nombre Completo <span className="text-amber-500">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="Ej. Melissa Acosta"
                className="w-full px-4 py-2.5 rounded-xl bg-neutral-950 border border-neutral-800 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 text-white placeholder:text-neutral-600 text-sm transition-all"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-neutral-400 uppercase tracking-wider mb-1.5">
                Correo Electrónico <span className="text-amber-500">*</span>
              </label>
              <input
                type="email"
                required
                placeholder="ejemplo@empresa.com"
                className="w-full px-4 py-2.5 rounded-xl bg-neutral-950 border border-neutral-800 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 text-white placeholder:text-neutral-600 text-sm transition-all"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-neutral-400 uppercase tracking-wider mb-1.5">
                Nombre de tu PyME / Empresa
              </label>
              <input
                type="text"
                placeholder="Ej. Innova Tech S.A.S."
                className="w-full px-4 py-2.5 rounded-xl bg-neutral-950 border border-neutral-800 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 text-white placeholder:text-neutral-600 text-sm transition-all"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-neutral-400 uppercase tracking-wider mb-1.5">
                Perfil de Negocio
              </label>
              <select
                className="w-full px-4 py-2.5 rounded-xl bg-neutral-950 border border-neutral-800 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 text-white text-sm transition-all"
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              >
                <option>Fundador Atrapado (CEO)</option>
                <option>Líder Interno o Gerente Operativo</option>
                <option>Consultor Aliado / Freelancer</option>
              </select>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full relative overflow-hidden group py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-neutral-950 font-bold tracking-wide transition-all duration-300 hover:shadow-lg hover:shadow-amber-500/20 active:scale-98 disabled:opacity-50"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                {loading ? "Procesando pago..." : "Asegurar Mi Cupo (14€)"}
                {!loading && <ArrowRight className="w-4 h-4" />}
              </span>
              <div className="absolute inset-0 translate-y-[100%] bg-gradient-to-r from-yellow-300 to-amber-400 transition-transform duration-300 group-hover:translate-y-0" />
            </button>
          </form>

          {/* Secure details */}
          <div className="mt-5 pt-4 border-t border-neutral-800 flex items-center justify-between text-[11px] text-neutral-500 font-mono">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
              Pago 100% Seguro
            </span>
            <span className="flex items-center gap-1.5">
              <CreditCard className="w-3.5 h-3.5 text-neutral-500" />
              Garantía de reembolso
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutModal;