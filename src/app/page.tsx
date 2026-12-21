import Navigation from '@/components/sections/Navigation';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Skills from '@/components/sections/Skills';
import Experience from '@/components/sections/Experience';
import Projects from '@/components/sections/Projects';
import Principles from '@/components/sections/Principles';
import Education from '@/components/sections/Education';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import { ScrollProvider } from '@/lib/ScrollContext';

export default function Home() {
  return (
    <ScrollProvider>
      <>
        <Navigation />
        <main className="min-h-screen">
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Principles />
          <Education />
          <Contact />
        </main>
        <Footer />
      </>
    </ScrollProvider>
  );
}