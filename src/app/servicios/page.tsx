import Link from "next/link";

export default function Servicios() {
  const servicios = [
    {
      id: "asesoria",
      title: "Asesoría Técnica Gratuita",
      subtitle: "Empezamos por entender su problema.",
      description: "Antes de recomendar cualquier equipo o sistema, analizamos las condiciones reales de su agua y los requerimientos específicos de su operación o proyecto. Sin costo. Sin compromiso. Solo el diagnóstico correcto para que tome la mejor decisión desde el principio.",
      icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/></svg>,
      cta: { text: "Solicitar diagnóstico técnico", link: "/contacto" }
    },
    {
      id: "dimensionamiento",
      title: "Dimensionamiento y Diseño",
      subtitle: "Calculamos la solución correcta antes de que usted invierta.",
      description: "Calculamos caudales, dureza, carga bacteriológica y todos los parámetros relevantes antes de diseñar cualquier solución. En tratamiento de agua no existen soluciones universales. Un sistema mal dimensionado consume más energía, más insumos y falla antes de tiempo. Nosotros hacemos los cálculos para que eso no ocurra.",
      icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"/></svg>
    },
    {
      id: "distribucion",
      title: "Distribución de Componentes",
      subtitle: "El catálogo más completo. Con respaldo técnico real.",
      description: "Distribuimos componentes de las marcas más reconocidas de la industria: Aquatrol, Clack, Fleck y Structural. Filtros, membranas, válvulas, tanques, sistemas de ósmosis inversa, suavizadores y más. Nuestro volumen de compra nos permite ofrecer precios competitivos que la mayoría de los distribuidores no puede igualar. Servicio a toda la República con tiempos de entrega competitivos y soporte técnico incluido.",
      icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>,
      cta: { text: "Ver equipos disponibles", link: "/productos" }
    },
    {
      id: "instalacion",
      title: "Instalación Profesional",
      subtitle: "Instalado limpio. Verificado. Garantizado.",
      description: "Cada instalación es ejecutada por técnicos especializados siguiendo los estándares de la industria. Documentamos cada proyecto y verificamos el funcionamiento del sistema antes de la entrega. Nuestra garantía no es una promesa en papel. Es el resultado de hacer cada instalación como si fuera la única.",
      icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
    },
    {
      id: "mantenimiento",
      title: "Mantenimiento Preventivo",
      subtitle: "Su inversión protegida a largo plazo.",
      description: "Un sistema bien mantenido opera con mayor eficiencia, consume menos insumos y dura significativamente más. Ofrecemos programas de mantenimiento preventivo con visitas periódicas, revisión de parámetros y reemplazo de consumibles. Varios de nuestros clientes llevan años bajo este esquema. Sus equipos y su operación lo demuestran.",
      icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/></svg>,
      cta: { text: "Solicitar plan de mantenimiento", link: "/contacto" }
    }
  ];

  return (
    <main className="min-h-screen pt-[56px] pb-24 overflow-x-hidden bg-white text-slate-900">
      
      {/* Hero Section */}
      <section className="relative px-6 md:px-12 max-w-[1400px] mx-auto mb-20">
        <div className="absolute top-0 right-0 w-1/3 h-[300px] bg-[#0ea5e9] opacity-5 blur-[150px] pointer-events-none" />
        <div className="relative z-10 max-w-4xl text-center mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold leading-[1.1] tracking-tight mb-6 text-slate-900">
            Desde el diagnóstico hasta el mantenimiento:<br/><span className="text-gradient">resolvemos todo su sistema de agua.</span>
          </h1>
          <p className="text-xl text-slate-600">
            Desde el análisis inicial hasta el mantenimiento a largo plazo. Todo bajo un mismo equipo de expertos en tratamiento de agua.
          </p>
        </div>
      </section>

      {/* Services List */}
      <section className="px-6 md:px-12 max-w-[1400px] mx-auto">
        <div className="flex flex-col gap-8 md:gap-12">
          {servicios.map((srv, idx) => (
            <div key={srv.id} className="group flex flex-col md:flex-row gap-8 items-start p-8 md:p-12 rounded-3xl bg-slate-50 border border-slate-200 hover:border-[#0ea5e9]/50 hover:shadow-lg transition-all shadow-sm">
              
              {/* Number/Icon Block */}
              <div className="shrink-0 w-16 h-16 md:w-24 md:h-24 rounded-2xl bg-white border border-slate-200 flex items-center justify-center text-[#0ea5e9] group-hover:scale-110 group-hover:bg-[#0ea5e9]/10 transition-all duration-500 shadow-sm">
                 {srv.icon}
              </div>

              {/* Content */}
              <div className="flex-grow">
                <h2 className="text-3xl font-bold text-slate-900 mb-2">{srv.title}</h2>
                <h3 className="text-lg font-bold text-[#0891b2] mb-6">{srv.subtitle}</h3>
                <p className="text-slate-600 text-lg leading-relaxed mb-8 max-w-4xl">
                  {srv.description}
                </p>
                {srv.cta && (
                  <Link href={srv.cta.link} className="inline-flex items-center gap-2 text-[#0ea5e9] font-bold hover:text-[#0284c7] transition-colors border-b border-transparent hover:border-[#0284c7] pb-1">
                    {srv.cta.text} <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

    </main>
  );
}
