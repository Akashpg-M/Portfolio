import { Certificates as CertificateData } from '../constants';
import { FiArrowUpRight } from 'react-icons/fi';

const Certificates = () => {
  return (
    <div>
      <h2 className="section-heading text-2xl sm:text-3xl mb-10">
        Certifications &amp; Coursework
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {CertificateData.map((certificate, index) => (
          <article key={index} className="surface-card p-5 flex flex-col">
            <p className="text-xs text-light-text-alt dark:text-dark-text-alt mb-1.5">
              {certificate.provider}
            </p>
            <h3 className="text-sm font-semibold text-light-text dark:text-dark-text leading-snug mb-2">
              {certificate.title}
            </h3>
            <p
              className="text-sm leading-relaxed mb-4 flex-grow"
              style={{ color: 'var(--text-secondary)' }}
            >
              {certificate.description}
            </p>

            {certificate.links && certificate.links.length > 0 ? (
              <div
                className="mt-auto pt-3 flex flex-wrap gap-x-4 gap-y-2"
                style={{ borderTop: '1px solid var(--border)' }}
              >
                {certificate.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-light-text-alt dark:text-dark-text-alt hover:text-light-text dark:hover:text-dark-text transition-colors"
                  >
                    <span>{link.label}</span>
                    <FiArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                ))}
              </div>
            ) : (
              certificate.certificateLink && (
                <div
                  className="mt-auto pt-3"
                  style={{ borderTop: '1px solid var(--border)' }}
                >
                  <a
                    href={certificate.certificateLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-light-text-alt dark:text-dark-text-alt hover:text-light-text dark:hover:text-dark-text transition-colors"
                  >
                    <span>View Certificate</span>
                    <FiArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              )
            )}
          </article>
        ))}
      </div>
    </div>
  );
};

export default Certificates;
