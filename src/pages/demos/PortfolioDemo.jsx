import { useState } from 'react';
import { ArrowUpRight, Briefcase, Code2, Layers, Mail, Sparkles, X } from 'lucide-react';
import DemoLayout from './DemoLayout';

const caseStudies = [
  {
    id: 'cs1',
    title: 'FinLedger Merchant Dashboard',
    role: 'Lead Product Designer & Frontend Engineer',
    year: 'Concept Case Study',
    summary:
      'Redesigned a multi-currency SaaS invoicing and payout reconciliation dashboard for global D2C founders.',
    architecture: 'Design tokens, accessible data tables, keyboard shortcuts, and responsive mobile summary cards.',
    tags: ['Design System', 'React', 'Data Visualization'],
  },
  {
    id: 'cs2',
    title: 'Swasthya Telehealth Booking App',
    role: 'UI/UX Designer',
    year: 'Concept Case Study',
    summary:
      'Streamlined specialist discovery and a 3-tap appointment booking flow tailored for mobile telehealth patients.',
    architecture: 'Bilingual typography hierarchy, clear slot availability indicators, and WhatsApp reminder flow.',
    tags: ['Mobile UX', 'Healthcare', 'Prototyping'],
  },
  {
    id: 'cs3',
    title: 'KalaCraft Marketplace UI',
    role: 'Frontend Architect',
    year: 'Concept Case Study',
    summary:
      'Built an editorial storefront celebrating independent artisan makers with story-led product pages.',
    architecture: 'Fast image placeholders, modular filter drawers, and zero-clutter checkout.',
    tags: ['E-commerce', 'Tailwind CSS', 'Motion'],
  },
];

export default function PortfolioDemo() {
  const [activeStudy, setActiveStudy] = useState(null);
  const [pingSent, setPingSent] = useState(false);

  return (
    <DemoLayout projectName="Arjun Mehta Studio" category="Personal Portfolio Website">
      <div className="bg-gradient-to-b from-[#0C0F24] via-[#070A16] to-[#04060D] text-slate-100">
        <section className="border-b border-indigo-400/15 py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              Available for Product Design & Frontend Consulting (Demo Persona)
            </div>

            <h1 className="mt-6 font-display text-4xl font-bold leading-tight text-white sm:text-6xl">
              Arjun Mehta —{' '}
              <span className="text-indigo-400">Designing Clear Digital Products</span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300">
              Independent product designer and React engineer partnering with early-stage startups
              to turn complex workflows into intuitive interfaces.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#portfolio-work"
                className="rounded-xl bg-indigo-500 px-6 py-3 text-sm font-bold text-white hover:bg-indigo-400"
              >
                Explore Case Studies
              </a>
              <button
                type="button"
                onClick={() => setPingSent(true)}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-200 hover:bg-white/10"
              >
                <Mail className="h-4 w-4 text-indigo-400" />
                {pingSent ? 'Demo Ping Sent!' : 'Say Hello (Demo)'}
              </button>
            </div>
          </div>
        </section>

        {/* Capabilities */}
        <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-5 sm:grid-cols-3">
            {[
              { icon: Layers, title: 'Product UI/UX', desc: 'Wireframes, user flows & high-craft Figma prototypes.' },
              { icon: Code2, title: 'Frontend Engineering', desc: 'Production React, Tailwind CSS & Framer Motion builds.' },
              { icon: Briefcase, title: 'Design Systems', desc: 'Reusable component libraries built for scale.' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                  <Icon className="h-5 w-5 text-indigo-400" />
                  <h2 className="mt-3 text-base font-bold text-white">{item.title}</h2>
                  <p className="mt-1.5 text-xs text-slate-400">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Case Studies */}
        <section id="portfolio-work" className="mx-auto max-w-5xl px-4 pb-20 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
            Selected Concept Case Studies
          </h2>

          <div className="mt-7 space-y-4">
            {caseStudies.map((study) => (
              <div
                key={study.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-obsidian-900/70 p-6 transition hover:border-indigo-400/40 sm:flex-row sm:items-center"
              >
                <div className="max-w-2xl">
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-indigo-300">
                    <Sparkles className="h-3 w-3" />
                    {study.year} • {study.role}
                  </span>
                  <h3 className="mt-1.5 text-xl font-bold text-white">{study.title}</h3>
                  <p className="mt-2 text-sm text-slate-400">{study.summary}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {study.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] text-slate-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveStudy(study)}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-indigo-500/20 border border-indigo-400/35 px-4 py-2.5 text-xs font-bold text-indigo-200 hover:bg-indigo-500/30"
                >
                  Read Case Brief
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Case Study Modal */}
        {activeStudy && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
            <div className="w-full max-w-lg rounded-3xl border border-indigo-400/30 bg-obsidian-900 p-6">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-xs font-semibold text-indigo-400">{activeStudy.role}</span>
                  <h3 className="mt-1 text-2xl font-bold text-white">{activeStudy.title}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveStudy(null)}
                  aria-label="Close case study"
                  className="rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-5 space-y-4 text-sm text-slate-300">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Challenge & Overview
                  </h4>
                  <p className="mt-1">{activeStudy.summary}</p>
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    UX Architecture
                  </h4>
                  <p className="mt-1">{activeStudy.architecture}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </DemoLayout>
  );
}
