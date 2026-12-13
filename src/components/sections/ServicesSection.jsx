import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Briefcase,
  Building2,
  Code2,
  RefreshCw,
  Rocket,
  ShieldCheck,
  ShoppingBag,
  TrendingUp,
} from 'lucide-react';
import { servicesData } from '../../data/services';
import SectionHeading from '../common/SectionHeading';

const iconMap = {
  Building2,
  ShoppingBag,
  Briefcase,
  Rocket,
  Code2,
  RefreshCw,
  TrendingUp,
  ShieldCheck,
};

export default function ServicesSection({ onSelectService }) {
  return (
    <section id="services" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="What We Build"
          title="Web Solutions Tailored for"
          highlight="Every Stage of Growth"
          description="Whether you are launching your first business website or scaling an online store, we build clean, fast, conversion-focused digital experiences."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {servicesData.map((service, index) => {
            const Icon = iconMap[service.iconName] || Code2;

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                whileHover={{ y: -4 }}
                className="group glass-card-hover flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div
                    className={`inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${service.accent} border border-white/10 text-white`}
                  >
                    <Icon className="h-5 w-5 text-electric-400 transition-transform duration-300 group-hover:scale-110" />
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-white">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                    {service.description}
                  </p>

                  <ul className="mt-4 space-y-1.5">
                    {service.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-xs text-slate-300"
                      >
                        <span className="h-1 w-1 rounded-full bg-electric-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectService?.(service.title)}
                  className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-electric-400 transition-colors hover:text-white"
                >
                  <span>Enquire about this service</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
