import { FiMail, FiPhone, FiArrowUpRight } from 'react-icons/fi';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';
import { CONTACT } from '../constants';

const contactLinks = [
  {
    name: 'Email',
    value: CONTACT.email,
    icon: <FiMail className="w-4 h-4" />,
    href: `mailto:${CONTACT.email}`,
    external: false,
  },
  {
    name: 'LinkedIn',
    value: 'linkedin.com/in/akash-m-50951828a',
    icon: <FaLinkedin className="w-4 h-4" />,
    href: CONTACT.linkedin,
    external: true,
  },
  {
    name: 'GitHub',
    value: 'github.com/Akashpg-M',
    icon: <FaGithub className="w-4 h-4" />,
    href: CONTACT.github,
    external: true,
  },
  {
    name: 'LeetCode',
    value: 'leetcode.com/u/MAkash_2023',
    icon: <SiLeetcode className="w-4 h-4" />,
    href: CONTACT.leetcode,
    external: true,
  },
];

export default function Contact() {
  return (
    <div className="max-w-2xl">
      <h2 className="section-heading text-2xl sm:text-3xl mb-4">Contact</h2>
      <p
        className="text-base leading-relaxed mb-8"
        style={{ color: 'var(--text-secondary)' }}
      >
        I&apos;m open to discussing software engineering roles, AI/systems projects, and research collaborations. Feel free to reach out directly.
      </p>

      <div className="surface-card divide-y" style={{ borderColor: 'var(--border)' }}>
        {contactLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            target={link.external ? '_blank' : undefined}
            rel={link.external ? 'noopener noreferrer' : undefined}
            className="flex items-center justify-between gap-4 px-5 py-3.5 text-sm transition-colors duration-150 hover:bg-light-background-alt dark:hover:bg-dark-background-alt first:rounded-t-lg last:rounded-b-lg"
            style={{ borderColor: 'var(--border)' }}
          >
            <div className="flex items-center gap-3 text-light-text dark:text-dark-text font-medium min-w-[110px]">
              <span className="text-light-text-alt dark:text-dark-text-alt">{link.icon}</span>
              <span>{link.name}</span>
            </div>
            <div className="flex items-center gap-2 text-light-text-alt dark:text-dark-text-alt truncate">
              <span className="truncate">{link.value}</span>
              <FiArrowUpRight className="w-4 h-4 shrink-0" />
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
