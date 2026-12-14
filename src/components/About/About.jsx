import { User, Laptop, Target, BookOpen } from 'lucide-react';
import { personalInfo } from '../../data/portfolioData';
import './About.css';

const ABOUT_PILLARS = [
  {
    icon: Laptop,
    title: 'Web Development',
    description: 'Building responsive, accessible interfaces with HTML5, CSS3, JavaScript, and React.js.',
  },
  {
    icon: BookOpen,
    title: 'Continuous Learning',
    description: 'Expanding technical foundations across programming languages, SQL, and modern frameworks.',
  },
  {
    icon: Target,
    title: 'IT Career Focus',
    description: 'Driven to contribute practical software solutions in collaborative engineering teams.',
  },
];

export default function About() {
  return (
    <section id="about" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <User size={14} aria-hidden="true" />
            <span>About Me</span>
          </span>
          <h2 className="section-title">
            Driven by Curiosity &amp; <span className="gradient-text">Practical Craft</span>
          </h2>
          <p className="section-subtitle">
            Computer Science undergraduate combining analytical problem solving with creative design.
          </p>
        </div>

        <div className="about-grid">
          <div className="card about-story-card">
            <div className="about-story-header">
              <div className="about-avatar-mini" aria-hidden="true">
                {personalInfo.initials}
              </div>
              <div>
                <h3>{personalInfo.name}</h3>
                <p>B.Sc Computer Science • Prince Shree Venkateshwar Arts and Science College</p>
              </div>
            </div>

            <p className="about-bio-text">{personalInfo.aboutBio}</p>

            <div className="about-meta-grid">
              <div className="about-meta-item">
                <span className="meta-label">University</span>
                <span className="meta-value">Madras University</span>
              </div>
              <div className="about-meta-item">
                <span className="meta-label">Academic Period</span>
                <span className="meta-value">2024–2027</span>
              </div>
              <div className="about-meta-item">
                <span className="meta-label">Academic Percentage</span>
                <span className="meta-value">76.55%</span>
              </div>
              <div className="about-meta-item">
                <span className="meta-label">Career Goal</span>
                <span className="meta-value">Software &amp; Web Developer</span>
              </div>
            </div>
          </div>

          <div className="about-pillars">
            {ABOUT_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div key={pillar.title} className="card about-pillar-card">
                  <div className="pillar-icon-box" aria-hidden="true">
                    <Icon size={22} />
                  </div>
                  <div>
                    <h4>{pillar.title}</h4>
                    <p>{pillar.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
