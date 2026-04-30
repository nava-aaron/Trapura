import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-900 overflow-x-hidden">
      
      {/* ============================================================
          HERO — Full-bleed image, copy on top, progressive unblur
      ============================================================ */}
      <section className="relative w-full min-h-[90vh] flex items-center overflow-hidden pt-[52px] md:pt-[56px]">
        {/* Background image — full bleed */}
        <Image
          src="/hero-water-filter.avif"
          alt="Instalación de sistema de filtración de agua"
          fill
          className="object-cover object-center"
          priority
        />

        {/* Progressive blur mask:
            – maximally blurred near the LEFT (where the headline is)
            – gradually sharpens toward the RIGHT edge
            We achieve this with two layers:
            1. A full blurred copy of the image (via backdrop-filter on a div)
            2. A radial mask that fades the blur away from the text area */}

        {/* Dark overlay for legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 via-slate-900/50 to-slate-900/10 z-10" />

        {/* Blur layer — covers left half, fades out to the right */}
        <div
          className="absolute inset-0 z-20 hero-blur-mask"
          style={{ backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)" }}
        />

        {/* Copy — sits on top of everything */}
        <div className="relative z-30 w-full max-w-[1400px] mx-auto px-6 md:px-12 py-20">
          <div className="max-w-2xl flex flex-col items-start">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-semibold text-white/80 mb-5 tracking-wide uppercase backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-[#06b6d4]"></span>
              Más de 30 años resolviendo problemas de agua
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.1] tracking-tight mb-5 text-white drop-shadow-lg">
              Instale el sistema de filtración correcto{" "}
              <span className="text-[#38bdf8]">desde la primera vez.</span>
            </h1>

            <p className="text-base md:text-lg text-white/80 max-w-lg mb-7 leading-relaxed">
              Diagnóstico, equipos e instalación profesional para hogares, comercios e industrias que no pueden darse el lujo de equivocarse.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <Link href="/contacto" className="px-7 py-3 rounded-full bg-[#0ea5e9] hover:bg-[#0284c7] text-white font-bold text-sm text-center transition-all shadow-[0_4px_24px_rgba(14,165,233,0.4)]">
                Solicitar diagnóstico técnico
              </Link>
              <Link href="/contacto" className="px-7 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold text-sm text-center transition-all border border-white/30 backdrop-blur-sm">
                Hablar con un especialista
              </Link>
            </div>

            <div className="mt-6 flex items-center gap-3 text-xs text-white/60 font-medium">
              <svg className="w-4 h-4 text-[#38bdf8]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
              <span>Respuesta técnica en menos de 24 horas</span>
            </div>
            <p className="text-xs text-white/40 mt-2">Sin sobreventa. Sin soluciones genéricas. Solo la recomendación correcta para su agua.</p>
          </div>
        </div>
      </section>

      {/* Trust Logos — directly below hero, part of the "above the fold" experience */}
      <section className="py-5 border-y border-slate-200 bg-slate-50">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <p className="text-center text-xs font-semibold text-slate-400 uppercase tracking-widest mb-4">Empresas y familias que confían en Trapura</p>
          <div className="flex flex-wrap justify-center items-center gap-6 md:gap-12 opacity-50 hover:opacity-80 transition-all duration-500">
            <Image src="/client-logos/hospital_star_medica_logo.png" alt="Star Médica" width={110} height={32} className="object-contain brightness-0" />
            <Image src="/client-logos/christus_muguerza_logo.png" alt="Christus Muguerza" width={130} height={36} className="object-contain brightness-0" />
            <Image src="/client-logos/alsuper_logo.png" alt="Alsuper" width={90} height={28} className="object-contain brightness-0" />
            <Image src="/client-logos/hielo_iceberg_logo.png" alt="Hielo Iceberg" width={80} height={28} className="object-contain brightness-0" />
            <Image src="/client-logos/american_industries_logo.png" alt="American Industries" width={120} height={36} className="object-contain brightness-0" />
            <Image src="/client-logos/baxter_logo.png" alt="Baxter" width={80} height={28} className="object-contain brightness-0" />
          </div>
        </div>
      </section>


      {/* Pathways / Routing Section */}
      <section className="relative z-20 py-24 px-6 md:px-12 bg-slate-50 border-t border-slate-100">
        <div className="max-w-[1400px] mx-auto">
          <div className="mb-16 md:text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-900">Encuentre la solución exacta para su tipo de agua.</h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">Seleccione su tipo de proyecto y le mostramos los sistemas, equipos y soporte adecuados para su caso.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Industrial Card */}
            <Link href="/productos?category=industrial" className="group glass-panel p-10 rounded-3xl border border-slate-200 hover:border-[#0ea5e9] hover:shadow-lg transition-all duration-300 bg-white">
              <div className="w-14 h-14 rounded-2xl bg-[#0ea5e9]/10 text-[#0ea5e9] flex items-center justify-center mb-8 border border-[#0ea5e9]/20 group-hover:scale-110 transition-transform">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>
              </div>
              <h3 className="text-2xl font-bold mb-3 text-slate-900">Industrial y Comercial</h3>
              <p className="text-slate-600 mb-6">Sistemas para procesos críticos, continuidad operativa y especificaciones técnicas exigentes.</p>
              <span className="text-[#0ea5e9] font-bold flex items-center gap-2 group-hover:translate-x-2 transition-transform">
                Ver soluciones industriales <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
              </span>
            </Link>

            {/* Residential Card */}
            <Link href="/productos?category=residencial" className="group glass-panel p-10 rounded-3xl border border-slate-200 hover:border-[#06b6d4] hover:shadow-lg transition-all duration-300 bg-white">
              <div className="w-14 h-14 rounded-2xl bg-[#06b6d4]/10 text-[#0891b2] flex items-center justify-center mb-8 border border-[#06b6d4]/20 group-hover:scale-110 transition-transform">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>
              </div>
              <h3 className="text-2xl font-bold mb-3 text-slate-900">Residencial</h3>
              <p className="text-slate-600 mb-6">Suavizadores, filtros y ósmosis inversa para proteger su hogar, su salud y sus equipos.</p>
              <span className="text-[#0891b2] font-bold flex items-center gap-2 group-hover:translate-x-2 transition-transform">
                Ver soluciones residenciales <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="py-12 border-y border-slate-200 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-slate-200">
            <div className="px-4">
              <h4 className="text-3xl font-bold text-slate-900 mb-2">30+</h4>
              <p className="text-sm text-slate-500">Años de experiencia técnica</p>
            </div>
            <div className="px-4">
              <h4 className="text-3xl font-bold text-slate-900 mb-2">100%</h4>
              <p className="text-sm text-slate-500">Cobertura nacional para venta e instalación</p>
            </div>
            <div className="px-4">
              <h4 className="text-3xl font-bold text-slate-900 mb-2">Top</h4>
              <p className="text-sm text-slate-500">Clientes industriales líderes en sectores críticos</p>
            </div>
            <div className="px-4">
              <h4 className="text-3xl font-bold text-slate-900 mb-2">&lt; 24h</h4>
              <p className="text-sm text-slate-500">Tiempo de respuesta</p>
            </div>
          </div>
        </div>
      </section>

      {/* Por qué TRAPURA */}
      <section className="py-24 px-6 md:px-12 relative overflow-hidden bg-slate-50">
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/3 h-1/2 bg-[#0ea5e9] opacity-5 blur-[150px] pointer-events-none" />
        
        <div className="max-w-[1400px] mx-auto relative z-10">
          <div className="max-w-3xl mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-slate-900">Un mal sistema cuesta más de lo que parece. Nosotros evitamos eso.</h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              Muchos problemas de tratamiento de agua no vienen del equipo. Vienen de un mal diagnóstico, un mal dimensionamiento o una mala instalación. En Trapura analizamos primero para recomendar después.
            </p>
            <p className="text-[#0891b2] font-bold mt-6 text-lg">
              Más de 30 años de ingeniería, instalación precisa y seguimiento técnico.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white border border-slate-200 p-8 rounded-3xl hover:border-[#0ea5e9]/50 hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-[#0891b2] mb-6">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"/></svg>
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-900">Diagnóstico antes de vender</h3>
              <p className="text-slate-600 text-sm leading-relaxed">Analizamos las condiciones reales de su agua antes de recomendar cualquier sistema.</p>
            </div>
            <div className="bg-white border border-slate-200 p-8 rounded-3xl hover:border-[#0ea5e9]/50 hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-[#0891b2] mb-6">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-900">Ingeniería que sí corresponde a su caso</h3>
              <p className="text-slate-600 text-sm leading-relaxed">Calculamos capacidad, dureza, consumo y variables operativas para evitar errores costosos.</p>
            </div>
            <div className="bg-white border border-slate-200 p-8 rounded-3xl hover:border-[#0ea5e9]/50 hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-[#0891b2] mb-6">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"/></svg>
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-900">Instalación limpia y verificada</h3>
              <p className="text-slate-600 text-sm leading-relaxed">Entregamos sistemas probados, documentados y listos para operar correctamente.</p>
            </div>
            <div className="bg-white border border-slate-200 p-8 rounded-3xl hover:border-[#0ea5e9]/50 hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-[#0891b2] mb-6">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-900">Soporte que continúa después de la entrega</h3>
              <p className="text-slate-600 text-sm leading-relaxed">Damos seguimiento técnico para que su sistema siga funcionando como debe.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 md:px-12 bg-white border-y border-slate-200 relative">
        <div className="max-w-[1400px] mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-900">Resultados que se notan en la operación y en la calidad del agua.</h2>
            <p className="text-slate-600 text-lg">Clientes residenciales, comerciales e industriales confían en Trapura para resolver el problema completo, no solo vender equipos.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200 shadow-sm">
              <div className="flex text-[#0ea5e9] mb-4">
                {[...Array(5)].map((_, i) => <svg key={i} className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>)}
              </div>
              <p className="text-slate-700 italic mb-6">"El soporte técnico de Trapura nos ha permitido mantener nuestra operación industrial sin interrupciones. Un equipo verdaderamente profesional."</p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 font-bold">CI</div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Cliente Industrial</h4>
                  <p className="text-xs text-slate-500">Sector Manufactura</p>
                </div>
              </div>
            </div>
            
            <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200 shadow-sm">
               <div className="flex text-[#0ea5e9] mb-4">
                {[...Array(5)].map((_, i) => <svg key={i} className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>)}
              </div>
              <p className="text-slate-700 italic mb-6">"La instalación del sistema de ósmosis inversa fue impecable. Muy detallados en su explicación y un servicio post-venta excelente."</p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 font-bold">IT</div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Instalador Técnico</h4>
                  <p className="text-xs text-slate-500">Contratista</p>
                </div>
              </div>
            </div>

             <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200 shadow-sm">
               <div className="flex text-[#0ea5e9] mb-4">
                {[...Array(5)].map((_, i) => <svg key={i} className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>)}
              </div>
              <p className="text-slate-700 italic mb-6">"Desde el primer día el agua en casa cambió por completo. Me explicaron exactamente qué suavizador necesitaba sin venderme de más."</p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 font-bold">CR</div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Cliente Residencial</h4>
                  <p className="text-xs text-slate-500">Propietario</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="py-24 px-6 md:px-12 bg-slate-50">
        <div className="max-w-[1400px] mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center text-slate-900">Equipos y componentes para resolver problemas reales de agua.</h2>
          <p className="text-slate-600 text-lg mb-12 text-center max-w-2xl mx-auto">Desde suavizadores residenciales hasta membranas y componentes para procesos industriales.</p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {['Filtros y Cartuchos', 'Membranas', 'Válvulas', 'Tanques', 'Sistemas de Ósmosis', 'Suavizadores'].map((cat) => (
              <Link href="/productos" key={cat} className="group relative h-48 rounded-2xl overflow-hidden border border-slate-200 hover:border-[#0ea5e9]/50 transition-colors bg-white shadow-sm hover:shadow-md">
                <div className="absolute inset-0 bg-gradient-to-tr from-[#f0fdfa] to-white opacity-50" />
                <div className="absolute inset-0 z-20 p-6 flex flex-col justify-end">
                  <h3 className="text-lg md:text-xl font-bold text-slate-900 mb-1">{cat}</h3>
                  <span className="text-sm text-[#0ea5e9] font-bold flex items-center gap-2 opacity-0 -translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all">Ver categoría <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-32 px-6 md:px-12 text-center relative overflow-hidden bg-[#06b6d4]">
         <div className="relative z-10 max-w-3xl mx-auto">
           <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">Obtenga una recomendación técnica<br/>antes de invertir.</h2>
           <p className="text-xl text-cyan-100 mb-10 font-medium">Le ayudamos a identificar el sistema correcto para su hogar, comercio o proceso sin sobredimensionar ni improvisar.</p>
           <Link href="/contacto" className="inline-block px-10 py-5 rounded-full bg-white text-[#083344] font-bold text-lg transition-all hover:scale-105 shadow-xl">
              Quiero mi diagnóstico técnico
           </Link>
           <p className="text-sm text-cyan-100 mt-6 font-medium">Respuesta en menos de 24 horas.</p>
         </div>
      </section>

    </main>
  );
}
