import { ThemeProvider } from "../components/ThemeProvider";
import ThemeToggle from "../components/ThemeToggle";
import CryptoBackground from "../components/CryptoBackground";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
import Contact from "../components/Contact";

export default function Home() {
  return (
    <ThemeProvider>
      {/* Background Layers */}
      <div className="bg-base" />
      <div className="bg-orbs" />
      <div className="bg-orb-3" />
      <div className="bg-grid" />
      <div className="bg-lines" />
      <div className="bg-noise" />
      <div className="bg-hero-glow" />
      
      {/* Crypto Floating Symbols */}
      <CryptoBackground />

      <Navbar />
      
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>

      <ThemeToggle />
    </ThemeProvider>
  );
}