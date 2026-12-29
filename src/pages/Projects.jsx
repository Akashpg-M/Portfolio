import { PROJECTS } from '../constants';
import { FiArrowUpRight, FiGithub } from 'react-icons/fi';

const Projects = () => {
  return (
    <div>
      <h2 className="section-heading text-2xl sm:text-3xl mb-10">Projects</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PROJECTS.map((project, index) => (
          <article
            key={index}
            className="surface-card overflow-hidden flex flex-col"
          >
            {project.image && (
              <div
                className="overflow-hidden"
                style={{ borderBottom: '1px solid var(--border)' }}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-44 object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-300"
                  loading="lazy"
                />
              </div>
            )}

            <div className="p-6 flex flex-col flex-grow">
              <div className="flex items-start justify-between gap-3 mb-2">
                <h3 className="text-base font-semibold text-light-text dark:text-dark-text leading-snug">
                  {project.title}
                </h3>
                {project.category && (
                  <span className="mono-pill px-2 py-0.5 text-[11px] font-medium rounded whitespace-nowrap shrink-0">
                    {project.category}
                  </span>
                )}
              </div>

              <p
                className="text-sm leading-relaxed mb-4"
                style={{ color: 'var(--text-secondary)' }}
              >
                {project.description}
              </p>

              {project.highlights && project.highlights.length > 0 && (
                <ul className="list-disc pl-4 space-y-1.5 text-sm text-light-text-alt dark:text-dark-text-alt mb-5">
                  {project.highlights.map((item, idx) => (
                    <li key={idx} className="leading-relaxed">
                      {item}
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-auto">
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="mono-pill px-2 py-0.5 text-[11px] font-medium rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {(project.link || project.github) && (
                  <div
                    className="flex items-center gap-5 pt-4"
                    style={{ borderTop: '1px solid var(--border)' }}
                  >
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm text-light-text-alt dark:text-dark-text-alt hover:text-light-text dark:hover:text-dark-text transition-colors"
                      >
                        <FiGithub className="w-4 h-4" />
                        <span>Source</span>
                      </a>
                    )}
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm text-light-text-alt dark:text-dark-text-alt hover:text-light-text dark:hover:text-dark-text transition-colors"
                      >
                        <span>Live Demo</span>
                        <FiArrowUpRight className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default Projects;
