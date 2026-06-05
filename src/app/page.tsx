import ScrollyCanvas from "@/components/ScrollyCanvas";
import About from "@/components/About";
import Company from "@/components/Company";
import Products from "@/components/Products";
import Skills from "@/components/Skills";
import Timeline from "@/components/Timeline";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="bg-[#050505] min-h-screen selection:bg-electric-blue/30 selection:text-white">
      <ScrollyCanvas />
      <About />
      <Company />
      <Products />
      <Skills />
      <Timeline />
      <Contact />
    </main>
  );
}
