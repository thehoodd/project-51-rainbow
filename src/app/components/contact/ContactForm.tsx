'use client';

import React, { useState, useRef } from 'react';
import Link from 'next/link';
import { ContactFormData, ContactFormErrors, FIELD_LIMITS } from './contact.config';
import { validateContactForm, buildWhatsAppUrl, openWhatsApp } from './whatsapp';
import { FormField } from './FormField';
import styles from './ContactPage.module.css';

export interface FormConfig {
  idPrefix?: string;
  title?: string;
  subtitle?: string;
  whatsAppGreeting?: string;
  includeSubject?: boolean;
  indianMobileOnly?: boolean;
  emailLabel?: string;
  subjectPlaceholder?: string;
  descriptionLabel?: string;
  descriptionPlaceholder?: string;
  addressLabel?: string;
  addressAsTextInput?: boolean;
  addressAutoComplete?: string;
  addressPlaceholder?: string;
  locationBeforeMessage?: boolean;
  submitButtonText?: string;
  doneTitle?: string;
  doneSubtitle?: string;
  extraNotice?: React.ReactNode;
  privacyNotice?: string;
}

export const DEFAULT_CONTACT_FORM_CONFIG: FormConfig = {
  idPrefix: 'contact',
  title: 'Send an Enquiry',
  subtitle:
    'Fill in your details below. We will format everything and open WhatsApp with your message ready to send.',
  whatsAppGreeting: "Hello 51 Rainbow! I'd like to get in touch.",
  subjectPlaceholder: 'e.g. Catering Enquiry / Bulk Order / General Feedback',
  descriptionPlaceholder: 'Tell us about your occasion, event date, dessert preferences, or questions...',
  addressPlaceholder: 'Area / City (e.g. Adajan, Surat, Gujarat)',
  submitButtonText: 'Continue to WhatsApp',
  doneTitle: 'Almost There!',
  doneSubtitle:
    'WhatsApp is opening with your formatted message ready. Tap "Send" in WhatsApp to finish your enquiry.',
  privacyNotice:
    'Submitting formats your name, phone, email, location, and message in WhatsApp so we can answer your enquiry.',
};

export interface ContactFormProps {
  config?: Partial<FormConfig>;
}

const INITIAL_DATA: ContactFormData = {
  firstName: '',
  lastName: '',
  phone: '',
  email: '',
  subject: '',
  description: '',
  address: '',
};

type FormState = 'idle' | 'redirecting' | 'done' | 'error';

export function ContactForm({ config }: ContactFormProps = {}) {
  const mergedConfig: FormConfig = {
    ...DEFAULT_CONTACT_FORM_CONFIG,
    ...config,
  };

  // Prefix for unique element IDs when multiple forms exist across the site
  const prefix =
    mergedConfig.idPrefix && mergedConfig.idPrefix !== 'contact'
      ? `${mergedConfig.idPrefix}-`
      : '';

  const [formData, setFormData] = useState<ContactFormData>(INITIAL_DATA);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [formState, setFormState] = useState<FormState>('idle');
  const [whatsAppUrl, setWhatsAppUrl] = useState<string>('');
  const [statusMessage, setStatusMessage] = useState<string>('');

  // Field refs for focus management on validation failure
  const firstNameRef = useRef<HTMLInputElement>(null);
  const lastNameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const subjectRef = useRef<HTMLInputElement>(null);
  const descriptionRef = useRef<HTMLTextAreaElement>(null);
  const addressRef = useRef<HTMLInputElement | HTMLTextAreaElement>(null);

  const fieldRefMap: Record<keyof ContactFormData, React.RefObject<HTMLInputElement | HTMLTextAreaElement | null>> = {
    firstName: firstNameRef,
    lastName: lastNameRef,
    phone: phoneRef,
    email: emailRef,
    subject: subjectRef,
    description: descriptionRef,
    address: addressRef,
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear field-level error as user edits
    if (errors[name as keyof ContactFormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const validationOptions = {
      includeSubject: mergedConfig.includeSubject !== false,
      indianMobileOnly: Boolean(mergedConfig.indianMobileOnly),
      locationLabel: mergedConfig.addressLabel,
      messageLabel: mergedConfig.descriptionLabel,
    };

    // 1. Client-side validation
    const validationErrors = validateContactForm(formData, validationOptions);
    setErrors(validationErrors);

    const errorKeys = Object.keys(validationErrors) as (keyof ContactFormData)[];
    if (errorKeys.length > 0) {
      const firstErrorKey = errorKeys[0];
      const targetRef = fieldRefMap[firstErrorKey]?.current;
      targetRef?.focus();
      setStatusMessage('Please fix the highlighted errors before sending.');
      return;
    }

    // 2. Build URL with page-specific or default greeting
    let url = '';
    try {
      url = buildWhatsAppUrl(formData, undefined, mergedConfig.whatsAppGreeting, {
        includeSubject: validationOptions.includeSubject,
      });
      setWhatsAppUrl(url);
    } catch {
      setFormState('error');
      setStatusMessage('Unable to build the message. Please check your details and try again.');
      return;
    }

    // 3. Open WhatsApp synchronously from user event (prevents popup blocker)
    setFormState('redirecting');
    setStatusMessage('Opening WhatsApp...');

    const { opened, isMobile } = openWhatsApp(url);

    // Provide friendly confirmation state
    setTimeout(() => {
      setFormState('done');
      if (opened) {
        setStatusMessage(
          isMobile
            ? 'Redirecting to WhatsApp...'
            : 'WhatsApp is opening in a new tab with your message. Tap Send there to finish.'
        );
      } else {
        setStatusMessage(
          'Your browser may have blocked the new tab. Please click the button below to open WhatsApp.'
        );
      }
    }, 800);
  };

  const handleEdit = () => {
    setFormState('idle');
    setStatusMessage('');
  };

  const handleReset = () => {
    setFormData(INITIAL_DATA);
    setErrors({});
    setWhatsAppUrl('');
    setFormState('idle');
    setStatusMessage('');
  };

  return (
    <div className={styles.formCard}>
      {/* Live Region for Screen Readers */}
      <div className="sr-only" aria-live="polite" role="status">
        {statusMessage}
      </div>

      {formState === 'done' ? (
        <div className={styles.doneContainer}>
          <div className={styles.doneIconWrap}>
            <svg
              className={styles.doneIcon}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>

          <h2 className={styles.doneTitle}>{mergedConfig.doneTitle}</h2>
          <p className={styles.doneText}>
            WhatsApp is opening with your formatted message ready. <strong>Tap &quot;Send&quot;</strong> in WhatsApp to finish your enquiry.
          </p>

          <div className={styles.doneActions}>
            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.primaryButton}
            >
              Open WhatsApp Now
              <span className={styles.buttonArrow} aria-hidden="true">→</span>
            </a>

            <button
              type="button"
              onClick={handleEdit}
              className={styles.secondaryButton}
            >
              Edit Details
            </button>

            <button
              type="button"
              onClick={handleReset}
              className={styles.textButton}
            >
              Start a new message
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className={styles.formElement}>
          <div className={styles.formHeader}>
            <h2 className={styles.formTitle}>{mergedConfig.title}</h2>
            <p className={styles.formSubtitle}>{mergedConfig.subtitle}</p>
          </div>

          {formState === 'error' && (
            <div className={styles.errorBanner} role="alert">
              <p>{statusMessage}</p>
              {whatsAppUrl && (
                <a
                  href={whatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.fallbackLink}
                >
                  Click here to open WhatsApp directly →
                </a>
              )}
            </div>
          )}

          <div className={styles.formGrid}>
            <div className={styles.gridRowTwo}>
              <FormField
                ref={firstNameRef}
                id={`${prefix}firstName`}
                name="firstName"
                label="First Name"
                type="text"
                value={formData.firstName}
                onChange={handleChange}
                error={errors.firstName}
                placeholder="e.g. Aarav"
                maxLength={FIELD_LIMITS.firstName}
                autoComplete="given-name"
                required
              />

              <FormField
                ref={lastNameRef}
                id={`${prefix}lastName`}
                name="lastName"
                label="Last Name"
                type="text"
                value={formData.lastName}
                onChange={handleChange}
                error={errors.lastName}
                placeholder="e.g. Patel"
                maxLength={FIELD_LIMITS.lastName}
                autoComplete="family-name"
                required
              />
            </div>

            <div className={styles.gridRowTwo}>
              <FormField
                ref={phoneRef}
                id={`${prefix}phone`}
                name="phone"
                label="Phone Number"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                error={errors.phone}
                placeholder="+91 98765 43210"
                maxLength={FIELD_LIMITS.phone}
                autoComplete="tel"
                required
              />

              <FormField
                ref={emailRef}
                id={`${prefix}email`}
                name="email"
                label={mergedConfig.emailLabel || 'Email Address'}
                type="email"
                value={formData.email}
                onChange={handleChange}
                error={errors.email}
                placeholder="name@example.com"
                maxLength={FIELD_LIMITS.email}
                autoComplete="email"
                required
              />
            </div>

            {mergedConfig.includeSubject !== false && (
              <FormField
                ref={subjectRef}
                id={`${prefix}subject`}
                name="subject"
                label="Subject"
                type="text"
                value={formData.subject}
                onChange={handleChange}
                error={errors.subject}
                placeholder={mergedConfig.subjectPlaceholder}
                maxLength={FIELD_LIMITS.subject}
                required
              />
            )}

            {mergedConfig.locationBeforeMessage ? (
              <>
                <FormField
                  ref={addressRef}
                  id={`${prefix}address`}
                  name="address"
                  label={mergedConfig.addressLabel || 'Your Location / Address'}
                  type="text"
                  isTextArea={!mergedConfig.addressAsTextInput}
                  rows={2}
                  value={formData.address}
                  onChange={handleChange}
                  error={errors.address}
                  placeholder={mergedConfig.addressPlaceholder}
                  maxLength={FIELD_LIMITS.address}
                  autoComplete={mergedConfig.addressAutoComplete || 'street-address'}
                  required
                />

                <FormField
                  ref={descriptionRef}
                  id={`${prefix}description`}
                  name="description"
                  label={mergedConfig.descriptionLabel || 'Message Description'}
                  isTextArea
                  rows={4}
                  value={formData.description}
                  onChange={handleChange}
                  error={errors.description}
                  placeholder={mergedConfig.descriptionPlaceholder}
                  maxLength={FIELD_LIMITS.description}
                  required
                />
              </>
            ) : (
              <>
                <FormField
                  ref={descriptionRef}
                  id={`${prefix}description`}
                  name="description"
                  label={mergedConfig.descriptionLabel || 'Message Description'}
                  isTextArea
                  rows={4}
                  value={formData.description}
                  onChange={handleChange}
                  error={errors.description}
                  placeholder={mergedConfig.descriptionPlaceholder}
                  maxLength={FIELD_LIMITS.description}
                  required
                />

                <FormField
                  ref={addressRef}
                  id={`${prefix}address`}
                  name="address"
                  label={mergedConfig.addressLabel || 'Your Location / Address'}
                  type="text"
                  isTextArea={!mergedConfig.addressAsTextInput}
                  rows={2}
                  value={formData.address}
                  onChange={handleChange}
                  error={errors.address}
                  placeholder={mergedConfig.addressPlaceholder}
                  maxLength={FIELD_LIMITS.address}
                  autoComplete={mergedConfig.addressAutoComplete || 'street-address'}
                  required
                />
              </>
            )}
          </div>

          {/* Optional notice for specific forms (e.g. CV attachment on Career page) */}
          {mergedConfig.extraNotice && (
            <div className={styles.extraNoticeBox} role="note">
              <span className={styles.extraNoticeIcon} aria-hidden="true">📎</span>
              <div className={styles.extraNoticeText}>
                <strong>Note on CV:</strong> {mergedConfig.extraNotice}
              </div>
            </div>
          )}

          <div className={styles.submitSection}>
            <button
              type="submit"
              disabled={formState === 'redirecting'}
              className={styles.submitButton}
            >
              <span>{formState === 'redirecting' ? 'Opening WhatsApp...' : mergedConfig.submitButtonText}</span>
              <svg
                className={styles.submitArrowIcon}
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 10h12M11 5l5 5-5 5" />
              </svg>
            </button>
          </div>

          <p className={styles.privacyNotice}>
            {mergedConfig.privacyNotice}{' '}
            <Link href="/privacy-policy" className={styles.privacyNoticeLink}>
              Privacy Policy
            </Link>
            .
          </p>
        </form>
      )}
    </div>
  );
}
