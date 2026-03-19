import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import StatsBar from "@/components/StatsBar";
import About from "@/components/About";
import Products from "@/components/Products";
import Projects from "@/components/Projects";
import Revestimientos from "@/components/Revestimientos";
import Brands from "@/components/Brands";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <StatsBar />
        <About />
        <Products />
        <Projects />
        <Revestimientos />
        <Brands />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
