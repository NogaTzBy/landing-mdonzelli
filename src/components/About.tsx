"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Zap, Wrench, MapPin } from "lucide-react";

const pillars = [
  {
    icon: ShieldCheck,
    title: "Asesoramiento técnico",
    desc: "Especialistas con más de 40 años de experiencia te ayudan a elegir los mejores materiales para tu proyecto.",
  },
  {
    icon: Zap,
    title: "Stock inmediato",
    desc: "Miles de productos disponibles. No esperás, llevás todo lo que necesitás hoy mismo.",
  },
  {
    icon: Wrench,
    title: "Entregas programadas",
    desc: "Logística propia para entregas en Río Cuarto y toda la región. Coordinamos según tu cronograma de obra.",
  },
  {
    icon: MapPin,
    title: "Marcas líderes",
    desc: "Representantes oficiales de Acindar, Ternium, Weber, Saint-Gobain y las mejores marcas del mercado.",
  },
];

export default function About() {
  return (
    <section id="nosotros" className="bg-zinc-950 py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[#E85020] text-xs font-bold uppercase tracking-widest">
              Nuestra historia
            </span>
            <h2 className="mt-4 text-4xl sm:text-5xl font-black tracking-tight text-white leading-tight">
              Desde 1980,{" "}
              <span className="text-zinc-400">construyendo confianza.</span>
            </h2>
            <p className="mt-6 text-zinc-400 text-lg leading-relaxed">
              M. Donzelli y Cía nació en Río Cuarto con una premisa simple:
              proveer materiales de primera calidad con el mejor servicio. Hoy,
              más de <strong className="text-white">45 años después</strong>,
              seguimos siendo el socio de confianza de constructores, arquitectos
              y desarrollistas de toda la región.
            </p>
            <p className="mt-4 text-zinc-400 text-lg leading-relaxed">
              Somos proveedores oficiales de{" "}
              <span className="text-white font-semibold">Acindar</span> y{" "}
              <span className="text-white font-semibold">Saint-Gobain</span>,
              con stock permanente y logística propia para que tu obra no se
              detenga.
            </p>
            <div className="mt-8 flex items-center gap-4">
              <a
                href="https://wa.me/+5493584112763"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#E85020] hover:bg-[#d44518] text-white font-bold px-6 py-3 rounded-xl text-sm transition-all duration-200 hover:scale-105 active:scale-95"
              >
                Hablar con un especialista
              </a>
            </div>
          </motion.div>

          {/* Right grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {pillars.map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 hover:border-[#E85020]/30 transition-colors duration-300 group"
              >
                <div className="w-10 h-10 bg-[#E85020]/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#E85020]/20 transition-colors">
                  <p.icon size={20} className="text-[#E85020]" />
                </div>
                <h3 className="text-white font-bold text-base mb-2">
                  {p.title}
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
