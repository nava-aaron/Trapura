"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { cartCount } = useCart();

  return (
    <>
      {/* Slim fixed navbar — 52px mobile / 56px desktop */}
      <header className="fixed top-0 w-full h-[52px] md:h-[56px] px-4 md:px-10 z-50 flex justify-between items-center bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm">
        <Link href="/" className="hover:opacity-80 transition-opacity flex items-center h-full">
          <Image
            src="/logo3-transparent.png"
            alt="Trapura"
            width={154}
            height={44}
            className="h-[44px] w-auto object-contain"
          />
        </Link>
        
        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-6 text-xs font-semibold text-slate-600 tracking-wide uppercase">
          <Link href="/quienes-somos" className={`hover:text-[#0ea5e9] transition-colors ${pathname === '/quienes-somos' ? 'text-[#0ea5e9] border-b-2 border-[#0ea5e9] pb-0.5' : ''}`}>Quiénes Somos</Link>
          <Link href="/servicios" className={`hover:text-[#0ea5e9] transition-colors ${pathname === '/servicios' ? 'text-[#0ea5e9] border-b-2 border-[#0ea5e9] pb-0.5' : ''}`}>Servicios</Link>
          <Link href="/productos" className={`hover:text-[#0ea5e9] transition-colors ${pathname === '/productos' ? 'text-[#0ea5e9] border-b-2 border-[#0ea5e9] pb-0.5' : ''}`}>Productos</Link>
          <Link href="/contacto" className={`hover:text-[#0ea5e9] transition-colors ${pathname === '/contacto' ? 'text-[#0ea5e9] border-b-2 border-[#0ea5e9] pb-0.5' : ''}`}>Contacto</Link>
        </nav>
        
        {/* Desktop Right Actions */}
        <div className="hidden md:flex items-center gap-4 z-50">
          <Link href="/carrito" className="relative p-1.5 text-slate-500 hover:text-[#0ea5e9] transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#0ea5e9] text-white text-[10px] font-bold flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>
          <Link href="/contacto" className="px-4 py-1.5 rounded-full bg-[#0ea5e9] text-white hover:bg-[#0284c7] text-xs font-bold tracking-wide uppercase transition-all shadow-sm">
            Hablar con un experto
          </Link>
        </div>

        {/* Mobile Right Actions */}
        <div className="md:hidden flex items-center gap-1">
          {/* Cart Icon Mobile */}
          <Link href="/carrito" className="relative p-2 text-slate-500 hover:text-[#0ea5e9] transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#0ea5e9] text-white text-[10px] font-bold flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>
          {/* Hamburger Toggle */}
          <button
            className="p-2 text-slate-500 hover:text-[#0ea5e9] transition-colors focus:outline-none"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-white pt-24 px-6 md:hidden overflow-y-auto">
          <nav className="flex flex-col gap-6 text-xl font-bold text-slate-800">
            <Link href="/quienes-somos" onClick={() => setIsMobileMenuOpen(false)} className={`hover:text-[#0ea5e9] border-b border-slate-100 pb-4 ${pathname === '/quienes-somos' ? 'text-[#0ea5e9]' : ''}`}>Quiénes Somos</Link>
            <Link href="/servicios" onClick={() => setIsMobileMenuOpen(false)} className={`hover:text-[#0ea5e9] border-b border-slate-100 pb-4 ${pathname === '/servicios' ? 'text-[#0ea5e9]' : ''}`}>Servicios</Link>
            <Link href="/productos" onClick={() => setIsMobileMenuOpen(false)} className={`hover:text-[#0ea5e9] border-b border-slate-100 pb-4 ${pathname === '/productos' ? 'text-[#0ea5e9]' : ''}`}>Productos</Link>
            <Link href="/contacto" onClick={() => setIsMobileMenuOpen(false)} className={`hover:text-[#0ea5e9] border-b border-slate-100 pb-4 ${pathname === '/contacto' ? 'text-[#0ea5e9]' : ''}`}>Contacto</Link>
            <Link href="/carrito" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#0ea5e9] border-b border-slate-100 pb-4 flex items-center gap-2">
              Mi Carrito {cartCount > 0 && <span className="px-2 py-0.5 rounded-full bg-[#0ea5e9] text-white text-sm">{cartCount}</span>}
            </Link>
            <Link href="/contacto" onClick={() => setIsMobileMenuOpen(false)} className="mt-4 px-6 py-4 rounded-full bg-[#0ea5e9] text-white hover:bg-[#0284c7] text-center transition-all shadow-md">
              Hablar con un experto
            </Link>
          </nav>
        </div>
      )}
    </>
  );
}

