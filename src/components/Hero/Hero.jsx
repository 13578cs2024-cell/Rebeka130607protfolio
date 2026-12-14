import { useRef, useState } from 'react';
import {
  ArrowRight,
  Download,
  Mail,
  Sparkles,
  GraduationCap,
  Camera,
  Trash2,
  Code2,
} from 'lucide-react';
import { personalInfo } from '../../data/portfolioData';
import './Hero.css';

export default function Hero({
  profilePhotoUrl,
  onUploadPhoto,
  onRemovePhoto,
  onDownloadResume,
  hasResume,
}) {
  const fileInputRef = useRef(null);
  const [photoError, setPhotoError] = useState('');

  const handlePhotoChange = (e) => {
    setPhotoError('');
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setPhotoError('Please choose a valid image file (PNG, JPG, WebP).');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setPhotoError('Image size must be under 5 MB.');
      return;
    }

    onUploadPhoto(file);
    e.target.value = '';
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const activePhoto = profilePhotoUrl || personalInfo.profileImageUrl;

  return (
    <section id="home" className="hero-section">
      <div className="hero-bg-decor" aria-hidden="true">
        <span className="hero-blob hero-blob-1" />
        <span className="hero-blob hero-blob-2" />
      </div>

      <div className="container hero-grid">
        <div className="hero-content fade-up">
          <div className="hero-pill">
            <Sparkles size={15} aria-hidden="true" />
            <span>Open to Internships &amp; Entry-Level IT Roles</span>
          </div>

          <p className="hero-greeting">{personalInfo.greeting}</p>
          <h1 className="hero-name">{personalInfo.name}</h1>
          <h2 className="hero-role">{personalInfo.role}</h2>

          <blockquote className="hero-quote">“{personalInfo.heroQuote}”</blockquote>

          <div className="hero-cta-group">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => scrollToSection('projects')}
            >
              <span>View My Projects</span>
              <ArrowRight size={18} aria-hidden="true" />
            </button>

            <button type="button" className="btn btn-secondary" onClick={onDownloadResume}>
              <Download size={18} aria-hidden="true" />
              <span>{hasResume ? 'Download Resume' : 'Resume PDF'}</span>
            </button>

            <button
              type="button"
              className="btn btn-pink"
              onClick={() => scrollToSection('contact')}
            >
              <Mail size={18} aria-hidden="true" />
              <span>Contact Me</span>
            </button>
          </div>

          <div className="hero-quick-facts">
            <div className="fact-chip">
              <GraduationCap size={16} aria-hidden="true" />
              <span>B.Sc Computer Science • 2024–2027</span>
            </div>
            <div className="fact-chip">
              <Code2 size={16} aria-hidden="true" />
              <span>React.js • JavaScript • HTML • CSS</span>
            </div>
          </div>
        </div>

        <div className="hero-visual fade-up">
          <div className="profile-frame-outer">
            <div className="profile-frame-inner">
              {activePhoto ? (
                <img
                  src={activePhoto}
                  alt={`${personalInfo.name} profile portrait`}
                  className="profile-photo-img"
                />
              ) : (
                <div className="profile-placeholder" role="img" aria-label="Profile photo placeholder for M. Rebekal">
                  <div className="placeholder-avatar-ring">
                    <span className="placeholder-initials">{personalInfo.initials}</span>
                  </div>
                  <p className="placeholder-title">Profile Photo Area</p>
                  <p className="placeholder-hint">
                    Upload your portrait photo here or set <code>profileImageUrl</code>
                  </p>
                </div>
              )}

              <div className="profile-photo-controls">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  id="profile-photo-upload"
                  onChange={handlePhotoChange}
                />
                <button
                  type="button"
                  className="photo-action-btn"
                  onClick={() => fileInputRef.current?.click()}
                  title="Upload profile photo"
                >
                  <Camera size={15} aria-hidden="true" />
                  <span>{activePhoto ? 'Change Photo' : 'Upload Photo'}</span>
                </button>

                {profilePhotoUrl && (
                  <button
                    type="button"
                    className="photo-action-btn photo-action-danger"
                    onClick={onRemovePhoto}
                    title="Remove uploaded photo"
                  >
                    <Trash2 size={15} aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>

            <div className="floating-badge floating-badge-top">
              <span className="badge-dot" />
              <span>Madras University</span>
            </div>

            <div className="floating-badge floating-badge-bottom">
              <strong>76.55%</strong>
              <span>Academic Score</span>
            </div>
          </div>

          {photoError && (
            <p className="photo-error-text" role="alert">
              {photoError}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
