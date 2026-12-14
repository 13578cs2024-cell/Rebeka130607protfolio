import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import ScrollToTop from './components/ScrollToTop/ScrollToTop';
import ResumeModal from './components/ResumeModal/ResumeModal';
import HomePage from './pages/HomePage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import { personalInfo } from './data/portfolioData';
import { getAsset, saveAsset, deleteAsset } from './utils/storage';

const PROFILE_PHOTO_KEY = 'profile_photo';
const RESUME_PDF_KEY = 'resume_pdf';

export default function App() {
  const [profilePhotoUrl, setProfilePhotoUrl] = useState('');
  const [uploadedResume, setUploadedResume] = useState(null);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  useEffect(() => {
    let active = true;
    let photoUrlToRevoke = '';
    let resumeUrlToRevoke = '';

    async function loadPersistedAssets() {
      try {
        const photoRecord = await getAsset(PROFILE_PHOTO_KEY);
        if (active && photoRecord?.blob) {
          photoUrlToRevoke = URL.createObjectURL(photoRecord.blob);
          setProfilePhotoUrl(photoUrlToRevoke);
        }

        const resumeRecord = await getAsset(RESUME_PDF_KEY);
        if (active && resumeRecord?.blob) {
          resumeUrlToRevoke = URL.createObjectURL(resumeRecord.blob);
          setUploadedResume({
            fileName: resumeRecord.fileName || 'M_Rebekal_Resume.pdf',
            size: resumeRecord.size || resumeRecord.blob.size,
            blobUrl: resumeUrlToRevoke,
          });
        }
      } catch {
        // IndexedDB unavailable; fallback to in-memory/static placeholders
      }
    }

    loadPersistedAssets();

    return () => {
      active = false;
      if (photoUrlToRevoke) URL.revokeObjectURL(photoUrlToRevoke);
      if (resumeUrlToRevoke) URL.revokeObjectURL(resumeUrlToRevoke);
    };
  }, []);

  const handleUploadPhoto = async (file) => {
    const objectUrl = URL.createObjectURL(file);
    setProfilePhotoUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return objectUrl;
    });

    try {
      await saveAsset(PROFILE_PHOTO_KEY, {
        blob: file,
        fileName: file.name,
        updatedAt: Date.now(),
      });
    } catch {
      // Non-fatal: still visible in current session
    }
  };

  const handleRemovePhoto = async () => {
    setProfilePhotoUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return '';
    });
    try {
      await deleteAsset(PROFILE_PHOTO_KEY);
    } catch {
      // Ignore
    }
  };

  const handleUploadResume = async (file) => {
    const blobUrl = URL.createObjectURL(file);
    setUploadedResume((prev) => {
      if (prev?.blobUrl) URL.revokeObjectURL(prev.blobUrl);
      return {
        fileName: file.name,
        size: file.size,
        blobUrl,
      };
    });

    try {
      await saveAsset(RESUME_PDF_KEY, {
        blob: file,
        fileName: file.name,
        size: file.size,
        updatedAt: Date.now(),
      });
    } catch {
      // Non-fatal: still downloadable in current session
    }
  };

  const handleRemoveResume = async () => {
    setUploadedResume((prev) => {
      if (prev?.blobUrl) URL.revokeObjectURL(prev.blobUrl);
      return null;
    });
    try {
      await deleteAsset(RESUME_PDF_KEY);
    } catch {
      // Ignore
    }
  };

  const triggerDownload = (url, fileName) => {
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDownloadResume = () => {
    if (uploadedResume?.blobUrl) {
      triggerDownload(uploadedResume.blobUrl, uploadedResume.fileName);
      return;
    }

    if (personalInfo.staticResumeUrl?.trim()) {
      triggerDownload(personalInfo.staticResumeUrl, personalInfo.staticResumeFileName);
      return;
    }

    setResumeModalOpen(true);
  };

  const hasResume = Boolean(uploadedResume?.blobUrl || personalInfo.staticResumeUrl?.trim());

  return (
    <BrowserRouter>
      <Navbar onOpenResume={() => setResumeModalOpen(true)} hasResume={hasResume} />

      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              profilePhotoUrl={profilePhotoUrl}
              onUploadPhoto={handleUploadPhoto}
              onRemovePhoto={handleRemovePhoto}
              onDownloadResume={handleDownloadResume}
              hasResume={hasResume}
            />
          }
        />
        <Route path="/projects/:projectId" element={<ProjectDetailPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <Footer onOpenResume={() => setResumeModalOpen(true)} />
      <ScrollToTop />

      <ResumeModal
        isOpen={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
        uploadedResume={uploadedResume}
        onUploadResume={handleUploadResume}
        onRemoveResume={handleRemoveResume}
        onDownloadResume={handleDownloadResume}
      />
    </BrowserRouter>
  );
}
