"use client";

import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle } from "lucide-react";

const FAQ: React.FC = () => {
  const faqs = [
    {
      q: "¿Por qué el taller cuesta solo 14€?",
      a: "Queremos que esta metodología sea accesible para fundadores que realmente necesitan ordenar su operación antes de comprometerse a una mentoría más costosa. Sin barreras de entrada, pero con el valor real y práctico de una sesión corporativa de alto nivel.",
    },
    {
      q: "¿Qué pasa si no puedo asistir en vivo el sábado 20 de junio?",
      a: "No te preocupes. Al asegurar tu cupo hoy, recibirás de forma automática el acceso a la grabación completa del taller y la plantilla de Operación Sistémica. Tendrás acceso ilimitado de por vida para repasar la sesión a tu propio ritmo.",
    },
    {
      q: "¿Este taller sirve para cualquier tipo de negocio o PyME?",
      a: "Sí. Funciona perfectamente para agencias, empresas de servicios, tiendas físicas, e-commerce, firmas de consultoría, startups y empresas tradicionales. Si tienes un equipo de trabajo (desde 1 persona hasta 50+) y ofreces un servicio o producto, esta estructura es para ti.",
    },
    {
      q: "¿Incluye plantillas o material de trabajo?",
      a: "Totalmente. Te daremos la plantilla exacta en formato digital para que estructures los procesos, el mapa de cadena de mando de tu negocio y la metodología de control de quejas que Melissa Acosta utiliza con sus clientes Premium.",
    },
    {
      q: "¿Tengo alguna garantía de devolución?",
      a: "Sí, cuentas con una garantía incondicional del 100%. Si asistes al taller y durante los primeros 30 minutos sientes que la información es demasiado teórica o que no se aplica a tu realidad, solo escríbenos y te reembolsaremos la inversión total de inmediato, sin preguntas.",
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-white border-t border-neutral-200 relative">
      <div className="max-w-3xl mx-auto px-4 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 text-amber-700 text-xs font-mono uppercase tracking-widest mb-3 font-bold">
            <HelpCircle className="w-4 h-4 animate-pulse" />
            <span>Respuestas Claras</span>
          </div>
          <h2 className="font-serif font-black text-3xl md:text-5xl text-neutral-900 tracking-tight">
            Preguntas Frecuentes
          </h2>
          <p className="text-neutral-500 text-xs md:text-sm font-mono mt-3 uppercase tracking-wider font-semibold">
            Todo lo que necesitas saber antes de reservar
          </p>
        </div>

        {/* Accordion container */}
        <div className="p-6 md:p-8 rounded-2xl bg-neutral-50 border border-neutral-200">
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, idx) => (
              <AccordionItem
                key={idx}
                value={`faq-${idx}`}
                className="border-b border-neutral-200 last:border-none pb-2"
              >
                <AccordionTrigger className="text-left font-serif font-bold text-neutral-800 hover:text-amber-700 text-base md:text-lg py-4 transition-colors">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-neutral-600 text-sm md:text-base leading-relaxed pt-2 pb-4">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

      </div>
    </section>
  );
};

export default FAQ;