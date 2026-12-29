import { EXPERIENCE, RESEARCH } from '../constants';
import { FiArrowUpRight } from 'react-icons/fi';

const Experience = () => {
  return (
    <div>
      <h2 className="section-heading text-2xl sm:text-3xl mb-10">Experience</h2>

      {/* Work Experience */}
      <div className="space-y-6 mb-14">
        {EXPERIENCE.map((item, index) => (
          <article key={index} className="surface-card p-6">
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-4">
              <div>
                <h3 className="text-lg font-semibold text-light-text dark:text-dark-text">
                  {item.role}
                </h3>
                <p className="text-sm text-light-text-alt dark:text-dark-text-alt mt-0.5">
                  {item.company} &middot; {item.location}
                </p>
              </div>
              <span className="text-sm text-light-text-alt dark:text-dark-text-alt whitespace-nowrap">
                {item.duration}
              </span>
            </div>

            <ul
              className="list-disc pl-5 space-y-2 text-sm leading-relaxed mb-5"
              style={{ color: 'var(--text-secondary)' }}
            >
              {item.highlights.map((bullet, idx) => (
                <li key={idx}>{bullet}</li>
              ))}
            </ul>

            {item.technologies?.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {item.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="mono-pill px-2.5 py-0.5 text-xs font-medium rounded-md"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>

      {/* Research */}
      <h3 className="text-lg font-semibold tracking-tight text-light-text dark:text-dark-text mb-5">
        Research
      </h3>

      <div className="space-y-6">
        {RESEARCH.map((item, index) => (
          <article key={index} className="surface-card p-6">
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-4">
              <div>
                <h4 className="text-lg font-semibold text-light-text dark:text-dark-text">
                  {item.title}
                </h4>
                {item.institution && (
                  <p className="text-sm text-light-text-alt dark:text-dark-text-alt mt-0.5">
                    {item.institution}
                  </p>
                )}
              </div>
              {item.status && (
                <span className="mono-pill px-2.5 py-0.5 text-xs font-medium rounded-md whitespace-nowrap self-start">
                  {item.status}
                </span>
              )}
            </div>

            <ul
              className="list-disc pl-5 space-y-2 text-sm leading-relaxed mb-5"
              style={{ color: 'var(--text-secondary)' }}
            >
              {item.highlights.map((bullet, idx) => (
                <li key={idx}>{bullet}</li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {item.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="mono-pill px-2.5 py-0.5 text-xs font-medium rounded-md"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {item.github && (
                <a
                  href={item.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-medium text-light-text-alt dark:text-dark-text-alt hover:text-light-text dark:hover:text-dark-text transition-colors whitespace-nowrap"
                >
                  <span>Repository</span>
                  <FiArrowUpRight className="w-4 h-4" />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default Experience;
