"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const features = [
  "Porcelanatos y cerámicos de alto tránsito",
  "Amplia variedad: mármoles, cementicios, maderas, piedra",
  "Tecnología de última generación, baja absorción",
  "Líneas premium con formatos grandes y piezas rectificadas",
  "Venta mayorista para constructoras y arquitectos",
];

export default function Revestimientos() {
  return (
    <section className="bg-zinc-900 py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden h-80 lg:h-[480px]">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=800&q=80')",
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/60 to-transparent" />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-5 -right-5 bg-zinc-950 border border-zinc-700 rounded-2xl p-5 shadow-2xl">
              <div className="text-[#E85020] font-black text-2xl">ELIANE</div>
              <div className="text-zinc-400 text-xs mt-1">Distribuidores mayoristas</div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[#E85020] text-xs font-bold uppercase tracking-widest">
              Revestimientos · Venta Mayorista
            </span>
            <h2 className="mt-4 text-4xl sm:text-5xl font-black tracking-tight text-white leading-tight">
              Porcelanatos{" "}
              <span className="text-zinc-400">Eliane</span>{" "}
              para cada proyecto.
            </h2>
            <p className="mt-5 text-zinc-400 text-lg leading-relaxed">
              Somos distribuidores mayoristas de{" "}
              <strong className="text-white">Eliane</strong>, líder en
              revestimientos cerámicos de Latinoamérica. Materiales de alta
              performance para obras que exigen diseño, resistencia y
              durabilidad.
            </p>

            <ul className="mt-7 space-y-3">
              {features.map((f, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 size={17} className="text-[#E85020] mt-0.5 shrink-0" />
                  <span className="text-zinc-300 text-sm">{f}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="https://wa.me/+5493584112763"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#E85020] hover:bg-[#d44518] text-white font-bold px-6 py-3 rounded-xl text-sm transition-all duration-200 hover:scale-105 active:scale-95"
              >
                Cotizar revestimientos
                <ArrowRight size={15} />
              </a>
              <div className="flex gap-2 items-center">
                <span className="text-zinc-500 text-sm">Para:</span>
                {["Constructoras", "Arquitectos", "Comercios"].map((t) => (
                  <span
                    key={t}
                    className="bg-zinc-800 border border-zinc-700 text-zinc-300 text-xs font-medium px-3 py-1.5 rounded-lg"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
