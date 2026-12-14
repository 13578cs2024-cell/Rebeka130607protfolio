import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, FileDown } from 'lucide-react';
import { personalInfo } from '../../data/portfolioData';
import './Navbar.css';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'internship', label: 'Internship' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'interests', label: 'Interests' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ onOpenResume, hasResume }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const location = useLocation();
  const navigate = useNavigate();

  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 18);

      if (!isHomePage) return;
      const scrollPos = window.scrollY + 130;
      let current = 'home';

      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPos) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHomePage]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavClick = (sectionId) => {
    setMenuOpen(false);
    if (isHomePage) {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate('/', { state: { scrollTo: sectionId } });
    }
  };

  return (
    <header className={`navbar-wrapper ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="container navbar-inner">
        <a
          href="#home"
          className="navbar-brand"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
        >
          <span className="brand-badge" aria-hidden="true">
            {personalInfo.initials}
          </span>
          <span className="brand-name">{personalInfo.name}</span>
        </a>

        <nav className="navbar-links" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = isHomePage && activeId === item.id;
            return (
              <a
                key={item.id}
                href={`/#${item.id}`}
                className={`nav-link ${isActive ? 'active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="navbar-actions">
          <button
            type="button"
            className="btn btn-sm btn-primary navbar-resume-btn"
            onClick={onOpenResume}
          >
            <FileDown size={16} aria-hidden="true" />
            <span>{hasResume ? 'Resume' : 'Upload Resume'}</span>
          </button>

          <button
            type="button"
            className="mobile-menu-toggle"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div className={`mobile-drawer ${menuOpen ? 'open' : ''}`} aria-hidden={!menuOpen}>
        <nav className="mobile-nav-list" aria-label="Mobile navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = isHomePage && activeId === item.id;
            return (
              <a
                key={item.id}
                href={`/#${item.id}`}
                className={`mobile-nav-link ${isActive ? 'active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
              >
                {item.label}
              </a>
            );
          })}
          <button
            type="button"
            className="btn btn-primary mobile-resume-btn"
            onClick={() => {
              setMenuOpen(false);
              onOpenResume();
            }}
          >
            <FileDown size={17} aria-hidden="true" />
            <span>{hasResume ? 'Download Resume' : 'Upload / Download Resume'}</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
