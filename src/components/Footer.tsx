import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 py-16 px-6 md:px-12 mt-auto">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
        
        {/* Brand */}
        <div className="md:col-span-1 flex flex-col items-start">
          <Link href="/" className="mb-6">
            <Image src="/logo3-transparent.png" alt="Trapura Logo" width={240} height={68} className="object-contain" />
          </Link>
          <p className="text-slate-600 text-sm mb-6">
            Tratamiento de agua con precisión y respaldo técnico.
          </p>
        </div>

        {/* Links */}
        <div>
          <h4 className="text-slate-900 font-bold mb-4">Empresa</h4>
          <ul className="space-y-3 text-sm text-slate-600">
            <li><Link href="/quienes-somos" className="hover:text-[#0ea5e9] transition-colors">Quiénes Somos</Link></li>
            <li><Link href="/servicios" className="hover:text-[#0ea5e9] transition-colors">Servicios</Link></li>
            <li><Link href="/productos" className="hover:text-[#0ea5e9] transition-colors">Productos</Link></li>
          </ul>
        </div>

        {/* Contacto */}
        <div>
          <h4 className="text-slate-900 font-bold mb-4">Contacto</h4>
          <ul className="space-y-3 text-sm text-slate-600">
            <li>Lunes a Viernes, 8:00 a 18:00 hrs</li>
            <li>Chihuahua, Chihuahua</li>
            <li><a href="tel:6142353099" className="hover:text-[#0ea5e9] transition-colors">614 235 3099</a></li>
            <li><Link href="/contacto" className="text-[#0ea5e9] font-medium hover:underline">Solicitar Asesoría</Link></li>
          </ul>
        </div>

        {/* Legal */}
        <div className="flex flex-col justify-between">
          <p className="text-xs text-slate-500">
            &copy; {new Date().getFullYear()} Trapura. Todos los derechos reservados.
          </p>
        </div>

      </div>
    </footer>
  );
}
