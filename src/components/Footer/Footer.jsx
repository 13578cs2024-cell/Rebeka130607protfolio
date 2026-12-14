import { useLocation, useNavigate } from 'react-router-dom';
import { Mail, FileDown } from 'lucide-react';
import { LinkedInIcon, GitHubIcon } from '../Icons/BrandIcons';
import { personalInfo } from '../../data/portfolioData';
import './Footer.css';

const QUICK_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'internship', label: 'Internship' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'contact', label: 'Contact' },
];

export default function Footer({ onOpenResume }) {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLinkClick = (sectionId) => {
    if (location.pathname === '/') {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/', { state: { scrollTo: sectionId } });
    }
  };

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand-col">
          <div className="footer-brand-row">
            <span className="footer-badge" aria-hidden="true">
              {personalInfo.initials}
            </span>
            <div>
              <strong>{personalInfo.name}</strong>
              <p>Aspiring Software Developer | B.Sc Computer Science</p>
            </div>
          </div>
          <p className="footer-tagline">
            Prince Shree Venkateshwar Arts and Science College • Madras University (2024–2027)
          </p>
        </div>

        <div className="footer-links-col">
          <h4>Quick Links</h4>
          <div className="footer-nav-grid">
            {QUICK_LINKS.map((link) => (
              <a
                key={link.id}
                href={`/#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.id);
                }}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="footer-social-col">
          <h4>Connect</h4>
          <div className="footer-social-row">
            <a
              href={personalInfo.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-btn"
              aria-label="LinkedIn Profile"
              title="LinkedIn Profile"
            >
              <LinkedInIcon size={18} />
            </a>

            {personalInfo.githubUrl ? (
              <a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-btn"
                aria-label="GitHub Profile"
                title="GitHub Profile"
              >
                <GitHubIcon size={18} />
              </a>
            ) : (
              <button
                type="button"
                className="footer-social-btn footer-social-placeholder"
                onClick={() => handleLinkClick('contact')}
                aria-label="GitHub placeholder in Contact section"
                title="GitHub profile placeholder (set in portfolioData.js)"
              >
                <GitHubIcon size={18} />
              </button>
            )}

            {personalInfo.email ? (
              <a
                href={`mailto:${personalInfo.email}`}
                className="footer-social-btn"
                aria-label="Email"
                title="Email"
              >
                <Mail size={18} />
              </a>
            ) : (
              <button
                type="button"
                className="footer-social-btn footer-social-placeholder"
                onClick={() => handleLinkClick('contact')}
                aria-label="Contact section"
                title="Contact section"
              >
                <Mail size={18} />
              </button>
            )}

            <button
              type="button"
              className="footer-social-btn"
              onClick={onOpenResume}
              aria-label="Resume PDF Manager"
              title="Upload or Download Resume PDF"
            >
              <FileDown size={18} />
            </button>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>© {new Date().getFullYear()} {personalInfo.name}. Built with React.js &amp; Vite.</p>
          <p>Personal Portfolio Website</p>
        </div>
      </div>
    </footer>
  );
}
