"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";

// TRAPURA PRODUCT CATALOG
const MARKUP = 0.30;

interface Product {
  id: string;
  type: "industrial" | "residencial";
  category: string;
  brand: string;
  name: string;
  description: string;
  basePrice: number;
  imageUrl: string;
  features: string[];
}

const PRODUCTS: Product[] = [
  // ── INDUSTRIAL ──────────────────────────────────────────────────────────────
  {
    id: "ind-1",
    type: "industrial",
    category: "Filtros para Sedimentos",
    brand: "Hydronix™",
    name: "Serie SDC – Filtros para Sedimento",
    description: "Cartuchos de sedimento de cuerda y bloque para aplicaciones industriales. Retienen partículas de 1–75 micrones.",
    basePrice: 85,
    imageUrl: "https://watertec.com.mx/images/pgbanners/sediment.jpg",
    features: ["Retención 1–75 micrones", "Compatible con portafiltros estándar", "Cuerda y bloque disponibles"],
  },
  {
    id: "ind-2",
    type: "industrial",
    category: "Filtros para Sedimentos",
    brand: "GE Power & Water™",
    name: "Serie HYTREX – Filtros para Sedimento",
    description: "Filtros de profundidad para agua industrial con alta eficiencia de retención y baja caída de presión.",
    basePrice: 110,
    imageUrl: "https://watertec.com.mx/images/pgbanners/sediment.jpg",
    features: ["Alta eficiencia de retención", "Baja caída de presión", "Aplicación industrial"],
  },
  {
    id: "ind-3",
    type: "industrial",
    category: "Filtros Carbón en Bloque",
    brand: "Hydronix™",
    name: "Filtros Carbón en Bloque CBC",
    description: "Eliminan cloro, sabores y olores. Ideales como pre-tratamiento en sistemas de ósmosis inversa comercial.",
    basePrice: 120,
    imageUrl: "https://watertec.com.mx/images/pgbanners/carbon.jpg",
    features: ["Eliminación de cloro", "Pre-tratamiento OI", "Disponibles en 5, 10 y 20 micrones"],
  },
  {
    id: "ind-4",
    type: "industrial",
    category: "Filtros Carbón en Bloque",
    brand: "GAC",
    name: "Filtros GAC – Carbón Granular Activado",
    description: "Mejoran gusto y olor del agua. Alta capacidad de adsorción para aplicaciones de proceso.",
    basePrice: 95,
    imageUrl: "https://watertec.com.mx/images/pgbanners/udf-gac.jpg",
    features: ["Alta adsorción", "Uso en proceso industrial", "Cartuchos y bolsas disponibles"],
  },
  {
    id: "ind-5",
    type: "industrial",
    category: "Portafiltros",
    brand: "Pentek™ / Hydronix™",
    name: "Portafiltros Estándar y Comercial",
    description: "Carcasas de plástico y acero inoxidable para cartuchos de 10\" y 20\". Conexiones 1/4\" hasta 1\".",
    basePrice: 250,
    imageUrl: "https://watertec.com.mx/images/pgbanners/cat_portafiltros.jpg",
    features: ["Plástico y acero inox", "Cartuchos 10\" y 20\"", "Diversas conexiones disponibles"],
  },
  {
    id: "ind-6",
    type: "industrial",
    category: "Portafiltros",
    brand: "Pentek™",
    name: "Portafiltros Multicartucho Acero Inox",
    description: "Sistemas de múltiples cartuchos para caudales industriales altos. Sanitarios y de alta presión.",
    basePrice: 1800,
    imageUrl: "https://watertec.com.mx/images/pgbanners/cat_portafiltros.jpg",
    features: ["Acero inoxidable 304/316", "Alta presión", "Caudal industrial"],
  },
  {
    id: "ind-7",
    type: "industrial",
    category: "Filtros Plisados de Poliéster",
    brand: "Hydronix™",
    name: "Cartuchos Plisados de Poliéster",
    description: "Mayor área superficial que los filtros de cuerda. Reutilizables y lavables. 0.5 a 100 micrones.",
    basePrice: 140,
    imageUrl: "https://watertec.com.mx/images/pgbanners/plisados.jpg",
    features: ["Reutilizables", "Mayor área de filtración", "0.5 – 100 micrones"],
  },
  {
    id: "ind-8",
    type: "industrial",
    category: "Sistemas Ultravioleta",
    brand: "Viqua™ / Sterilight™",
    name: "Sistemas UV Comerciales e Industriales",
    description: "Desinfección por luz ultravioleta sin químicos. Flujo desde 6 hasta 260+ GPM para procesos industriales.",
    basePrice: 3500,
    imageUrl: "https://watertec.com.mx/images/pgbanners/cat_psuv.jpg",
    features: ["Sin químicos", "Hasta 260+ GPM", "NSF/ANSI 55 Clase A"],
  },
  {
    id: "ind-9",
    type: "industrial",
    category: "Filtros en Línea",
    brand: "Omnipure™",
    name: "Filtros en Línea Tipo Quick Connect",
    description: "Conexión rápida para purificadores de agua y dispensadores de bebida. Carbón bloque y GAC.",
    basePrice: 180,
    imageUrl: "https://watertec.com.mx/images/pgbanners/inline.jpg",
    features: ["Quick connect 1/4\"", "Carbón bloque / GAC", "Aplicación comercial y dispensadores"],
  },
  {
    id: "ind-10",
    type: "industrial",
    category: "Membranas",
    brand: "Dow Filmtec™",
    name: "Membranas de Ósmosis Inversa Comercial/Industrial",
    description: "Membranas de 4\"×40\" y 8\"×40\" para plantas de agua purificada a gran escala.",
    basePrice: 2200,
    imageUrl: "https://watertec.com.mx/images/pgbanners/cat_membranas.jpg",
    features: ["4\"×40\" y 8\"×40\"", "Rechazo de sales 98%+", "Aplicación industrial"],
  },

  // ── RESIDENCIAL ─────────────────────────────────────────────────────────────
  {
    id: "res-1",
    type: "residencial",
    category: "Suavizadores para Hogar",
    brand: "Aquatrol™",
    name: "Suavizador AQT-56ST (Manual)",
    description: "Suavizador de intercambio iónico para residencias. Elimina dureza del agua, manchas y sarro.",
    basePrice: 980,
    imageUrl: "https://watertec.com.mx/images/pgbanners/cat_portafiltros.jpg",
    features: ["Elimina dureza y sarro", "Control manual o digital", "Ideal para familia de 4–6 personas"],
  },
  {
    id: "res-2",
    type: "residencial",
    category: "Suavizadores para Hogar",
    brand: "Aquatrol™",
    name: "Suavizador Digital AQT-275S-NX",
    description: "Suavizador digital de alta eficiencia. Regeneración por demanda, ahorra sal y agua.",
    basePrice: 1400,
    imageUrl: "https://watertec.com.mx/images/pgbanners/cat_portafiltros.jpg",
    features: ["Control digital NXT2", "Regeneración por demanda", "Ahorro de sal y agua"],
  },
  {
    id: "res-3",
    type: "residencial",
    category: "Filtros de Agua Potable",
    brand: "Hydronix™",
    name: "Filtros para Sedimento Residenciales",
    description: "Filtros de 10\" para uso doméstico. Retienen sedimentos, óxido y partículas del agua de la red.",
    basePrice: 65,
    imageUrl: "https://watertec.com.mx/images/pgbanners/sediment.jpg",
    features: ["Uso doméstico", "Cartucho 10\"", "5–50 micrones disponibles"],
  },
  {
    id: "res-4",
    type: "residencial",
    category: "Sistemas de Ósmosis Inversa",
    brand: "HydroGuard™",
    name: "Sistema de Ósmosis Inversa 5 Etapas Bajo Tarja",
    description: "Purificador de agua bajo tarja. Elimina cloro, bacterias, metales pesados y TDS. 100 GPD.",
    basePrice: 3200,
    imageUrl: "https://watertec.com.mx/images/pgbanners/cat_membranas.jpg",
    features: ["5 etapas de filtración", "100 GPD de producción", "Elimina metales y bacterias"],
  },
  {
    id: "res-5",
    type: "residencial",
    category: "Sistemas de Ósmosis Inversa",
    brand: "HydroGuard™",
    name: "Sistema Purificador Sobre Tarja",
    description: "Sistema compacto instalado sobre la tarja. Sin perforaciones. Ideal para arrendatarios.",
    basePrice: 1800,
    imageUrl: "https://watertec.com.mx/images/pgbanners/cat_membranas.jpg",
    features: ["Sin instalación permanente", "3 etapas de filtración", "Ideal para rentas"],
  },
  {
    id: "res-6",
    type: "residencial",
    category: "Filtros de Agua Potable",
    brand: "Viqua™",
    name: "Sistema UV Residencial – Desinfección Sin Cloro",
    description: "Esteriliza el agua de tu hogar con luz UV. 100% libre de químicos. Flujo hasta 12 GPM.",
    basePrice: 2100,
    imageUrl: "https://watertec.com.mx/images/pgbanners/cat_psuv.jpg",
    features: ["Sin cloro ni químicos", "Hasta 12 GPM", "Protección total bacterias/virus"],
  },
];

// Unique categories per tab
const getCategories = (type: "industrial" | "residencial") =>
  Array.from(new Set(PRODUCTS.filter((p) => p.type === type).map((p) => p.category)));

export default function Productos() {
  const [activeTab, setActiveTab] = useState<"industrial" | "residencial">("industrial");
  const [activeCategory, setActiveCategory] = useState<string | "all">("all");
  const [addedId, setAddedId] = useState<string | null>(null);
  const { addToCart } = useCart();

  const formatPrice = (base: number) =>
    new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN" }).format(base * (1 + MARKUP));

  const handleAddToCart = (p: Product) => {
    addToCart({ id: p.id, name: p.name, brand: p.brand, price: p.basePrice * (1 + MARKUP), imageUrl: p.imageUrl });
    setAddedId(p.id);
    setTimeout(() => setAddedId(null), 1500);
  };

  const handleTabChange = (tab: "industrial" | "residencial") => {
    setActiveTab(tab);
    setActiveCategory("all");
  };

  const categories = getCategories(activeTab);
  const visibleProducts = PRODUCTS.filter(
    (p) => p.type === activeTab && (activeCategory === "all" || p.category === activeCategory)
  );

  return (
    <main className="min-h-screen pt-[56px] pb-24 overflow-x-hidden bg-white text-slate-900">

      {/* Hero */}
      <section className="relative px-6 md:px-12 max-w-[1400px] mx-auto mb-10 text-center pt-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1/2 h-[300px] bg-[#0ea5e9] opacity-5 blur-[150px] pointer-events-none" />
        <div className="relative z-10 max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold leading-[1.1] tracking-tight mb-4 text-slate-900">
            Equipos, sistemas y refacciones<br /><span className="text-gradient">para resolver su problema de agua.</span>
          </h1>
          <p className="text-lg text-slate-600 mb-2">
            Componentes confiables, marcas reconocidas y respaldo técnico para elegir correctamente.
          </p>
        </div>
      </section>

      {/* Tab Switch: Industrial / Residencial */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 mb-8">
        <div className="inline-flex bg-slate-100 rounded-2xl p-1 gap-1">
          {(["industrial", "residencial"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => handleTabChange(tab)}
              className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all capitalize ${
                activeTab === tab
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              {tab === "industrial" ? "⚙️  Industrial" : "🏠  Residencial"}
            </button>
          ))}
        </div>
      </div>

      {/* Category Filters */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 mb-10">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setActiveCategory("all")}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition-all ${
              activeCategory === "all"
                ? "bg-[#0ea5e9] text-white border-[#0ea5e9]"
                : "bg-white text-slate-600 border-slate-200 hover:border-[#0ea5e9] hover:text-[#0ea5e9]"
            }`}
          >
            Todos
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                activeCategory === cat
                  ? "bg-[#0ea5e9] text-white border-[#0ea5e9]"
                  : "bg-white text-slate-600 border-slate-200 hover:border-[#0ea5e9] hover:text-[#0ea5e9]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Product Grid */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {visibleProducts.map((product) => (
            <div
              key={product.id}
              className="group flex flex-col bg-white border border-slate-200 rounded-2xl overflow-hidden hover:border-[#0ea5e9]/40 hover:shadow-lg transition-all duration-300"
            >
              {/* Product Image */}
              <div className="relative h-44 bg-slate-50 overflow-hidden">
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Content */}
              <div className="flex flex-col flex-grow p-5 gap-3">
                <div>
                  <p className="text-[10px] font-bold text-[#0ea5e9] uppercase tracking-widest mb-1">{product.category}</p>
                  <p className="text-xs font-semibold text-slate-400 mb-1">{product.brand}</p>
                  <h3 className="font-bold text-slate-900 text-sm leading-snug">{product.name}</h3>
                  <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">{product.description}</p>
                </div>

                {/* Features */}
                {product.features.length > 0 && (
                  <ul className="space-y-1">
                    {product.features.map((f) => (
                      <li key={f} className="flex items-start gap-1.5 text-xs text-slate-500">
                        <svg className="w-3.5 h-3.5 text-[#0ea5e9] mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/>
                        </svg>
                        {f}
                      </li>
                    ))}
                  </ul>
                )}

                {/* Price */}
                <div className="mt-auto pt-3 border-t border-slate-100">
                  <p className="text-xs text-slate-400 mb-0.5">Precio orientativo</p>
                  <p className="text-lg font-bold text-slate-900">{formatPrice(product.basePrice)}</p>
                  <p className="text-[10px] text-slate-400">MXN · IVA no incluido</p>
                </div>

                {/* CTAs */}
                <div className="flex gap-2">
                  <button
                    onClick={() => handleAddToCart(product)}
                    className={`flex-grow py-2.5 rounded-xl text-xs font-bold transition-all ${
                      addedId === product.id
                        ? "bg-green-500 text-white"
                        : "bg-[#0ea5e9]/10 text-[#0ea5e9] hover:bg-[#0ea5e9] hover:text-white"
                    }`}
                  >
                    {addedId === product.id ? "✓ Añadido" : "Agregar al Carrito"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty state */}
        {visibleProducts.length === 0 && (
          <div className="text-center py-20 text-slate-400">
            <p className="text-lg font-medium">No hay productos en esta categoría aún.</p>
          </div>
        )}
      </div>

      {/* Trust Banner */}
      <section className="mt-20 py-8 border-y border-slate-200 bg-slate-50">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <p className="text-center text-xs font-semibold text-slate-400 uppercase tracking-widest mb-4">Equipos avalados por la confianza de</p>
          <div className="flex flex-wrap justify-center items-center gap-6 md:gap-12 opacity-50 hover:opacity-80 transition-all duration-500">
            <img src="/client-logos/hospital_star_medica_logo.png" alt="Star Médica" className="h-8 object-contain brightness-0" />
            <img src="/client-logos/christus_muguerza_logo.png" alt="Christus Muguerza" className="h-9 object-contain brightness-0" />
            <img src="/client-logos/alsuper_logo.png" alt="Alsuper" className="h-7 object-contain brightness-0" />
            <img src="/client-logos/hielo_iceberg_logo.png" alt="Hielo Iceberg" className="h-7 object-contain brightness-0" />
            <img src="/client-logos/american_industries_logo.png" alt="American Industries" className="h-9 object-contain brightness-0" />
            <img src="/client-logos/baxter_logo.png" alt="Baxter" className="h-7 object-contain brightness-0" />
          </div>
        </div>
      </section>
    </main>
  );
}
