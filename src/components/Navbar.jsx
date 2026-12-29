import { useState, useEffect, useCallback } from 'react';
import { useTheme } from '../context/ThemeContext';
import { FiSun, FiMoon, FiMenu, FiX } from 'react-icons/fi';

const sections = [
  { id: 'about', name: 'About' },
  { id: 'experience', name: 'Experience' },
  { id: 'technologies', name: 'Skills' },
  { id: 'projects', name: 'Projects' },
  { id: 'certificates', name: 'Certificates' },
  { id: 'contact', name: 'Contact' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  const { isDarkMode, toggleTheme } = useTheme();

  const handleThemeToggle = useCallback(() => {
    toggleTheme();
  }, [toggleTheme]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 120;
      if (scrollPos < 260) {
        setActiveSection('');
        return;
      }
      for (const section of sections) {
        const el = document.getElementById(section.id);
        if (el) {
          const top = el.offsetTop;
          const bottom = top + el.offsetHeight;
          if (scrollPos >= top && scrollPos < bottom) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md transition-colors duration-200"
      style={{
        backgroundColor: isDarkMode ? 'rgba(17, 17, 19, 0.85)' : 'rgba(250, 250, 250, 0.85)',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <nav className="max-w-5xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        <button
          onClick={() => scrollToSection('home')}
          className="text-sm font-semibold tracking-tight text-light-text dark:text-dark-text hover:opacity-75 transition-opacity cursor-pointer"
        >
          Akash M
        </button>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-1">
          {sections.map(({ id, name }) => {
            const isActive = activeSection === id;
            return (
              <button
                key={id}
                onClick={() => scrollToSection(id)}
                className={`px-3 py-1.5 rounded-md text-sm transition-colors duration-150 cursor-pointer ${
                  isActive
                    ? 'font-medium text-light-text dark:text-dark-text bg-light-background-alt dark:bg-dark-background-alt'
                    : 'text-light-text-alt dark:text-dark-text-alt hover:text-light-text dark:hover:text-dark-text'
                }`}
              >
                {name}
              </button>
            );
          })}

          <div className="w-px h-4 mx-2" style={{ backgroundColor: 'var(--border)' }} />

          <button
            onClick={handleThemeToggle}
            className="p-2 rounded-md text-light-text-alt dark:text-dark-text-alt hover:text-light-text dark:hover:text-dark-text hover:bg-light-background-alt dark:hover:bg-dark-background-alt transition-colors duration-150 cursor-pointer"
            aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDarkMode ? 'Light mode' : 'Dark mode'}
          >
            {isDarkMode ? <FiSun className="w-4 h-4" /> : <FiMoon className="w-4 h-4" />}
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="md:hidden flex items-center gap-1">
          <button
            onClick={handleThemeToggle}
            className="p-2 rounded-md text-light-text-alt dark:text-dark-text-alt hover:text-light-text dark:hover:text-dark-text transition-colors"
            aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDarkMode ? <FiSun className="w-4 h-4" /> : <FiMoon className="w-4 h-4" />}
          </button>

          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle navigation menu"
            className="p-2 rounded-md text-light-text-alt dark:text-dark-text-alt hover:text-light-text dark:hover:text-dark-text transition-colors"
          >
            {isOpen ? <FiX className="w-5 h-5" /> : <FiMenu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div
          className="md:hidden px-5 pb-4 pt-2 space-y-1"
          style={{
            backgroundColor: 'var(--bg)',
            borderTop: '1px solid var(--border)',
          }}
        >
          {sections.map(({ id, name }) => (
            <button
              key={id}
              onClick={() => scrollToSection(id)}
              className={`block w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${
                activeSection === id
                  ? 'font-medium text-light-text dark:text-dark-text bg-light-background-alt dark:bg-dark-background-alt'
                  : 'text-light-text-alt dark:text-dark-text-alt hover:text-light-text dark:hover:text-dark-text'
              }`}
            >
              {name}
            </button>
          ))}
        </div>
      )}
    </header>
  );
};

export default Navbar;
