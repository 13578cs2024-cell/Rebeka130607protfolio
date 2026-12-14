import { useState } from 'react';
import {
  Mail,
  Phone,
  Send,
  AlertCircle,
  CheckCircle2,
  Copy,
  Check,
  ExternalLink,
} from 'lucide-react';
import { LinkedInIcon, GitHubIcon } from '../Icons/BrandIcons';
import { personalInfo } from '../../data/portfolioData';
import './Contact.css';

const INITIAL_VALUES = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

function validateContactForm(values) {
  const errors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const subject = values.subject.trim();
  const message = values.message.trim();

  if (!name) {
    errors.name = 'Please enter your name.';
  } else if (name.length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!subject) {
    errors.subject = 'Please enter a subject.';
  } else if (subject.length < 3) {
    errors.subject = 'Subject must be at least 3 characters.';
  }

  if (!message) {
    errors.message = 'Please enter your message.';
  } else if (message.length < 10) {
    errors.message = 'Message must be at least 10 characters.';
  }

  return errors;
}

export default function Contact() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [submitState, setSubmitState] = useState(null); // null | 'sending' | 'sent' | 'not-configured' | 'error'
  const [statusMessage, setStatusMessage] = useState('');
  const [validatedDraft, setValidatedDraft] = useState(null);
  const [copied, setCopied] = useState(false);

  const hasEmail = Boolean(personalInfo.email?.trim());
  const hasPhone = Boolean(personalInfo.phone?.trim());
  const hasGithub = Boolean(personalInfo.githubUrl?.trim());
  const hasEndpoint = Boolean(personalInfo.contactFormEndpoint?.trim());

  const handleChange = (field) => (e) => {
    const nextValue = e.target.value;
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateContactForm(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitState(null);
      return;
    }

    setErrors({});
    const cleanPayload = {
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
    };

    if (!hasEndpoint) {
      setValidatedDraft(cleanPayload);
      setSubmitState('not-configured');
      setStatusMessage(
        'Your form inputs are valid, but no backend or email service is configured yet—so this message has not been sent. Configure `contactFormEndpoint` or `email` in `src/data/portfolioData.js`, or use LinkedIn / copy your message below.'
      );
      return;
    }

    try {
      setSubmitState('sending');
      const res = await fetch(personalInfo.contactFormEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(cleanPayload),
      });

      if (!res.ok) {
        throw new Error('Request failed');
      }

      setSubmitState('sent');
      setStatusMessage('Your message was delivered successfully.');
      setValues(INITIAL_VALUES);
      setValidatedDraft(null);
    } catch {
      setSubmitState('error');
      setStatusMessage('Unable to send message right now. Please try LinkedIn or copy your message.');
    }
  };

  const handleCopyDraft = async () => {
    if (!validatedDraft) return;
    const text = `Name: ${validatedDraft.name}\nEmail: ${validatedDraft.email}\nSubject: ${validatedDraft.subject}\n\n${validatedDraft.message}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <Mail size={14} aria-hidden="true" />
            <span>Contact</span>
          </span>
          <h2 className="section-title">
            Let&apos;s <span className="gradient-text">Connect</span>
          </h2>
          <p className="section-subtitle">
            Reach out via LinkedIn or configure your email, phone, and GitHub details in{' '}
            <code>src/data/portfolioData.js</code>.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info-panel">
            <div className="card contact-info-card">
              <h3>Contact Information</h3>
              <p className="contact-info-lead">
                Open to campus placements, internships, and entry-level software developer opportunities.
              </p>

              <div className="contact-methods">
                <div className="contact-method-item">
                  <div className="method-icon" aria-hidden="true">
                    <Mail size={19} />
                  </div>
                  <div className="method-body">
                    <span className="method-label">Email Address</span>
                    {hasEmail ? (
                      <a href={`mailto:${personalInfo.email}`} className="method-link">
                        {personalInfo.email}
                      </a>
                    ) : (
                      <div className="method-placeholder-row">
                        <span className="placeholder-tag">Editable Placeholder</span>
                        <span className="method-placeholder">{personalInfo.emailPlaceholder}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="contact-method-item">
                  <div className="method-icon" aria-hidden="true">
                    <Phone size={19} />
                  </div>
                  <div className="method-body">
                    <span className="method-label">Phone Number</span>
                    {hasPhone ? (
                      <a href={`tel:${personalInfo.phone}`} className="method-link">
                        {personalInfo.phone}
                      </a>
                    ) : (
                      <div className="method-placeholder-row">
                        <span className="placeholder-tag">Editable Placeholder</span>
                        <span className="method-placeholder">{personalInfo.phonePlaceholder}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="contact-method-item">
                  <div className="method-icon method-icon-linkedin" aria-hidden="true">
                    <LinkedInIcon size={19} />
                  </div>
                  <div className="method-body">
                    <span className="method-label">LinkedIn Profile</span>
                    <a
                      href={personalInfo.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="method-link"
                    >
                      <span>{personalInfo.linkedinLabel}</span>
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="contact-method-item">
                  <div className="method-icon" aria-hidden="true">
                    <GitHubIcon size={19} />
                  </div>
                  <div className="method-body">
                    <span className="method-label">GitHub Profile</span>
                    {hasGithub ? (
                      <a
                        href={personalInfo.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="method-link"
                      >
                        <span>{personalInfo.githubUrl}</span>
                        <ExternalLink size={14} aria-hidden="true" />
                      </a>
                    ) : (
                      <div className="method-placeholder-row">
                        <span className="placeholder-tag">Editable Placeholder</span>
                        <span className="method-placeholder">{personalInfo.githubPlaceholder}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="card contact-form-card">
            <h3>Send a Message</h3>
            <p className="contact-form-subtitle">
              All fields are validated before submission.
            </p>

            <form onSubmit={handleSubmit} noValidate className="contact-form">
              <div className="form-row-two">
                <div className="form-field">
                  <label htmlFor="contact-name">Name *</label>
                  <input
                    id="contact-name"
                    type="text"
                    placeholder="Your full name"
                    value={values.name}
                    onChange={handleChange('name')}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                  />
                  {errors.name && (
                    <span id="error-name" className="field-error" role="alert">
                      {errors.name}
                    </span>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="contact-email">Email *</label>
                  <input
                    id="contact-email"
                    type="email"
                    placeholder="you@example.com"
                    value={values.email}
                    onChange={handleChange('email')}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                  />
                  {errors.email && (
                    <span id="error-email" className="field-error" role="alert">
                      {errors.email}
                    </span>
                  )}
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="contact-subject">Subject *</label>
                <input
                  id="contact-subject"
                  type="text"
                  placeholder="Interview Opportunity / Project Inquiry"
                  value={values.subject}
                  onChange={handleChange('subject')}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'error-subject' : undefined}
                />
                {errors.subject && (
                  <span id="error-subject" className="field-error" role="alert">
                    {errors.subject}
                  </span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="contact-message">Message *</label>
                <textarea
                  id="contact-message"
                  rows={5}
                  placeholder="Write your message here..."
                  value={values.message}
                  onChange={handleChange('message')}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                />
                {errors.message && (
                  <span id="error-message" className="field-error" role="alert">
                    {errors.message}
                  </span>
                )}
              </div>

              <button
                type="submit"
                className="btn btn-primary contact-submit-btn"
                disabled={submitState === 'sending'}
              >
                <Send size={17} aria-hidden="true" />
                <span>{submitState === 'sending' ? 'Sending...' : 'Validate & Send Message'}</span>
              </button>

              {submitState === 'not-configured' && (
                <div className="form-status-box form-status-notice" role="status">
                  <div className="status-box-header">
                    <AlertCircle size={18} aria-hidden="true" />
                    <strong>Email Service Not Configured Yet</strong>
                  </div>
                  <p>{statusMessage}</p>
                  <div className="status-box-actions">
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={handleCopyDraft}
                    >
                      {copied ? <Check size={15} /> : <Copy size={15} />}
                      <span>{copied ? 'Copied Message' : 'Copy Formatted Message'}</span>
                    </button>
                    <a
                      href={personalInfo.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-pink btn-sm"
                    >
                      <LinkedInIcon size={15} />
                      <span>Message on LinkedIn</span>
                    </a>
                  </div>
                </div>
              )}

              {submitState === 'sent' && (
                <div className="form-status-box form-status-success" role="status">
                  <div className="status-box-header">
                    <CheckCircle2 size={18} aria-hidden="true" />
                    <strong>Message Sent</strong>
                  </div>
                  <p>{statusMessage}</p>
                </div>
              )}

              {submitState === 'error' && (
                <div className="form-status-box form-status-error" role="alert">
                  <div className="status-box-header">
                    <AlertCircle size={18} aria-hidden="true" />
                    <strong>Delivery Failed</strong>
                  </div>
                  <p>{statusMessage}</p>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
