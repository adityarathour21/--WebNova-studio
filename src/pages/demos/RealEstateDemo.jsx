import { useMemo, useState } from 'react';
import { Building2, Calculator, CheckCircle2, MapPin, Maximize2, X } from 'lucide-react';
import { formatUSD } from '../../utils/currency';
import DemoLayout from './DemoLayout';

const properties = [
  {
    id: 1,
    title: 'Skyline Veranda Residences',
    city: 'Austin',
    locality: 'Downtown West',
    beds: '3 Bed',
    priceUsd: 780000,
    areaSqFt: 1890,
    status: 'Ready to Move',
    highlights: ['Corner terrace facing greenbelt', 'EV charging bay', 'Rooftop lounge & pool'],
  },
  {
    id: 2,
    title: 'Aurelia Bayfront Suites',
    city: 'Miami',
    locality: 'Brickell Key',
    beds: '4 Bed',
    priceUsd: 1450000,
    areaSqFt: 2650,
    status: 'Pre-Completion',
    highlights: ['Private oceanfront deck', '24/7 concierge lobby', 'Smart biometric access'],
  },
  {
    id: 3,
    title: 'Kensington Courtyard Villas',
    city: 'London',
    locality: 'Westminster',
    beds: '4 Bed',
    priceUsd: 1120000,
    areaSqFt: 2400,
    status: 'Ready to Move',
    highlights: ['Private landscaped courtyard', 'Solar roof integration', 'Gated residence'],
  },
  {
    id: 4,
    title: 'Lakeview Terrace Homes',
    city: 'Austin',
    locality: 'South Congress',
    beds: '2 Bed',
    priceUsd: 540000,
    areaSqFt: 1320,
    status: 'Ready to Move',
    highlights: ['5 mins from transit corridor', 'Co-working lounge', 'Floor-to-ceiling glazing'],
  },
];

export default function RealEstateDemo() {
  const [cityFilter, setCityFilter] = useState('All');
  const [bedFilter, setBedFilter] = useState('All');
  const [loanAmount, setLoanAmount] = useState(500000);
  const [ratePercent, setRatePercent] = useState(6.2);
  const [tenureYears, setTenureYears] = useState(30);
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [visitBooked, setVisitBooked] = useState(false);

  const filteredProperties = useMemo(() => {
    return properties.filter((p) => {
      const cityMatch = cityFilter === 'All' || p.city === cityFilter;
      const bedMatch = bedFilter === 'All' || p.beds === bedFilter;
      return cityMatch && bedMatch;
    });
  }, [cityFilter, bedFilter]);

  const monthlyPayment = useMemo(() => {
    const r = ratePercent / 12 / 100;
    const n = tenureYears * 12;
    if (!r || !n) return 0;
    const emi = (loanAmount * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    return Math.round(emi);
  }, [loanAmount, ratePercent, tenureYears]);

  return (
    <DemoLayout projectName="Aurelia Estates" category="Real Estate Website">
      <div className="bg-gradient-to-b from-[#071122] via-[#060B17] to-[#040711] text-slate-100">
        {/* Hero */}
        <section className="border-b border-sky-400/15 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/10 px-3.5 py-1 text-xs font-semibold text-sky-300">
              <Building2 className="h-3.5 w-3.5" />
              Curated Residential Developments • Global (Demo)
            </span>
            <h1 className="mt-4 font-display text-4xl font-bold text-white sm:text-5xl">
              Discover Homes Built for{' '}
              <span className="text-sky-400">Modern Living</span>
            </h1>
            <p className="mt-3 max-w-2xl text-base text-slate-300">
              Filter verified residences by city and layout, estimate your monthly mortgage in USD
              instantly, and schedule a guided private tour.
            </p>

            {/* Filter bar */}
            <div className="mt-8 flex flex-wrap items-center gap-4 rounded-2xl border border-white/10 bg-obsidian-900/80 p-4">
              <div>
                <label className="block text-[11px] font-semibold text-slate-400">City</label>
                <select
                  value={cityFilter}
                  onChange={(e) => setCityFilter(e.target.value)}
                  className="mt-1 rounded-lg border border-white/15 bg-obsidian-950 px-3 py-2 text-xs text-white"
                >
                  <option value="All">All Cities</option>
                  <option value="Austin">Austin</option>
                  <option value="Miami">Miami</option>
                  <option value="London">London</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-400">Bedrooms</label>
                <select
                  value={bedFilter}
                  onChange={(e) => setBedFilter(e.target.value)}
                  className="mt-1 rounded-lg border border-white/15 bg-obsidian-950 px-3 py-2 text-xs text-white"
                >
                  <option value="All">All Layouts</option>
                  <option value="2 Bed">2 Bed</option>
                  <option value="3 Bed">3 Bed</option>
                  <option value="4 Bed">4 Bed</option>
                </select>
              </div>
              <div className="ml-auto text-xs text-slate-400">
                Showing <strong className="text-white">{filteredProperties.length}</strong> sample residences
              </div>
            </div>
          </div>
        </section>

        {/* Listings + Mortgage Calculator */}
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Property cards */}
            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
              {filteredProperties.map((prop) => (
                <div
                  key={prop.id}
                  className="flex flex-col justify-between rounded-2xl border border-white/10 bg-obsidian-900/70 p-5"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="rounded-full bg-sky-500/15 px-2.5 py-0.5 font-semibold text-sky-300">
                        {prop.beds}
                      </span>
                      <span className="text-slate-400">{prop.status}</span>
                    </div>
                    <h3 className="mt-3 text-lg font-bold text-white">{prop.title}</h3>
                    <p className="mt-1 flex items-center gap-1 text-xs text-slate-400">
                      <MapPin className="h-3.5 w-3.5 text-sky-400" />
                      {prop.locality}, {prop.city}
                    </p>
                    <div className="mt-4 flex items-baseline justify-between border-y border-white/10 py-3">
                      <span className="font-display text-2xl font-bold text-sky-400">
                        {formatUSD(prop.priceUsd)}
                      </span>
                      <span className="flex items-center gap-1 text-xs text-slate-400">
                        <Maximize2 className="h-3.5 w-3.5" />
                        {prop.areaSqFt.toLocaleString('en-US')} sq.ft
                      </span>
                    </div>
                    <ul className="mt-3 space-y-1 text-xs text-slate-300">
                      {prop.highlights.map((h) => (
                        <li key={h}>• {h}</li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSelectedProperty(prop);
                      setVisitBooked(false);
                    }}
                    className="mt-5 w-full rounded-xl bg-sky-500 py-2.5 text-xs font-bold text-slate-950 hover:bg-sky-400"
                  >
                    View Floor Summary & Book Tour
                  </button>
                </div>
              ))}
            </div>

            {/* Interactive Mortgage Calculator */}
            <aside className="lg:col-span-4">
              <div className="sticky top-20 rounded-3xl border border-sky-400/25 bg-obsidian-900/80 p-6">
                <h2 className="flex items-center gap-2 text-lg font-bold text-white">
                  <Calculator className="h-5 w-5 text-sky-400" />
                  USD Mortgage Calculator
                </h2>

                <div className="mt-5 space-y-4">
                  <div>
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-400">Loan Amount</span>
                      <span className="font-mono font-bold text-sky-300">
                        {formatUSD(loanAmount)}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={150000}
                      max={1500000}
                      step={25000}
                      value={loanAmount}
                      onChange={(e) => setLoanAmount(Number(e.target.value))}
                      className="mt-2 h-2 w-full cursor-pointer accent-sky-400"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-400">Interest Rate</span>
                      <span className="font-mono font-bold text-sky-300">{ratePercent}% APR</span>
                    </div>
                    <input
                      type="range"
                      min={3.5}
                      max={10}
                      step={0.1}
                      value={ratePercent}
                      onChange={(e) => setRatePercent(Number(e.target.value))}
                      className="mt-2 h-2 w-full cursor-pointer accent-sky-400"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-400">Loan Term</span>
                      <span className="font-mono font-bold text-sky-300">{tenureYears} Years</span>
                    </div>
                    <input
                      type="range"
                      min={10}
                      max={30}
                      step={5}
                      value={tenureYears}
                      onChange={(e) => setTenureYears(Number(e.target.value))}
                      className="mt-2 h-2 w-full cursor-pointer accent-sky-400"
                    />
                  </div>
                </div>

                <div className="mt-6 rounded-2xl border border-white/10 bg-black/40 p-4 text-center">
                  <p className="text-xs text-slate-400">Estimated Monthly Payment</p>
                  <p className="mt-1 font-display text-3xl font-bold text-sky-400">
                    {formatUSD(monthlyPayment)}
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* Property Modal */}
        {selectedProperty && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
            <div className="w-full max-w-md rounded-3xl border border-sky-400/30 bg-obsidian-900 p-6 shadow-2xl">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-xs font-semibold text-sky-400">
                    {selectedProperty.beds} • {selectedProperty.city}
                  </span>
                  <h3 className="mt-1 text-xl font-bold text-white">{selectedProperty.title}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProperty(null)}
                  aria-label="Close modal"
                  className="rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <p className="mt-3 text-sm text-slate-300">
                Interior Area: <strong>{selectedProperty.areaSqFt.toLocaleString('en-US')} sq.ft</strong> • Guide Price:{' '}
                <strong className="text-sky-300">{formatUSD(selectedProperty.priceUsd)}</strong>
              </p>

              {visitBooked ? (
                <div className="mt-5 rounded-xl border border-emerald-400/30 bg-emerald-500/15 p-4 text-xs text-emerald-200">
                  <div className="flex items-center gap-2 font-bold text-emerald-300">
                    <CheckCircle2 className="h-4 w-4" />
                    Demo Private Tour Scheduled!
                  </div>
                  <p className="mt-1">
                    Preview confirmation for {selectedProperty.title}.
                  </p>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setVisitBooked(true)}
                  className="mt-6 w-full rounded-xl bg-sky-500 py-3 text-xs font-bold text-slate-950 hover:bg-sky-400"
                >
                  Schedule Guided Property Tour (Demo)
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </DemoLayout>
  );
}
