import { useMemo, useState } from 'react';
import { Calendar, CheckCircle2, Clock, Plus, Scissors, Sparkles, Trash2 } from 'lucide-react';
import { formatUSD } from '../../utils/currency';
import DemoLayout from './DemoLayout';

const treatments = [
  { id: 's1', name: 'Signature Haircut & Blowdry', category: 'Hair', duration: 45, price: 45 },
  { id: 's2', name: 'Moroccan Keratin Spa Ritual', category: 'Hair', duration: 75, price: 95 },
  { id: 's3', name: 'Hydra-Radiance Glass Facial', category: 'Skin', duration: 60, price: 135 },
  { id: 's4', name: 'Botanical Brightening Peel', category: 'Skin', duration: 45, price: 65 },
  { id: 's5', name: 'Gel Manicure & Nail Art', category: 'Nails', duration: 50, price: 55 },
  { id: 's6', name: 'Bridal Glow Consultation', category: 'Bridal', duration: 60, price: 149 },
];

const stylists = ['Any Senior Stylist', 'Rhea Kapoor (Creative Director)', 'Kabir Sen (Skin Specialist)'];
const slots = ['11:00 AM', '1:30 PM', '4:00 PM', '6:30 PM'];

export default function SalonDemo() {
  const [selectedIds, setSelectedIds] = useState(['s1', 's3']);
  const [stylist, setStylist] = useState(stylists[0]);
  const [slot, setSlot] = useState(slots[1]);
  const [booked, setBooked] = useState(false);

  const toggleService = (id) => {
    setBooked(false);
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const summary = useMemo(() => {
    const items = treatments.filter((t) => selectedIds.includes(t.id));
    return {
      items,
      totalCost: items.reduce((s, i) => s + i.price, 0),
      totalMins: items.reduce((s, i) => s + i.duration, 0),
    };
  }, [selectedIds]);

  return (
    <DemoLayout projectName="Aura Luxe Salon" category="Beauty Salon Website">
      <div className="bg-gradient-to-b from-[#1E0A14] via-[#10070D] to-[#080407] text-slate-100">
        <section className="border-b border-rose-400/15 py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-rose-400/30 bg-rose-500/10 px-3.5 py-1 text-xs font-semibold text-rose-300">
              <Sparkles className="h-3.5 w-3.5" />
              Hair, Skin & Bridal Studio • Midtown Boutique (Demo)
            </span>
            <h1 className="mt-4 font-display text-4xl font-bold text-white sm:text-5xl">
              Effortless Rituals. <span className="text-rose-400">Radiant Confidence.</span>
            </h1>
            <p className="mt-3 max-w-2xl text-sm text-slate-300">
              Build your personalized salon appointment below—combine treatments, view total session
              duration, choose your stylist, and confirm your time slot.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Treatments list */}
            <div className="space-y-4 lg:col-span-7">
              <h2 className="flex items-center gap-2 font-display text-2xl font-bold text-white">
                <Scissors className="h-5 w-5 text-rose-400" />
                Select Your Treatments
              </h2>

              <div className="grid gap-3.5 sm:grid-cols-2">
                {treatments.map((item) => {
                  const chosen = selectedIds.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleService(item.id)}
                      className={`flex flex-col justify-between rounded-2xl border p-4 text-left transition ${
                        chosen
                          ? 'border-rose-400 bg-rose-500/15'
                          : 'border-white/10 bg-white/[0.04] hover:border-white/25'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-rose-200">
                          {item.category}
                        </span>
                        <span className="text-xs text-rose-300">
                          {chosen ? <Trash2 className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                        </span>
                      </div>
                      <h3 className="mt-3 text-sm font-bold text-white">{item.name}</h3>
                      <div className="mt-3 flex items-center justify-between text-xs">
                        <span className="inline-flex items-center gap-1 text-slate-400">
                          <Clock className="h-3.5 w-3.5" />
                          {item.duration} mins
                        </span>
                        <span className="font-display text-base font-bold text-rose-300">
                          {formatUSD(item.price)}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Appointment Builder Card */}
            <aside className="lg:col-span-5">
              <div className="rounded-3xl border border-rose-400/30 bg-obsidian-900/80 p-6 space-y-5">
                <h2 className="flex items-center gap-2 text-lg font-bold text-white">
                  <Calendar className="h-5 w-5 text-rose-400" />
                  Your Appointment Summary
                </h2>

                {summary.items.length === 0 ? (
                  <p className="text-xs text-slate-400">Select at least one treatment to book.</p>
                ) : (
                  <ul className="space-y-2 border-b border-white/10 pb-4 text-xs">
                    {summary.items.map((item) => (
                      <li key={item.id} className="flex justify-between text-slate-200">
                        <span>{item.name}</span>
                        <span className="font-semibold text-rose-300">{formatUSD(item.price)}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div>
                  <label className="text-xs font-semibold text-slate-300">Preferred Stylist</label>
                  <select
                    value={stylist}
                    onChange={(e) => setStylist(e.target.value)}
                    className="input-field mt-1.5"
                  >
                    {stylists.map((s) => (
                      <option key={s} value={s} className="bg-obsidian-900">
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <span className="text-xs font-semibold text-slate-300">Available Time Slots</span>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    {slots.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setSlot(s)}
                        className={`rounded-xl border py-2 text-xs font-semibold transition ${
                          slot === s
                            ? 'border-rose-400 bg-rose-500/25 text-white'
                            : 'border-white/10 bg-white/5 text-slate-300'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between rounded-2xl bg-black/40 p-4">
                  <div>
                    <p className="text-[11px] text-slate-400">Total ({summary.totalMins} mins)</p>
                    <p className="font-display text-2xl font-bold text-rose-400">
                      {formatUSD(summary.totalCost)}
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={summary.items.length === 0}
                    onClick={() => setBooked(true)}
                    className="rounded-xl bg-rose-500 px-5 py-3 text-xs font-bold text-white hover:bg-rose-400 disabled:opacity-50"
                  >
                    Confirm Slot
                  </button>
                </div>

                {booked && (
                  <div className="rounded-xl border border-emerald-400/35 bg-emerald-500/15 p-3.5 text-xs text-emerald-200">
                    <div className="flex items-center gap-1.5 font-bold text-emerald-300">
                      <CheckCircle2 className="h-4 w-4" />
                      Demo Appointment Reserved!
                    </div>
                    <p className="mt-1">
                      Slot: <strong>{slot}</strong> with <strong>{stylist}</strong> ({summary.items.length} services).
                    </p>
                  </div>
                )}
              </div>
            </aside>
          </div>
        </section>
      </div>
    </DemoLayout>
  );
}
