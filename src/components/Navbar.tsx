"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";

const links = [
  { label: "Nosotros", href: "#nosotros" },
  { label: "Productos", href: "#productos" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Contacto", href: "#contacto" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-zinc-950/90 backdrop-blur-md border-b border-white/5 shadow-xl shadow-black/40"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <a href="#" className="flex items-center gap-2 group">
              <div className="w-9 h-9 rounded-full bg-[#E85020] flex items-center justify-center text-white font-black text-sm tracking-tight">
                MD
              </div>
              <span className="font-bold text-white text-lg tracking-tight hidden sm:block">
                M. Donzelli
                <span className="text-[#E85020]">.</span>
              </span>
            </a>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-8">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="text-sm text-zinc-400 hover:text-white transition-colors duration-200 font-medium tracking-wide uppercase"
                >
                  {l.label}
                </a>
              ))}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center gap-3">
              <a
                href="tel:+5493584622422"
                className="flex items-center gap-2 text-zinc-400 hover:text-white text-sm transition-colors"
              >
                <Phone size={14} />
                (0358) 462-2422
              </a>
              <a
                href="https://wa.me/+5493584112763"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#E85020] hover:bg-[#d44518] text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-all duration-200 hover:scale-105 active:scale-95"
              >
                Cotizar →
              </a>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setOpen(!open)}
              className="md:hidden text-zinc-300 hover:text-white p-2"
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-zinc-950/98 backdrop-blur-xl pt-20 px-6 flex flex-col md:hidden"
          >
            <nav className="flex flex-col gap-1 mt-4">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="text-2xl font-bold text-zinc-300 hover:text-white py-3 border-b border-zinc-800 transition-colors"
                >
                  {l.label}
                </a>
              ))}
            </nav>
            <div className="mt-8 flex flex-col gap-3">
              <a
                href="https://wa.me/+5493584112763"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="w-full bg-[#E85020] text-white text-center font-bold py-4 rounded-xl text-lg"
              >
                Cotizar por WhatsApp →
              </a>
              <a
                href="tel:+5493584622422"
                onClick={() => setOpen(false)}
                className="w-full border border-zinc-700 text-zinc-300 text-center font-medium py-4 rounded-xl text-base"
              >
                (0358) 462-2422
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
