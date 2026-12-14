import { GraduationCap, Calendar, Building2, Award, CheckCircle2 } from 'lucide-react';
import { educationList } from '../../data/portfolioData';
import './Education.css';

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <GraduationCap size={14} aria-hidden="true" />
            <span>Education</span>
          </span>
          <h2 className="section-title">
            Academic <span className="gradient-text">Qualifications</span>
          </h2>
          <p className="section-subtitle">
            Building a strong computer science foundation alongside hands-on web development projects.
          </p>
        </div>

        <div className="education-list">
          {educationList.map((edu) => (
            <article key={edu.id} className="card education-card">
              <div className="education-card-top">
                <div className="education-icon-wrap" aria-hidden="true">
                  <GraduationCap size={28} />
                </div>

                <div className="education-heading-block">
                  <div className="education-badges">
                    <span className="edu-period-badge">
                      <Calendar size={14} aria-hidden="true" />
                      <span>{edu.period}</span>
                    </span>
                    <span className="edu-status-badge">{edu.status}</span>
                  </div>
                  <h3>{edu.degree}</h3>
                  <p className="edu-college">
                    <Building2 size={16} aria-hidden="true" />
                    <span>{edu.college}</span>
                  </p>
                  <p className="edu-university">Affiliated to {edu.university}</p>
                </div>

                <div className="education-score-box">
                  <Award size={20} aria-hidden="true" />
                  <span className="score-label">{edu.scoreLabel}</span>
                  <strong className="score-value">{edu.scoreValue}</strong>
                </div>
              </div>

              <div className="education-details-table-wrap">
                <table className="education-summary-table" aria-label="Academic Summary">
                  <thead>
                    <tr>
                      <th>Degree</th>
                      <th>College</th>
                      <th>University</th>
                      <th>Academic Period</th>
                      <th>Percentage</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>{edu.degree}</td>
                      <td>{edu.college}</td>
                      <td>{edu.university}</td>
                      <td>{edu.period}</td>
                      <td className="score-cell">{edu.scoreValue}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {edu.highlights?.length > 0 && (
                <ul className="education-highlights">
                  {edu.highlights.map((item) => (
                    <li key={item}>
                      <CheckCircle2 size={16} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
