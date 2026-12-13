import { useMemo, useState } from 'react';
import { Activity, Calendar, Check, Dumbbell, Flame, ShieldCheck } from 'lucide-react';
import { formatUSD } from '../../utils/currency';
import DemoLayout from './DemoLayout';

const schedules = {
  Mon: [
    { time: '6:30 AM', title: 'Metabolic HIIT Burn', coach: 'Coach Kabir', level: 'All Levels' },
    { time: '8:00 AM', title: 'Barbell Strength Foundations', coach: 'Coach Meera', level: 'Beginner+' },
    { time: '6:30 PM', title: 'Functional Conditioning', coach: 'Coach Kabir', level: 'Intermediate' },
  ],
  Wed: [
    { time: '7:00 AM', title: 'Kettlebell Power Hour', coach: 'Coach Vikram', level: 'Intermediate' },
    { time: '5:30 PM', title: 'Core & Mobility Flow', coach: 'Coach Ananya', level: 'All Levels' },
    { time: '7:30 PM', title: 'Combat Boxing Cardio', coach: 'Coach Kabir', level: 'High Intensity' },
  ],
  Fri: [
    { time: '6:30 AM', title: 'Deadlift & Squat Clinic', coach: 'Coach Meera', level: 'Strength' },
    { time: '6:00 PM', title: 'Athletic Turf Circuit', coach: 'Coach Vikram', level: 'All Levels' },
    { time: '7:30 PM', title: 'Evening Recovery Stretch', coach: 'Coach Ananya', level: 'Relaxation' },
  ],
};

const plans = [
  { name: 'Starter Flex', monthly: 39, annual: 29, perks: ['Full Gym Floor Access', 'Locker & Shower', '1 Assessment Session'] },
  { name: 'Pro Transformation', monthly: 69, annual: 55, featured: true, perks: ['Unlimited Group Classes', 'Custom Workout Split', 'Monthly Body Scan', 'Nutrition Check-in'] },
  { name: '1-on-1 Coaching', monthly: 149, annual: 119, perks: ['Dedicated Personal Trainer', 'Macro Diet Plan', 'All Pro Perks Included'] },
];

export default function GymDemo() {
  const [activeDay, setActiveDay] = useState('Mon');
  const [annualBilling, setAnnualBilling] = useState(true);
  const [weightKg, setWeightKg] = useState(72);
  const [heightCm, setHeightCm] = useState(174);
  const [trialSubmitted, setTrialSubmitted] = useState(false);

  const bmiData = useMemo(() => {
    const heightM = heightCm / 100;
    if (!heightM) return { score: '0.0', label: 'Invalid' };
    const bmi = weightKg / (heightM * heightM);
    let label = 'Normal Weight';
    let color = 'text-lime-400';
    if (bmi < 18.5) {
      label = 'Underweight';
      color = 'text-sky-400';
    } else if (bmi >= 25 && bmi < 30) {
      label = 'Overweight';
      color = 'text-amber-400';
    } else if (bmi >= 30) {
      label = 'Obese Range';
      color = 'text-rose-400';
    }
    return { score: bmi.toFixed(1), label, color };
  }, [weightKg, heightCm]);

  return (
    <DemoLayout projectName="IronPulse Arena" category="Gym & Fitness Website">
      <div className="bg-gradient-to-b from-[#0A1308] via-[#070B08] to-[#050706] text-slate-100">
        {/* Hero */}
        <section className="border-b border-lime-400/15 py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-2 rounded-full border border-lime-400/30 bg-lime-500/10 px-3.5 py-1 text-xs font-semibold text-lime-300">
                  <Dumbbell className="h-3.5 w-3.5" />
                  Strength, Conditioning & Functional Arena (Demo)
                </span>
                <h1 className="mt-5 font-display text-4xl font-bold leading-tight text-white sm:text-5xl">
                  Train Smarter.{' '}
                  <span className="text-lime-400">Build Real Strength.</span>
                </h1>
                <p className="mt-4 max-w-xl text-base text-slate-300">
                  Olympic lifting platforms, turf sled lanes, guided group classes, and certified
                  coaches under one roof.
                </p>
                <div className="mt-7 flex flex-wrap gap-4">
                  <a
                    href="#gym-bmi"
                    className="rounded-xl bg-lime-400 px-6 py-3 text-sm font-bold text-slate-950 transition hover:bg-lime-300"
                  >
                    Try BMI Calculator
                  </a>
                  <a
                    href="#gym-plans"
                    className="rounded-xl border border-lime-400/30 bg-white/5 px-6 py-3 text-sm font-semibold text-lime-200 hover:bg-white/10"
                  >
                    View Membership Plans
                  </a>
                </div>
              </div>

              {/* Interactive BMI Tool */}
              <div id="gym-bmi" className="lg:col-span-5">
                <div className="rounded-3xl border border-lime-400/25 bg-slate-900/80 p-6">
                  <div className="flex items-center justify-between">
                    <h2 className="flex items-center gap-2 text-lg font-bold text-white">
                      <Activity className="h-5 w-5 text-lime-400" />
                      Interactive BMI Calculator
                    </h2>
                    <span className="text-xs text-slate-400">Live Tool</span>
                  </div>

                  <div className="mt-5 space-y-4">
                    <div>
                      <div className="flex justify-between text-xs text-slate-300">
                        <span>Weight</span>
                        <span className="font-mono font-bold text-lime-300">{weightKg} kg</span>
                      </div>
                      <input
                        type="range"
                        min={35}
                        max={140}
                        value={weightKg}
                        onChange={(e) => setWeightKg(Number(e.target.value))}
                        className="mt-2 h-2 w-full cursor-pointer rounded-lg bg-slate-800 accent-lime-400"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between text-xs text-slate-300">
                        <span>Height</span>
                        <span className="font-mono font-bold text-lime-300">{heightCm} cm</span>
                      </div>
                      <input
                        type="range"
                        min={135}
                        max={210}
                        value={heightCm}
                        onChange={(e) => setHeightCm(Number(e.target.value))}
                        className="mt-2 h-2 w-full cursor-pointer rounded-lg bg-slate-800 accent-lime-400"
                      />
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between rounded-2xl border border-white/10 bg-black/40 p-4">
                    <div>
                      <p className="text-xs text-slate-400">Your Calculated BMI</p>
                      <p className="font-display text-3xl font-bold text-white">{bmiData.score}</p>
                    </div>
                    <span className={`rounded-full bg-white/5 px-3 py-1 text-xs font-bold ${bmiData.color}`}>
                      {bmiData.label}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Class Schedule Tabs */}
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-lime-400">
                Weekly Training
              </p>
              <h2 className="mt-1 font-display text-3xl font-bold text-white">
                Group Class Schedule
              </h2>
            </div>

            <div className="flex gap-2">
              {Object.keys(schedules).map((day) => (
                <button
                  key={day}
                  type="button"
                  onClick={() => setActiveDay(day)}
                  className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                    activeDay === day
                      ? 'bg-lime-400 text-slate-950'
                      : 'border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  {day}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {schedules[activeDay].map((session) => (
              <div
                key={session.title}
                className="rounded-2xl border border-white/10 bg-slate-900/70 p-5"
              >
                <div className="flex items-center justify-between text-xs text-lime-300">
                  <span className="inline-flex items-center gap-1.5 font-semibold">
                    <Calendar className="h-3.5 w-3.5" />
                    {session.time}
                  </span>
                  <span className="rounded bg-lime-500/15 px-2 py-0.5 text-[10px]">
                    {session.level}
                  </span>
                </div>
                <h3 className="mt-3 text-lg font-bold text-white">{session.title}</h3>
                <p className="mt-1 text-xs text-slate-400">{session.coach}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Memberships & Trial */}
        <section id="gym-plans" className="border-t border-lime-400/15 bg-black/30 py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
              <h2 className="font-display text-3xl font-bold text-white">
                Membership Plans
              </h2>
              <button
                type="button"
                onClick={() => setAnnualBilling((prev) => !prev)}
                className="inline-flex items-center gap-2 rounded-xl border border-lime-400/30 bg-lime-500/10 px-4 py-2 text-xs font-semibold text-lime-300"
              >
                <Flame className="h-4 w-4" />
                {annualBilling ? 'Annual Billing (20% Off)' : 'Monthly Billing'} — Click to Toggle
              </button>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {plans.map((plan) => (
                <div
                  key={plan.name}
                  className={`flex flex-col justify-between rounded-2xl border p-6 ${
                    plan.featured
                      ? 'border-lime-400/60 bg-lime-500/10'
                      : 'border-white/10 bg-slate-900/70'
                  }`}
                >
                  <div>
                    <h3 className="text-lg font-bold text-white">{plan.name}</h3>
                    <p className="mt-3 font-display text-3xl font-bold text-lime-400">
                      {formatUSD(annualBilling ? plan.annual : plan.monthly)}
                      <span className="text-xs font-normal text-slate-400"> / month</span>
                    </p>
                    <ul className="mt-5 space-y-2.5 text-xs text-slate-300">
                      {plan.perks.map((perk) => (
                        <li key={perk} className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-lime-400" />
                          {perk}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => setTrialSubmitted(true)}
                    className="mt-6 w-full rounded-xl bg-lime-400 py-2.5 text-xs font-bold text-slate-950 hover:bg-lime-300"
                  >
                    Claim 3-Day Free Trial
                  </button>
                </div>
              ))}
            </div>

            {trialSubmitted && (
              <div className="mt-6 flex items-center justify-between rounded-2xl border border-emerald-400/35 bg-emerald-500/15 p-4 text-sm text-emerald-200">
                <span className="flex items-center gap-2">
                  <ShieldCheck className="h-5 w-5 text-emerald-400" />
                  Demo Trial Pass Activated! In a live client site, this connects directly to WhatsApp or CRM.
                </span>
                <button
                  type="button"
                  onClick={() => setTrialSubmitted(false)}
                  className="text-xs font-semibold underline"
                >
                  Dismiss
                </button>
              </div>
            )}
          </div>
        </section>
      </div>
    </DemoLayout>
  );
}
