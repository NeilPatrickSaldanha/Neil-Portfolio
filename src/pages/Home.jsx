import Hero from '../components/Hero';
import Featured from '../components/Featured';
import ProjectList from '../components/ProjectList';
import About from '../components/About';
import Skills from '../components/Skills';
import Experience from '../components/Experience';
import Contact from '../components/Contact';

// One steady dark background for the whole page (no colour wipe between sections).
export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Featured />
      <ProjectList />
      <Skills />
      <Experience />
      <Contact />
    </main>
  );
}
