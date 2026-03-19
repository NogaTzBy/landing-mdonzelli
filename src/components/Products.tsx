"use client";

import { motion } from "framer-motion";
import { ArrowRight, Tractor, Building2, Home } from "lucide-react";

const categories = [
  {
    icon: Tractor,
    tag: "Rural",
    title: "Campo",
    desc: "Materiales especializados para proyectos rurales, cercos, galpones e infraestructura agropecuaria.",
    products: [
      "Alambres galvanizados",
      "Postes metálicos",
      "Mallas para cerco",
      "Varillas y alambre suspendido",
    ],
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80",
  },
  {
    icon: Building2,
    tag: "Construcción",
    title: "Construcción",
    desc: "Hierros, aceros y materiales de construcción para obras de gran envergadura y proyectos comerciales.",
    products: [
      "Hierros ADN",
      "Perfiles C · UPN · LPN",
      "Mallas estructurales",
      "Caños rectangulares y redondos",
    ],
    image:
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80",
  },
  {
    icon: Home,
    tag: "Hogar",
    title: "Tu Propio Hogar",
    desc: "Todo lo que necesitás para mejorar, ampliar o construir tu hogar con la mejor calidad.",
    products: [
      "Ángulos y planchuelas",
      "Perfiles Tee",
      "Pegamentos Weber",
      "Impermeabilizantes y revestimientos",
    ],
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80",
  },
];

export default function Products() {
  return (
    <section id="productos" className="bg-zinc-900 py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-[#E85020] text-xs font-bold uppercase tracking-widest">
            Productos
          </span>
          <h2 className="mt-4 text-4xl sm:text-5xl font-black tracking-tight text-white">
            Todo lo que necesitás
            <br />
            <span className="text-zinc-400">para construir mejor.</span>
          </h2>
          <p className="mt-4 text-zinc-400 text-lg max-w-xl mx-auto">
            Stock permanente en materiales de construcción, rurales y para el
            hogar. Asesoramiento técnico incluido.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {categories.map((cat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="group bg-zinc-950 border border-zinc-800 rounded-2xl overflow-hidden hover:border-[#E85020]/40 transition-all duration-300"
            >
              {/* Image */}
              <div className="relative h-44 overflow-hidden">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                  style={{ backgroundImage: `url('${cat.image}')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/50 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="bg-[#E85020]/15 border border-[#E85020]/30 text-[#E85020] text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full flex items-center gap-1.5">
                    <cat.icon size={11} />
                    {cat.tag}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-black text-white mb-2">
                  {cat.title}
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed mb-5">
                  {cat.desc}
                </p>
                <ul className="space-y-2 mb-6">
                  {cat.products.map((p) => (
                    <li
                      key={p}
                      className="flex items-center gap-2 text-zinc-300 text-sm"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-[#E85020] shrink-0" />
                      {p}
                    </li>
                  ))}
                </ul>
                <a
                  href="https://wa.me/+5493584112763"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#E85020] font-semibold text-sm hover:gap-3 transition-all duration-200"
                >
                  Consultar por WhatsApp
                  <ArrowRight size={15} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
