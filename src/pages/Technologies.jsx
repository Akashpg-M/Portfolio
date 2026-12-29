const skillGroups = [
  {
    title: 'Languages',
    items: ['Python', 'C++', 'Golang', 'Java', 'SQL', 'JavaScript', 'TypeScript'],
  },
  {
    title: 'Frameworks & Libraries',
    items: ['ReactJS', 'Gin', 'Node.js', 'Express.js', 'Prisma', 'Next.js', 'Tailwind CSS', 'REST APIs', 'JWT Authentication'],
  },
  {
    title: 'Databases & Infrastructure',
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'SQLite', 'Qdrant', 'Git', 'Docker', 'AWS', 'Linux'],
  },
  {
    title: 'AI Engineering',
    items: ['RAG', 'LLM Workflows', 'Agents', 'Knowledge Graphs', 'Tool Calling', 'Model Evaluation'],
  },
  {
    title: 'Core Concepts',
    items: ['Distributed Systems', 'System Design', 'Data Structures', 'API Development', 'OOPs', 'OS', 'DBMS'],
  },
];

const Technologies = () => {
  return (
    <div>
      <h2 className="section-heading text-2xl sm:text-3xl mb-10">Skills</h2>

      <div className="surface-card divide-y" style={{ borderColor: 'var(--border)' }}>
        {skillGroups.map((group) => (
          <div
            key={group.title}
            className="grid grid-cols-1 md:grid-cols-4 gap-3 md:gap-6 p-5 sm:p-6"
            style={{ borderColor: 'var(--border)' }}
          >
            <h3 className="text-sm font-medium text-light-text-alt dark:text-dark-text-alt">
              {group.title}
            </h3>
            <div className="md:col-span-3 flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <span
                  key={skill}
                  className="mono-pill px-2.5 py-1 text-xs font-medium rounded-md"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Technologies;
