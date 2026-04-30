"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import Link from "next/link";

export default function Carrito() {
  const { cart, removeFromCart, updateQuantity, clearCart, cartTotal } = useCart();
  const [isLoading, setIsLoading] = useState(false);

  const formatPrice = (amount: number) =>
    new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN" }).format(amount);

  const IVA_RATE = 0.16;
  const subtotal = cartTotal;
  const iva = subtotal * IVA_RATE;
  const total = subtotal + iva;

  const handleCheckout = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: cart }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        alert("Error al iniciar el pago. Intente de nuevo.");
        setIsLoading(false);
      }
    } catch (e) {
      alert("Error de conexión. Por favor intente de nuevo.");
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen pt-[56px] pb-24 bg-white text-slate-900">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">

        {/* Page Header */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-2">Tu Carrito</h1>
          <p className="text-slate-500">
            {cart.length === 0
              ? "No tienes productos seleccionados aún."
              : `${cart.reduce((c, i) => c + i.quantity, 0)} artículo(s) en tu carrito`}
          </p>
        </div>

        {cart.length === 0 ? (
          /* Empty State */
          <div className="flex flex-col items-center justify-center py-24 text-center border border-dashed border-slate-200 rounded-3xl bg-slate-50">
            <svg className="w-20 h-20 text-slate-300 mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <h2 className="text-2xl font-bold text-slate-700 mb-3">Tu carrito está vacío</h2>
            <p className="text-slate-500 mb-8 max-w-sm">
              Explora nuestro catálogo de sistemas de filtración y purificación de agua.
            </p>
            <Link href="/productos" className="px-8 py-3 rounded-full bg-[#0ea5e9] text-white hover:bg-[#0284c7] font-bold transition-all shadow-md">
              Ver Catálogo de Productos
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cart.map((item) => (
                <div key={item.id} className="flex gap-4 p-5 bg-white border border-slate-200 rounded-2xl shadow-sm hover:border-[#0ea5e9]/30 transition-all">
                  {/* Product Image */}
                  <div className="w-20 h-20 shrink-0 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-center overflow-hidden">
                    {item.imageUrl ? (
                      <img src={item.imageUrl} alt={item.name} className="w-full h-full object-contain mix-blend-multiply" />
                    ) : (
                      <svg className="w-8 h-8 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
                      </svg>
                    )}
                  </div>

                  {/* Details */}
                  <div className="flex-grow min-w-0">
                    <p className="text-xs font-bold text-[#0ea5e9] uppercase tracking-wider mb-0.5">{item.brand}</p>
                    <h3 className="font-bold text-slate-900 text-base leading-tight mb-1 truncate">{item.name}</h3>
                    <p className="text-sm font-semibold text-slate-600">{formatPrice(item.price)} c/u</p>
                  </div>

                  {/* Quantity & Remove */}
                  <div className="flex flex-col items-end justify-between shrink-0">
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-slate-300 hover:text-red-500 transition-colors"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                    <div className="flex items-center gap-3 border border-slate-200 rounded-xl overflow-hidden">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="px-3 py-2 text-slate-500 hover:bg-slate-50 transition-colors font-bold"
                      >−</button>
                      <span className="text-slate-900 font-bold w-6 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="px-3 py-2 text-slate-500 hover:bg-slate-50 transition-colors font-bold"
                      >+</button>
                    </div>
                    <p className="text-slate-900 font-bold">{formatPrice(item.price * item.quantity)}</p>
                  </div>
                </div>
              ))}

              {/* Clear Cart */}
              <div className="flex justify-end pt-2">
                <button
                  onClick={clearCart}
                  className="text-sm text-slate-400 hover:text-red-500 transition-colors"
                >
                  Vaciar carrito
                </button>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="sticky top-32 bg-white border border-slate-200 rounded-3xl p-8 shadow-lg">
                <h2 className="text-xl font-bold text-slate-900 mb-6">Resumen del Pedido</h2>

                <div className="space-y-3 text-sm mb-6">
                  <div className="flex justify-between text-slate-600">
                    <span>Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>IVA (16%)</span>
                    <span>{formatPrice(iva)}</span>
                  </div>
                  <div className="h-px bg-slate-100 my-3" />
                  <div className="flex justify-between text-slate-900 font-bold text-lg">
                    <span>Total</span>
                    <span>{formatPrice(total)}</span>
                  </div>
                </div>

                {/* Checkout CTA */}
                <button
                  onClick={handleCheckout}
                  disabled={isLoading}
                  className="block w-full py-4 rounded-xl bg-[#0ea5e9] hover:bg-[#0284c7] disabled:bg-slate-300 text-white font-bold text-center transition-all shadow-[0_4px_20px_rgba(14,165,233,0.3)] hover:shadow-[0_4px_25px_rgba(14,165,233,0.4)]"
                >
                  {isLoading ? "Procesando..." : "Solicitar cotización oficial →"}
                </button>

                {/* Free Water Test Option */}
                <div className="mt-4 p-4 bg-sky-50 border border-sky-100 rounded-xl text-center">
                  <p className="text-sm text-slate-600 mb-2">¿No está seguro de los equipos en su carrito?</p>
                  <Link href="/contacto" className="text-sm font-bold text-[#0ea5e9] hover:underline">
                    Solicitar validación técnica con un ingeniero →
                  </Link>
                </div>

                {/* Trust Signals */}
                <div className="mt-6 space-y-2">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <svg className="w-4 h-4 text-green-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                    Pago 100% seguro con Stripe
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <svg className="w-4 h-4 text-green-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                    Instalación profesional disponible
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <svg className="w-4 h-4 text-green-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    Respuesta en menos de 24 horas
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </main>
  );
}
