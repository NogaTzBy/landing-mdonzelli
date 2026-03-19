"use client";

import { motion } from "framer-motion";
import { Truck, Package, Users, Award } from "lucide-react";

const items = [
  { icon: Award, value: "45+", label: "Años de experiencia" },
  { icon: Truck, value: "24hs", label: "Entregas programadas" },
  { icon: Package, value: "Miles", label: "Productos en stock" },
  { icon: Users, value: "1000+", label: "Clientes activos" },
];

export default function StatsBar() {
  return (
    <section className="bg-zinc-900 border-y border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0 md:divide-x md:divide-zinc-800">
          {items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col items-center text-center md:px-8"
            >
              <item.icon size={22} className="text-[#E85020] mb-3" />
              <div className="text-2xl sm:text-3xl font-black text-white">
                {item.value}
              </div>
              <div className="text-zinc-400 text-sm mt-1 uppercase tracking-wide font-medium">
                {item.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
