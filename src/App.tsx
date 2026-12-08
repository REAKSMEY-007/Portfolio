import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import Projects from "./components/sections/Projects";
import Skills from "./components/sections/Skills";
import Experience from "./components/sections/Experience";
import Contact from "./components/sections/Contact";
import FloatingAiRobot from "./components/ui/FloatingAiRobot";
import TechBackground from "./components/ui/TechBackground";
import { useTheme } from "./hooks/useTheme";

export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-indigo-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <TechBackground />

      <div className="relative z-10 flex min-h-screen flex-col overflow-x-hidden bg-transparent">
        <Navbar theme={theme} toggleTheme={toggleTheme} />
        <main className="relative z-10 flex-1 bg-transparent">
          <Hero />
          <Projects />
          <Skills />
          <Experience />
          <Contact />
        </main>
        <Footer />
      </div>

      <FloatingAiRobot />
    </>
  );
}
