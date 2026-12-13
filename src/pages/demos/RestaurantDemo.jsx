import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, CheckCircle2, Clock, Flame, MapPin, UtensilsCrossed } from 'lucide-react';
import { formatUSD } from '../../utils/currency';
import DemoLayout from './DemoLayout';

const menuItems = [
  {
    id: 1,
    name: 'Smoked Tandoori Paneer Tikka',
    category: 'Starters',
    price: 18,
    isVeg: true,
    chefSpecial: true,
    description: 'Charcoal-grilled cottage cheese marinated in Kashmiri chilli, hung curd & ajwain.',
  },
  {
    id: 2,
    name: 'Crispy Lotus Stem & Tamarind Glaze',
    category: 'Starters',
    price: 16,
    isVeg: true,
    chefSpecial: false,
    description: 'Thinly sliced lotus stem tossed with roasted cumin & jaggery tamarind reduction.',
  },
  {
    id: 3,
    name: 'Charred Cardamom Chicken Kebab',
    category: 'Starters',
    price: 21,
    isVeg: false,
    chefSpecial: true,
    description: 'Creamy cardamom-kissed chicken morsels finished over live ember coals.',
  },
  {
    id: 4,
    name: 'Saffron Heritage Dum Biryani',
    category: 'Mains',
    price: 24,
    isVeg: false,
    chefSpecial: true,
    description: 'Long-grain aged basmati slow-cooked under pastry seal with saffron & rose water.',
  },
  {
    id: 5,
    name: '24-Hour Dal Ember Makhani',
    category: 'Mains',
    price: 19,
    isVeg: true,
    chefSpecial: true,
    description: 'Whole black lentils simmered overnight with heirloom tomatoes & cultured butter.',
  },
  {
    id: 6,
    name: 'Coastal Coconut Prawn Curry',
    category: 'Mains',
    price: 28,
    isVeg: false,
    chefSpecial: false,
    description: 'Spiced coastal curry tempered with curry leaves, tamarind & fresh coconut milk.',
  },
  {
    id: 7,
    name: 'Warm Saffron Crisp & Pistachio Cream',
    category: 'Desserts',
    price: 14,
    isVeg: true,
    chefSpecial: true,
    description: 'Crisp saffron-infused spirals served over chilled cardamom thickened cream.',
  },
  {
    id: 8,
    name: 'Roasted Espresso Tiramisu',
    category: 'Desserts',
    price: 15,
    isVeg: true,
    chefSpecial: false,
    description: 'Single-origin espresso soaked sponge layered with whipped mascarpone cream.',
  },
  {
    id: 9,
    name: 'Botanical Citrus & Mint Fizz',
    category: 'Beverages',
    price: 9,
    isVeg: true,
    chefSpecial: false,
    description: 'Hand-pressed citrus cooler topped with smoked sea salt & sparkling mineral water.',
  },
];

const categories = ['All', 'Starters', 'Mains', 'Desserts', 'Beverages'];

export default function RestaurantDemo() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [vegOnly, setVegOnly] = useState(false);
  const [booking, setBooking] = useState({
    name: '',
    guests: '2 Guests',
    date: '2026-12-20',
    time: '8:00 PM',
    phone: '',
  });
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const filteredMenu = useMemo(() => {
    return menuItems.filter((item) => {
      const catMatch = selectedCategory === 'All' || item.category === selectedCategory;
      const vegMatch = !vegOnly || item.isVeg;
      return catMatch && vegMatch;
    });
  }, [selectedCategory, vegOnly]);

  const handleReserve = (e) => {
    e.preventDefault();
    if (!booking.name.trim() || !booking.phone.trim()) return;
    setBookingConfirmed(true);
  };

  return (
    <DemoLayout projectName="Saffron & Ember" category="Restaurant Website">
      <div className="bg-gradient-to-b from-[#1A1008] via-[#0F0B08] to-[#080605] text-stone-100">
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-amber-500/15 py-20 sm:py-24">
          <div className="pointer-events-none absolute -top-24 right-10 h-80 w-80 rounded-full bg-amber-500/15 blur-[120px]" />
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/10 px-3.5 py-1 text-xs font-semibold text-amber-300">
                  <Flame className="h-3.5 w-3.5" />
                  Modern Fire Kitchen • Downtown District (Demo)
                </span>
                <h1 className="mt-5 font-display text-4xl font-bold leading-tight text-white sm:text-5xl">
                  Wood-Fired Heritage.{' '}
                  <span className="text-amber-400">Contemporary Craft.</span>
                </h1>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-stone-300">
                  Saffron & Ember pairs slow-simmered spice-forward recipes with live charcoal
                  cooking, seasonal tasting menus, and warm hospitality.
                </p>

                <div className="mt-7 flex flex-wrap gap-4">
                  <a
                    href="#demo-menu"
                    className="rounded-xl bg-amber-500 px-6 py-3 text-sm font-bold text-stone-950 transition hover:bg-amber-400"
                  >
                    Explore Interactive Menu
                  </a>
                  <a
                    href="#demo-reserve"
                    className="rounded-xl border border-amber-400/30 bg-white/5 px-6 py-3 text-sm font-semibold text-amber-200 transition hover:bg-white/10"
                  >
                    Book a Table
                  </a>
                </div>

                <div className="mt-8 flex flex-wrap gap-6 text-xs text-stone-400">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-4 w-4 text-amber-400" />
                    12:00 PM – 11:30 PM Daily
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-amber-400" />
                    240 Mercer Street (Demo Address)
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-3xl border border-amber-400/25 bg-stone-900/80 p-6 shadow-2xl">
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                        Tonight&apos;s Tasting Flight
                      </p>
                      <p className="mt-1 text-lg font-bold text-white">Chef&apos;s 5-Course Ember Experience</p>
                    </div>
                    <UtensilsCrossed className="h-6 w-6 text-amber-400" />
                  </div>
                  <div className="mt-4 space-y-3 text-sm">
                    <div className="flex justify-between text-stone-300">
                      <span>Vegetarian Tasting</span>
                      <span className="font-semibold text-amber-300">$58 / guest</span>
                    </div>
                    <div className="flex justify-between text-stone-300">
                      <span>Signature Tasting Flight</span>
                      <span className="font-semibold text-amber-300">$72 / guest</span>
                    </div>
                    <div className="flex justify-between text-stone-300">
                      <span>Zero-Proof Botanical Pairing</span>
                      <span className="font-semibold text-amber-300">+$24</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Menu */}
        <section id="demo-menu" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-amber-400">
                Curated Menu
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-white">
                Taste Our Signature Dishes
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setVegOnly((prev) => !prev)}
              aria-pressed={vegOnly}
              className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold transition ${
                vegOnly
                  ? 'border-emerald-400 bg-emerald-500/20 text-emerald-300'
                  : 'border-white/15 bg-white/5 text-stone-300 hover:border-white/30'
              }`}
            >
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              Pure Veg Filter {vegOnly ? 'ON' : 'OFF'}
            </button>
          </div>

          {/* Category tabs */}
          <div className="mt-7 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                  selectedCategory === cat
                    ? 'bg-amber-500 text-stone-950'
                    : 'border border-white/10 bg-white/5 text-stone-300 hover:bg-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredMenu.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-stone-900/70 p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 text-[11px] font-semibold ${
                        item.isVeg ? 'text-emerald-400' : 'text-rose-400'
                      }`}
                    >
                      <span
                        className={`h-2 w-2 rounded-full ${
                          item.isVeg ? 'bg-emerald-400' : 'bg-rose-400'
                        }`}
                      />
                      {item.isVeg ? 'Veg' : 'Non-Veg'}
                    </span>
                    {item.chefSpecial && (
                      <span className="rounded-full bg-amber-500/15 px-2.5 py-0.5 text-[10px] font-semibold text-amber-300">
                        Chef Special
                      </span>
                    )}
                  </div>
                  <h3 className="mt-2.5 text-base font-bold text-white">{item.name}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-stone-400">
                    {item.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                  <span className="text-xs text-stone-500">{item.category}</span>
                  <span className="font-display text-base font-bold text-amber-400">
                    {formatUSD(item.price)}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Interactive Table Reservation */}
        <section id="demo-reserve" className="border-t border-amber-500/15 bg-stone-950/70 py-16">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl border border-amber-400/25 bg-stone-900/80 p-7 sm:p-10">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400">
                <Calendar className="h-4 w-4" />
                Instant Table Reservation (Demo)
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                Reserve Your Evening Table
              </h2>

              {bookingConfirmed ? (
                <div className="mt-6 rounded-2xl border border-emerald-400/30 bg-emerald-500/15 p-5 text-sm text-emerald-200">
                  <div className="flex items-center gap-2 font-bold text-emerald-300">
                    <CheckCircle2 className="h-5 w-5" />
                    Demo Reservation Preview Confirmed!
                  </div>
                  <p className="mt-2">
                    Table for <strong>{booking.guests}</strong> under{' '}
                    <strong>{booking.name}</strong> on <strong>{booking.date}</strong> at{' '}
                    <strong>{booking.time}</strong>. (This is a live interactive concept demo—no real restaurant booking was created.)
                  </p>
                  <button
                    type="button"
                    onClick={() => setBookingConfirmed(false)}
                    className="mt-4 rounded-lg bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-white/20"
                  >
                    Test Another Reservation
                  </button>
                </div>
              ) : (
                <form onSubmit={handleReserve} className="mt-6 grid gap-4 sm:grid-cols-2">
                  <input
                    type="text"
                    required
                    placeholder="Guest Full Name"
                    value={booking.name}
                    onChange={(e) => setBooking({ ...booking, name: e.target.value })}
                    className="input-field"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="Phone Number (+1 555 019 2834)"
                    value={booking.phone}
                    onChange={(e) => setBooking({ ...booking, phone: e.target.value })}
                    className="input-field"
                  />
                  <select
                    value={booking.guests}
                    onChange={(e) => setBooking({ ...booking, guests: e.target.value })}
                    className="input-field"
                  >
                    <option>2 Guests</option>
                    <option>4 Guests</option>
                    <option>6 Guests</option>
                    <option>8+ Private Table</option>
                  </select>
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="date"
                      value={booking.date}
                      onChange={(e) => setBooking({ ...booking, date: e.target.value })}
                      className="input-field"
                    />
                    <select
                      value={booking.time}
                      onChange={(e) => setBooking({ ...booking, time: e.target.value })}
                      className="input-field"
                    >
                      <option>7:30 PM</option>
                      <option>8:00 PM</option>
                      <option>9:00 PM</option>
                    </select>
                  </div>
                  <button
                    type="submit"
                    className="sm:col-span-2 rounded-xl bg-amber-500 py-3.5 text-sm font-bold text-stone-950 transition hover:bg-amber-400"
                  >
                    Confirm Table Preview
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </div>
    </DemoLayout>
  );
}
