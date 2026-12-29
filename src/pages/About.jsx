import { ABOUT_PARAGRAPH, EDUCATION } from '../constants';

const About = () => {
  return (
    <div>
      <h2 className="section-heading text-2xl sm:text-3xl mb-8">About</h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-2 space-y-4">
          {ABOUT_PARAGRAPH.map((para, idx) => (
            <p
              key={idx}
              className="text-base leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              {para}
            </p>
          ))}
        </div>

        <div className="surface-card p-5">
          <p className="text-xs font-medium uppercase tracking-wider text-light-text-alt dark:text-dark-text-alt mb-3">
            Education
          </p>
          <h3 className="text-base font-semibold text-light-text dark:text-dark-text">
            {EDUCATION.institution}
          </h3>
          <p className="text-sm text-light-text-alt dark:text-dark-text-alt mt-0.5">
            {EDUCATION.location}
          </p>
          <p
            className="text-sm mt-3 leading-relaxed"
            style={{ color: 'var(--text-secondary)' }}
          >
            {EDUCATION.degree}
          </p>
          <div
            className="mt-4 pt-3 flex items-center justify-between text-xs text-light-text-alt dark:text-dark-text-alt"
            style={{ borderTop: '1px solid var(--border)' }}
          >
            <span>CGPA: {EDUCATION.cgpa}</span>
            <span>{EDUCATION.duration}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
