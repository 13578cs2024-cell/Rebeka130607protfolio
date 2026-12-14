import { Link } from 'react-router-dom';
import { FolderGit2, ArrowUpRight } from 'lucide-react';
import { projectsList } from '../../data/portfolioData';
import ProjectVisual from './ProjectVisual';
import './Projects.css';

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <FolderGit2 size={14} aria-hidden="true" />
            <span>My Projects</span>
          </span>
          <h2 className="section-title">
            Featured <span className="gradient-text">Work &amp; Applications</span>
          </h2>
          <p className="section-subtitle">
            Practical web applications combining clean UI design, responsive layouts, and interactive features.
          </p>
        </div>

        <div className="projects-grid">
          {projectsList.map((project, index) => (
            <article key={project.id} className="card project-card">
              <div className="project-media-wrap">
                <ProjectVisual visualType={project.visualType} title={project.title} />
                <span className="project-index-badge">0{index + 1}</span>
              </div>

              <div className="project-content">
                <span className="project-status">{project.status}</span>
                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>

                <div className="project-tech-list" aria-label="Technologies used">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="project-tech-pill">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-card-footer">
                  <Link to={`/projects/${project.id}`} className="btn btn-primary btn-sm project-detail-btn">
                    <span>View Project Details</span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
