"use client";

import { useState } from "react";
import Link from "next/link";

type ContactPath = "analisis" | "cotizacion" | null;

export default function Contacto() {
  const [path, setPath] = useState<ContactPath>(null);

  return (
    <main className="min-h-screen pt-[56px] pb-24 overflow-x-hidden relative bg-white text-slate-900">
      {/* Background Ambient */}
      <div className="absolute top-0 right-0 w-1/2 h-[500px] bg-[#0ea5e9] opacity-5 blur-[200px] pointer-events-none" />
      
      <section className="px-6 md:px-12 max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 mt-12">
        
        {/* Left Column: Value Prop */}
        <div className="lg:col-span-5 flex flex-col justify-start pt-4">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-50 border border-slate-200 text-xs font-bold text-[#0ea5e9] mb-8 tracking-wide uppercase shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[#0ea5e9]"></span>
            Respuesta en menos de 24 horas
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold leading-[1.1] tracking-tight mb-6 text-slate-900">
            Solicite un análisis de agua o cotice su proyecto.
          </h1>
          <p className="text-xl text-slate-600 mb-12">
            Si necesita conocer la dureza de su agua o recibir una propuesta para un sistema de filtración, nuestro experto le ayuda a definir la solución correcta.
          </p>

          {/* Value Prop / What Happens Next */}
          <div className="space-y-8 mb-12">
            <h3 className="text-xl font-bold text-slate-900">¿Qué sucede después?</h3>
            <div className="flex gap-4">
               <div className="w-12 h-12 shrink-0 rounded-full bg-sky-50 border border-sky-100 flex items-center justify-center text-[#0ea5e9] font-bold">1</div>
               <div>
                 <h4 className="font-bold text-slate-900 text-lg">Análisis de agua</h4>
                 <p className="text-slate-600 text-sm mt-1">Revisamos su caso y le orientamos sobre la dureza y las condiciones de su agua.</p>
               </div>
            </div>
            <div className="flex gap-4">
               <div className="w-12 h-12 shrink-0 rounded-full bg-sky-50 border border-sky-100 flex items-center justify-center text-[#0ea5e9] font-bold">2</div>
               <div>
                 <h4 className="font-bold text-slate-900 text-lg">Cotización de proyecto</h4>
                 <p className="text-slate-600 text-sm mt-1">Analizamos su requerimiento y le proponemos el sistema correcto.</p>
               </div>
            </div>
          </div>

          {/* Trust Signal / Mini Testimonial */}
          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 relative shadow-sm">
            <svg className="absolute top-6 left-6 w-8 h-8 text-slate-200" fill="currentColor" viewBox="0 0 24 24"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/></svg>
            <p className="text-slate-700 italic text-sm relative z-10 pl-12 mb-4 leading-relaxed">
              "El análisis previo que nos hicieron evitó que compráramos un sistema sobre-dimensionado. Ahorramos un 30% de lo presupuestado."
            </p>
            <div className="pl-12 flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-[#0ea5e9]" />
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Cliente Industrial</span>
            </div>
          </div>

          {/* Direct Contact Info */}
          <div className="mt-12 flex flex-wrap gap-8 text-sm">
             <div>
               <p className="text-slate-500 mb-1">Hable con un experto</p>
               <a href="tel:6142353099" className="text-slate-900 font-bold hover:text-[#0ea5e9] transition-colors text-lg">614 235 3099</a>
             </div>
             <div>
               <p className="text-slate-500 mb-1">Ubicación</p>
               <p className="text-slate-900 font-bold text-lg">Atención desde Chihuahua para proyectos en todo México</p>
             </div>
          </div>
        </div>

        {/* Right Column: The Form */}
        <div className="lg:col-span-6 lg:col-start-7">
          <div className="bg-white border border-slate-200 p-8 md:p-12 rounded-[2rem] shadow-xl relative z-10">
            <p className="text-slate-600 font-medium mb-6">Complete el formulario y seleccione lo que necesita. Le responderemos con el siguiente paso adecuado para su caso.</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {/* Path 1 Card */}
              <button 
                type="button" 
                onClick={() => setPath("analisis")}
                className={`text-left p-5 rounded-2xl border-2 transition-all ${path === "analisis" ? "border-[#0ea5e9] bg-sky-50 shadow-md" : "border-slate-100 hover:border-slate-300 hover:bg-slate-50"}`}
              >
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-bold text-slate-900">Análisis de agua</h4>
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${path === "analisis" ? "border-[#0ea5e9]" : "border-slate-300"}`}>
                    {path === "analisis" && <div className="w-2.5 h-2.5 rounded-full bg-[#0ea5e9]" />}
                  </div>
                </div>
                <p className="text-xs text-slate-500 mb-3">Conozca la dureza y las condiciones de su agua para saber qué sistema necesita.</p>
                <span className={`text-xs font-bold ${path === "analisis" ? "text-[#0ea5e9]" : "text-slate-400"}`}>Quiero analizar mi agua →</span>
              </button>

              {/* Path 2 Card */}
              <button 
                type="button" 
                onClick={() => setPath("cotizacion")}
                className={`text-left p-5 rounded-2xl border-2 transition-all ${path === "cotizacion" ? "border-[#0ea5e9] bg-sky-50 shadow-md" : "border-slate-100 hover:border-slate-300 hover:bg-slate-50"}`}
              >
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-bold text-slate-900">Cotización de proyecto</h4>
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${path === "cotizacion" ? "border-[#0ea5e9]" : "border-slate-300"}`}>
                    {path === "cotizacion" && <div className="w-2.5 h-2.5 rounded-full bg-[#0ea5e9]" />}
                  </div>
                </div>
                <p className="text-xs text-slate-500 mb-3">Reciba una propuesta para su hogar, comercio o instalación industrial.</p>
                <span className={`text-xs font-bold ${path === "cotizacion" ? "text-[#0ea5e9]" : "text-slate-400"}`}>Quiero cotizar mi proyecto →</span>
              </button>
            </div>

            {path && (
              <form className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-bold text-slate-700 ml-1">Nombre Completo *</label>
                    <input type="text" id="name" required className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-4 text-slate-900 focus:outline-none focus:border-[#0ea5e9] focus:ring-1 focus:ring-[#0ea5e9] transition-all placeholder:text-slate-400" placeholder="Ej. Carlos Martínez" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-bold text-slate-700 ml-1">Correo Electrónico *</label>
                    <input type="email" id="email" required className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-4 text-slate-900 focus:outline-none focus:border-[#0ea5e9] focus:ring-1 focus:ring-[#0ea5e9] transition-all placeholder:text-slate-400" placeholder="carlos@empresa.com" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="phone" className="text-sm font-bold text-slate-700 ml-1">Teléfono (WhatsApp) *</label>
                    <input type="tel" id="phone" required className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-4 text-slate-900 focus:outline-none focus:border-[#0ea5e9] focus:ring-1 focus:ring-[#0ea5e9] transition-all placeholder:text-slate-400" placeholder="10 dígitos" />
                  </div>
                  {path === "cotizacion" && (
                    <div className="space-y-2">
                      <label htmlFor="company" className="text-sm font-bold text-slate-700 ml-1">Empresa</label>
                      <input type="text" id="company" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-4 text-slate-900 focus:outline-none focus:border-[#0ea5e9] focus:ring-1 focus:ring-[#0ea5e9] transition-all placeholder:text-slate-400" placeholder="Opcional" />
                    </div>
                  )}
                  {path === "analisis" && (
                    <div className="space-y-2">
                      <label htmlFor="city" className="text-sm font-bold text-slate-700 ml-1">Ciudad o ubicación</label>
                      <input type="text" id="city" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-4 text-slate-900 focus:outline-none focus:border-[#0ea5e9] focus:ring-1 focus:ring-[#0ea5e9] transition-all placeholder:text-slate-400" placeholder="Ej. Chihuahua, Chih." />
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <label htmlFor="type" className="text-sm font-bold text-slate-700 ml-1">
                    {path === "cotizacion" ? "Tipo de Proyecto" : "Tipo de Inmueble"}
                  </label>
                  <div className="relative">
                    <select id="type" defaultValue="" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-4 text-slate-900 focus:outline-none focus:border-[#0ea5e9] focus:ring-1 focus:ring-[#0ea5e9] transition-all appearance-none cursor-pointer">
                      <option value="" disabled>Seleccione una opción...</option>
                      {path === "cotizacion" ? (
                        <>
                          <option value="industrial">Industrial o Comercial</option>
                          <option value="residencial">Residencial</option>
                          <option value="refacciones">Refacciones / Mantenimiento</option>
                        </>
                      ) : (
                        <>
                          <option value="residencial">Casa / Residencial</option>
                          <option value="comercial">Comercio / Negocio</option>
                          <option value="industrial">Instalación Industrial</option>
                        </>
                      )}
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/></svg>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-bold text-slate-700 ml-1">
                    {path === "cotizacion" ? "Describe su requerimiento *" : "Describe el problema que nota en su agua *"}
                  </label>
                  <textarea 
                    id="message" 
                    required 
                    rows={4} 
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-4 text-slate-900 focus:outline-none focus:border-[#0ea5e9] focus:ring-1 focus:ring-[#0ea5e9] transition-all placeholder:text-slate-400 resize-none" 
                    placeholder={path === "cotizacion" ? "Cuéntenos el uso del agua, volumen estimado, proceso o necesidad del sistema." : "Sarro, manchas, mal sabor, olor, dureza o cualquier cambio que haya notado."}
                  ></textarea>
                </div>

                <button type="button" className="w-full py-5 rounded-xl bg-[#0ea5e9] hover:bg-[#0284c7] text-white font-bold text-lg transition-all shadow-[0_4px_20px_rgba(14,165,233,0.3)] hover:shadow-[0_4px_25px_rgba(14,165,233,0.4)] flex items-center justify-center gap-2 mt-4 group">
                  {path === "cotizacion" ? "Solicitar cotización" : "Solicitar análisis de agua"}
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
                </button>

                <p className="text-center text-xs text-slate-500 mt-4 flex items-center justify-center gap-1.5">
                   <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>
                   Tus datos están seguros. No compartimos tu información.
                </p>

              </form>
            )}
          </div>
        </div>

      </section>
    </main>
  );
}
