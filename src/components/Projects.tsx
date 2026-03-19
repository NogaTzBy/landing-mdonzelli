"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "Puente Colgante",
    location: "Río Cuarto",
    category: "Infraestructura",
    desc: "Obra histórica diseñada para unir márgenes y mejorar la conectividad urbana con una estructura colgante única en la región.",
    image:
      "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Paseo de la Ribera",
    location: "Centro Comercial",
    category: "Comercial",
    desc: "Más de 15.000 m² con locales exclusivos, cuatro salas de cine, patio de comidas y torres de oficinas.",
    image:
      "https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Torre Libertad",
    location: "Río Cuarto",
    category: "Residencial",
    desc: "Edificio mixto de 15 pisos y 20.000 m² con cocheras, locales, oficinas y departamentos.",
    image:
      "https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Augusta Good Life",
    location: "Golf Club",
    category: "Residencial",
    desc: "Complejo residencial con unidades de 60 a 190 m² y más de 2.500 m² de áreas verdes.",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Bucaré Altus",
    location: "Av. Marconi",
    category: "Torres",
    desc: "Torre de 20 pisos con departamentos de 1, 2 y 3 dormitorios. Coworking, gimnasio y terraza con pileta.",
    image:
      "https://images.unsplash.com/photo-1464938050520-ef2270bb8ce8?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Complejo Mercomax",
    location: "Distrito Comercial",
    category: "Comercial",
    desc: "Polo de 25.000 m² con 65 locales comerciales, oficinas y cines.",
    image:
      "https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=800&q=80",
  },
];

const categoryColors: Record<string, string> = {
  Infraestructura: "bg-blue-500/15 border-blue-500/30 text-blue-400",
  Comercial: "bg-purple-500/15 border-purple-500/30 text-purple-400",
  Residencial: "bg-emerald-500/15 border-emerald-500/30 text-emerald-400",
  Torres: "bg-[#E85020]/15 border-[#E85020]/30 text-[#E85020]",
};

export default function Projects() {
  return (
    <section id="proyectos" className="bg-zinc-950 py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
        >
          <div>
            <span className="text-[#E85020] text-xs font-bold uppercase tracking-widest">
              Proyectos
            </span>
            <h2 className="mt-4 text-4xl sm:text-5xl font-black tracking-tight text-white">
              Obras emblemáticas{" "}
              <br />
              <span className="text-zinc-400">de Río Cuarto.</span>
            </h2>
          </div>
          <p className="text-zinc-400 text-base max-w-sm">
            Más de 45 años acompañando a desarrollistas, constructores y
            familias a concretar sus proyectos.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((proj, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative rounded-2xl overflow-hidden cursor-pointer"
            >
              {/* Image */}
              <div className="relative h-56 sm:h-64 overflow-hidden">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url('${proj.image}')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-black/20" />

                {/* Category badge */}
                <div className="absolute top-4 left-4">
                  <span
                    className={`text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full border ${categoryColors[proj.category]}`}
                  >
                    {proj.category}
                  </span>
                </div>

                {/* Arrow */}
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-8 h-8 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg flex items-center justify-center">
                    <ArrowUpRight size={14} className="text-white" />
                  </div>
                </div>

                {/* Content overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <div className="text-zinc-400 text-xs font-medium uppercase tracking-wide mb-1">
                    {proj.location}
                  </div>
                  <h3 className="text-white font-bold text-lg mb-1">
                    {proj.title}
                  </h3>
                  <p className="text-zinc-400 text-sm leading-snug opacity-0 group-hover:opacity-100 transition-opacity duration-300 max-h-0 group-hover:max-h-20 overflow-hidden">
                    {proj.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-12 text-center"
        >
          <a
            href="https://wa.me/+5493584112763"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-white font-semibold px-8 py-4 rounded-xl text-sm transition-all duration-200"
          >
            Tenés un proyecto en mente? Consultanos →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
