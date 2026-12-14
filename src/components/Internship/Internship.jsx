import { Briefcase, Building2, Calendar, ShoppingBag, CheckCircle2, Info } from 'lucide-react';
import { internshipInfo } from '../../data/portfolioData';
import './Internship.css';

export default function Internship() {
  const hasCompany = Boolean(internshipInfo.companyName?.trim());
  const hasDuration = Boolean(internshipInfo.duration?.trim());

  return (
    <section id="internship" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <Briefcase size={14} aria-hidden="true" />
            <span>Internship</span>
          </span>
          <h2 className="section-title">
            Practical <span className="gradient-text">Internship Experience</span>
          </h2>
          <p className="section-subtitle">
            Applying foundational frontend web development skills in real project work.
          </p>
        </div>

        <div className="card internship-card">
          <div className="internship-header">
            <div className="internship-icon-box" aria-hidden="true">
              <ShoppingBag size={26} />
            </div>

            <div className="internship-title-group">
              <span className="internship-role-label">{internshipInfo.role}</span>
              <h3>Project: {internshipInfo.project}</h3>

              <div className="internship-meta-row">
                <div className="internship-meta-chip">
                  <Building2 size={15} aria-hidden="true" />
                  {hasCompany ? (
                    <span>{internshipInfo.companyName}</span>
                  ) : (
                    <span className="placeholder-text">
                      {internshipInfo.companyPlaceholder}
                    </span>
                  )}
                </div>

                <div className="internship-meta-chip">
                  <Calendar size={15} aria-hidden="true" />
                  {hasDuration ? (
                    <span>{internshipInfo.duration}</span>
                  ) : (
                    <span className="placeholder-text">
                      {internshipInfo.durationPlaceholder}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          <p className="internship-summary">{internshipInfo.summary}</p>

          <div className="internship-bottom-grid">
            <div className="internship-deliverables">
              <h4>Key Work &amp; Learnings</h4>
              <ul>
                {internshipInfo.deliverables.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={16} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="internship-tech-box">
              <h4>Technologies Used</h4>
              <div className="internship-tech-pills">
                {internshipInfo.technologies.map((tech) => (
                  <span key={tech} className="internship-tech-pill">
                    {tech}
                  </span>
                ))}
              </div>

              {(!hasCompany || !hasDuration) && (
                <div className="internship-edit-note">
                  <Info size={15} aria-hidden="true" />
                  <span>
                    Company name and dates are left as editable placeholders in{' '}
                    <code>src/data/portfolioData.js</code>.
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
