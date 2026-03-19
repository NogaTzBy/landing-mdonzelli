import { MapPin, Phone, Mail, Clock, Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-zinc-900 border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-full bg-[#E85020] flex items-center justify-center text-white font-black text-sm">
                MD
              </div>
              <span className="font-bold text-white text-lg tracking-tight">
                M. Donzelli<span className="text-[#E85020]">.</span>
              </span>
            </div>
            <p className="text-zinc-400 text-sm leading-relaxed max-w-xs">
              Más de 45 años proveyendo materiales de construcción de primera
              calidad en Río Cuarto y toda la región. Tu amigo de hierro.
            </p>
            <a
              href="https://www.instagram.com/mdonzelli_/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-zinc-400 hover:text-white text-sm transition-colors"
            >
              <Instagram size={16} />
              @mdonzelli_
            </a>
          </div>

          {/* Contact */}
          <div>
            <div className="text-white font-bold text-sm uppercase tracking-wider mb-5">
              Contacto
            </div>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={15} className="text-[#E85020] mt-0.5 shrink-0" />
                <div className="text-zinc-400 text-sm">
                  RN8 km 608.5
                  <br />
                  Río Cuarto, Córdoba
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={15} className="text-[#E85020] shrink-0" />
                <div className="text-zinc-400 text-sm">
                  (0358) 462-2422
                  <br />
                  <span className="text-zinc-500 text-xs">WhatsApp: (0358) 411-2763</span>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={15} className="text-[#E85020] shrink-0" />
                <span className="text-zinc-400 text-sm">info@mdonzelli.com</span>
              </li>
              <li className="flex items-center gap-3">
                <Clock size={15} className="text-[#E85020] shrink-0" />
                <div className="text-zinc-400 text-sm">
                  Lun–Vie: 08:00 – 17:30hs
                  <br />
                  <span className="text-zinc-500 text-xs">Dom y feriados: cerrado</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Links */}
          <div>
            <div className="text-white font-bold text-sm uppercase tracking-wider mb-5">
              Navegación
            </div>
            <ul className="space-y-3">
              {[
                { label: "Nosotros", href: "#nosotros" },
                { label: "Productos", href: "#productos" },
                { label: "Proyectos", href: "#proyectos" },
                { label: "Contacto", href: "#contacto" },
                { label: "Cotizar →", href: "https://wa.me/+5493584112763" },
              ].map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-zinc-400 hover:text-white text-sm transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <div className="text-zinc-600 text-xs uppercase tracking-wider mb-3">
                Representantes de
              </div>
              {["ACINDAR", "TERNIUM", "SAINT-GOBAIN"].map((b) => (
                <div key={b} className="text-zinc-500 text-xs font-bold mb-1">
                  {b}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-zinc-600 text-xs">
            © 2024 M. Donzelli y Cía. Todos los derechos reservados.
          </p>
          <p className="text-zinc-700 text-xs">
            Diseñado por{" "}
            <span className="text-zinc-500 font-semibold">Face Digital</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
