import {
  Cpu,
  Code,
  Database,
  Layout,
  Palette,
  Braces,
  Atom,
  MessageSquare,
  Users,
  Lightbulb,
  Clock,
} from 'lucide-react';
import { technicalSkills, softSkills } from '../../data/portfolioData';
import './Skills.css';

const TECH_ICONS = {
  Java: Code,
  SQL: Database,
  HTML: Layout,
  CSS: Palette,
  JavaScript: Braces,
  'React.js': Atom,
};

const SOFT_ICONS = {
  Communication: MessageSquare,
  Teamwork: Users,
  'Problem Solving': Lightbulb,
  'Time Management': Clock,
};

export default function Skills() {
  return (
    <section id="skills" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <Cpu size={14} aria-hidden="true" />
            <span>Skills &amp; Strengths</span>
          </span>
          <h2 className="section-title">
            Technical &amp; <span className="gradient-text">Soft Skills</span>
          </h2>
          <p className="section-subtitle">
            Core web technologies, foundational programming skills, and workplace strengths.
          </p>
        </div>

        <div className="skills-group">
          <div className="skills-group-header">
            <h3>Technical Skills</h3>
            <span>6 Core Technologies</span>
          </div>

          <div className="tech-skills-grid">
            {technicalSkills.map((skill) => {
              const Icon = TECH_ICONS[skill.name] || Code;
              return (
                <div key={skill.name} className="card tech-skill-card">
                  <div className="skill-card-head">
                    <div className="skill-icon-badge" aria-hidden="true">
                      <Icon size={22} />
                    </div>
                    <div className="skill-badges-row">
                      <span className="skill-category-tag">{skill.category}</span>
                      {skill.level && (
                        <span className="skill-level-tag">{skill.level}</span>
                      )}
                    </div>
                  </div>

                  <h4>
                    {skill.name}
                    {skill.level ? ` – ${skill.level}` : ''}
                  </h4>
                  <p>{skill.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="skills-group soft-skills-group">
          <div className="skills-group-header">
            <h3>Soft Skills</h3>
            <span>Professional Attributes</span>
          </div>

          <div className="soft-skills-grid">
            {softSkills.map((skill) => {
              const Icon = SOFT_ICONS[skill.name] || Lightbulb;
              return (
                <div key={skill.name} className="card soft-skill-card">
                  <div className="soft-skill-icon" aria-hidden="true">
                    <Icon size={20} />
                  </div>
                  <h4>{skill.name}</h4>
                  <p>{skill.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
