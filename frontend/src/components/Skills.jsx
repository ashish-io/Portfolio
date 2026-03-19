// ============================================
// Skills Section Component
// ============================================
// Displays a hardcoded list of technologies
// used in this portfolio project.

import './Skills.css';

/** Map skill names to emoji icons */
const SKILL_ICONS = {
  'React': '⚛️',
  'Node.js': '🟢',
  'Express': '🚀',
  'PostgreSQL': '🐘',
  'Prisma': '💎',
  'JavaScript': '💛',
  'HTML & CSS': '🎨',
  'Vite': '⚡',
  'Git & GitHub': '🔀',
  'REST APIs': '🔗',
};

/** Static list of skills */
const staticSkills = [
  { id: 1, name: 'React', level: 'Frontend Library' },
  { id: 2, name: 'Node.js', level: 'Runtime' },
  { id: 3, name: 'Express', level: 'Backend Framework' },
  { id: 4, name: 'PostgreSQL', level: 'Database' },
  { id: 5, name: 'Prisma', level: 'ORM' },
  { id: 6, name: 'Vite', level: 'Build Tool' },
  { id: 7, name: 'JavaScript', level: 'Language' },
  { id: 8, name: 'HTML & CSS', level: 'Markup & Style' },
  { id: 9, name: 'Git & GitHub', level: 'Version Control' },
  { id: 10, name: 'REST APIs', level: 'Architecture' },
];

export default function Skills() {
  return (
    <section id="skills" className="skills section" aria-label="Skills">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-label">Skills</span>
          <h2 className="section-title">Built With</h2>
          <p className="section-subtitle">
            Technologies and tools powering this portfolio project
          </p>
        </div>

        {/* Skills Grid */}
        <div className="skills-grid">
          {staticSkills.map((skill, index) => (
            <div
              key={skill.id}
              className="skill-card glass-card fade-in-up"
              style={{ animationDelay: `${index * 0.08}s` }}
            >
              <div className="skill-icon" aria-hidden="true">
                {SKILL_ICONS[skill.name] || '🛠️'}
              </div>
              <h3 className="skill-name">{skill.name}</h3>
              <span className="skill-level">{skill.level}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
