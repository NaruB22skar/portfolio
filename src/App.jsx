import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

import Loader from './components/Loader';
import AnimatedCursor from './components/AnimatedCursor';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import Education from './sections/Education';
import Contact from './sections/Contact';

import { useTheme, useActiveSection } from './hooks';

const SECTIONS = ['home', 'about', 'skills', 'experience', 'projects', 'education', 'contact'];

export default function App() {
  const [loading, setLoading] = useState(true);
  const { isDark, toggleTheme } = useTheme();
  const activeSection = useActiveSection(SECTIONS);

  return (
    <div className={`${isDark ? 'dark' : ''} bg-gray-950 text-white min-h-screen`}>
      <AnimatedCursor />

      <AnimatePresence mode="wait">
        {loading && (
          <Loader key="loader" onDone={() => setLoading(false)} />
        )}
      </AnimatePresence>

      {!loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Navbar isDark={isDark} toggleTheme={toggleTheme} activeSection={activeSection} />

          <main>
            <Hero />
            <About />
            <Skills />
            <Experience />
            <Projects />
            <Education />
            <Contact />
          </main>

          <Footer />
        </motion.div>
      )}
    </div>
  );
}
