import Background from './components/Background';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';

function App() {
  return (
    <>
      <Background />
      <Navbar />
      <main className="relative z-10 w-full overflow-hidden">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      
      <footer className="py-6 text-center text-slate-500 text-sm glass mt-12 relative z-10">
        <p>© {new Date().getFullYear()} Ajinkya Nadkarni. All rights reserved.</p>
      </footer>
    </>
  );
}

export default App;
