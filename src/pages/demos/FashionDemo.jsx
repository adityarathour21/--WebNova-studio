import { useMemo, useState } from 'react';
import { CheckCircle2, Heart, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { formatUSD } from '../../utils/currency';
import DemoLayout from './DemoLayout';

const catalog = [
  {
    id: 'v1',
    name: 'Handloom Indigo Nehru Jacket',
    category: 'Menswear',
    price: 115,
    sizes: ['M', 'L', 'XL'],
    gradient: 'from-indigo-600/35 via-blue-800/30 to-slate-900',
  },
  {
    id: 'v2',
    name: 'Chanderi Silk Draped Kurta Set',
    category: 'Womenswear',
    price: 139,
    sizes: ['S', 'M', 'L'],
    gradient: 'from-fuchsia-600/35 via-purple-800/30 to-slate-900',
  },
  {
    id: 'v3',
    name: 'Relaxed Linen Overshirt',
    category: 'Menswear',
    price: 69,
    sizes: ['S', 'M', 'L', 'XL'],
    gradient: 'from-violet-500/30 via-slate-800 to-slate-900',
  },
  {
    id: 'v4',
    name: 'Zari Embroidered Evening Clutch',
    category: 'Accessories',
    price: 49,
    sizes: ['One Size'],
    gradient: 'from-rose-500/30 via-fuchsia-800/30 to-slate-900',
  },
  {
    id: 'v5',
    name: 'Pleated Silk Midi Skirt',
    category: 'Womenswear',
    price: 95,
    sizes: ['S', 'M', 'L'],
    gradient: 'from-pink-600/30 via-purple-900/40 to-slate-900',
  },
  {
    id: 'v6',
    name: 'Handcrafted Brass Cuff Bracelet',
    category: 'Accessories',
    price: 39,
    sizes: ['One Size'],
    gradient: 'from-amber-500/25 via-fuchsia-800/25 to-slate-900',
  },
];

const categories = ['All', 'Menswear', 'Womenswear', 'Accessories'];

export default function FashionDemo() {
  const [activeCat, setActiveCat] = useState('All');
  const [wishlist, setWishlist] = useState([]);
  const [selectedSizes, setSelectedSizes] = useState({});
  const [cart, setCart] = useState([
    { ...catalog[0], size: 'L', qty: 1 },
  ]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkedOut, setCheckedOut] = useState(false);

  const filtered = useMemo(
    () => (activeCat === 'All' ? catalog : catalog.filter((p) => p.category === activeCat)),
    [activeCat]
  );

  const toggleWishlist = (id) => {
    setWishlist((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]));
  };

  const addToCart = (product) => {
    const size = selectedSizes[product.id] || product.sizes[0];
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id && item.size === size);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id && item.size === size
            ? { ...item, qty: item.qty + 1 }
            : item
        );
      }
      return [...prev, { ...product, size, qty: 1 }];
    });
    setCheckedOut(false);
    setCartOpen(true);
  };

  const updateQty = (id, size, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id && item.size === size ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const totalItems = cart.reduce((sum, i) => sum + i.qty, 0);
  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  return (
    <DemoLayout projectName="Vastra Atelier" category="Fashion E-commerce Website">
      <div className="bg-gradient-to-b from-[#170921] via-[#0B0712] to-[#06040A] text-slate-100">
        {/* Store Header */}
        <section className="border-b border-fuchsia-400/15 py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-fuchsia-400/30 bg-fuchsia-500/10 px-3.5 py-1 text-xs font-semibold text-fuchsia-300">
                  Contemporary Artisanal Apparel • Worldwide Shipping (Demo)
                </span>
                <h1 className="mt-4 font-display text-4xl font-bold text-white sm:text-5xl">
                  Vastra <span className="text-fuchsia-400">Atelier</span>
                </h1>
                <p className="mt-2 max-w-xl text-sm text-slate-300">
                  Handloom textures meet modern silhouettes. Test category filtering, size selection,
                  wishlist saving, and our slide-over shopping bag.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setCartOpen(true)}
                className="inline-flex items-center gap-2.5 rounded-2xl border border-fuchsia-400/40 bg-fuchsia-500/20 px-5 py-3 text-sm font-bold text-white transition hover:bg-fuchsia-500/30"
              >
                <ShoppingBag className="h-4 w-4 text-fuchsia-300" />
                Shopping Bag ({totalItems})
              </button>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCat(cat)}
                  className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                    activeCat === cat
                      ? 'bg-fuchsia-500 text-white'
                      : 'border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Product Grid */}
        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((product) => {
              const activeSize = selectedSizes[product.id] || product.sizes[0];
              const isWished = wishlist.includes(product.id);

              return (
                <article
                  key={product.id}
                  className="flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-slate-900/60"
                >
                  <div className={`relative h-44 bg-gradient-to-br ${product.gradient} p-4`}>
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-black/40 px-2.5 py-1 text-[10px] font-semibold text-fuchsia-200">
                        {product.category}
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleWishlist(product.id)}
                        aria-label={`Toggle wishlist for ${product.name}`}
                        className="rounded-full bg-black/40 p-2 text-white transition hover:scale-110"
                      >
                        <Heart
                          className={`h-4 w-4 ${
                            isWished ? 'fill-rose-500 text-rose-500' : 'text-slate-200'
                          }`}
                        />
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h2 className="text-base font-bold text-white">{product.name}</h2>
                      <p className="mt-1 font-display text-xl font-bold text-fuchsia-300">
                        {formatUSD(product.price)}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {product.sizes.map((size) => (
                          <button
                            key={size}
                            type="button"
                            onClick={() =>
                              setSelectedSizes((prev) => ({ ...prev, [product.id]: size }))
                            }
                            className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition ${
                              activeSize === size
                                ? 'border-fuchsia-400 bg-fuchsia-500/25 text-white'
                                : 'border-white/10 bg-white/5 text-slate-400 hover:text-white'
                            }`}
                          >
                            {size}
                          </button>
                        ))}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => addToCart(product)}
                      className="mt-5 w-full rounded-xl bg-fuchsia-500 py-2.5 text-xs font-bold text-white transition hover:bg-fuchsia-400"
                    >
                      Add to Bag
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Slide-over Cart Drawer */}
        {cartOpen && (
          <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm">
            <div className="flex h-full w-full max-w-md flex-col justify-between border-l border-white/15 bg-obsidian-950 p-6">
              <div>
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <h2 className="flex items-center gap-2 text-lg font-bold text-white">
                    <ShoppingBag className="h-5 w-5 text-fuchsia-400" />
                    Your Bag ({totalItems})
                  </h2>
                  <button
                    type="button"
                    onClick={() => setCartOpen(false)}
                    aria-label="Close shopping bag"
                    className="rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {cart.length === 0 ? (
                  <p className="mt-10 text-center text-sm text-slate-400">
                    Your bag is currently empty. Add items from the catalog to test the cart.
                  </p>
                ) : (
                  <div className="mt-5 space-y-3 overflow-y-auto max-h-[55vh]">
                    {cart.map((item) => (
                      <div
                        key={`${item.id}-${item.size}`}
                        className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-3"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-xs font-bold text-white">{item.name}</p>
                          <p className="text-[11px] text-slate-400">
                            Size: {item.size} • {formatUSD(item.price)}
                          </p>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => updateQty(item.id, item.size, -1)}
                            className="rounded-md bg-white/10 p-1 hover:bg-white/20"
                          >
                            {item.qty === 1 ? <Trash2 className="h-3 w-3" /> : <Minus className="h-3 w-3" />}
                          </button>
                          <span className="w-5 text-center text-xs font-bold">{item.qty}</span>
                          <button
                            type="button"
                            onClick={() => updateQty(item.id, item.size, 1)}
                            className="rounded-md bg-white/10 p-1 hover:bg-white/20"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="border-t border-white/10 pt-4 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Subtotal</span>
                  <span className="font-display text-lg font-bold text-white">
                    {formatUSD(subtotal)}
                  </span>
                </div>

                {checkedOut ? (
                  <div className="rounded-xl border border-emerald-400/35 bg-emerald-500/15 p-3 text-xs text-emerald-200">
                    <div className="flex items-center gap-1.5 font-bold text-emerald-300">
                      <CheckCircle2 className="h-4 w-4" />
                      Demo Checkout Complete!
                    </div>
                    <p className="mt-1">
                      In a live e-commerce build, this proceeds to Stripe, PayPal, or your preferred global gateway.
                    </p>
                  </div>
                ) : (
                  <button
                    type="button"
                    disabled={cart.length === 0}
                    onClick={() => setCheckedOut(true)}
                    className="w-full rounded-xl bg-fuchsia-500 py-3 text-xs font-bold text-white hover:bg-fuchsia-400 disabled:opacity-50"
                  >
                    Proceed to Demo Checkout
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </DemoLayout>
  );
}
