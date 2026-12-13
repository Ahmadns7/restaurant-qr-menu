import { useMemo, useState } from 'react'
import { QRCodeSVG } from 'qrcode.react'

type Item = {
  id: string
  name: string
  description: string
  price: number
  category: string
  emoji: string
  spicy?: number // 0-3
  popular?: boolean
  available: boolean
}

const menu: Item[] = [
  { id: 'suya-beef', name: 'Beef suya plate', description: 'Charcoal-grilled beef with yaji spice, onions, and cabbage.', price: 4500, category: 'Grills', emoji: '🍢', spicy: 2, popular: true, available: true },
  { id: 'suya-chicken', name: 'Chicken suya', description: 'Smoky grilled chicken, yaji dusting, and a squeeze of lime.', price: 5500, category: 'Grills', emoji: '🍗', spicy: 2, available: true },
  { id: 'asun', name: 'Asun (peppered goat)', description: 'Smoked goat meat tossed in a fiery pepper sauce.', price: 6500, category: 'Grills', emoji: '🐐', spicy: 3, popular: true, available: true },
  { id: 'jollof', name: 'Party jollof rice', description: 'Smoky firewood jollof with grilled chicken and plantain.', price: 3800, category: 'Mains', emoji: '🍛', spicy: 1, popular: true, available: true },
  { id: 'tuwo', name: 'Tuwo shinkafa & miyan kuka', description: 'Soft rice swallow with baobab-leaf soup and beef.', price: 3200, category: 'Mains', emoji: '🍲', spicy: 1, available: true },
  { id: 'pounded', name: 'Pounded yam & egusi', description: 'Pounded yam with rich egusi soup, stockfish, and assorted meat.', price: 5200, category: 'Mains', emoji: '🥣', spicy: 1, available: true },
  { id: 'fried-rice', name: 'Special fried rice', description: 'Wok-tossed rice with prawns, vegetables, and shredded chicken.', price: 4800, category: 'Mains', emoji: '🍤', spicy: 0, available: false },
  { id: 'moinmoin', name: 'Moin moin elewe', description: 'Steamed bean pudding in leaves, with egg and fish.', price: 1500, category: 'Sides', emoji: '🫘', spicy: 1, available: true },
  { id: 'plantain', name: 'Fried plantain (dodo)', description: 'Golden, caramelised ripe plantain.', price: 1200, category: 'Sides', emoji: '🍌', spicy: 0, available: true },
  { id: 'coleslaw', name: 'House coleslaw', description: 'Crunchy cabbage and carrot in a light dressing.', price: 1000, category: 'Sides', emoji: '🥗', spicy: 0, available: true },
  { id: 'zobo', name: 'Chilled zobo', description: 'Hibiscus drink with ginger and pineapple. 50cl.', price: 800, category: 'Drinks', emoji: '🥤', spicy: 0, popular: true, available: true },
  { id: 'kunu', name: 'Kunu aya (tigernut)', description: 'Creamy tigernut milk, lightly spiced. 50cl.', price: 1000, category: 'Drinks', emoji: '🥛', spicy: 0, available: true },
  { id: 'chapman', name: 'Chapman', description: 'The classic Nigerian cocktail, alcohol-free.', price: 1800, category: 'Drinks', emoji: '🍹', spicy: 0, available: true },
  { id: 'puffpuff', name: 'Puff puff (6 pieces)', description: 'Warm, pillowy, dusted with a little sugar.', price: 900, category: 'Desserts', emoji: '🍩', spicy: 0, available: true },
  { id: 'fruit', name: 'Fresh fruit platter', description: 'Seasonal fruit, cut to order.', price: 2500, category: 'Desserts', emoji: '🍍', spicy: 0, available: true },
]

const categories = ['All', 'Grills', 'Mains', 'Sides', 'Drinks', 'Desserts']
const naira = (amount: number) => '₦' + amount.toLocaleString('en-NG')
const chillies = (level: number) => '🌶️'.repeat(level)

export default function App() {
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const [cart, setCart] = useState<Record<string, number>>({})
  const [table, setTable] = useState('7')
  const [note, setNote] = useState('')
  const [cartOpen, setCartOpen] = useState(false)
  const [placed, setPlaced] = useState(false)

  const visible = useMemo(
    () =>
      menu.filter((item) => {
        if (category !== 'All' && item.category !== category) return false
        const q = query.toLowerCase().trim()
        if (q && !`${item.name} ${item.description}`.toLowerCase().includes(q)) return false
        return true
      }),
    [category, query],
  )

  const cartItems = Object.entries(cart)
    .filter(([, qty]) => qty > 0)
    .map(([id, qty]) => ({ item: menu.find((m) => m.id === id)!, qty }))
  const cartCount = cartItems.reduce((sum, { qty }) => sum + qty, 0)
  const cartTotal = cartItems.reduce((sum, { item, qty }) => sum + item.price * qty, 0)
  const serviceCharge = Math.round(cartTotal * 0.05)

  const setQty = (id: string, qty: number) =>
    setCart((prev) => ({ ...prev, [id]: Math.max(0, qty) }))

  const orderText = encodeURIComponent(
    `Hello Suya & Co, table ${table || '?'} would like to order:\n` +
      cartItems.map(({ item, qty }) => `- ${item.name} x ${qty} (${naira(item.price * qty)})`).join('\n') +
      `\nSubtotal: ${naira(cartTotal)}\nService (5%): ${naira(serviceCharge)}\nTotal: ${naira(cartTotal + serviceCharge)}` +
      (note.trim() ? `\nNote: ${note.trim()}` : ''),
  )

  return (
    <div className="min-h-screen bg-orange-50/70 pb-28 text-slate-700 dark:bg-slate-950 dark:text-slate-300">
      {/* Header */}
      <header className="bg-gradient-to-br from-red-700 via-orange-600 to-amber-500 text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-12 md:grid-cols-[1fr_auto]">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-orange-100">Kano · Grills & Nigerian kitchen</p>
            <h1 className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl">Suya & Co</h1>
            <p className="mt-3 max-w-xl text-orange-50">
              Scan, browse, order from your table. No waiting to catch a waiter's eye — your order goes straight to the kitchen on WhatsApp.
            </p>
            <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm font-medium text-orange-50">
              <span>🕐 Open daily 11am – 11pm</span>
              <span>⭐ 4.8 (1,240 reviews)</span>
              <span>📍 Zoo Road, Kano</span>
            </p>
          </div>
          <figure className="mx-auto rounded-3xl bg-white p-4 text-center shadow-2xl">
            <QRCodeSVG value="https://mercurealtechsolutions.gt.tc" size={132} />
            <figcaption className="mt-2 text-xs font-bold text-slate-700">
              Scan to open the menu
              <span className="block font-medium text-slate-400">One QR code per table</span>
            </figcaption>
          </figure>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5">
        {/* Search + categories */}
        <div className="sticky top-0 z-30 -mx-5 bg-orange-50/95 px-5 py-4 backdrop-blur dark:bg-slate-950/95">
          <label className="sr-only" htmlFor="menu-search">Search the menu</label>
          <input
            id="menu-search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search the menu — try “suya” or “jollof”"
            className="w-full rounded-full border border-orange-200 bg-white px-5 py-3 text-sm outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200 dark:border-slate-700 dark:bg-slate-900 dark:focus:ring-orange-900"
          />
          <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                aria-pressed={category === c}
                className={`shrink-0 rounded-full px-5 py-2 text-sm font-bold transition ${category === c ? 'bg-orange-600 text-white shadow-lg shadow-orange-600/25' : 'bg-white text-slate-600 hover:bg-orange-100 dark:bg-slate-900 dark:text-slate-300'}`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Menu */}
        {visible.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center dark:border-slate-700 dark:bg-slate-900">
            <p className="text-4xl" aria-hidden="true">🍽️</p>
            <h2 className="mt-3 font-extrabold text-slate-900 dark:text-white">Nothing on the menu matches that</h2>
            <p className="mt-2 text-sm">Try a different search, or browse a category above.</p>
          </div>
        ) : (
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((item) => {
              const qty = cart[item.id] ?? 0
              return (
                <article
                  key={item.id}
                  className={`flex flex-col rounded-3xl border border-orange-100 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 ${item.available ? '' : 'opacity-60'}`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-orange-100 text-3xl dark:bg-orange-950" aria-hidden="true">{item.emoji}</span>
                    <div className="flex flex-col items-end gap-1">
                      {item.popular && <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-800 dark:bg-amber-950 dark:text-amber-200">★ Popular</span>}
                      {!item.available && <span className="rounded-full bg-slate-200 px-2.5 py-0.5 text-[11px] font-bold text-slate-600 dark:bg-slate-700 dark:text-slate-200">Sold out</span>}
                    </div>
                  </div>
                  <h2 className="mt-3 font-extrabold text-slate-900 dark:text-white">{item.name}</h2>
                  <p className="mt-1 flex-1 text-sm leading-relaxed">{item.description}</p>
                  {item.spicy ? <p className="mt-2 text-xs" aria-label={`Spice level ${item.spicy} of 3`}>{chillies(item.spicy)}</p> : null}
                  <div className="mt-4 flex items-center justify-between">
                    <p className="text-lg font-extrabold text-orange-700 dark:text-orange-400">{naira(item.price)}</p>
                    {qty === 0 ? (
                      <button
                        disabled={!item.available}
                        onClick={() => setQty(item.id, 1)}
                        className="rounded-full bg-orange-600 px-5 py-2 text-sm font-bold text-white transition enabled:hover:bg-orange-500 disabled:cursor-not-allowed disabled:bg-slate-300 dark:disabled:bg-slate-700"
                      >
                        Add
                      </button>
                    ) : (
                      <div className="flex items-center gap-1 rounded-full bg-orange-600 p-1 text-white">
                        <button aria-label={`Remove one ${item.name}`} onClick={() => setQty(item.id, qty - 1)} className="grid h-8 w-8 place-items-center rounded-full font-extrabold transition hover:bg-white/20">−</button>
                        <span className="min-w-6 text-center text-sm font-extrabold" aria-label={`${qty} in cart`}>{qty}</span>
                        <button aria-label={`Add one more ${item.name}`} onClick={() => setQty(item.id, qty + 1)} className="grid h-8 w-8 place-items-center rounded-full font-extrabold transition hover:bg-white/20">+</button>
                      </div>
                    )}
                  </div>
                </article>
              )
            })}
          </div>
        )}

        <footer className="mt-14 text-center text-xs text-slate-500 dark:text-slate-400">
          Suya & Co · Prices include VAT · A demo QR menu by MercuReal Tech Solutions
        </footer>
      </main>

      {/* Cart bar */}
      {cartCount > 0 && !cartOpen && (
        <button
          onClick={() => setCartOpen(true)}
          className="animate-fade-up fixed inset-x-4 bottom-4 z-40 mx-auto flex max-w-xl items-center justify-between rounded-full bg-slate-900 px-6 py-4 text-white shadow-2xl transition hover:bg-orange-700 dark:bg-orange-600"
        >
          <span className="text-sm font-bold">🛒 {cartCount} item{cartCount === 1 ? '' : 's'}</span>
          <span className="text-sm font-extrabold">View order · {naira(cartTotal + serviceCharge)}</span>
        </button>
      )}

      {/* Cart sheet */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 grid place-items-end bg-black/50 sm:place-items-center sm:p-5" role="dialog" aria-modal="true" aria-label="Your order">
          <div className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-[2rem] bg-white p-6 shadow-2xl dark:bg-slate-900 sm:rounded-[2rem]">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">Your order</h2>
              <button onClick={() => setCartOpen(false)} aria-label="Close order" className="grid h-9 w-9 place-items-center rounded-full bg-slate-100 font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">✕</button>
            </div>

            {placed ? (
              <div className="py-8 text-center">
                <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-100 text-3xl text-emerald-600 dark:bg-emerald-950">✓</span>
                <h3 className="mt-4 text-lg font-extrabold text-slate-900 dark:text-white">Order sent to the kitchen</h3>
                <p className="mx-auto mt-2 max-w-sm text-sm">Table {table} — your food is being prepared. Pay at the counter or by transfer when it arrives. Enjoy your meal.</p>
                <button
                  onClick={() => { setPlaced(false); setCart({}); setCartOpen(false) }}
                  className="mt-6 rounded-full bg-orange-600 px-6 py-2.5 text-sm font-bold text-white transition hover:bg-orange-500"
                >
                  Back to menu
                </button>
              </div>
            ) : (
              <>
                <ul className="mt-5 divide-y divide-slate-100 dark:divide-slate-800">
                  {cartItems.map(({ item, qty }) => (
                    <li key={item.id} className="flex items-center justify-between gap-3 py-3 text-sm">
                      <span>
                        <strong className="text-slate-900 dark:text-white">{item.emoji} {item.name}</strong>
                        <span className="block text-xs text-slate-500">{naira(item.price)} each</span>
                      </span>
                      <span className="flex items-center gap-2">
                        <span className="flex items-center gap-1 rounded-full bg-orange-100 p-0.5 dark:bg-slate-800">
                          <button aria-label={`Remove one ${item.name}`} onClick={() => setQty(item.id, qty - 1)} className="grid h-7 w-7 place-items-center rounded-full font-extrabold text-orange-700 dark:text-orange-300">−</button>
                          <span className="min-w-5 text-center font-extrabold">{qty}</span>
                          <button aria-label={`Add one more ${item.name}`} onClick={() => setQty(item.id, qty + 1)} className="grid h-7 w-7 place-items-center rounded-full font-extrabold text-orange-700 dark:text-orange-300">+</button>
                        </span>
                        <strong className="min-w-16 text-right text-slate-900 dark:text-white">{naira(item.price * qty)}</strong>
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 grid grid-cols-[110px_1fr] gap-3">
                  <label className="text-sm font-semibold">
                    Table no.
                    <input
                      value={table}
                      onChange={(e) => setTable(e.target.value)}
                      inputMode="numeric"
                      className="mt-1.5 w-full rounded-2xl border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200 dark:border-slate-700 dark:bg-slate-800 dark:focus:ring-orange-900"
                    />
                  </label>
                  <label className="text-sm font-semibold">
                    Note for the kitchen
                    <input
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="e.g. less pepper, extra onions"
                      className="mt-1.5 w-full rounded-2xl border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200 dark:border-slate-700 dark:bg-slate-800 dark:focus:ring-orange-900"
                    />
                  </label>
                </div>

                <dl className="mt-5 space-y-1.5 text-sm">
                  <div className="flex justify-between"><dt>Subtotal</dt><dd>{naira(cartTotal)}</dd></div>
                  <div className="flex justify-between"><dt>Service charge (5%)</dt><dd>{naira(serviceCharge)}</dd></div>
                  <div className="flex justify-between border-t border-slate-200 pt-2 text-base font-extrabold text-slate-900 dark:border-slate-700 dark:text-white">
                    <dt>Total</dt><dd>{naira(cartTotal + serviceCharge)}</dd>
                  </div>
                </dl>

                <a
                  href={`https://wa.me/2347083947529?text=${orderText}`}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setPlaced(true)}
                  className="mt-6 block rounded-full bg-[#25d366] px-6 py-3.5 text-center text-sm font-bold text-white shadow-lg shadow-emerald-600/25 transition hover:bg-[#1fb857]"
                >
                  Send order to kitchen on WhatsApp
                </a>
                <p className="mt-3 text-center text-xs text-slate-500">Pay at the counter or by bank transfer when your food arrives.</p>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
