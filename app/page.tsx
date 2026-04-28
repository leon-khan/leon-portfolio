import Nav from './components/Nav';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import content from '@/content.json';

export default function Home() {
  return (
    <>
      <Nav name={content.hero.name} />
      <main>
        <Hero hero={content.hero} />
        <About about={content.about} />
        <Skills skills={content.skills} />
        <Projects projects={content.projects} />
        <Contact contact={content.contact} />
      </main>
      <Footer footer={content.footer} about={content.about} />
    </>
  );
}
