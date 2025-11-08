
import Header from "@/components/Header";
import Hero from '@/components/Hero';
import Formation from '@/components/Formation';
import Experience from '@/components/Experience';
import Projets from '@/components/Projets';
import Skills from '@/components/Skills';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
        <section id="formation" >
        <Formation/>
      </section>
      <section id="experience">
      <Experience />
      </section>
      <section id="projets">
        <Projets />
      </section>
      <section id="skills">
      <Skills />
      </section>
      <section id="contact">
      <Contact />
      </section>
      <Footer />
      
    </main>
  );
}
