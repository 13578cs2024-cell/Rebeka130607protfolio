import { useState, useEffect, useRef } from 'react';
import {
  Award,
  Plus,
  ImagePlus,
  Trash2,
  ExternalLink,
  X,
  Eye,
  FileBadge2,
} from 'lucide-react';
import { staticCertificates } from '../../data/portfolioData';
import { getAllCertificates, saveCertificate, deleteCertificate } from '../../utils/storage';
import './Certificates.css';

const INITIAL_FORM = {
  title: '',
  issuer: '',
  date: '',
  credentialUrl: '',
  imageDataUrl: '',
  imageName: '',
};

export default function Certificates() {
  const [userCertificates, setUserCertificates] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [previewCert, setPreviewCert] = useState(null);
  const [form, setForm] = useState(INITIAL_FORM);
  const [formError, setFormError] = useState('');
  const fileRef = useRef(null);

  useEffect(() => {
    let active = true;
    getAllCertificates()
      .then((items) => {
        if (active) setUserCertificates(items);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const allCertificates = [...staticCertificates, ...userCertificates];

  const handleImageSelect = (e) => {
    setFormError('');
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setFormError('Please upload an image file (PNG, JPG, WebP) for the certificate preview.');
      return;
    }
    if (file.size > 6 * 1024 * 1024) {
      setFormError('Certificate image must be under 6 MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setForm((prev) => ({
        ...prev,
        imageDataUrl: String(reader.result || ''),
        imageName: file.name,
      }));
    };
    reader.readAsDataURL(file);
  };

  const handleAddCertificate = async (e) => {
    e.preventDefault();
    setFormError('');

    if (!form.title.trim()) {
      setFormError('Please enter the certificate title.');
      return;
    }
    if (!form.issuer.trim()) {
      setFormError('Please enter the issuing organization.');
      return;
    }

    const newCert = {
      id: `cert-${Date.now()}`,
      title: form.title.trim(),
      issuer: form.issuer.trim(),
      date: form.date.trim(),
      credentialUrl: form.credentialUrl.trim(),
      imageDataUrl: form.imageDataUrl,
      imageName: form.imageName,
      createdAt: Date.now(),
      isUserAdded: true,
    };

    try {
      await saveCertificate(newCert);
      setUserCertificates((prev) => [newCert, ...prev]);
      setForm(INITIAL_FORM);
      setModalOpen(false);
    } catch {
      setFormError('Unable to save certificate in browser storage.');
    }
  };

  const handleRemoveCertificate = async (id) => {
    try {
      await deleteCertificate(id);
      setUserCertificates((prev) => prev.filter((item) => item.id !== id));
    } catch {
      // Ignore deletion failure
    }
  };

  return (
    <section id="certificates" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <Award size={14} aria-hidden="true" />
            <span>Certificates</span>
          </span>
          <h2 className="section-title">
            Certifications &amp; <span className="gradient-text">Credentials</span>
          </h2>
          <p className="section-subtitle">
            Add your verified certificate images and details directly below or configure them in{' '}
            <code>src/data/portfolioData.js</code>.
          </p>
        </div>

        <div className="certificates-toolbar">
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => {
              setForm(INITIAL_FORM);
              setFormError('');
              setModalOpen(true);
            }}
          >
            <Plus size={16} aria-hidden="true" />
            <span>Add Certificate</span>
          </button>
        </div>

        {allCertificates.length === 0 ? (
          <div className="certificates-empty-grid">
            {[1, 2].map((slot) => (
              <div key={slot} className="card certificate-placeholder-card">
                <div className="cert-placeholder-media">
                  <FileBadge2 size={34} aria-hidden="true" />
                  <span>Certificate Image Slot {slot}</span>
                </div>
                <div className="cert-placeholder-body">
                  <span className="placeholder-tag">Ready to Add</span>
                  <h3>Certificate Title Placeholder</h3>
                  <p>
                    No fake certificates are shown. Click <strong>Add Certificate</strong> to upload
                    your certificate image, issuer, and completion date.
                  </p>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => setModalOpen(true)}
                  >
                    <ImagePlus size={15} aria-hidden="true" />
                    <span>Add Certificate Details</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="certificates-grid">
            {allCertificates.map((cert) => (
              <article key={cert.id} className="card certificate-card">
                <div className="certificate-thumb-wrap">
                  {cert.imageDataUrl || cert.imageUrl ? (
                    <img
                      src={cert.imageDataUrl || cert.imageUrl}
                      alt={cert.title}
                      className="certificate-thumb-img"
                    />
                  ) : (
                    <div className="certificate-no-image">
                      <Award size={36} aria-hidden="true" />
                      <span>Certificate Record</span>
                    </div>
                  )}

                  {(cert.imageDataUrl || cert.imageUrl) && (
                    <button
                      type="button"
                      className="cert-preview-btn"
                      onClick={() => setPreviewCert(cert)}
                      aria-label={`Preview ${cert.title}`}
                    >
                      <Eye size={15} aria-hidden="true" />
                      <span>Preview</span>
                    </button>
                  )}
                </div>

                <div className="certificate-card-body">
                  {cert.date && <span className="cert-date-pill">{cert.date}</span>}
                  <h3>{cert.title}</h3>
                  <p className="cert-issuer">{cert.issuer}</p>

                  <div className="certificate-card-actions">
                    {cert.credentialUrl && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-secondary btn-sm"
                      >
                        <span>Verify</span>
                        <ExternalLink size={14} aria-hidden="true" />
                      </a>
                    )}

                    {cert.isUserAdded && (
                      <button
                        type="button"
                        className="btn btn-pink btn-sm"
                        onClick={() => handleRemoveCertificate(cert.id)}
                        aria-label={`Remove ${cert.title}`}
                      >
                        <Trash2 size={14} aria-hidden="true" />
                        <span>Remove</span>
                      </button>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Add Certificate Modal */}
      {modalOpen && (
        <div
          className="cert-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="add-cert-title"
        >
          <div className="cert-modal-card">
            <div className="cert-modal-header">
              <h3 id="add-cert-title">Add Certificate</h3>
              <button
                type="button"
                className="cert-modal-close"
                onClick={() => setModalOpen(false)}
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleAddCertificate} className="cert-form">
              <div className="cert-form-field">
                <label htmlFor="cert-title">Certificate Title *</label>
                <input
                  id="cert-title"
                  type="text"
                  placeholder="Enter exact certificate name"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                />
              </div>

              <div className="cert-form-field">
                <label htmlFor="cert-issuer">Issuing Organization *</label>
                <input
                  id="cert-issuer"
                  type="text"
                  placeholder="e.g., College, University, or Platform"
                  value={form.issuer}
                  onChange={(e) => setForm({ ...form, issuer: e.target.value })}
                />
              </div>

              <div className="cert-form-row">
                <div className="cert-form-field">
                  <label htmlFor="cert-date">Issue Date</label>
                  <input
                    id="cert-date"
                    type="text"
                    placeholder="e.g., March 2025"
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                  />
                </div>

                <div className="cert-form-field">
                  <label htmlFor="cert-url">Credential URL (Optional)</label>
                  <input
                    id="cert-url"
                    type="url"
                    placeholder="https://..."
                    value={form.credentialUrl}
                    onChange={(e) => setForm({ ...form, credentialUrl: e.target.value })}
                  />
                </div>
              </div>

              <div className="cert-form-field">
                <label htmlFor="cert-image-input">Certificate Image (Optional)</label>
                <input
                  ref={fileRef}
                  id="cert-image-input"
                  type="file"
                  accept="image/*"
                  onChange={handleImageSelect}
                  className="cert-file-input"
                />
                {form.imageName && (
                  <p className="cert-file-selected">Selected: {form.imageName}</p>
                )}
              </div>

              {formError && (
                <p className="cert-form-error" role="alert">
                  {formError}
                </p>
              )}

              <div className="cert-form-actions">
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => setModalOpen(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary btn-sm">
                  Save Certificate
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Lightbox Image Preview */}
      {previewCert && (
        <div
          className="cert-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={previewCert.title}
          onClick={() => setPreviewCert(null)}
        >
          <div className="cert-lightbox-card" onClick={(e) => e.stopPropagation()}>
            <div className="cert-modal-header">
              <h3>{previewCert.title}</h3>
              <button
                type="button"
                className="cert-modal-close"
                onClick={() => setPreviewCert(null)}
                aria-label="Close preview"
              >
                <X size={20} />
              </button>
            </div>
            <img
              src={previewCert.imageDataUrl || previewCert.imageUrl}
              alt={previewCert.title}
              className="cert-lightbox-img"
            />
          </div>
        </div>
      )}
    </section>
  );
}
