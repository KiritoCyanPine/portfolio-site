import Hero from './components/Hero';
import Skills from './components/Skills';
import Experience from './components/Experience';
import GitHubProjects from './components/GitHubProjects';
import Contact from './components/Contact';
import Navigation from './components/Navigation';
import Footer from './components/Footer';

export default function Home() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen">
        <Hero />
        <Skills />
        <Experience />
        <GitHubProjects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
