import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, MessageCircle, X } from 'lucide-react';
import { agencyConfig } from '../../config/agencyConfig';
import { pricingPlans, specializedPlans } from '../../data/pricing';
import { buildPlanWhatsAppUrl, buildWhatsAppUrl } from '../../utils/whatsapp';

export default function FloatingWhatsApp() {
  const [open, setOpen] = useState(false);
  const quickPlans = [...pricingPlans, ...specializedPlans];

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="mb-3 w-80 overflow-hidden rounded-2xl border border-white/15 bg-obsidian-900/95 shadow-2xl backdrop-blur-xl"
          >
            <div className="flex items-center justify-between bg-gradient-to-r from-emerald-600 to-teal-600 px-4 py-3 text-white">
              <div>
                <p className="text-sm font-bold">{agencyConfig.brand.name}</p>
                <p className="text-[11px] text-emerald-100">
                  Instant WhatsApp Enquiry • USD Pricing
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close WhatsApp menu"
                className="rounded-lg p-1 text-white/80 hover:bg-white/15 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-4 space-y-2">
              <p className="text-xs text-slate-300">
                Choose a quick message template to start a WhatsApp chat:
              </p>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-emerald-400/25 bg-emerald-500/10 px-3.5 py-2.5 text-xs font-semibold text-emerald-300 transition-colors hover:bg-emerald-500/20"
              >
                <span>Free Consultation & USD Quote</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>

              {quickPlans.map((plan) => (
                <a
                  key={plan.id}
                  href={buildPlanWhatsAppUrl(plan)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs text-slate-200 transition-colors hover:border-electric-400/40 hover:bg-white/[0.08]"
                >
                  <span className="truncate pr-2">
                    <strong>{plan.name}</strong> ({plan.price})
                  </span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="WhatsApp Enquiry Options"
        aria-expanded={open}
        className="group flex h-14 items-center gap-2.5 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 px-4 text-sm font-semibold text-white shadow-lg shadow-emerald-600/30 transition-transform duration-200 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
      >
        <MessageCircle className="h-5 w-5 fill-white/20" />
        <span className="hidden sm:inline">WhatsApp Us</span>
      </button>
    </div>
  );
}
