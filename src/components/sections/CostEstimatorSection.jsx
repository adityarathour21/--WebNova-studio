import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Calculator, Check, Clock, MessageCircle, Sparkles } from 'lucide-react';
import { estimatorConfig } from '../../data/pricing';
import { formatUSD } from '../../utils/currency';
import { buildDetailedWhatsAppUrl } from '../../utils/whatsapp';
import SectionHeading from '../common/SectionHeading';

export default function CostEstimatorSection({ onApplyEstimate }) {
  const [selectedTypeId, setSelectedTypeId] = useState(estimatorConfig.projectTypes[1].id);
  const [pageCount, setPageCount] = useState(5);
  const [selectedAddons, setSelectedAddons] = useState(['animations']);

  const selectedType = useMemo(
    () =>
      estimatorConfig.projectTypes.find((t) => t.id === selectedTypeId) ||
      estimatorConfig.projectTypes[0],
    [selectedTypeId]
  );

  const toggleAddon = (addonId) => {
    setSelectedAddons((prev) =>
      prev.includes(addonId) ? prev.filter((id) => id !== addonId) : [...prev, addonId]
    );
  };

  const calculation = useMemo(() => {
    const includedPages =
      selectedType.id === 'landing'
        ? 1
        : selectedType.id === 'business' || selectedType.id === 'portfolio'
          ? 5
          : 10;

    const billableExtraPages = Math.max(0, pageCount - includedPages);
    const pageCost = billableExtraPages * 99;

    const chosenAddons = estimatorConfig.addons.filter((a) => selectedAddons.includes(a.id));
    const addonsCost = chosenAddons.reduce((sum, a) => sum + a.cost, 0);
    const addonsDays = chosenAddons.reduce((sum, a) => sum + a.days, 0);

    const totalCost = selectedType.baseCost + pageCost + addonsCost;
    const totalDays = selectedType.baseDays + Math.ceil(billableExtraPages * 0.5) + addonsDays;

    let budgetTier = 'Under $1,000';
    if (totalCost >= 10000) budgetTier = '$10,000+';
    else if (totalCost >= 5000) budgetTier = '$5,000 – $9,999';
    else if (totalCost >= 2500) budgetTier = '$2,500 – $4,999';
    else if (totalCost >= 1000) budgetTier = '$1,000 – $2,499';

    let recommendedPackage = selectedType.recommendedPlan;
    if (selectedType.id !== 'ecommerce' && selectedType.id !== 'webapp') {
      if (totalCost < 750) recommendedPackage = 'Starter';
      else if (totalCost < 1150) recommendedPackage = 'Professional';
      else recommendedPackage = 'Premium';
    }

    return {
      totalCost,
      totalDays,
      budgetTier,
      recommendedPackage,
      chosenAddons,
    };
  }, [selectedType, pageCount, selectedAddons]);

  const formattedCost = formatUSD(calculation.totalCost);

  const summaryText = useMemo(() => {
    const addonLabels =
      calculation.chosenAddons.length > 0
        ? calculation.chosenAddons.map((a) => a.label).join(', ')
        : 'Standard features';
    return `Estimator Summary: ${selectedType.label}, ~${pageCount} page(s), Add-ons: ${addonLabels}. Estimated budget: ${formattedCost} USD (~${calculation.totalDays} business days).`;
  }, [selectedType.label, pageCount, calculation.chosenAddons, formattedCost, calculation.totalDays]);

  const handleApplyToForm = () => {
    onApplyEstimate?.({
      websiteType: selectedType.label,
      budget: calculation.budgetTier,
      selectedPackage: calculation.recommendedPackage,
      requirements: summaryText,
    });
  };

  const whatsappEstimateUrl = buildDetailedWhatsAppUrl({
    websiteType: selectedType.label,
    selectedPackage: calculation.recommendedPackage,
    budget: `${formattedCost} USD (Estimator)`,
    requirements: summaryText,
  });

  return (
    <section id="estimator" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Dynamic Cost Estimator"
          title="Estimate Your Website"
          highlight="Investment & Timeline"
          description="Select your project scope, page count, and desired features to calculate an instant ballpark estimate in USD before reaching out."
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5 }}
          className="mt-12 grid gap-8 lg:grid-cols-12"
        >
          {/* Left Controls */}
          <div className="glass-card rounded-3xl p-6 sm:p-8 lg:col-span-7 space-y-7">
            {/* Step 1: Project Type */}
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-electric-400">
                1. Website Category
              </label>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {estimatorConfig.projectTypes.map((type) => {
                  const active = type.id === selectedTypeId;
                  return (
                    <button
                      key={type.id}
                      type="button"
                      onClick={() => {
                        setSelectedTypeId(type.id);
                        if (type.id === 'landing') setPageCount(1);
                        else if (type.id === 'business' || type.id === 'portfolio') setPageCount(5);
                        else setPageCount(10);
                      }}
                      className={`flex items-center justify-between gap-2 rounded-xl border px-4 py-3 text-left text-sm transition-all ${
                        active
                          ? 'border-electric-400 bg-electric-500/15 text-white shadow-glow'
                          : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/20 hover:bg-white/[0.06]'
                      }`}
                    >
                      <span className="font-medium">{type.label}</span>
                      <span className="shrink-0 font-mono text-xs text-electric-400">
                        {formatUSD(type.baseCost)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Page Count */}
            <div>
              <div className="flex items-center justify-between">
                <label
                  htmlFor="estimator-pages"
                  className="text-xs font-semibold uppercase tracking-wider text-electric-400"
                >
                  2. Approximate Number of Pages
                </label>
                <span className="rounded-lg border border-white/10 bg-white/[0.05] px-3 py-1 font-mono text-xs font-semibold text-white">
                  {pageCount} {pageCount === 1 ? 'Page' : 'Pages'}
                </span>
              </div>
              <input
                id="estimator-pages"
                type="range"
                min={1}
                max={20}
                value={pageCount}
                onChange={(e) => setPageCount(Number(e.target.value))}
                className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-obsidian-800 accent-electric-400"
              />
              <div className="mt-1.5 flex justify-between text-[11px] text-slate-500">
                <span>1 Page (Starter)</span>
                <span>5–10 Pages (Standard)</span>
                <span>20 Pages (Scale)</span>
              </div>
            </div>

            {/* Step 3: Features & Add-ons */}
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-electric-400">
                3. Optional Features & Enhancements
              </span>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {estimatorConfig.addons.map((addon) => {
                  const checked = selectedAddons.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddon(addon.id)}
                      aria-pressed={checked}
                      className={`flex items-center justify-between gap-2 rounded-xl border px-3.5 py-3 text-left text-xs transition-all ${
                        checked
                          ? 'border-nova-400/60 bg-nova-500/15 text-white'
                          : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/20'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <span
                          className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                            checked
                              ? 'border-nova-400 bg-nova-500 text-white'
                              : 'border-white/25'
                          }`}
                        >
                          {checked && <Check className="h-3 w-3" />}
                        </span>
                        <span className="font-medium">{addon.label}</span>
                      </span>
                      <span className="shrink-0 font-mono text-[11px] text-slate-400">
                        +{formatUSD(addon.cost)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Live Summary Card */}
          <div className="flex flex-col justify-between rounded-3xl border border-electric-400/30 bg-gradient-to-br from-electric-500/15 via-obsidian-900 to-nova-500/15 p-6 sm:p-8 lg:col-span-5">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-electric-400">
                  <Calculator className="h-4 w-4" />
                  Live USD Estimate
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-nova-400/30 bg-nova-500/15 px-3 py-1 text-[11px] font-semibold text-nova-300">
                  <Sparkles className="h-3 w-3" />
                  Suggested: {calculation.recommendedPackage}
                </span>
              </div>

              <div className="mt-6">
                <p className="text-xs text-slate-400">Estimated Development Investment</p>
                <p className="mt-1 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
                  {formattedCost}
                </p>
                <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-slate-300">
                  <Clock className="h-3.5 w-3.5 text-electric-400" />
                  Estimated delivery: ~{calculation.totalDays} business days
                </p>
              </div>

              <div className="mt-6 space-y-2.5 rounded-2xl border border-white/10 bg-obsidian-950/60 p-4 text-xs text-slate-300">
                <div className="flex justify-between gap-2">
                  <span className="text-slate-400">Category</span>
                  <span className="text-right font-medium text-white">{selectedType.label}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Pages</span>
                  <span className="font-medium text-white">{pageCount}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Selected Add-ons</span>
                  <span className="font-medium text-white">{calculation.chosenAddons.length}</span>
                </div>
                <div className="border-t border-white/10 pt-2 text-[11px] text-slate-400">
                  * Ballpark estimate in USD. Domain & hosting charges are separate.
                </div>
              </div>
            </div>

            <div className="mt-8 space-y-3">
              <button
                type="button"
                onClick={handleApplyToForm}
                className="btn-primary w-full justify-center py-3.5"
              >
                Use Estimate in Enquiry Form
                <ArrowRight className="h-4 w-4" />
              </button>

              <a
                href={whatsappEstimateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-5 py-3 text-xs font-semibold text-emerald-300 transition-colors hover:bg-emerald-500/20"
              >
                <MessageCircle className="h-4 w-4" />
                Send Estimate on WhatsApp
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
