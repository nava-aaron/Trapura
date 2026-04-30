import Link from "next/link";

export default function QuienesSomos() {
  return (
    <main className="min-h-screen pt-[56px] pb-24 overflow-x-hidden bg-white text-slate-900">
      
      {/* Hero Section */}
      <section className="relative px-6 md:px-12 max-w-[1400px] mx-auto mb-20 md:mb-32">
        <div className="absolute top-0 left-0 w-1/3 h-[300px] bg-[#0ea5e9] opacity-5 blur-[150px] pointer-events-none" />
        <div className="relative z-10 max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-50 border border-slate-200 text-xs font-bold text-[#0ea5e9] mb-6 tracking-wide uppercase shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[#0ea5e9]"></span>
            Nuestra Historia
          </div>
          <h1 className="text-5xl md:text-7xl font-bold leading-[1.1] tracking-tight mb-8 text-slate-900">
            30 años resolviendo problemas de agua con<br/><span className="text-gradient">ingeniería, instalación y soporte real.</span>
          </h1>
        </div>
      </section>

      {/* Content Section */}
      <section className="px-6 md:px-12 max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-12">
        
        <div className="md:col-span-7 space-y-8 text-lg text-slate-600 leading-relaxed">
          <p>
            TRAPURA nació en Chihuahua con un compromiso claro: resolver problemas de tratamiento de agua con el más alto nivel técnico y sin dejar a ningún cliente solo después de la instalación.
          </p>
          <p>
            En una industria donde muchos proveedores desaparecen después del contrato, nosotros nos quedamos. Esa obsesión por el resultado es la razón por la que algunos de nuestros clientes llevan décadas con nosotros. Y la razón por la que la mayoría llega por recomendación.
          </p>
          <p>
            Hoy atendemos proyectos residenciales, comerciales e industriales en toda la República. Desde un suavizador residencial hasta sistemas de ósmosis inversa a escala industrial. Con el mismo nivel de compromiso técnico en cada caso.
          </p>

          <div className="mt-16 pt-12 border-t border-slate-200">
             <h2 className="text-3xl font-bold text-slate-900 mb-6">Mantenimiento y Continuidad</h2>
             <h3 className="text-xl font-bold text-[#0891b2] mb-4">Su inversión protegida a largo plazo.</h3>
             <p>
                Un equipo bien instalado puede durar décadas si recibe el mantenimiento correcto. Ofrecemos programas de mantenimiento preventivo para que su sistema opere con la máxima eficiencia, reduzca el consumo de insumos y no le genere sorpresas operativas. Varios de nuestros clientes llevan años bajo este esquema. Sus equipos lo demuestran.
             </p>
          </div>
        </div>

        {/* Values Sidebar */}
        <div className="md:col-span-4 md:col-start-9 space-y-6">
          <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200 shadow-sm">
            <h3 className="text-2xl font-bold text-slate-900 mb-6">Nuestros Valores</h3>
            
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-10 h-10 shrink-0 rounded-full bg-[#0ea5e9]/10 text-[#0891b2] flex items-center justify-center border border-[#0ea5e9]/20">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"/></svg>
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-lg">Conocimiento técnico</h4>
                  <p className="text-sm text-slate-600 mt-1">No adivinamos. Medimos, calculamos y diseñamos con precisión.</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="w-10 h-10 shrink-0 rounded-full bg-[#06b6d4]/10 text-[#0891b2] flex items-center justify-center border border-[#06b6d4]/20">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-lg">Integridad comercial</h4>
                  <p className="text-sm text-slate-600 mt-1">No vendemos lo que no necesita. La honestidad guía nuestras propuestas.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 shrink-0 rounded-full bg-[#0284c7]/10 text-[#0369a1] flex items-center justify-center border border-[#0284c7]/20">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/></svg>
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-lg">Compromiso con el resultado</h4>
                  <p className="text-sm text-slate-600 mt-1">El proyecto no termina hasta que el sistema funciona perfectamente.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="p-8 rounded-3xl bg-gradient-to-br from-[#f0fdfa] to-white border border-[#ccfbf1] shadow-sm">
             <h4 className="font-bold text-slate-900 text-xl mb-4">¿Tiene un proyecto en mente?</h4>
             <p className="text-sm text-slate-600 mb-6">Cuéntenos su problema de agua y le diremos qué sistema necesita.</p>
             <Link href="/contacto" className="block w-full text-center px-6 py-3 rounded-full bg-[#0ea5e9] hover:bg-[#0284c7] text-white font-bold transition-colors shadow-md hover:shadow-lg">
               Hablar con un especialista
             </Link>
          </div>
        </div>

      </section>

    </main>
  );
}
