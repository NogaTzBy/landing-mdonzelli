"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const stats = [
  { value: "45+", label: "Años de trayectoria" },
  { value: "∞", label: "Stock permanente" },
  { value: "24hs", label: "Entregas en la región" },
];

const badges = [
  "Acindar",
  "Ternium",
  "Saint-Gobain",
  "Eliane",
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1920&q=80')",
        }}
      />
      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/80 via-zinc-950/60 to-zinc-950" />
      <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/70 to-transparent" />

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-16">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2 mb-8"
        >
          <div className="flex items-center gap-2 bg-[#E85020]/15 border border-[#E85020]/30 text-[#E85020] text-xs font-semibold uppercase tracking-widest px-4 py-2 rounded-full">
            <CheckCircle2 size={13} />
            Proveedores oficiales · Río Cuarto, Córdoba · Desde 1980
          </div>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white leading-[1.05] max-w-4xl"
        >
          Materiales que{" "}
          <span className="text-[#E85020]">construyen</span>{" "}
          grandes obras.
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 text-lg sm:text-xl text-zinc-300 leading-relaxed max-w-2xl"
        >
          Hierros, aceros y revestimientos de primera calidad. Más de{" "}
          <strong className="text-white">45 años</strong> siendo el socio
          confiable de constructores, arquitectos y desarrollistas en Río Cuarto
          y toda la región.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 flex flex-col sm:flex-row gap-4"
        >
          <a
            href="https://wa.me/+5493584112763"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-[#E85020] hover:bg-[#d44518] text-white font-bold px-8 py-4 rounded-xl text-base transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg shadow-[#E85020]/25"
          >
            Cotizar por WhatsApp
            <ArrowRight size={18} />
          </a>
          <a
            href="#proyectos"
            className="inline-flex items-center justify-center gap-2 border border-white/20 hover:border-white/40 bg-white/5 hover:bg-white/10 text-white font-semibold px-8 py-4 rounded-xl text-base transition-all duration-200 backdrop-blur-sm"
          >
            Ver proyectos
          </a>
        </motion.div>

        {/* Partners */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-12 flex flex-wrap items-center gap-3"
        >
          <span className="text-zinc-500 text-sm font-medium">
            Proveedores oficiales de:
          </span>
          {badges.map((b) => (
            <span
              key={b}
              className="bg-white/5 border border-white/10 text-zinc-300 text-xs font-semibold uppercase tracking-wider px-3 py-1.5 rounded-lg backdrop-blur-sm"
            >
              {b}
            </span>
          ))}
        </motion.div>

        {/* Glassmorphism stat cards */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
          className="mt-16 grid grid-cols-3 gap-3 sm:gap-4 max-w-xl"
        >
          {stats.map((s, i) => (
            <div
              key={i}
              className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-4 sm:p-5 text-center"
            >
              <div className="text-2xl sm:text-3xl font-black text-[#E85020]">
                {s.value}
              </div>
              <div className="text-xs text-zinc-400 mt-1 leading-tight">
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-zinc-600 text-xs uppercase tracking-widest">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-5 h-8 border border-zinc-700 rounded-full flex items-start justify-center pt-1.5"
        >
          <div className="w-1 h-2 bg-[#E85020] rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
