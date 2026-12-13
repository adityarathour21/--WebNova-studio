import { motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Clock,
  Code2,
  Info,
  MessageCircle,
  Shield,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import { maintenancePlan, pricingPlans, specializedPlans } from '../../data/pricing';
import { buildPlanWhatsAppUrl } from '../../utils/whatsapp';
import SectionHeading from '../common/SectionHeading';

export default function PricingSection({ selectedPackage, onChoosePlan }) {
  return (
    <section id="pricing" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Transparent USD Pricing"
          title="Simple Packages Built for"
          highlight="Global Business ROI"
          description="Clear upfront USD pricing with zero hidden fees. Choose a package below to auto-select it in our enquiry form or chat instantly on WhatsApp."
        />

        {/* Core 3 Website Packages */}
        <div className="mt-14 grid gap-7 lg:grid-cols-3 lg:items-stretch">
          {pricingPlans.map((plan, index) => {
            const isBestValue = plan.recommended;
            const isSelected = selectedPackage === plan.name;

            const cardInner = (
              <div
                className={`relative flex h-full flex-col justify-between p-7 transition-all duration-300 ${
                  isBestValue
                    ? 'rounded-[calc(1.5rem-2px)] bg-gradient-to-b from-obsidian-850 via-obsidian-900 to-obsidian-950'
                    : 'rounded-3xl glass-card-hover'
                }`}
              >
                {isBestValue && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-electric-500 via-blue-500 to-nova-500 px-4 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-lg shadow-blue-600/30">
                      <Sparkles className="h-3.5 w-3.5" />
                      {plan.badge}
                    </span>
                  </div>
                )}

                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                    <span className="inline-flex items-center gap-1 rounded-lg bg-white/[0.06] px-2.5 py-1 text-[11px] font-medium text-slate-300">
                      <Clock className="h-3 w-3 text-electric-400" />
                      {plan.deliveryEstimate}
                    </span>
                  </div>

                  <div className="mt-5 flex items-baseline gap-2">
                    <span className="font-display text-4xl font-bold tracking-tight text-white">
                      {plan.price}
                    </span>
                    <span className="text-xs font-medium text-slate-400">{plan.billingNote}</span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {plan.description}
                  </p>

                  <div className="my-6 h-px bg-white/10" />

                  <ul className="space-y-3">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-sm text-slate-200">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-electric-500/20 text-electric-400">
                          <Check className="h-3.5 w-3.5" />
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 space-y-3">
                  <button
                    type="button"
                    onClick={() => onChoosePlan(plan)}
                    className={`w-full justify-center ${
                      isBestValue ? 'btn-primary' : 'btn-secondary'
                    }`}
                  >
                    {isSelected ? 'Complete Your Enquiry' : 'Get Started'}
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  <a
                    href={buildPlanWhatsAppUrl(plan)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-400/25 bg-emerald-500/10 px-4 py-2.5 text-xs font-semibold text-emerald-300 transition-colors hover:bg-emerald-500/20"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Chat on WhatsApp
                  </a>
                </div>
              </div>
            );

            return (
              <motion.article
                key={plan.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className={`relative flex flex-col ${
                  isBestValue
                    ? 'animated-gradient-border rounded-3xl p-[2px] shadow-glow lg:-translate-y-2'
                    : ''
                } ${
                  isSelected
                    ? 'rounded-3xl ring-2 ring-nova-400 ring-offset-2 ring-offset-obsidian-950'
                    : ''
                }`}
              >
                {cardInner}
              </motion.article>
            );
          })}
        </div>

        {/* Specialized Development Solutions (E-commerce & Custom Web Apps) */}
        <div className="mt-12 grid gap-7 md:grid-cols-2 lg:items-stretch">
          {specializedPlans.map((plan, index) => {
            const Icon = plan.id === 'ecommerce' ? ShoppingBag : Code2;
            const isSelected = selectedPackage === plan.name;

            return (
              <motion.article
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className={`group glass-card-hover flex h-full flex-col overflow-hidden rounded-3xl ${
                  isSelected ? 'ring-2 ring-nova-400 ring-offset-2 ring-offset-obsidian-950' : ''
                }`}
              >
                {/* 16:9 Illustrative Concept Mockup Image */}
                <div className="relative aspect-video w-full overflow-hidden rounded-t-3xl border-b border-white/10 bg-obsidian-900">
                  <img
                    src={plan.image}
                    alt={plan.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian-950/90 via-obsidian-950/25 to-transparent"
                  />
                  <div className="absolute top-3.5 left-3.5 right-3.5 flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-electric-400/35 bg-obsidian-950/80 px-3 py-1 text-[11px] font-semibold text-electric-300 backdrop-blur-md">
                      <Icon className="h-3.5 w-3.5" />
                      Specialized Solution
                    </span>
                    <span className="rounded-full border border-white/15 bg-obsidian-950/80 px-3 py-1 text-[11px] font-medium text-slate-300 backdrop-blur-md">
                      Illustrative Concept Mockup
                    </span>
                  </div>
                </div>

                {/* Aligned Card Content & Actions */}
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-2xl font-bold text-white">{plan.name}</h3>
                      <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/[0.06] px-2.5 py-1 text-xs font-medium text-slate-300">
                        <Clock className="h-3.5 w-3.5 text-electric-400" />
                        Est. {plan.deliveryEstimate}
                      </span>
                    </div>

                    <div className="mt-3 flex items-baseline gap-2">
                      <span className="font-display text-3xl font-bold gradient-text">
                        {plan.price}
                      </span>
                      <span className="text-xs font-medium text-slate-400">{plan.billingNote}</span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      {plan.description}
                    </p>

                    <div className="my-5 h-px bg-white/10" />

                    <ul className="grid gap-2.5 sm:grid-cols-2">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5 text-xs text-slate-200">
                          <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-electric-500/20 text-electric-400">
                            <Check className="h-3 w-3" />
                          </span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 flex flex-col gap-3 pt-2 sm:flex-row">
                    <button
                      type="button"
                      onClick={() => onChoosePlan(plan)}
                      className="btn-primary flex-1 justify-center"
                    >
                      {isSelected ? 'Complete Your Enquiry' : 'Get Started'}
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <a
                      href={buildPlanWhatsAppUrl(plan)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-4 py-3 text-xs font-semibold text-emerald-300 transition-colors hover:bg-emerald-500/20"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Request a Custom Quote
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Website Maintenance Bar (Pricing Unchanged) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className={`mt-8 glass-card rounded-3xl p-6 sm:p-8 ${
            selectedPackage === maintenancePlan.name
              ? 'ring-2 ring-nova-400 ring-offset-2 ring-offset-obsidian-950'
              : ''
          }`}
        >
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-nova-400/30 bg-nova-500/10 px-3 py-1 text-xs font-semibold text-nova-400">
                <Shield className="h-3.5 w-3.5" />
                Ongoing Care Plan
              </div>
              <h3 className="mt-3 text-2xl font-bold text-white">
                {maintenancePlan.name} —{' '}
                <span className="gradient-text">{maintenancePlan.price}</span>
              </h3>
              <p className="mt-2 text-sm text-slate-300">{maintenancePlan.description}</p>
              <div className="mt-4 flex flex-wrap gap-3">
                {maintenancePlan.highlights.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-slate-200"
                  >
                    <Check className="h-3.5 w-3.5 text-electric-400" />
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
              <button
                type="button"
                onClick={() => onChoosePlan(maintenancePlan)}
                className="btn-secondary justify-center"
              >
                {selectedPackage === maintenancePlan.name ? 'Complete Your Enquiry' : 'Get Started'}
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href={buildPlanWhatsAppUrl(maintenancePlan)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-400/25 bg-emerald-500/10 px-5 py-2.5 text-xs font-semibold text-emerald-300 transition-colors hover:bg-emerald-500/20"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </motion.div>

        {/* Pricing Disclaimer */}
        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-400/25 bg-amber-500/10 px-5 py-4 text-sm text-amber-100">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" />
          <p className="leading-relaxed">
            All prices are in USD. Domain, hosting, third-party subscriptions, and additional custom
            features are charged separately. Final project costs and delivery timelines depend on
            the agreed scope.
          </p>
        </div>
      </div>
    </section>
  );
}
