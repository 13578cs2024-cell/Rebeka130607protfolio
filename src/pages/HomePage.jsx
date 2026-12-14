import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Hero from '../components/Hero/Hero';
import About from '../components/About/About';
import Education from '../components/Education/Education';
import Skills from '../components/Skills/Skills';
import Projects from '../components/Projects/Projects';
import Internship from '../components/Internship/Internship';
import Certificates from '../components/Certificates/Certificates';
import Interests from '../components/Interests/Interests';
import Contact from '../components/Contact/Contact';

export default function HomePage({
  profilePhotoUrl,
  onUploadPhoto,
  onRemovePhoto,
  onDownloadResume,
  hasResume,
}) {
  const location = useLocation();

  useEffect(() => {
    const targetId = location.state?.scrollTo;
    if (targetId) {
      const timer = setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
      return () => clearTimeout(timer);
    }
  }, [location.state]);

  return (
    <main>
      <Hero
        profilePhotoUrl={profilePhotoUrl}
        onUploadPhoto={onUploadPhoto}
        onRemovePhoto={onRemovePhoto}
        onDownloadResume={onDownloadResume}
        hasResume={hasResume}
      />
      <About />
      <Education />
      <Skills />
      <Projects />
      <Internship />
      <Certificates />
      <Interests />
      <Contact />
    </main>
  );
}
