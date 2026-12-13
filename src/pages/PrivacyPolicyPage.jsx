import { Link } from 'react-router-dom';
import { ArrowLeft, Shield } from 'lucide-react';
import { agencyConfig } from '../config/agencyConfig';
import SeoHead from '../components/common/SeoHead';

export default function PrivacyPolicyPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 pt-32 pb-24 sm:px-6 lg:px-8">
      <SeoHead
        title={`Privacy Policy — ${agencyConfig.brand.name}`}
        description={`Privacy Policy for ${agencyConfig.brand.name}. Learn how we collect and protect enquiry data.`}
      />

      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm font-medium text-electric-400 hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Home
      </Link>

      <div className="mt-6 glass-card rounded-3xl p-7 sm:p-10">
        <div className="inline-flex items-center gap-2 rounded-full border border-electric-400/25 bg-electric-500/10 px-3.5 py-1 text-xs font-semibold text-electric-400">
          <Shield className="h-3.5 w-3.5" />
          Privacy Policy
        </div>

        <h1 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-2 text-xs text-slate-400">
          Last Updated: {agencyConfig.legal.lastUpdated} • {agencyConfig.brand.name}
        </p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-300">
          <section>
            <h2 className="text-lg font-semibold text-white">1. Information We Collect</h2>
            <p className="mt-2">
              When you submit a quote enquiry or contact {agencyConfig.brand.name} via our website
              form, email, or WhatsApp, we collect the contact details you voluntarily provide—such
              as your name, business name, email address, phone number, selected package, and
              project requirements.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">2. How We Use Your Information</h2>
            <p className="mt-2">
              We use your submitted details strictly to respond to your project enquiry, prepare
              proposals, schedule consultations, and deliver requested website development or
              maintenance services. We never sell, rent, or trade your personal or business contact
              information to third-party marketers.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">3. Third-Party Services</h2>
            <p className="mt-2">
              Enquiries sent through configured form endpoints or WhatsApp are transmitted via
              those respective platforms under their security and privacy standards. Interactive
              concept demo pages on this website store sample selections only in your browser
              session and do not process real financial payments.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">4. Data Retention & Contact</h2>
            <p className="mt-2">
              You may request access, correction, or deletion of any enquiry record you shared with
              us at any time by emailing{' '}
              <a
                href={`mailto:${agencyConfig.contact.email}`}
                className="text-electric-400 underline hover:text-white"
              >
                {agencyConfig.contact.email}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
