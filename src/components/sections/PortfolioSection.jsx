import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ExternalLink, Layers, Sparkles } from 'lucide-react';
import { portfolioProjects } from '../../data/portfolio';
import SectionHeading from '../common/SectionHeading';

/**
 * Custom original UI miniature preview per concept demo (zero external stock URLs).
 */
function ProjectPreviewThumbnail({ project }) {
  const { id, theme } = project;

  return (
    <div
      className={`relative h-48 w-full overflow-hidden border-b border-white/10 bg-gradient-to-br ${theme.gradient} p-4`}
    >
      {/* Mini browser header */}
      <div className="flex items-center justify-between rounded-t-xl border border-white/10 bg-obsidian-950/80 px-3 py-1.5">
        <div className="flex items-center gap-1">
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="h-2 w-2 rounded-full bg-white/25" />
        </div>
        <span className="font-mono text-[10px] text-slate-400">{project.route}</span>
      </div>

      {/* Distinct UI layout vignette per vertical */}
      <div className="h-[calc(100%-1.75rem)] rounded-b-xl border-x border-b border-white/10 bg-obsidian-950/70 p-3.5">
        {id === 'restaurant' && (
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-amber-300">SAFFRON & EMBER</span>
              <span className="rounded bg-amber-500/20 px-2 py-0.5 text-[9px] text-amber-200">
                Book Table
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {['Starters', 'Mains', 'Desserts'].map((tab, idx) => (
                <div
                  key={tab}
                  className={`rounded-md py-1 text-center text-[9px] font-semibold ${
                    idx === 0
                      ? 'bg-amber-500/30 text-amber-200 border border-amber-400/40'
                      : 'bg-white/[0.05] text-slate-400'
                  }`}
                >
                  {tab}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-lg bg-white/[0.05] p-2">
                <p className="text-[10px] font-semibold text-white">Smoked Tandoor</p>
                <p className="text-[9px] text-amber-300">$18</p>
              </div>
              <div className="rounded-lg bg-white/[0.05] p-2">
                <p className="text-[10px] font-semibold text-white">Saffron Biryani</p>
                <p className="text-[9px] text-amber-300">$24</p>
              </div>
            </div>
          </div>
        )}

        {id === 'gym' && (
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-lime-300">IRONPULSE ARENA</span>
              <span className="rounded bg-lime-500/20 px-2 py-0.5 text-[9px] text-lime-200">
                Free Trial
              </span>
            </div>
            <div className="flex gap-2">
              <div className="flex-1 rounded-lg bg-white/[0.05] p-2">
                <p className="text-[9px] text-slate-400">BMI Calculator</p>
                <p className="mt-0.5 text-xs font-bold text-lime-300">22.4 • Fit</p>
              </div>
              <div className="flex-1 rounded-lg bg-white/[0.05] p-2">
                <p className="text-[9px] text-slate-400">Today&apos;s Session</p>
                <p className="mt-0.5 text-xs font-bold text-white">HIIT • 7 PM</p>
              </div>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-lime-400 to-emerald-400" />
            </div>
          </div>
        )}

        {id === 'real-estate' && (
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-sky-300">AURELIA ESTATES</span>
              <span className="rounded bg-sky-500/20 px-2 py-0.5 text-[9px] text-sky-200">
                EMI Tool
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-lg border border-sky-400/20 bg-white/[0.04] p-2">
                <p className="text-[10px] font-semibold text-white">Skyline 3 Bed</p>
                <p className="text-[9px] text-sky-300">Austin • $780k</p>
              </div>
              <div className="rounded-lg border border-white/10 bg-white/[0.04] p-2">
                <p className="text-[10px] font-semibold text-white">Seafront Villa</p>
                <p className="text-[9px] text-sky-300">Miami • $1.45M</p>
              </div>
            </div>
            <div className="rounded-md bg-white/[0.04] px-2.5 py-1 text-[9px] text-slate-300">
              Filter: City • BHK • Ready to Move
            </div>
          </div>
        )}

        {id === 'fashion' && (
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-fuchsia-300">VASTRA ATELIER</span>
              <span className="rounded bg-fuchsia-500/20 px-2 py-0.5 text-[9px] text-fuchsia-200">
                Bag (2)
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[
                { name: 'Indigo Kurta', price: '$69' },
                { name: 'Linen Jacket', price: '$115' },
                { name: 'Silk Drape', price: '$139' },
              ].map((item) => (
                <div key={item.name} className="rounded-lg bg-white/[0.05] p-2">
                  <div className="mb-1.5 h-6 rounded bg-gradient-to-br from-fuchsia-500/30 to-purple-600/30" />
                  <p className="truncate text-[9px] font-semibold text-white">{item.name}</p>
                  <p className="text-[9px] text-fuchsia-300">{item.price}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {id === 'salon' && (
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-rose-300">AURA LUXE SALON</span>
              <span className="rounded bg-rose-500/20 px-2 py-0.5 text-[9px] text-rose-200">
                Book Slot
              </span>
            </div>
            <div className="space-y-1.5">
              <div className="flex items-center justify-between rounded-md bg-white/[0.05] px-2.5 py-1.5 text-[10px]">
                <span className="text-white">Keratin Hair Spa</span>
                <span className="text-rose-300">$95</span>
              </div>
              <div className="flex items-center justify-between rounded-md bg-white/[0.05] px-2.5 py-1.5 text-[10px]">
                <span className="text-white">Bridal Glow Facial</span>
                <span className="text-rose-300">$135</span>
              </div>
            </div>
          </div>
        )}

        {id === 'personal-portfolio' && (
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-indigo-300">ARJUN MEHTA</span>
              <span className="rounded bg-indigo-500/20 px-2 py-0.5 text-[9px] text-indigo-200">
                Available
              </span>
            </div>
            <p className="text-xs font-semibold text-white">
              Product Designer & UI Engineer
            </p>
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-lg bg-white/[0.05] p-2">
                <p className="text-[9px] text-indigo-300">Case Study 01</p>
                <p className="text-[10px] font-semibold text-white">FinTech App UI</p>
              </div>
              <div className="rounded-lg bg-white/[0.05] p-2">
                <p className="text-[9px] text-indigo-300">Case Study 02</p>
                <p className="text-[10px] font-semibold text-white">SaaS Design System</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function PortfolioSection() {
  return (
    <section id="portfolio" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Interactive Demos"
          title="Explore Our"
          highlight="Concept Demo Websites"
          description="Every card below links to a live, interactive concept project built inside this application so you can test real layouts, filters, calculators, and booking flows firsthand."
        />

        <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {portfolioProjects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="group glass-card-hover flex flex-col overflow-hidden rounded-2xl"
            >
              <Link
                to={project.route}
                aria-label={`Open ${project.title} live concept demo`}
                className="block focus:outline-none"
              >
                <ProjectPreviewThumbnail project={project} />
              </Link>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-medium text-slate-400">
                      {project.category}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${project.theme.badge}`}
                    >
                      <Sparkles className="h-3 w-3" />
                      {project.conceptLabel}
                    </span>
                  </div>

                  <h3 className="mt-3 text-xl font-bold text-white transition-colors group-hover:text-electric-400">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                    {project.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                  <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                    <Layers className="h-3.5 w-3.5 text-electric-400" />
                    Interactive Demo
                  </span>
                  <Link
                    to={project.route}
                    className="btn-primary px-4 py-2 text-xs"
                  >
                    Live Demo
                    <ExternalLink className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
