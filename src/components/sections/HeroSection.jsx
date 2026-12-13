import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Layers,
  MessageCircle,
  Monitor,
  Smartphone,
  Sparkles,
  Zap,
} from 'lucide-react';
import { agencyConfig } from '../../config/agencyConfig';
import { buildWhatsAppUrl } from '../../utils/whatsapp';

const techBadges = [
  { name: 'React 18', detail: 'Fast UI', color: 'text-sky-400 border-sky-400/25 bg-sky-500/10' },
  { name: 'Tailwind CSS', detail: 'Responsive', color: 'text-cyan-300 border-cyan-400/25 bg-cyan-500/10' },
  { name: 'Framer Motion', detail: 'Fluid UX', color: 'text-purple-300 border-purple-400/25 bg-purple-500/10' },
  { name: 'Vite Build', detail: 'Instant Load', color: 'text-amber-300 border-amber-400/25 bg-amber-500/10' },
  { name: 'SEO Ready', detail: 'Clean Markup', color: 'text-emerald-300 border-emerald-400/25 bg-emerald-500/10' },
  { name: 'WhatsApp Flow', detail: 'Direct Leads', color: 'text-teal-300 border-teal-400/25 bg-teal-500/10' },
];

const mockupViews = [
  { id: 'desktop', label: 'Business Storefront', icon: Monitor },
  { id: 'mobile', label: 'Mobile Booking', icon: Smartphone },
];

export default function HeroSection() {
  const [activeMockup, setActiveMockup] = useState('desktop');

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left copy column */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 rounded-full border border-electric-400/30 bg-electric-500/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-electric-400"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>{agencyConfig.brand.name} • Websites Built for Global Growth</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="mt-6 text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[3.45rem]"
            >
              We Build Websites That{' '}
              <span className="relative inline-block">
                <span className="gradient-text">Grow Your Business</span>
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.6, delay: 0.45 }}
                  className="absolute -bottom-1 left-0 h-1 w-full origin-left rounded-full bg-gradient-to-r from-electric-400 via-blue-500 to-nova-400"
                />
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg"
            >
              From startups and restaurants to gyms, salons, real estate brands, and personal
              portfolios—we engineer fast, mobile-first websites designed to turn visitors into
              real enquiries and paying customers.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="btn-primary px-7 py-3.5 text-base"
              >
                Get a Free Quote
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('portfolio')}
                className="btn-secondary px-7 py-3.5 text-base"
              >
                Explore Our Work
              </button>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-2 py-2 text-sm font-medium text-emerald-400 transition-colors hover:text-emerald-300"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Consultation
              </a>
            </motion.div>

            {/* Honest value highlights (no fabricated statistics) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.32 }}
              className="mt-9 grid grid-cols-1 gap-3 sm:grid-cols-3"
            >
              {[
                { label: 'Transparent Pricing', sub: 'Starting at $599 USD' },
                { label: 'Conversion Focus', sub: 'Forms + WhatsApp CTA' },
                { label: 'Full Ownership', sub: 'Your Domain & Hosting' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-electric-400" />
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-white">{item.label}</p>
                    <p className="truncate text-[11px] text-slate-400">{item.sub}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right interactive mockup showcase */}
          <motion.div
            initial={{ opacity: 0, y: 26, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.15 }}
            className="lg:col-span-6"
          >
            <div className="relative">
              {/* Ambient border glow */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-electric-500/25 via-blue-500/15 to-nova-500/25 blur-xl" />

              <div className="relative glass-card rounded-3xl p-4 sm:p-5">
                {/* Mockup top bar & view switcher */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3.5">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                    <span className="ml-2 rounded-md bg-white/[0.06] px-2.5 py-0.5 font-mono text-[11px] text-slate-400">
                      yourbrand.com
                    </span>
                  </div>

                  <div className="flex items-center rounded-xl border border-white/10 bg-obsidian-950/80 p-1">
                    {mockupViews.map((view) => {
                      const Icon = view.icon;
                      const isActive = activeMockup === view.id;
                      return (
                        <button
                          key={view.id}
                          type="button"
                          onClick={() => setActiveMockup(view.id)}
                          className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition-all ${
                            isActive
                              ? 'bg-gradient-to-r from-electric-500 to-nova-500 text-white shadow'
                              : 'text-slate-400 hover:text-white'
                          }`}
                        >
                          <Icon className="h-3.5 w-3.5" />
                          <span>{view.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Mockup canvas */}
                {activeMockup === 'desktop' ? (
                  <div className="mt-4 space-y-4">
                    {/* Simulated Hero preview */}
                    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-obsidian-900 via-obsidian-850 to-obsidian-950 p-5">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="h-6 w-6 rounded-lg bg-gradient-to-br from-electric-400 to-nova-500" />
                          <div className="h-2.5 w-20 rounded-full bg-white/25" />
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="h-2 w-10 rounded-full bg-white/15" />
                          <div className="h-2 w-10 rounded-full bg-white/15" />
                          <div className="rounded-lg bg-electric-500/80 px-2.5 py-1 text-[10px] font-semibold text-white">
                            Book Now
                          </div>
                        </div>
                      </div>

                      <div className="mt-6 grid items-center gap-4 sm:grid-cols-12">
                        <div className="sm:col-span-7 space-y-2.5">
                          <span className="inline-block rounded-full bg-electric-400/15 px-2.5 py-0.5 text-[10px] font-semibold text-electric-400">
                            Conversion-Ready Layout
                          </span>
                          <p className="font-display text-lg font-bold leading-snug text-white">
                            Turn First-Time Visitors Into WhatsApp Enquiries
                          </p>
                          <p className="text-xs leading-relaxed text-slate-400">
                            Clean visual hierarchy, fast load speeds, and instant mobile actions.
                          </p>
                          <div className="flex items-center gap-2 pt-1">
                            <span className="rounded-lg bg-gradient-to-r from-electric-500 to-nova-500 px-3 py-1.5 text-[11px] font-semibold text-white">
                              Get Quote
                            </span>
                            <span className="rounded-lg border border-white/15 px-3 py-1.5 text-[11px] text-slate-300">
                              View Menu / Catalog
                            </span>
                          </div>
                        </div>

                        <div className="sm:col-span-5">
                          <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3 space-y-2.5">
                            <div className="flex items-center justify-between text-[11px]">
                              <span className="font-semibold text-slate-200">Quick Enquiry</span>
                              <span className="h-2 w-2 rounded-full bg-emerald-400" />
                            </div>
                            <div className="h-6 rounded-md bg-white/[0.06] px-2 flex items-center text-[10px] text-slate-400">
                              Your Name
                            </div>
                            <div className="h-6 rounded-md bg-white/[0.06] px-2 flex items-center text-[10px] text-slate-400">
                              +1 (555) 019-2834
                            </div>
                            <div className="h-6 rounded-md bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center text-[10px] font-semibold text-emerald-300">
                              Send on WhatsApp →
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Feature strip inside mockup */}
                    <div className="grid grid-cols-3 gap-3">
                      {[
                        { icon: Zap, title: 'Fast UX', desc: 'Optimized assets' },
                        { icon: Layers, title: 'Modular UI', desc: 'Scalable sections' },
                        { icon: Code2, title: 'Clean React', desc: 'Maintainable code' },
                      ].map((card) => {
                        const Icon = card.icon;
                        return (
                          <div
                            key={card.title}
                            className="rounded-xl border border-white/10 bg-white/[0.03] p-3"
                          >
                            <Icon className="h-4 w-4 text-electric-400" />
                            <p className="mt-2 text-xs font-semibold text-white">{card.title}</p>
                            <p className="text-[11px] text-slate-400">{card.desc}</p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <div className="mt-4 flex flex-col items-center justify-center gap-5 py-2 sm:flex-row">
                    {/* Mobile phone UI frame */}
                    <div className="w-60 rounded-[28px] border-2 border-white/15 bg-obsidian-950 p-3 shadow-2xl">
                      <div className="mx-auto mb-3 h-1.5 w-14 rounded-full bg-white/15" />
                      <div className="rounded-2xl bg-gradient-to-b from-obsidian-850 to-obsidian-900 p-3.5 space-y-3 border border-white/10">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-bold text-white">Aura Luxe Studio</span>
                          <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[9px] font-semibold text-emerald-300">
                            Open Today
                          </span>
                        </div>
                        <div className="rounded-xl bg-gradient-to-r from-electric-500/20 to-nova-500/20 p-3 border border-white/10">
                          <p className="text-xs font-semibold text-white">Book Your Slot</p>
                          <p className="mt-0.5 text-[10px] text-slate-300">
                            Tap to select service & confirm on WhatsApp
                          </p>
                        </div>
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between rounded-lg bg-white/[0.05] px-2.5 py-2 text-[10px] text-slate-200">
                            <span>Signature Package</span>
                            <span className="font-semibold text-electric-400">$79</span>
                          </div>
                          <div className="flex items-center justify-between rounded-lg bg-white/[0.05] px-2.5 py-2 text-[10px] text-slate-200">
                            <span>Express Consultation</span>
                            <span className="font-semibold text-electric-400">Free</span>
                          </div>
                        </div>
                        <div className="rounded-lg bg-emerald-500 py-2 text-center text-[11px] font-bold text-white">
                          Confirm via WhatsApp
                        </div>
                      </div>
                    </div>

                    <div className="max-w-xs space-y-3 text-left">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-nova-500/15 px-3 py-1 text-[11px] font-semibold text-nova-400">
                        Mobile-First Priority
                      </span>
                      <h3 className="text-base font-bold text-white">
                        Thumb-Friendly Across Every Screen Size
                      </h3>
                      <p className="text-xs leading-relaxed text-slate-400">
                        Most customers discover local and global brands on their smartphones.
                        Every button, form, and WhatsApp trigger is tuned for effortless mobile interaction.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Animated technology icons strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.4 }}
          className="mt-14 border-t border-white/10 pt-8"
        >
          <p className="mb-4 text-center text-xs font-semibold uppercase tracking-widest text-slate-500">
            Engineered With Modern Web Technologies
          </p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {techBadges.map((tech, idx) => (
              <motion.div
                key={tech.name}
                animate={{ y: [0, -4, 0] }}
                transition={{
                  duration: 3.6,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: idx * 0.28,
                }}
                className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 backdrop-blur-sm ${tech.color}`}
              >
                <span className="text-xs font-semibold">{tech.name}</span>
                <span className="text-[10px] opacity-80">{tech.detail}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
