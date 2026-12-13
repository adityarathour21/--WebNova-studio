import { motion } from 'framer-motion';
import { Code2, Compass, Layers, ShieldCheck, Smartphone, Zap } from 'lucide-react';
import { agencyConfig } from '../../config/agencyConfig';
import SectionHeading from '../common/SectionHeading';

const pillars = [
  {
    icon: Zap,
    title: 'Performance Without Bloat',
    description:
      'We craft lean React & Tailwind builds instead of sluggish, plugin-heavy templates—so mobile visitors on 4G/5G networks stay engaged.',
  },
  {
    icon: Smartphone,
    title: 'Built for Modern Buying Behaviour',
    description:
      'From instant WhatsApp enquiry flows to clear USD pricing and mobile-first navigation, every layout respects how global customers evaluate and reach out.',
  },
  {
    icon: ShieldCheck,
    title: '100% Asset Ownership',
    description:
      'Your domain, hosting account, and brand assets stay registered in your name. We never lock clients into proprietary platforms.',
  },
  {
    icon: Code2,
    title: 'Maintainable Engineering',
    description:
      'Clean component architecture, semantic HTML, and accessible controls mean your website can grow with new features anytime.',
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              align="left"
              badge={`About ${agencyConfig.brand.name}`}
              title="Design Craft Meets"
              highlight="Practical Business Execution"
              description="WebNova Studio is a digital web engineering studio dedicated to helping international startups, local businesses, hospitality venues, fitness clubs, salons, real estate firms, and creators establish a credible online presence."
            />

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="mt-7 space-y-3 rounded-2xl border border-white/10 bg-white/[0.03] p-5"
            >
              <div className="flex items-center gap-2.5 text-sm font-semibold text-white">
                <Compass className="h-4 w-4 text-electric-400" />
                Our Commitment
              </div>
              <p className="text-sm leading-relaxed text-slate-400">
                We focus on clarity over hype: honest timelines, upfront USD pricing starting at
                $599, interactive staging previews before launch, and responsive communication
                on WhatsApp and email.
              </p>
              <div className="flex items-center gap-2 pt-1 text-xs font-medium text-electric-300">
                <Layers className="h-4 w-4" />
                <span>{agencyConfig.brand.location}</span>
              </div>
            </motion.div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {pillars.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="glass-card-hover rounded-2xl p-6"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-electric-500/20 to-nova-500/20 text-electric-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-white">{pillar.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {pillar.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
