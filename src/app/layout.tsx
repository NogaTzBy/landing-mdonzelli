import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "M. Donzelli y Cía | Materiales de Construcción",
  description:
    "Más de 45 años proveyendo hierros, aceros y materiales de primera calidad en Río Cuarto y la región. Proveedores oficiales de Acindar, Ternium y Saint-Gobain.",
  keywords: [
    "materiales construcción",
    "hierros",
    "aceros",
    "Río Cuarto",
    "Acindar",
    "Saint-Gobain",
  ],
  openGraph: {
    title: "M. Donzelli y Cía | Materiales de Construcción",
    description: "Más de 45 años construyendo confianza en Río Cuarto.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={inter.variable}>
      <body className="bg-zinc-950 text-white antialiased overflow-x-hidden">
        <div className="w-full overflow-x-hidden">{children}</div>
      </body>
    </html>
  );
}
