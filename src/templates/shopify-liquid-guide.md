# Guía de Integración con Shopify (Sección Personalizada)

Para llevar esta Landing Page a un tema tradicional de Shopify, puedes crear una **Sección de Liquid** para que los textos, el precio y los enlaces sean editables desde el Administrador de Shopify.

---

## 1. Crea una sección en tu tema de Shopify
1. Ve al administrador de Shopify > **Tienda online** > **Temas** > **Acciones** > **Editar código**.
2. En la carpeta **Sections**, haz clic en *Añadir una nueva sección* y nómbrala `melissa-acosta-landing.liquid`.
3. Borra el código por defecto y pega el siguiente código:

```liquid
{% comment %}
  Melissa Acosta Landing Page Section for Shopify
  Inspirada en vilma.ai - Estilo Oscuro y Dorado Premium
{% endcomment %}

<style>
  /* Importamos Tailwind CSS temporalmente si tu tema no lo incluye */
  @import url('https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css');
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=Plus+Jakarta+Sans:wght@400;500;700;800&display=swap');

  .shopify-melissa-landing {
    font-family: 'Plus Jakarta Sans', sans-serif;
    background-color: #0a0a0a;
    color: #f5f5f5;
  }
  .serif-font {
    font-family: 'Playfair Display', serif;
  }
</style>

<div class="shopify-melissa-landing min-h-screen selection:bg-amber-500/30 selection:text-amber-200 overflow-x-hidden">
  
  <!-- HEADER -->
  <header class="sticky top-0 z-40 backdrop-blur-md bg-black/60 border-b border-yellow-600/20 py-4">
    <div class="max-w-6xl mx-auto px-4 flex items-center justify-between">
      <div class="flex items-center gap-3">
        <div class="relative flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-tr from-yellow-600 to-yellow-300 p-[1px]">
          <div class="w-full h-full bg-neutral-950 rounded-full flex items-center justify-center">
            <span class="serif-font font-black text-yellow-500 text-lg tracking-widest">{{ section.settings.brand_initials }}</span>
          </div>
        </div>
        <div>
          <h1 class="serif-font font-bold text-neutral-100 text-sm md:text-base tracking-wide leading-none">
            {{ section.settings.brand_name }}
          </h1>
          <p class="text-[10px] text-yellow-500 font-mono uppercase tracking-widest mt-1">
            {{ section.settings.brand_tagline }}
          </p>
        </div>
      </div>

      <button onclick="openShopifyCheckout()" class="px-5 py-2 rounded-xl bg-gradient-to-r from-yellow-600 to-yellow-500 text-neutral-950 text-xs md:text-sm font-semibold tracking-wide hover:shadow-lg transition-all duration-300">
        {{ section.settings.cta_button_text }}
      </button>
    </div>
  </header>

  <!-- HERO SECTION -->
  <section class="py-16 md:py-24 text-center relative z-10 max-w-4xl mx-auto px-4">
    <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-yellow-500/5 border border-yellow-500/25 text-xs text-yellow-300 font-mono uppercase tracking-wider mb-6 animate-pulse">
      <span class="w-2 h-2 rounded-full bg-red-500"></span>
      <span>{{ section.settings.hero_live_tag }}</span>
    </div>

    <h1 class="serif-font font-black text-4xl md:text-6xl text-white tracking-tight leading-tight mb-6">
      {{ section.settings.hero_title }}
    </h1>

    <div class="p-6 md:p-8 rounded-2xl bg-neutral-900 border border-yellow-500/15 max-w-2xl mx-auto mb-12 shadow-xl">
      <p class="text-neutral-200 text-sm md:text-base leading-relaxed italic serif-font">
        "{{ section.settings.hero_description }}"
      </p>
    </div>

    <!-- BOTÓN DE PAGO ADAPTADO AL CARRO DE SHOPIFY -->
    <div class="space-y-4 max-w-xl mx-auto">
      <a href="/cart/add?id={{ section.settings.product_variant_id }}&quantity=1" class="block w-full py-4 rounded-2xl bg-gradient-to-r from-yellow-600 to-yellow-500 text-neutral-950 text-base md:text-lg font-black tracking-wider transition-all duration-300 hover:scale-102 text-center">
        {{ section.settings.cta_button_text_hero }} - {{ section.settings.product_price }}
      </a>
    </div>
  </section>
</div>

<!-- LÓGICA DE AGREGAR AL CARRITO / REDIRECCIÓN DIRECTA A PAGO -->
<script>
  function openShopifyCheckout() {
    // Redirige al usuario directamente al checkout con el producto variante configurado
    window.location.href = "/cart/{{ section.settings.product_variant_id }}:1";
  }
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
      "type": "textarea",
      "id": "hero_title",
      "label": "Título Principal",
      "default": "Elimina el caos empresarial de tu PyME en 8 semanas sin frenar tu crecimiento."
    },
    {
      "type": "textarea",
      "id": "hero_description",
      "label": "Descripción Destacada",
      "default": "Un taller en vivo de 2 horas, 100% práctico y basado en casos de estudio reales para estructurar un equipo autónomo."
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
      "info": "El ID numérico del producto creado en Shopify para procesar la compra automáticamente.",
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
```

---

## 2. Configura tu producto de Taller en Shopify
1. Crea un producto en tu panel de Shopify llamado **"Taller Operativo en Vivo - Melissa Acosta"** con valor de `14€`.
2. Copia el **ID de Variante** de ese producto.
3. Agrégalo al campo **ID de Variante de Producto de Shopify** en el editor de temas de tu tienda y ¡listo! Los clics redirigirán directo al checkout seguro de tu tienda Shopify.