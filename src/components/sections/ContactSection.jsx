import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { agencyConfig } from '../../config/agencyConfig';
import { getEnquiryBackendStatus, submitEnquiry } from '../../utils/submitEnquiry';
import { buildDetailedWhatsAppUrl, buildWhatsAppUrl } from '../../utils/whatsapp';
import SectionHeading from '../common/SectionHeading';

const websiteTypes = [
  'Business Website Development',
  'E-commerce Development',
  'Portfolio Websites',
  'Landing Page Development',
  'Custom Web Applications',
  'Website Redesign',
  'SEO Optimization',
  'Website Maintenance',
];

const budgetOptions = [
  'Under $1,000',
  '$1,000 – $2,499',
  '$2,500 – $4,999',
  '$5,000 – $9,999',
  '$10,000+',
  'Custom Quote',
];

const packageOptions = [
  'Starter ($599)',
  'Professional ($899)',
  'Premium ($1,299)',
  'E-commerce Development (Starting at $5,000)',
  'Custom Web Applications (Starting at $10,000)',
  'Website Maintenance ($49/mo)',
  'Custom Quote',
];

function mapPlanNameToOption(planName) {
  if (!planName) return 'Professional ($899)';
  const lower = planName.toLowerCase();
  if (lower.includes('starter') || lower.includes('basic')) return 'Starter ($599)';
  if (lower.includes('professional')) return 'Professional ($899)';
  if (lower.includes('premium')) return 'Premium ($1,299)';
  if (lower.includes('e-commerce') || lower.includes('ecommerce')) {
    return 'E-commerce Development (Starting at $5,000)';
  }
  if (lower.includes('custom web') || lower.includes('webapp')) {
    return 'Custom Web Applications (Starting at $10,000)';
  }
  if (lower.includes('maintenance')) return 'Website Maintenance ($49/mo)';
  return 'Custom Quote';
}

export default function ContactSection({ prefillData }) {
  const [formData, setFormData] = useState({
    fullName: '',
    businessName: '',
    email: '',
    phone: '',
    websiteType: websiteTypes[0],
    budget: budgetOptions[0],
    selectedPackage: packageOptions[1],
    requirements: '',
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });

  const backendStatus = getEnquiryBackendStatus();

  useEffect(() => {
    if (!prefillData) return;

    setFormData((prev) => ({
      ...prev,
      selectedPackage: prefillData.selectedPackage
        ? mapPlanNameToOption(prefillData.selectedPackage)
        : prev.selectedPackage,
      budget: prefillData.budget || prev.budget,
      websiteType: prefillData.websiteType
        ? websiteTypes.find((t) =>
            t.toLowerCase().includes(prefillData.websiteType.toLowerCase().split(' ')[0])
          ) || prev.websiteType
        : prev.websiteType,
      requirements: prefillData.requirements || prev.requirements,
    }));
  }, [prefillData]);

  const validate = () => {
    const nextErrors = {};

    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    const digitsOnly = formData.phone.replace(/[^\d]/g, '');
    const phoneRegex = /^[+]?[\d\s\-()]{7,20}$/;
    if (!phoneRegex.test(formData.phone.trim()) || digitsOnly.length < 7 || digitsOnly.length > 15) {
      nextErrors.phone =
        'Enter a valid international phone or WhatsApp number (e.g. +1 555 234 5678).';
    }

    if (!formData.requirements.trim() || formData.requirements.trim().length < 15) {
      nextErrors.requirements =
        'Please briefly describe your project requirements (at least 15 characters).';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (status.type !== 'idle') {
      setStatus({ type: 'idle', message: '' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) {
      setStatus({
        type: 'error',
        message: 'Please fix the highlighted fields before submitting.',
      });
      return;
    }

    setStatus({ type: 'loading', message: 'Sending your enquiry...' });

    try {
      await submitEnquiry(formData);
      setStatus({
        type: 'success',
        message:
          'Thank you! Your enquiry has been submitted successfully. We will respond within 1 business day.',
      });
      setFormData((prev) => ({
        ...prev,
        fullName: '',
        businessName: '',
        email: '',
        phone: '',
        requirements: '',
      }));
    } catch (err) {
      setStatus({
        type: 'error',
        message:
          err?.message ||
          'Unable to send enquiry right now. Please check configuration or reach us on WhatsApp.',
      });
    }
  };

  const whatsappDirectUrl = buildDetailedWhatsAppUrl(formData);

  return (
    <section id="contact" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Start Your Project"
          title="Get a Free"
          highlight="Website Quote"
          description="Tell us about your business and goals. Choose a USD package, submit the form, or send your requirements directly on WhatsApp."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          {/* Left Contact Info & Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="space-y-6 lg:col-span-5"
          >
            <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-6">
              <div>
                <h3 className="text-xl font-bold text-white">Direct Contact Channels</h3>
                <p className="mt-2 text-sm text-slate-400">
                  Prefer a quick conversation before filling the form? Connect with{' '}
                  {agencyConfig.brand.name} directly from anywhere in the world.
                </p>
              </div>

              <div className="space-y-4">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-4 transition-colors hover:bg-emerald-500/20"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500 text-white">
                    <MessageCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">WhatsApp Instant Chat</p>
                    <p className="text-xs text-emerald-300">
                      {agencyConfig.contact.phoneDisplay} • Pre-filled USD enquiry
                    </p>
                  </div>
                </a>

                <a
                  href={`mailto:${agencyConfig.contact.email}`}
                  className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition-colors hover:border-electric-400/40"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-electric-500/20 text-electric-400">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-white">Email Us</p>
                    <p className="truncate text-xs text-slate-300">
                      {agencyConfig.contact.email}
                    </p>
                  </div>
                </a>

                <a
                  href={agencyConfig.contact.phoneHref}
                  className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition-colors hover:border-electric-400/40"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-nova-500/20 text-nova-400">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">Phone Consultation</p>
                    <p className="text-xs text-slate-300">{agencyConfig.contact.phoneDisplay}</p>
                  </div>
                </a>
              </div>

              <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-obsidian-950/60 px-4 py-3 text-xs text-slate-400">
                <Clock className="h-4 w-4 shrink-0 text-electric-400" />
                <span>Working Hours: {agencyConfig.contact.workingHours}</span>
              </div>
            </div>

            {/* Honest backend configuration status indicator */}
            {!backendStatus.configured && (
              <div className="rounded-2xl border border-amber-400/25 bg-amber-500/10 p-4 text-xs leading-relaxed text-amber-200">
                <p className="font-semibold text-amber-100">
                  Note for Site Admin (Enquiry Backend Not Configured)
                </p>
                <p className="mt-1">
                  To enable email/API form submissions, set{' '}
                  <code className="font-mono text-amber-100">VITE_ENQUIRY_ENDPOINT</code> or{' '}
                  <code className="font-mono text-amber-100">VITE_EMAILJS_*</code> in your{' '}
                  <code className="font-mono text-amber-100">.env</code> file. Visitors can
                  still send enquiries directly via WhatsApp anytime.
                </p>
              </div>
            )}
          </motion.div>

          {/* Right Enquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="glass-card rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="fullName" className="mb-1.5 block text-xs font-semibold text-slate-300">
                    Full Name <span className="text-rose-400">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="e.g. Alex Morgan"
                    className={`input-field ${errors.fullName ? 'border-rose-400/70' : ''}`}
                    required
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-rose-400">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="businessName" className="mb-1.5 block text-xs font-semibold text-slate-300">
                    Business / Brand Name
                  </label>
                  <input
                    id="businessName"
                    name="businessName"
                    type="text"
                    value={formData.businessName}
                    onChange={handleChange}
                    placeholder="e.g. Northstar Ventures"
                    className="input-field"
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-xs font-semibold text-slate-300">
                    Email Address <span className="text-rose-400">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    className={`input-field ${errors.email ? 'border-rose-400/70' : ''}`}
                    required
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-rose-400">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="phone" className="mb-1.5 block text-xs font-semibold text-slate-300">
                    Phone / WhatsApp Number <span className="text-rose-400">*</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+1 555 234 5678"
                    className={`input-field ${errors.phone ? 'border-rose-400/70' : ''}`}
                    required
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-rose-400">{errors.phone}</p>
                  )}
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-3">
                <div>
                  <label htmlFor="websiteType" className="mb-1.5 block text-xs font-semibold text-slate-300">
                    Website Type
                  </label>
                  <select
                    id="websiteType"
                    name="websiteType"
                    value={formData.websiteType}
                    onChange={handleChange}
                    className="input-field"
                  >
                    {websiteTypes.map((type) => (
                      <option key={type} value={type} className="bg-obsidian-900">
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="selectedPackage" className="mb-1.5 block text-xs font-semibold text-slate-300">
                    Pricing Package
                  </label>
                  <select
                    id="selectedPackage"
                    name="selectedPackage"
                    value={formData.selectedPackage}
                    onChange={handleChange}
                    className="input-field"
                  >
                    {packageOptions.map((pkg) => (
                      <option key={pkg} value={pkg} className="bg-obsidian-900">
                        {pkg}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="budget" className="mb-1.5 block text-xs font-semibold text-slate-300">
                    Budget Range (USD)
                  </label>
                  <select
                    id="budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="input-field"
                  >
                    {budgetOptions.map((b) => (
                      <option key={b} value={b} className="bg-obsidian-900">
                        {b}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="requirements" className="mb-1.5 block text-xs font-semibold text-slate-300">
                  Project Requirements <span className="text-rose-400">*</span>
                </label>
                <textarea
                  id="requirements"
                  name="requirements"
                  rows={4}
                  value={formData.requirements}
                  onChange={handleChange}
                  placeholder="Share your business goals, pages needed, reference websites, or target launch date..."
                  className={`input-field resize-y ${errors.requirements ? 'border-rose-400/70' : ''}`}
                  required
                />
                {errors.requirements && (
                  <p className="mt-1 text-xs text-rose-400">{errors.requirements}</p>
                )}
              </div>

              {/* Status notifications */}
              {status.type === 'success' && (
                <div
                  role="status"
                  className="flex items-start gap-3 rounded-2xl border border-emerald-400/35 bg-emerald-500/15 p-4 text-sm text-emerald-200"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                  <p>{status.message}</p>
                </div>
              )}

              {status.type === 'error' && (
                <div
                  role="alert"
                  className="space-y-3 rounded-2xl border border-rose-400/35 bg-rose-500/15 p-4 text-sm text-rose-200"
                >
                  <div className="flex items-start gap-3">
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" />
                    <p>{status.message}</p>
                  </div>
                  <a
                    href={whatsappDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-600"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Send This Enquiry via WhatsApp Instead
                  </a>
                </div>
              )}

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
                <button
                  type="submit"
                  disabled={status.type === 'loading'}
                  className="btn-primary flex-1 justify-center py-3.5 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status.type === 'loading' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Submitting Enquiry...
                    </>
                  ) : (
                    <>
                      Submit Project Enquiry
                      <Send className="h-4 w-4" />
                    </>
                  )}
                </button>

                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-5 py-3.5 text-sm font-semibold text-emerald-300 transition-colors hover:bg-emerald-500/20"
                >
                  <MessageCircle className="h-4 w-4" />
                  Send via WhatsApp
                </a>
              </div>

              <p className="text-[11px] text-slate-500">
                By submitting, you agree to our Privacy Policy. Domain & hosting charges are separate from development packages.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
