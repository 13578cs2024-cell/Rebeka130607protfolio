import { useRef, useState } from 'react';
import { X, Upload, Download, FileText, Trash2, ExternalLink } from 'lucide-react';
import { personalInfo } from '../../data/portfolioData';
import './ResumeModal.css';

function formatBytes(bytes) {
  if (!bytes) return '';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function ResumeModal({
  isOpen,
  onClose,
  uploadedResume,
  onUploadResume,
  onRemoveResume,
  onDownloadResume,
}) {
  const fileInputRef = useRef(null);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const hasStatic = Boolean(personalInfo.staticResumeUrl?.trim());
  const hasUploaded = Boolean(uploadedResume?.blobUrl);

  const handleFileChange = (e) => {
    setError('');
    const file = e.target.files?.[0];
    if (!file) return;

    const isPdf =
      file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
    if (!isPdf) {
      setError('Please select a valid PDF file (.pdf).');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setError('PDF file size must be under 10 MB.');
      return;
    }

    onUploadResume(file);
    e.target.value = '';
  };

  return (
    <div
      className="resume-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div className="resume-modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="resume-modal-header">
          <div>
            <span className="resume-eyebrow">Resume Manager</span>
            <h3 id="resume-modal-title">Upload &amp; Download Resume PDF</h3>
          </div>
          <button
            type="button"
            className="resume-close-btn"
            onClick={onClose}
            aria-label="Close resume dialog"
          >
            <X size={20} />
          </button>
        </div>

        <p className="resume-modal-desc">
          Upload your actual resume PDF here to enable instant downloads on this browser, or place
          your PDF in <code>public/resume/</code> and set <code>staticResumeUrl</code> in{' '}
          <code>src/data/portfolioData.js</code> for permanent hosting.
        </p>

        {hasUploaded ? (
          <div className="resume-file-card">
            <div className="resume-file-icon" aria-hidden="true">
              <FileText size={24} />
            </div>
            <div className="resume-file-meta">
              <strong>{uploadedResume.fileName}</strong>
              <span>{formatBytes(uploadedResume.size)} • Ready to download</span>
            </div>
            <div className="resume-file-actions">
              <button type="button" className="btn btn-primary btn-sm" onClick={onDownloadResume}>
                <Download size={15} aria-hidden="true" />
                <span>Download PDF</span>
              </button>
              <a
                href={uploadedResume.blobUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-sm"
              >
                <ExternalLink size={15} aria-hidden="true" />
                <span>Preview</span>
              </a>
              <button
                type="button"
                className="btn btn-pink btn-sm"
                onClick={onRemoveResume}
                aria-label="Remove uploaded resume"
              >
                <Trash2 size={15} aria-hidden="true" />
              </button>
            </div>
          </div>
        ) : hasStatic ? (
          <div className="resume-file-card">
            <div className="resume-file-icon" aria-hidden="true">
              <FileText size={24} />
            </div>
            <div className="resume-file-meta">
              <strong>{personalInfo.staticResumeFileName}</strong>
              <span>Configured static PDF</span>
            </div>
            <button type="button" className="btn btn-primary btn-sm" onClick={onDownloadResume}>
              <Download size={15} aria-hidden="true" />
              <span>Download PDF</span>
            </button>
          </div>
        ) : (
          <div className="resume-empty-box">
            <FileText size={32} aria-hidden="true" />
            <strong>No Resume PDF Attached Yet</strong>
            <span>Upload your `.pdf` file below so recruiters and visitors can download it.</span>
          </div>
        )}

        <div className="resume-upload-zone">
          <input
            ref={fileInputRef}
            type="file"
            accept="application/pdf,.pdf"
            className="sr-only"
            onChange={handleFileChange}
          />
          <button
            type="button"
            className="btn btn-secondary resume-upload-btn"
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload size={17} aria-hidden="true" />
            <span>{hasUploaded ? 'Replace Resume PDF' : 'Upload Resume PDF'}</span>
          </button>
        </div>

        {error && (
          <p className="resume-error" role="alert">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}
