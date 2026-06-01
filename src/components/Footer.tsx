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
</dyad-file>

<dyad-chat-summary>Adaptación de toda la landing page a un elegante diseño con fondo claro, oro y ámbar</dyad-chat-summary>

He adaptado con éxito toda la landing page a una versión sofisticada con fondo blanco, cuidando el contraste de los textos y añadiendo elegantes acentos en tonos ámbar y oro de alta gama.<dyad-write path="src/templates/shopify-liquid-light.liquid" description="Creación de la plantilla Shopify Liquid en versión Claro (White & Gold) premium para uso directo en tiendas online.">
{% comment %}
  Melissa Acosta Landing Page Completa - Shopify Section (Versión Fondo Claro Premium)
  Estilo Premium Claro y Dorado con Calculadora Interactiva, FAQ y Contador Dinámico.
{% endcomment %}

<style>
  /* Importamos Tailwind CSS y fuentes de diseño premium */
  @import url('https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css');
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=Plus+Jakarta+Sans:wght@400;500;700;800&display=swap');

  .shopify-melissa-landing {
    font-family: 'Plus Jakarta Sans', sans-serif;
    background-color: #fafafa;
    color: #171717;
  }
  .serif-font {
    font-family: 'Playfair Display', serif;
  }
</style>

<div class="shopify-melissa-landing min-h-screen selection:bg-amber-500/10 selection:text-amber-900 overflow-x-hidden">
  
  <!-- 1. HEADER -->
  <header class="sticky top-0 z-40 backdrop-blur-md bg-white/90 border-b border-neutral-200 py-4">
    <div class="max-w-6xl mx-auto px-4 flex items-center justify-between">
      <div class="flex items-center gap-3 text-left">
        <div class="relative flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-tr from-amber-600 via-amber-500 to-yellow-400 p-[1px]">
          <div class="w-full h-full bg-white rounded-full flex items-center justify-center">
            <span class="serif-font font-black text-amber-600 text-lg tracking-widest">{{ section.settings.brand_initials }}</span>
          </div>
        </div>
        <div>
          <h1 class="serif-font font-bold text-neutral-900 text-sm md:text-base tracking-wide leading-none">
            {{ section.settings.brand_name }}
          </h1>
          <p class="text-[10px] text-amber-600 font-mono uppercase tracking-widest mt-1">
            {{ section.settings.brand_tagline }}
          </p>
        </div>
      </div>

      <a href="/cart/{{ section.settings.product_variant_id }}:1" class="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-white text-xs md:text-sm font-semibold tracking-wide hover:shadow-lg transition-all duration-300">
        {{ section.settings.cta_button_text }}
      </a>
    </div>
  </header>

  <!-- 2. HERO SECTION -->
  <section class="relative overflow-hidden py-16 md:py-24 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-50/50 via-white to-white text-center px-4">
    <div class="max-w-4xl mx-auto">
      <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-xs text-amber-800 font-mono uppercase tracking-wider mb-6">
        <span class="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
        <span>{{ section.settings.hero_live_tag }}</span>
      </div>

      <h1 class="serif-font font-black text-4xl md:text-6xl text-neutral-900 tracking-tight leading-tight mb-6">
        Elimina el caos empresarial de tu PyME en <span class="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-amber-700 italic">8 semanas</span> sin frenar tu crecimiento.
      </h1>

      <p class="text-xs md:text-sm text-amber-700 font-mono tracking-widest uppercase mb-10 max-w-2xl mx-auto font-bold">
        {{ section.settings.brand_tagline }}
      </p>

      <div class="p-6 md:p-8 rounded-2xl bg-white border border-amber-200 max-w-2xl mx-auto mb-12 shadow-md">
        <p class="text-neutral-700 text-sm md:text-base leading-relaxed italic serif-font">
          "Un <strong class="text-amber-700 font-sans not-italic font-bold">taller en vivo de 2 horas</strong>, 100% práctico y basado en casos de estudio reales para estructurar un <strong class="text-amber-700 font-sans not-italic font-bold">equipo autónomo</strong> y dejar de ser el bombero de tu propia operación."
        </p>
      </div>

      <!-- BOTÓN DE COMPRA DIRECTA -->
      <div class="space-y-8 max-w-xl mx-auto">
        <a href="/cart/{{ section.settings.product_variant_id }}:1" class="block w-full py-5 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 text-white text-base md:text-lg font-black tracking-wider transition-all duration-300 hover:scale-102 shadow-lg text-center">
          {{ section.settings.cta_button_text_hero }} POR SOLO {{ section.settings.product_price }}
        </a>

        <!-- CONTADOR DINÁMICO EN VIVO (JS PURO) -->
        <div class="flex flex-col items-center justify-center p-4 bg-white border border-amber-200 rounded-2xl max-w-lg mx-auto shadow-sm">
          <div class="flex items-center gap-2 mb-3 text-amber-700 font-mono text-xs uppercase tracking-wider font-bold">
            <span>Faltan muy pocos cupos • Comienza en:</span>
          </div>

          <div class="grid grid-cols-4 gap-3 w-full">
            <div class="flex flex-col items-center bg-neutral-50 p-3 rounded-xl border border-neutral-200">
              <span id="days-val" class="text-2xl md:text-3xl font-black text-amber-600">00</span>
              <span class="text-[9px] uppercase font-mono text-neutral-500 mt-1">Días</span>
            </div>
            <div class="flex flex-col items-center bg-neutral-50 p-3 rounded-xl border border-neutral-200">
              <span id="hours-val" class="text-2xl md:text-3xl font-black text-amber-600">00</span>
              <span class="text-[9px] uppercase font-mono text-neutral-500 mt-1">Horas</span>
            </div>
            <div class="flex flex-col items-center bg-neutral-50 p-3 rounded-xl border border-neutral-200">
              <span id="mins-val" class="text-2xl md:text-3xl font-black text-amber-600">00</span>
              <span class="text-[9px] uppercase font-mono text-neutral-500 mt-1">Minutos</span>
            </div>
            <div class="flex flex-col items-center bg-neutral-50 p-3 rounded-xl border border-neutral-200">
              <span id="secs-val" class="text-2xl md:text-3xl font-black text-amber-600">00</span>
              <span class="text-[9px] uppercase font-mono text-neutral-500 mt-1">Segundos</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 3. TARGET PROFILES SECTION -->
  <section class="py-20 bg-white border-t border-neutral-200">
    <div class="max-w-6xl mx-auto px-4">
      <div class="text-center max-w-2xl mx-auto mb-16">
        <span class="text-amber-700 text-xs font-mono uppercase tracking-widest font-bold">Público Objetivo</span>
        <h2 class="serif-font font-black text-3xl md:text-5xl text-neutral-900 mt-2">
          Este taller es para <span class="text-amber-600 italic">3 perfiles específicos:</span>
        </h2>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
        <!-- Tarjeta 1 -->
        <div class="p-6 md:p-8 rounded-2xl bg-neutral-50 border border-neutral-200 hover:border-amber-300 hover:bg-white hover:shadow-md transition-all duration-300">
          <span class="text-[10px] font-mono uppercase text-neutral-600 bg-white px-2.5 py-1 rounded-full border border-neutral-200 font-bold">Ideal si trabajas 12+ horas/día</span>
          <h3 class="serif-font font-bold text-xl text-amber-700 mt-6 mb-4">El Fundador Atrapado (CEO)</h3>
          <p class="text-neutral-600 text-sm leading-relaxed">Tu pyme crece, pero a costa de tu salud y reputación. Estás harto de quejas repetitivas, un equipo desordenado y saber que si te desconectas 3 días todo colapsa.</p>
        </div>
        <!-- Tarjeta 2 -->
        <div class="p-6 md:p-8 rounded-2xl bg-neutral-50 border border-neutral-200 hover:border-amber-300 hover:bg-white hover:shadow-md transition-all duration-300">
          <span class="text-[10px] font-mono uppercase text-neutral-600 bg-white px-2.5 py-1 rounded-full border border-neutral-200 font-bold">Ideal para mandos intermedios</span>
          <h3 class="serif-font font-bold text-xl text-amber-700 mt-6 mb-4">Líderes Internos</h3>
          <p class="text-neutral-600 text-sm leading-relaxed">Gerentes o directores operativos atrapados entre un CEO visionario pero caótico y un equipo que no responde. Necesitas herramientas de delegación real.</p>
        </div>
        <!-- Tarjeta 3 -->
        <div class="p-6 md:p-8 rounded-2xl bg-neutral-50 border border-neutral-200 hover:border-amber-300 hover:bg-white hover:shadow-md transition-all duration-300">
          <span class="text-[10px] font-mono uppercase text-neutral-600 bg-white px-2.5 py-1 rounded-full border border-neutral-200 font-bold">Ideal para consultores de PyMEs</span>
          <h3 class="serif-font font-bold text-xl text-amber-700 mt-6 mb-4">Consultores Aliados</h3>
          <p class="text-neutral-600 text-sm leading-relaxed">Profesionales que dominan la teoría, pero les cuesta dar resultados duraderos por falta de una metodología sistémica aplicable en el negocio real de sus clientes.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- 4. CALCULADOR DE CAOS OPERATIVO INTERACTIVO -->
  <section class="py-20 bg-neutral-50 border-t border-neutral-200">
    <div class="max-w-5xl mx-auto px-4">
      <div class="text-center max-w-2xl mx-auto mb-16">
        <span class="text-amber-700 text-xs font-mono uppercase tracking-widest font-bold">Herramienta Interactiva</span>
        <h2 class="serif-font font-black text-3xl md:text-5xl text-neutral-900 mt-2">
          Mide tu <span class="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 via-amber-700 to-yellow-600 font-black">Índice de Caos</span> Operativo
        </h2>
        <p class="text-neutral-600 text-sm mt-3">Calcula al instante cuántas horas semanales estás desperdiciando y tu nivel de riesgo operativo.</p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <!-- Sliders -->
        <div class="lg:col-span-7 p-6 md:p-8 rounded-2xl bg-white border border-neutral-200 flex flex-col gap-6 text-left">
          
          <div class="space-y-2">
            <div class="flex justify-between items-center text-sm font-semibold text-neutral-800">
              <span>Horas al día "apagando incendios":</span>
              <span class="text-amber-700 font-mono bg-neutral-50 px-3 py-1 rounded border border-neutral-200 font-bold"><span id="hours-display">4</span> hrs</span>
            </div>
            <input type="range" id="input-hours" min="1" max="12" value="4" class="w-full h-1.5 bg-neutral-200 rounded-lg appearance-none cursor-pointer accent-amber-500" oninput="updateCalculadora()">
          </div>

          <div class="space-y-2">
            <div class="flex justify-between items-center text-sm font-semibold text-neutral-800">
              <span>Colaboradores en tu equipo:</span>
              <span class="text-amber-700 font-mono bg-neutral-50 px-3 py-1 rounded border border-neutral-200 font-bold"><span id="team-display">3</span> personas</span>
            </div>
            <input type="range" id="input-team" min="1" max="25" value="3" class="w-full h-1.5 bg-neutral-200 rounded-lg appearance-none cursor-pointer accent-amber-500" oninput="updateCalculadora()">
          </div>

          <div class="pt-4 border-t border-neutral-200 space-y-3">
            <p class="text-xs font-mono uppercase text-neutral-500 font-bold">Marcar las que apliquen:</p>
            
            <label class="flex items-center gap-3 p-3 rounded-xl bg-neutral-50 border border-neutral-200 cursor-pointer hover:border-amber-300">
              <input type="checkbox" id="chk-processes" class="rounded accent-amber-500 w-4 h-4" onchange="updateCalculadora()">
              <span class="text-xs text-neutral-700">¿Tienes procesos críticos del negocio documentados por escrito?</span>
            </label>

            <label class="flex items-center gap-3 p-3 rounded-xl bg-neutral-50 border border-neutral-200 cursor-pointer hover:border-amber-300">
              <input type="checkbox" id="chk-delegate" class="rounded accent-amber-500 w-4 h-4" onchange="updateCalculadora()">
              <span class="text-xs text-neutral-700">¿Tu equipo toma decisiones operativas sin tener que consultarte?</span>
            </label>
          </div>
        </div>

        <!-- Dashboard de Resultados -->
        <div class="lg:col-span-5 p-6 md:p-8 rounded-2xl bg-white border border-amber-200 flex flex-col justify-between text-center relative overflow-hidden shadow-sm">
          <div class="space-y-6">
            <span class="text-[10px] font-mono uppercase text-amber-700 font-bold">Diagnóstico Instantáneo</span>
            
            <div class="w-32 h-32 rounded-full border-4 border-dashed border-neutral-200 flex flex-col items-center justify-center mx-auto bg-neutral-50">
              <span id="chaos-score" class="text-4xl font-serif font-black text-neutral-900">55%</span>
              <span class="text-[8px] uppercase font-mono text-neutral-500">Caos Operativo</span>
            </div>

            <div id="chaos-tag" class="px-3 py-1.5 rounded-full border text-xs font-mono inline-block font-semibold bg-amber-50 border-amber-200 text-amber-700">
              Alerta Media
            </div>

            <div class="p-4 bg-neutral-50 rounded-xl border border-neutral-200">
              <p class="text-[10px] font-mono uppercase text-neutral-500 font-bold">Horas recuperables por semana:</p>
              <p id="hours-saved" class="text-3xl font-serif font-black text-neutral-900 mt-1">12 hrs</p>
              <p class="text-[11px] text-neutral-500 mt-1">Suficientes para enfocarte en vender o descansar con tu familia.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 5. PREGUNTAS FRECUENTES (FAQ) -->
  <section class="py-20 bg-white border-t border-neutral-200">
    <div class="max-w-3xl mx-auto px-4">
      <div class="text-center max-w-xl mx-auto mb-16">
        <span class="text-amber-700 text-xs font-mono uppercase tracking-widest font-bold">Preguntas Frecuentes</span>
        <h2 class="serif-font font-black text-3xl md:text-5xl text-neutral-900 mt-2">Respuestas Claras</h2>
      </div>

      <div class="space-y-4 text-left">
        <!-- FAQ 1 -->
        <div class="p-5 rounded-2xl bg-neutral-50 border border-neutral-200">
          <button class="w-full text-left font-serif font-bold text-neutral-800 hover:text-amber-700 text-lg flex justify-between items-center" onclick="toggleFaq(this)">
            <span>¿Por qué cuesta solo 14€?</span>
            <span class="text-amber-600 font-mono">+</span>
          </button>
          <div class="hidden mt-3 text-neutral-600 text-sm leading-relaxed">
            Queremos que esta metodología de operación estratégica de Melissa Acosta sea 100% accesible para fundadores que realmente necesitan ordenar sus operaciones hoy mismo, sin barreras de entrada pero entregando la misma calidad de una consultoría corporativa.
          </div>
        </div>

        <!-- FAQ 2 -->
        <div class="p-5 rounded-2xl bg-neutral-50 border border-neutral-200">
          <button class="w-full text-left font-serif font-bold text-neutral-800 hover:text-amber-700 text-lg flex justify-between items-center" onclick="toggleFaq(this)">
            <span>¿Qué pasa si no puedo asistir en vivo el sábado 20 de junio?</span>
            <span class="text-amber-600 font-mono">+</span>
          </button>
          <div class="hidden mt-3 text-neutral-600 text-sm leading-relaxed">
            ¡No te preocupes! Al reservar tu cupo hoy, recibirás acceso automático a la grabación de por vida y los materiales complementarios en tu correo una vez concluido el taller en vivo.
          </div>
        </div>

        <!-- FAQ 3 -->
        <div class="p-5 rounded-2xl bg-neutral-50 border border-neutral-200">
          <button class="w-full text-left font-serif font-bold text-neutral-800 hover:text-amber-700 text-lg flex justify-between items-center" onclick="toggleFaq(this)">
            <span>¿Hay garantía de reembolso?</span>
            <span class="text-amber-600 font-mono">+</span>
          </button>
          <div class="hidden mt-3 text-neutral-600 text-sm leading-relaxed">
            Sí. Si en los primeros 30 minutos del taller sientes que es pura teoría o no es útil para tu modelo de negocio, nos envías un correo electrónico y te devolvemos el 100% de tu dinero de forma automática y sin preguntas.
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 6. FOOTER -->
  <footer class="bg-neutral-100 py-16 border-t border-neutral-200 text-left">
    <div class="max-w-6xl mx-auto px-4">
      <div class="flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <span class="serif-font font-black text-2xl text-amber-600 tracking-wider">MAS</span>
          <p class="text-xs text-neutral-500 mt-2 max-w-sm">Melissa Acosta Sota - Todos los derechos reservados. Este sitio no forma parte ni está patrocinado por Meta de ninguna manera.</p>
        </div>
        <div class="flex gap-4 text-xs font-mono text-neutral-500 font-bold">
          <a href="#" class="hover:text-amber-700">Términos</a>
          <a href="#" class="hover:text-amber-700">Privacidad</a>
          <a href="#" class="hover:text-amber-700">Garantía</a>
        </div>
      </div>
    </div>
  </footer>

</div>

<!-- SCRIPT DE COMPORTAMIENTO INTERACTIVO -->
<script>
  // CONTADOR DINÁMICO EN VIVO
  function updateCountdown() {
    const target = new Date();
    target.setHours(target.getHours() + 15);

    const interval = setInterval(() => {
      const difference = target.getTime() - new Date().getTime();
      if (difference <= 0) {
        clearInterval(interval);
        return;
      }
      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      document.getElementById('days-val').innerText = String(days).padStart(2, '0');
      document.getElementById('hours-val').innerText = String(hours).padStart(2, '0');
      document.getElementById('mins-val').innerText = String(minutes).padStart(2, '0');
      document.getElementById('secs-val').innerText = String(seconds).padStart(2, '0');
    }, 1000);
  }
  updateCountdown();

  // CALCULADORA DINÁMICA DE CAOS
  function updateCalculadora() {
    const hours = parseInt(document.getElementById('input-hours').value);
    const team = parseInt(document.getElementById('input-team').value);
    const hasProcesses = document.getElementById('chk-processes').checked;
    const delegatesWell = document.getElementById('chk-delegate').checked;

    document.getElementById('hours-display').innerText = hours;
    document.getElementById('team-display').innerText = team;

    let score = 20;
    score += (hours * 10);
    score += (team * 1.5);
    if (!hasProcesses) score += 15;
    if (!delegatesWell) score += 15;
    score = Math.min(Math.round(score), 100);

    document.getElementById('chaos-score').innerText = score + '%';

    const chaosTag = document.getElementById('chaos-tag');
    if (score > 75) {
      chaosTag.innerText = "Caos Crítico (Bombero)";
      chaosTag.className = "px-3 py-1.5 rounded-full border text-xs font-mono inline-block font-semibold bg-red-50 border-red-200 text-red-700";
    } else if (score > 45) {
      chaosTag.innerText = "Alerta Media (Inestable)";
      chaosTag.className = "px-3 py-1.5 rounded-full border text-xs font-mono inline-block font-semibold bg-amber-50 border-amber-200 text-amber-700";
    } else {
      chaosTag.innerText = "Nivel Estable (Listo)";
      chaosTag.className = "px-3 py-1.5 rounded-full border text-xs font-mono inline-block font-semibold bg-emerald-50 border-emerald-200 text-emerald-700";
    }

    const saved = Math.min(Math.round((hours * 5) * 0.5), 40);
    document.getElementById('hours-saved').innerText = saved + " hrs";
  }

  // ACORDEÓN DE PREGUNTAS FRECUENTES
  function toggleFaq(btn) {
    const div = btn.nextElementSibling;
    const sign = btn.querySelector('span:last-child');
    if (div.classList.contains('hidden')) {
      div.classList.remove('hidden');
      sign.innerText = '−';
    } else {
      div.classList.add('hidden');
      sign.innerText = '+';
    }
  }

  updateCalculadora();
</script>

{% schema %}
{
  "name": "Melissa Acosta Landing",
  "settings": [
    {
      "type": "text",
      "id": "brand_initials",
      "label": "Iniciales del Logo",
      "default": "MAS"
    },
    {
      "type": "text",
      "id": "brand_name",
      "label": "Nombre de la Marca",
      "default": "MELISSA ACOSTA"
    },
    {
      "type": "text",
      "id": "brand_tagline",
      "label": "Eslogan",
      "default": "Estrategia de Operación"
    },
    {
      "type": "text",
      "id": "hero_live_tag",
      "label": "Etiqueta en Vivo",
      "default": "SÁBADO 20 DE JUNIO EN VIVO VÍA ZOOM"
    },
    {
      "type": "text",
      "id": "cta_button_text",
      "label": "Texto Botón Cabecera",
      "default": "Reservar Cupo"
    },
    {
      "type": "text",
      "id": "cta_button_text_hero",
      "label": "Texto Botón Principal",
      "default": "ASEGURAR MI CUPO"
    },
    {
      "type": "text",
      "id": "product_price",
      "label": "Precio a Mostrar",
      "default": "14€"
    },
    {
      "type": "text",
      "id": "product_variant_id",
      "label": "ID de Variante de Producto de Shopify",
      "info": "Introduce el ID de variante numérico largo que conseguiste en los pasos anteriores.",
      "default": "1234567890"
    }
  ],
  "presets": [
    {
      "name": "Melissa Acosta Landing",
      "category": "Custom Sections"
    }
  ]
}
{% endschema %}