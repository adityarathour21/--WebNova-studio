import { motion } from 'framer-motion';
import {
  ClipboardList,
  Code,
  LifeBuoy,
  MessageSquareHeart,
  Palette,
  Rocket,
} from 'lucide-react';
import { processSteps } from '../../data/process';
import SectionHeading from '../common/SectionHeading';

const iconMap = {
  MessageSquareHeart,
  ClipboardList,
  Palette,
  Code,
  Rocket,
  LifeBuoy,
};

export default function ProcessSection() {
  return (
    <section id="process" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="How We Work"
          title="A Clear 6-Step"
          highlight="Development Process"
          description="From our first discovery chat to launch day and beyond, every project follows a structured, transparent workflow with zero guesswork."
        />

        <div className="relative mt-14">
          {/* Desktop timeline connector line */}
          <div
            aria-hidden="true"
            className="absolute top-12 left-8 right-8 hidden h-0.5 bg-gradient-to-r from-electric-500/20 via-blue-500/50 to-nova-500/20 lg:block"
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {processSteps.map((item, index) => {
              const Icon = iconMap[item.iconName] || Code;
              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="relative glass-card-hover rounded-2xl p-6"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-electric-500/20 to-nova-500/25 border border-electric-400/30 text-electric-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-display text-3xl font-bold text-white/15">
                      {item.step}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-white">{item.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                    {item.description}
                  </p>

                  <div className="mt-5 inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[11px] font-medium text-electric-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-electric-400" />
                    {item.deliverable}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
