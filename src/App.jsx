import Navbar from './components/Navbar';
import AnimatedSection from './components/AnimatedSection';
import Home from './pages/Home';
import About from './pages/About';
import Experience from './pages/Experience';
import Technologies from './pages/Technologies';
import Projects from './pages/Projects';
import Certificates from './pages/Certificates';
import Contact from './pages/Contact';
import { CONTACT } from './constants';
import { FaLinkedin, FaGithub, FaEnvelope } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';

const App = () => {
  return (
    <div className="min-h-screen bg-light-background text-light-text dark:bg-dark-background dark:text-dark-text transition-colors duration-200">
      <Navbar />
      <main>
        <Home />
        <AnimatedSection id="about">
          <About />
        </AnimatedSection>
        <AnimatedSection id="experience">
          <Experience />
        </AnimatedSection>
        <AnimatedSection id="technologies">
          <Technologies />
        </AnimatedSection>
        <AnimatedSection id="projects">
          <Projects />
        </AnimatedSection>
        <AnimatedSection id="certificates">
          <Certificates />
        </AnimatedSection>
        <AnimatedSection id="contact">
          <Contact />
        </AnimatedSection>
      </main>

      <footer className="section-divider">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-light-text-alt dark:text-dark-text-alt">
            &copy; {new Date().getFullYear()} Akash M
          </p>

          <div className="flex items-center gap-4">
            <a
              href={`mailto:${CONTACT.email}`}
              aria-label="Email"
              className="text-light-text-alt dark:text-dark-text-alt hover:text-light-text dark:hover:text-dark-text transition-colors duration-150"
            >
              <FaEnvelope className="w-4 h-4" />
            </a>
            <a
              href={CONTACT.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-light-text-alt dark:text-dark-text-alt hover:text-light-text dark:hover:text-dark-text transition-colors duration-150"
            >
              <FaGithub className="w-4 h-4" />
            </a>
            <a
              href={CONTACT.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-light-text-alt dark:text-dark-text-alt hover:text-light-text dark:hover:text-dark-text transition-colors duration-150"
            >
              <FaLinkedin className="w-4 h-4" />
            </a>
            <a
              href={CONTACT.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode"
              className="text-light-text-alt dark:text-dark-text-alt hover:text-light-text dark:hover:text-dark-text transition-colors duration-150"
            >
              <SiLeetcode className="w-4 h-4" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
