import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { FiArrowRight, FiDownload, FiMail } from 'react-icons/fi';
import { SiLeetcode } from 'react-icons/si';
import { motion } from 'framer-motion';
import { HERO_CONTENT, CONTACT, EDUCATION } from '../constants';

const Home = () => {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const socialLinks = [
    { icon: <FaGithub className="w-4 h-4" />, href: CONTACT.github, label: 'GitHub' },
    { icon: <FaLinkedin className="w-4 h-4" />, href: CONTACT.linkedin, label: 'LinkedIn' },
    { icon: <SiLeetcode className="w-4 h-4" />, href: CONTACT.leetcode, label: 'LeetCode' },
    { icon: <FiMail className="w-4 h-4" />, href: `mailto:${CONTACT.email}`, label: 'Email' },
  ];

  return (
    <section
      id="home"
      className="pt-32 pb-20 sm:pt-40 sm:pb-24 max-w-5xl mx-auto px-5 sm:px-8"
    >
      <motion.div
        className="max-w-2xl"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
      >
        <p className="text-sm font-medium text-light-text-alt dark:text-dark-text-alt mb-4">
          {EDUCATION.location}
        </p>

        <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-tight text-light-text dark:text-dark-text">
          Akash M
        </h1>

        <p className="mt-2 text-lg sm:text-xl font-medium text-light-text-alt dark:text-dark-text-alt">
          Software Developer &amp; AI Engineer
        </p>

        <p
          className="mt-6 text-base sm:text-lg leading-relaxed"
          style={{ color: 'var(--text-secondary)' }}
        >
          {HERO_CONTENT} Currently pursuing B.Tech CSE (IoT) at {EDUCATION.institution} and working as a Machine Learning Intern at Hypertangent Technologies.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <button
            onClick={scrollToProjects}
            className="primary-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-md text-sm font-medium cursor-pointer"
          >
            <span>View Projects</span>
            <FiArrowRight className="w-4 h-4" />
          </button>

          <a
            href={`${import.meta.env.BASE_URL}Resume.pdf`}
            download="Akash_M_Resume.pdf"
            className="secondary-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-md text-sm font-medium"
          >
            <FiDownload className="w-4 h-4" />
            <span>Resume</span>
          </a>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-5">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.label === 'Email' ? undefined : '_blank'}
              rel={link.label === 'Email' ? undefined : 'noopener noreferrer'}
              className="inline-flex items-center gap-2 text-sm text-light-text-alt dark:text-dark-text-alt hover:text-light-text dark:hover:text-dark-text transition-colors duration-150"
            >
              {link.icon}
              <span>{link.label}</span>
            </a>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Home;
