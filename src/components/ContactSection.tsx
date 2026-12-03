import { useRef, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Globe,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { ACADEMIC_PROFILES, PROFILE } from '../data/profile';
import { getSafeExternalUrl } from '../data/publications';
import { SafeImage } from './SafeImage';

interface FormValues {
  name: string;
  email: string;
  organization: string;
  purpose: string;
  message: string;
  honeypot: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  purpose?: string;
  message?: string;
}

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  organization: '',
  purpose: 'Research Collaboration',
  message: '',
  honeypot: '',
};

const PURPOSE_OPTIONS = [
  'Research Collaboration',
  'PhD Research Guidance (SPPU)',
  'Keynote / FDP / Guest Lecture',
  'Industry Consultancy & Training',
  'Academic / General Inquiry',
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Removes ASCII control characters and line breaks to prevent mailto/header injection. */
function sanitizeSingleLine(input: string, maxLen = 120): string {
  return input
    .replace(/[\u0000-\u001F\u007F\r\n]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();
  const trimmedMessage = values.message.trim();

  if (!trimmedName) {
    errors.name = 'Please enter your full name.';
  } else if (trimmedName.length < 2) {
    errors.name = 'Name must be at least 2 characters long.';
  } else if (/^\d+$/.test(trimmedName)) {
    errors.name = 'Please enter a valid name (not only numbers).';
  }

  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_REGEX.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address (e.g. name@domain.com).';
  }

  if (!values.purpose) {
    errors.purpose = 'Please select the purpose of your inquiry.';
  }

  if (!trimmedMessage) {
    errors.message = 'Please enter your message.';
  } else if (trimmedMessage.length < 15) {
    errors.message = 'Please provide at least 15 characters so your inquiry is clear.';
  } else if (trimmedMessage.length > 1500) {
    errors.message = 'Message must be 1,500 characters or fewer.';
  }

  return errors;
}

export function ContactSection() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedMailtoUrl, setSubmittedMailtoUrl] = useState<string | null>(null);
  const [submitStatusMessage, setSubmitStatusMessage] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | 'draft' | null>(null);
  const lastSubmitAtRef = useRef<number>(0);

  const handleCopy = async (text: string, field: 'email' | 'phone' | 'draft') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2200);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const handleFieldChange = (field: keyof FormValues, value: string) => {
    const nextValues = { ...values, [field]: value };
    setValues(nextValues);
    if (touched[field]) {
      const nextErrors = validateForm(nextValues);
      setErrors((prev) => ({
        ...prev,
        [field]: nextErrors[field as keyof FormErrors],
      }));
    }
  };

  const handleFieldBlur = (field: keyof FormErrors) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const validationErrors = validateForm(values);
    setErrors((prev) => ({ ...prev, [field]: validationErrors[field] }));
  };

  const buildMailtoHref = (formData: FormValues) => {
    const safeName = sanitizeSingleLine(formData.name, 100);
    const safeEmail = sanitizeSingleLine(formData.email, 120);
    const safeOrg = sanitizeSingleLine(formData.organization, 120);
    const safePurpose = sanitizeSingleLine(formData.purpose, 80);
    const safeMessage = formData.message.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim();

    const subject = `[Academic Inquiry: ${safePurpose}] from ${safeName}`;
    const bodyLines = [
      `Name: ${safeName}`,
      `Email: ${safeEmail}`,
      safeOrg ? `Organization: ${safeOrg}` : null,
      `Purpose: ${safePurpose}`,
      '',
      safeMessage,
    ]
      .filter(Boolean)
      .join('\n');

    return `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines)}`;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError(null);

    if (values.honeypot.trim().length > 0) {
      return;
    }

    const now = Date.now();
    if (now - lastSubmitAtRef.current < 4000) {
      setSubmitError('Please wait a few seconds before submitting another inquiry.');
      return;
    }

    const validationErrors = validateForm(values);
    setErrors(validationErrors);
    setTouched({ name: true, email: true, purpose: true, message: true });

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    lastSubmitAtRef.current = now;
    const mailtoHref = buildMailtoHref(values);
    const rawEndpoint = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined;
    const safeEndpoint = getSafeExternalUrl(rawEndpoint);

    setIsSubmitting(true);
    try {
      if (safeEndpoint && safeEndpoint.startsWith('https://')) {
        const response = await fetch(safeEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: sanitizeSingleLine(values.name, 100),
            email: sanitizeSingleLine(values.email, 120),
            organization: sanitizeSingleLine(values.organization, 120),
            purpose: sanitizeSingleLine(values.purpose, 80),
            message: values.message.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim(),
          }),
        });
        if (!response.ok) {
          throw new Error('Remote contact endpoint returned an error.');
        }
        setSubmitStatusMessage(
          'Your inquiry has been delivered directly. Thank you for reaching out.',
        );
      } else {
        setSubmitStatusMessage(
          'Your inquiry has been validated and prepared for dispatch via your email client.',
        );
        window.location.href = mailtoHref;
      }

      setSubmittedMailtoUrl(mailtoHref);
      setValues(INITIAL_VALUES);
      setTouched({});
      setErrors({});
    } catch {
      setSubmitError(
        'Could not reach the configured form endpoint. You can send directly using the email button below.',
      );
      setSubmittedMailtoUrl(mailtoHref);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 relative bg-[#F8FAFC] overflow-hidden"
    >
      {/* Curved Forest-Green Right Closing Backdrop */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute inset-y-0 right-0 w-[34%] pointer-events-none"
      >
        <svg
          viewBox="0 0 600 900"
          preserveAspectRatio="none"
          className="w-full h-full"
        >
          <path
            d="M170 0 C150 280, 40 610, 0 900 L600 900 L600 0 Z"
            fill="#4C1D95"
          />
          <path
            d="M170 0 C150 280, 40 610, 0 900"
            stroke="#F59E0B"
            strokeWidth="12"
            fill="none"
          />
        </svg>
      </div>

      <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left 8 Columns: Contact Details & Validated Form */}
          <div className="lg:col-span-8 space-y-8">
            <div>
              <h2 className="font-display font-bold text-3xl sm:text-5xl text-[#4C1D95] leading-tight">
                Academic &amp; Consultancy
                <span className="block text-[#F59E0B] mt-1">Collaboration</span>
              </h2>
              <p className="mt-4 text-base sm:text-lg text-[#0F172A] leading-relaxed max-w-[46ch]">
                Let&apos;s collaborate on research, PhD mentorship, innovation, training,
                and institutional projects.
              </p>
            </div>

            {/* Direct Contact Grid (Institutional affiliation only, no private home addresses) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-4 flex items-center gap-3.5 shadow-xs">
                <div className="w-11 h-11 rounded-full bg-[#4C1D95] text-white flex items-center justify-center shrink-0">
                  <Globe className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-[#475569]">Academic Website</p>
                  <a
                    href={PROFILE.domainHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-[#0F172A] hover:text-[#4C1D95] underline underline-offset-4 truncate block"
                  >
                    {PROFILE.domain}
                  </a>
                </div>
              </div>

              <div className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-4 flex items-center justify-between gap-2 shadow-xs">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-11 h-11 rounded-full bg-[#4C1D95] text-white flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-[#475569]">Official Email</p>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-sm font-semibold text-[#0F172A] hover:text-[#4C1D95] underline underline-offset-4 truncate block"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.email, 'email')}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-xs font-medium text-[#4C1D95] hover:bg-[#EEF2FF] shrink-0 min-h-[36px]"
                >
                  {copiedField === 'email' ? (
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span>{copiedField === 'email' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-4 flex items-center justify-between gap-2 shadow-xs">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-11 h-11 rounded-full bg-[#4C1D95] text-white flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-[#475569]">Phone</p>
                    <a
                      href={`tel:${PROFILE.phoneHref}`}
                      className="text-sm font-semibold font-mono text-[#0F172A] hover:text-[#4C1D95] underline underline-offset-4 tabular-nums block"
                    >
                      {PROFILE.phoneDisplay}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.phoneHref, 'phone')}
                  aria-label="Copy phone number"
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-xs font-medium text-[#4C1D95] hover:bg-[#EEF2FF] shrink-0 min-h-[36px]"
                >
                  {copiedField === 'phone' ? (
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span>{copiedField === 'phone' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-4 flex items-center gap-3.5 shadow-xs">
                <div className="w-11 h-11 rounded-full bg-[#4C1D95] text-white flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-[#475569]">Institutional Affiliation</p>
                  <p className="text-sm font-semibold text-[#0F172A] leading-snug">
                    {PROFILE.institutionShort}
                  </p>
                </div>
              </div>
            </div>

            {/* Verified Academic & Researcher Identifiers */}
            <div className="rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-5 sm:p-6 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 border-b border-[#E2E8F0]">
                <div>
                  <h3 className="font-display font-bold text-lg sm:text-xl text-[#4C1D95]">
                    Verified Researcher Profiles &amp; Author IDs
                  </h3>
                  <p className="text-xs text-[#475569]">
                    Official indexing registries and professional networks for citation and credential verification.
                  </p>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {ACADEMIC_PROFILES.map((item) => (
                  <a
                    key={item.id}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-3 hover:border-[#4C1D95]/50 hover:bg-[#EEF2FF]/50 transition-colors flex flex-col justify-between gap-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#0F172A] group-hover:text-[#4C1D95]">
                        {item.platform}
                      </span>
                      <ExternalLink
                        className="w-3.5 h-3.5 text-[#475569] group-hover:text-[#4C1D95] shrink-0"
                        aria-hidden="true"
                      />
                    </div>
                    <span className="font-mono text-[11px] text-[#475569] truncate">
                      {item.identifierLabel}: {item.identifierValue}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            {/* Inquiry Form */}
            <div className="rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 sm:p-8 shadow-sm">
              <h3 className="font-display font-bold text-2xl text-[#4C1D95]">
                Send an Academic or Consultancy Inquiry
              </h3>
              <p className="mt-1 text-sm text-[#475569]">
                Fields marked with <span className="text-[#F59E0B]">*</span> are
                required.
              </p>

              {submitStatusMessage && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-5 rounded-xl border border-[#4C1D95]/25 bg-[#EEF2FF] p-4 space-y-3"
                >
                  <div className="flex items-start gap-2.5 text-[#4C1D95]">
                    <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                    <p className="text-sm font-medium">{submitStatusMessage}</p>
                  </div>
                  {submittedMailtoUrl && (
                    <div className="flex flex-wrap gap-2.5 pl-7">
                      <a
                        href={submittedMailtoUrl}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#4C1D95] text-[#F8FAFC] text-xs font-semibold hover:bg-[#0F172A]"
                      >
                        <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Open Email Composer</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopy(PROFILE.email, 'draft')}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] text-[#4C1D95] text-xs font-semibold hover:bg-[#F8FAFC]"
                      >
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>
                          {copiedField === 'draft' ? 'Email Copied' : 'Copy Recipient Email'}
                        </span>
                      </button>
                    </div>
                  )}
                </div>
              )}

              {submitError && (
                <div
                  role="alert"
                  className="mt-5 rounded-xl border border-red-300 bg-red-50 p-4 flex items-start gap-2.5 text-red-900 text-sm"
                >
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-medium">{submitError}</p>
                    {submittedMailtoUrl && (
                      <a
                        href={submittedMailtoUrl}
                        className="mt-2 inline-flex items-center gap-1.5 font-semibold underline"
                      >
                        Send via Email Client
                      </a>
                    )}
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact-website">Leave this blank</label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={values.honeypot}
                    onChange={(e) => handleFieldChange('honeypot', e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-[#0F172A] mb-1.5"
                    >
                      Full Name <span className="text-[#F59E0B]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      value={values.name}
                      onChange={(e) => handleFieldChange('name', e.target.value)}
                      onBlur={() => handleFieldBlur('name')}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      placeholder="Prof. / Dr. / Mr. / Ms. Name"
                      className={`w-full px-3.5 py-2.5 rounded-lg border text-sm bg-[#F8FAFC] text-[#0F172A] min-h-[44px] ${
                        errors.name ? 'border-red-600' : 'border-[#E2E8F0]'
                      }`}
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        role="alert"
                        className="mt-1.5 text-xs text-red-700 flex items-center gap-1"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-[#0F172A] mb-1.5"
                    >
                      Email Address <span className="text-[#F59E0B]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={values.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                      onBlur={() => handleFieldBlur('email')}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      placeholder="you@institution.edu"
                      className={`w-full px-3.5 py-2.5 rounded-lg border text-sm bg-[#F8FAFC] text-[#0F172A] min-h-[44px] ${
                        errors.email ? 'border-red-600' : 'border-[#E2E8F0]'
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        role="alert"
                        className="mt-1.5 text-xs text-red-700 flex items-center gap-1"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-organization"
                      className="block text-sm font-medium text-[#0F172A] mb-1.5"
                    >
                      Institution / Organization
                    </label>
                    <input
                      id="contact-organization"
                      name="organization"
                      type="text"
                      autoComplete="organization"
                      maxLength={120}
                      value={values.organization}
                      onChange={(e) => handleFieldChange('organization', e.target.value)}
                      placeholder="University, College, or Company"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E8F0] text-sm bg-[#F8FAFC] text-[#0F172A] min-h-[44px]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-purpose"
                      className="block text-sm font-medium text-[#0F172A] mb-1.5"
                    >
                      Inquiry Purpose <span className="text-[#F59E0B]">*</span>
                    </label>
                    <select
                      id="contact-purpose"
                      name="purpose"
                      required
                      value={values.purpose}
                      onChange={(e) => handleFieldChange('purpose', e.target.value)}
                      onBlur={() => handleFieldBlur('purpose')}
                      aria-invalid={Boolean(errors.purpose)}
                      aria-describedby={errors.purpose ? 'contact-purpose-error' : undefined}
                      className={`w-full px-3.5 py-2.5 rounded-lg border text-sm bg-[#F8FAFC] text-[#0F172A] min-h-[44px] ${
                        errors.purpose ? 'border-red-600' : 'border-[#E2E8F0]'
                      }`}
                    >
                      {PURPOSE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors.purpose && (
                      <p
                        id="contact-purpose-error"
                        role="alert"
                        className="mt-1.5 text-xs text-red-700"
                      >
                        {errors.purpose}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-[#0F172A]"
                    >
                      Message <span className="text-[#F59E0B]">*</span>
                    </label>
                    <span className="text-xs font-mono text-[#475569] tabular-nums">
                      {values.message.trim().length} / 1500
                    </span>
                  </div>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    maxLength={1500}
                    value={values.message}
                    onChange={(e) => handleFieldChange('message', e.target.value)}
                    onBlur={() => handleFieldBlur('message')}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    placeholder="Share details about research collaboration, PhD supervision, event dates, or consultancy scope..."
                    className={`w-full px-3.5 py-2.5 rounded-lg border text-sm bg-[#F8FAFC] text-[#0F172A] resize-y ${
                      errors.message ? 'border-red-600' : 'border-[#E2E8F0]'
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      role="alert"
                      className="mt-1.5 text-xs text-red-700 flex items-center gap-1"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#4C1D95] text-[#F8FAFC] text-sm font-semibold hover:bg-[#0F172A] disabled:opacity-60 transition-colors border border-[#F59E0B]/50 min-h-[44px]"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>{isSubmitting ? 'Sending...' : 'Send Inquiry'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setValues(INITIAL_VALUES);
                      setErrors({});
                      setTouched({});
                      setSubmitStatusMessage(null);
                      setSubmitError(null);
                    }}
                    className="px-4 py-3 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm font-medium text-[#475569] hover:text-[#4C1D95] hover:bg-[#EEF2FF] transition-colors min-h-[44px]"
                  >
                    Reset Form
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Right 4 Columns: Closing Portrait + Institutional Scope (No private addresses) */}
          <div className="lg:col-span-4 flex flex-col items-center justify-center lg:pt-20">
            <div className="relative p-1.5 rounded-full bg-gradient-to-br from-[#F59E0B] via-[#FBBF24] to-[#9E610E] shadow-2xl">
              <div className="w-60 h-60 sm:w-68 sm:h-68 rounded-full overflow-hidden bg-white">
                <SafeImage
                  src="/images/portraits/portrait-closing.webp"
                  alt="Dr. Sunil Khilari"
                  width={560}
                  height={560}
                  className="w-full h-full object-cover object-top scale-[1.12]"
                  fallbackTitle="Dr. Sunil Khilari"
                />
              </div>
            </div>

            <p className="mt-6 font-display italic text-2xl sm:text-3xl text-[#4C1D95] lg:text-[#F8FAFC]">
              Thank you
            </p>

            <div className="mt-5 rounded-xl bg-white border border-[#C69A58]/50 px-3.5 py-2 shadow-md max-w-[260px] w-full">
              <SafeImage
                src={PROFILE.brandLogoUrl}
                alt="Dr. Sunil Khilari PhD — Research, Innovation, Excellence"
                width={760}
                height={428}
                loading="lazy"
                className="w-full h-auto object-contain block"
                fallbackTitle="Dr. Sunil Khilari PhD"
              />
            </div>

            <div className="mt-5 w-full max-w-xs rounded-xl bg-[#FFFFFF]/95 lg:bg-[#0F172A]/85 border border-[#E2E8F0] lg:border-white/15 p-5 text-xs text-[#475569] lg:text-[#F8FAFC]/85 space-y-2">
              <p className="font-semibold text-[#4C1D95] lg:text-[#FBBF24]">
                Academic Office &amp; Mentorship
              </p>
              <p className="leading-relaxed">
                {PROFILE.institutionShort}
              </p>
              <p className="leading-relaxed text-[#475569] lg:text-[#F8FAFC]/75">
                PhD Research Guidance (SPPU) · MoE Innovation Mentorship ({PROFILE.innovationAmbassadorId}) · Editorial Review &amp; Sponsored R&amp;D
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
