"use client";

import React from "react";
import { ShieldCheck, Video, CreditCard } from "lucide-react";

interface FooterProps {
  onOpenCheckout: () => void;
}

const Footer: React.FC<FooterProps> = ({ onOpenCheckout }) => {
  return (
    <footer className="bg-neutral-100 border-t border-neutral-200 py-12 md:py-16 relative">
      <div className="max-w-6xl mx-auto px-4 relative z-10">
        
        {/* Core Guarantees Icons row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8 pb-10 border-b border-neutral-200 mb-10 text-center sm:text-left">
          <div className="flex flex-col items-center sm:items-start gap-2">
            <ShieldCheck className="w-8 h-8 text-amber-600" />
            <h4 className="font-serif font-bold text-neutral-800 text-sm">Garantía Incondicional</h4>
            <p className="text-neutral-600 text-xs max-w-xs leading-relaxed">
              Si en los primeros 30 minutos sientes que el taller no es práctico, nos envías un correo y te devolvemos el 100% de tu dinero.
            </p>
          </div>
          <div className="flex flex-col items-center sm:items-start gap-2">
            <Video className="w-8 h-8 text-amber-600" />
            <h4 className="font-serif font-bold text-neutral-800 text-sm">Acceso a Grabación</h4>
            <p className="text-neutral-600 text-xs max-w-xs leading-relaxed">
              ¿No puedes en vivo? No te preocupes. Recibe la grabación completa con acceso de por vida para repasar cuando quieras.
            </p>
          </div>
          <div className="flex flex-col items-center sm:items-start gap-2">
            <CreditCard className="w-8 h-8 text-amber-600" />
            <h4 className="font-serif font-bold text-neutral-800 text-sm">Pago Encriptado</h4>
            <p className="text-neutral-600 text-xs max-w-xs leading-relaxed">
              Tus transacciones están encriptadas con protocolos de seguridad bancaria SSL para tu absoluta tranquilidad.
            </p>
          </div>
        </div>

        {/* Footer info branding and legal text */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-left">
            <div className="flex items-center gap-2 justify-center md:justify-start mb-2">
              <span className="font-serif font-black text-amber-600 tracking-wider text-base">MAS</span>
              <span className="text-neutral-400">•</span>
              <span className="text-xs text-neutral-500 font-mono uppercase tracking-widest">Melissa Acosta Sota</span>
            </div>
            <p className="text-[11px] text-neutral-500 text-center md:text-left max-w-md">
              Este sitio web no es parte de Meta o Facebook, Inc. Adicionalmente, este sitio no está respaldado por Meta de ninguna manera. FACEBOOK es una marca registrada de Meta, Inc.
            </p>
          </div>

          <div className="flex flex-col items-center md:items-end gap-3 text-xs text-neutral-600 font-mono">
            <div className="flex gap-4 font-bold">
              <a href="#" className="hover:text-amber-700 transition-colors">Términos</a>
              <a href="#" className="hover:text-amber-700 transition-colors">Privacidad</a>
              <a href="#" className="hover:text-amber-700 transition-colors">Soporte</a>
            </div>
            <p className="text-[10px] text-neutral-500">
              &copy; {new Date().getFullYear()} MAS - Todos los derechos reservados.
            </p>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;