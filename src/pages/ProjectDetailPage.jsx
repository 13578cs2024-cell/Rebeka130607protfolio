import { useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  Code2,
  UserCheck,
  Layers,
  ArrowRight,
} from 'lucide-react';
import { projectsList } from '../data/portfolioData';
import ProjectVisual from '../components/Projects/ProjectVisual';
import './ProjectDetailPage.css';

export default function ProjectDetailPage() {
  const { projectId } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [projectId]);

  const projectIndex = projectsList.findIndex((p) => p.id === projectId);
  const project = projectIndex >= 0 ? projectsList[projectIndex] : null;

  if (!project) {
    return (
      <main className="project-detail-page">
        <div className="container">
          <div className="card project-not-found">
            <h1>Project Not Found</h1>
            <p>The requested project could not be found.</p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => navigate('/', { state: { scrollTo: 'projects' } })}
            >
              <ArrowLeft size={17} aria-hidden="true" />
              <span>Back to Projects</span>
            </button>
          </div>
        </div>
      </main>
    );
  }

  const nextProject = projectsList[(projectIndex + 1) % projectsList.length];

  return (
    <main className="project-detail-page">
      <div className="container">
        <button
          type="button"
          className="btn btn-secondary btn-sm back-projects-btn"
          onClick={() => navigate('/', { state: { scrollTo: 'projects' } })}
        >
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Back to Projects</span>
        </button>

        <article className="card project-detail-card">
          <div className="project-detail-hero">
            <div className="project-detail-info">
              <span className="project-detail-status">{project.status}</span>
              <h1>{project.title}</h1>
              <p className="project-detail-tagline">{project.tagline}</p>
              <p className="project-detail-desc">{project.description}</p>

              <div className="project-detail-meta">
                <div className="detail-meta-pill">
                  <UserCheck size={16} aria-hidden="true" />
                  <span>Role: {project.role}</span>
                </div>
                <div className="detail-meta-pill">
                  <Layers size={16} aria-hidden="true" />
                  <span>{project.technologies.length} Technologies</span>
                </div>
              </div>
            </div>

            <div className="project-detail-visual">
              <ProjectVisual visualType={project.visualType} title={project.title} />
            </div>
          </div>

          <div className="project-detail-sections">
            <section className="detail-subcard">
              <h2>Key Features &amp; Scope</h2>
              <ul className="detail-features-list">
                {project.features.map((feature) => (
                  <li key={feature}>
                    <CheckCircle2 size={18} aria-hidden="true" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="detail-subcard">
              <h2>Technology Stack</h2>
              <div className="detail-tech-pills">
                {project.technologies.map((tech) => (
                  <span key={tech} className="detail-tech-pill">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="detail-links-box">
                <h3>Project Links</h3>
                <div className="detail-links-row">
                  {project.liveDemoUrl ? (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary btn-sm"
                    >
                      <span>Live Demo</span>
                      <ExternalLink size={15} />
                    </a>
                  ) : (
                    <span className="placeholder-tag">Live Demo URL — Editable Placeholder</span>
                  )}

                  {project.sourceCodeUrl ? (
                    <a
                      href={project.sourceCodeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary btn-sm"
                    >
                      <Code2 size={15} />
                      <span>Source Code</span>
                    </a>
                  ) : (
                    <span className="placeholder-tag">Source Repo URL — Editable Placeholder</span>
                  )}
                </div>
              </div>
            </section>
          </div>

          <div className="project-detail-footer">
            <Link to={`/projects/${nextProject.id}`} className="btn btn-pink btn-sm">
              <span>Next Project: {nextProject.shortTitle}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </article>
      </div>
    </main>
  );
}
