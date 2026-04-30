"use client";

import { useEffect, useState } from "react";
import { useCart } from "@/context/CartContext";
import Link from "next/link";

export default function CheckoutSuccess() {
  const { clearCart } = useCart();
  const [cleared, setCleared] = useState(false);

  useEffect(() => {
    if (!cleared) {
      clearCart();
      setCleared(true);
    }
  }, [cleared, clearCart]);

  return (
    <main className="min-h-screen pt-[56px] pb-24 bg-white text-slate-900 flex items-center justify-center">
      <div className="text-center max-w-lg mx-auto px-6">
        {/* Success Icon */}
        <div className="w-24 h-24 rounded-full bg-green-50 border border-green-200 flex items-center justify-center mx-auto mb-8">
          <svg className="w-12 h-12 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
          </svg>
        </div>

        <h1 className="text-4xl font-bold text-slate-900 mb-4">¡Pago Exitoso!</h1>
        <p className="text-lg text-slate-600 mb-4">
          Gracias por tu compra. Hemos recibido tu pedido y nuestro equipo técnico se pondrá en contacto contigo en menos de 24 horas para coordinar la instalación.
        </p>
        <p className="text-sm text-slate-400 mb-10">
          Recibirás un correo de confirmación en breve.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/productos" className="px-8 py-3 rounded-full bg-[#0ea5e9] text-white hover:bg-[#0284c7] font-bold transition-all shadow-md">
            Seguir Comprando
          </Link>
          <Link href="/" className="px-8 py-3 rounded-full border border-slate-300 text-slate-700 hover:border-[#0ea5e9] hover:text-[#0ea5e9] font-bold transition-all">
            Ir al Inicio
          </Link>
        </div>
      </div>
    </main>
  );
}
