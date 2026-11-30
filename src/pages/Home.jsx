import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Hero from "../components/Hero";
import About from "../components/About";
import Skills from "../components/Skills";
import Portfolio from "../components/Portfolio";
import Contact from "../components/Contact";
import { scrollToId } from "../components/Header";
import Experience from "../components/Experience";

export default function Home() {
  const { state } = useLocation();
  const target = state?.scrollTo;

  // Datang dari halaman detail -> langsung ke section yang dipilih
  useEffect(() => {
    if (!target) return;
    const timer = setTimeout(() => scrollToId(target), 80);
    return () => clearTimeout(timer);
  }, [target]);

  return (
    <>
      <Hero />
      <div className="light-zone">
        <About />
        <Skills />
        <Experience />
      </div>
      <Portfolio />
      <Contact />
    </>
  );
}
