"use client";

import { motion } from "framer-motion";
import { ArrowRight, Phone, MessageCircle } from "lucide-react";

export default function CTA() {
  return (
    <section className="relative bg-zinc-950 py-28 overflow-hidden" id="contacto">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-[#E85020]/8 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-[#E85020]/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-[#E85020] text-xs font-bold uppercase tracking-widest">
            Empezá hoy
          </span>
          <h2 className="mt-4 text-4xl sm:text-6xl font-black tracking-tight text-white leading-tight">
            ¿Tenés un proyecto{" "}
            <span className="text-[#E85020]">en mente?</span>
          </h2>
          <p className="mt-6 text-zinc-400 text-lg max-w-xl mx-auto leading-relaxed">
            Nuestros especialistas están listos para ayudarte. Recibí
            asesoramiento personalizado y presupuesto sin compromiso.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://wa.me/+5493584112763"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#E85020] hover:bg-[#d44518] text-white font-bold px-8 py-4 rounded-xl text-base transition-all duration-200 hover:scale-105 active:scale-95 shadow-2xl shadow-[#E85020]/25"
            >
              <MessageCircle size={18} />
              Escribir por WhatsApp
              <ArrowRight size={16} />
            </a>
            <a
              href="tel:+5493584622422"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-zinc-700 hover:border-zinc-500 bg-zinc-900 hover:bg-zinc-800 text-white font-semibold px-8 py-4 rounded-xl text-base transition-all duration-200"
            >
              <Phone size={16} />
              (0358) 462-2422
            </a>
          </div>

          {/* Info pills */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3 text-sm text-zinc-500">
            <span className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
              Respuesta inmediata
            </span>
            <span className="text-zinc-700">·</span>
            <span>Lunes a Viernes 08 - 17:30hs</span>
            <span className="text-zinc-700">·</span>
            <span>RN8 km 608.5, Río Cuarto</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
