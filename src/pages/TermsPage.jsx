import { Link } from 'react-router-dom';
import { ArrowLeft, FileText } from 'lucide-react';
import { agencyConfig } from '../config/agencyConfig';
import SeoHead from '../components/common/SeoHead';

export default function TermsPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 pt-32 pb-24 sm:px-6 lg:px-8">
      <SeoHead
        title={`Terms of Service — ${agencyConfig.brand.name}`}
        description={`Terms of Service for ${agencyConfig.brand.name} web development and maintenance packages.`}
      />

      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm font-medium text-electric-400 hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Home
      </Link>

      <div className="mt-6 glass-card rounded-3xl p-7 sm:p-10">
        <div className="inline-flex items-center gap-2 rounded-full border border-nova-400/25 bg-nova-500/10 px-3.5 py-1 text-xs font-semibold text-nova-300">
          <FileText className="h-3.5 w-3.5" />
          Terms of Service
        </div>

        <h1 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
          Terms of Service
        </h1>
        <p className="mt-2 text-xs text-slate-400">
          Last Updated: {agencyConfig.legal.lastUpdated} • Jurisdiction: {agencyConfig.legal.jurisdiction}
        </p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-300">
          <section>
            <h2 className="text-lg font-semibold text-white">1. Scope of Work & Packages</h2>
            <p className="mt-2">
              Project deliverables are defined in the agreed proposal or selected package (Starter,
              Professional, Premium, E-commerce Development, Custom Web Applications, or Custom Quote). Any additional pages, third-party integrations, or
              custom features requested beyond the agreed scope are quoted separately prior to work.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">2. Domain & Hosting Charges</h2>
            <p className="mt-2">
              Domain name registration, SSL renewals (where applicable), and web hosting fees are
              separate from website development packages. Clients retain direct ownership of their
              domain and hosting accounts.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">3. Payments & Milestones</h2>
            <p className="mt-2">
              Projects typically commence upon a 50% advance payment in USD, with the remaining 50% due
              after staging review and before final production deployment. Monthly Website
              Maintenance plans ($49/month) are billed monthly and can be paused or
              cancelled with prior notice.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">4. Concept Projects</h2>
            <p className="mt-2">
              Portfolio demos showcased on {agencyConfig.brand.name} are original interactive concept
              projects created to demonstrate design, responsiveness, and frontend engineering
              capabilities across different business verticals.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">5. Contact</h2>
            <p className="mt-2">
              Questions regarding these terms may be sent to{' '}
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
