import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { BackToTop, CursorGlow, ScrollProgress } from "@/components/fx";
import QuickView from "@/components/QuickView";

const Index = () => (
  <div className="relative min-h-screen w-full overflow-x-clip bg-background text-foreground">
    <a
      href="#about"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
    >
      Skip to content
    </a>
    <ScrollProgress />
    <CursorGlow />
    <Navbar />
    <main className="relative z-[1]">
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Education />
      <Contact />
    </main>
    <Footer />
    <BackToTop />
    <QuickView />
  </div>
);

export default Index;
