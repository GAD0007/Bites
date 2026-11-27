import React, { useEffect, useRef, useState } from "react";
import { items, photos, sides, money } from "./menu";

export const unit = (line) =>
  items[line.i].price +
  line.extra.reduce((sum, index) => sum + sides[index][1], 0);
export const subtotal = (lines) =>
  lines.reduce((sum, line) => sum + line.qty * unit(line), 0);
const options = (line) =>
  [line.bread, ...line.extra.map((i) => sides[i][0]), line.note]
    .filter(Boolean)
    .join(" · ");

export function Modal({ children, onClose, title }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return (
    <dialog
      ref={ref}
      aria-label={title}
      className="drawer fixed inset-y-0 right-0 m-0 ml-auto flex h-[100dvh] max-h-none w-full max-w-[440px] flex-col border-0 bg-cream p-0 text-espresso shadow-2xl"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
    >
      <div className="flex shrink-0 items-center justify-between border-b border-black/10 px-4 py-3 sm:px-6">
        <h2 className="text-2xl font-extrabold tracking-tight">{title}</h2>
        <button
          className="grid h-10 w-10 place-items-center rounded-full bg-[#fff3f6] text-2xl transition hover:bg-sand"
          onClick={onClose}
          aria-label="Close"
        >
          ×
        </button>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-6">{children}</div>
    </dialog>
  );
}

function Quantity({ value, onChange, minimum = 0 }) {
  return (
    <div className="inline-flex h-12 shrink-0 items-center overflow-hidden rounded-xl border border-espresso/15 bg-white">
      <button
        type="button"
        aria-label="Decrease quantity"
        disabled={value <= minimum}
        onClick={() => onChange(value - 1)}
        className="grid h-full w-11 place-items-center text-xl transition hover:bg-sand disabled:opacity-40"
      >
        −
      </button>
      <b className="min-w-6 text-center text-sm">{value}</b>
      <button
        type="button"
        aria-label="Increase quantity"
        onClick={() => onChange(value + 1)}
        className="grid h-full w-11 place-items-center text-xl transition hover:bg-sand"
      >
        +
      </button>
    </div>
  );
}

export function Details({ index, onAdd }) {
  const item = items[index];
  const [qty, setQty] = useState(1),
    [bread, setBread] = useState(item.bread ? "Bites Bread" : ""),
    [extra, setExtra] = useState([]),
    [note, setNote] = useState("");
  const line = { i: index, qty, bread, extra, note: note.trim() };
  function toggle(index) {
    setExtra((previous) =>
      previous.includes(index)
        ? previous.filter((i) => i !== index)
        : [...previous, index].sort(),
    );
  }
  return (
    <div className="grid gap-4 md:grid-cols-2 md:gap-10">
      <div>
        <div className="h-[260px] md:h-auto md:aspect-square max-h-[620px] overflow-hidden rounded-2xl bg-[#ffe4ec]">
          <img
            className="h-full w-full object-contain"
            src={"/images/" + photos[index]}
            alt={item.name}
          />
        </div>
        {index === 0 && (
          <p className="mt-2 text-xs text-muted">Photo by Foodie in Lagos</p>
        )}
      </div>

      <div>
        <p className="text-sm font-bold text-terracotta">{item.cat}</p>
        <h1 className="mt-1 text-2xl font-extrabold leading-tight tracking-tight md:text-4xl">
          {item.name}
        </h1>
        <p className="mt-3 text-xl font-extrabold">{money(item.price)}</p>
        <p className="mt-3 text-sm leading-relaxed text-brown md:text-base">{item.desc}</p>
        {(item.diet || item.cat === "Breakfast" || item.bread) && (
          <p className="mt-3 rounded-xl bg-sand p-3 text-xs font-semibold text-muted">
            {[item.diet, item.cat === "Breakfast" && "Served daily from 8 AM to noon.", item.bread && "Served with house-made chips and dip."]
              .filter(Boolean)
              .join(" ")}
          </p>
        )}

        {item.bread && (
          <fieldset className="mt-6 border-0 p-0">
            <legend className="mb-2 text-sm font-extrabold">Choose your bread <span className="font-normal text-muted">· Required</span></legend>
            {["Bites Bread", "Focaccia"].map((b) => (
              <label className="choice" key={b}>
                <input
                  type="radio"
                  name="bread"
                  checked={bread === b}
                  onChange={() => setBread(b)}
                />
                <span>{b}</span>
              </label>
            ))}
          </fieldset>
        )}

        {["Sandwiches", "Inspired by FORNO"].includes(item.cat) && (
          <fieldset className="mt-5 border-0 p-0">
            <legend className="mb-2 text-sm font-extrabold">Extra sides <span className="font-normal text-muted">· Optional</span></legend>
            {sides.map(([name, price], i) => (
              <label className="choice" key={name}>
                <input
                  type="checkbox"
                  checked={extra.includes(i)}
                  onChange={() => toggle(i)}
                />
                <span className="flex-1">{name}</span>
                <b>+{money(price)}</b>
              </label>
            ))}
          </fieldset>
        )}

        <label className="mt-5 block text-sm font-extrabold">
          Special instructions
          <textarea
            className="input min-h-16 resize-y"
            rows="2"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Optional"
          />
        </label>
        <div className="mt-6 flex items-center gap-2 max-md:fixed max-md:inset-x-0 max-md:bottom-0 max-md:z-20 max-md:border-t max-md:border-terracotta/15 max-md:bg-cream max-md:px-3 max-md:pt-3 max-md:pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <Quantity minimum={1} value={qty} onChange={setQty} />
          <button type="button" className="btn min-w-0 flex-1 px-2 text-xs sm:text-sm" onClick={() => onAdd(line)}>
            Add to bag · {money(unit(line) * qty)}
          </button>
        </div>
      </div>
    </div>
  );
}

function Summary({ lines }) {
  return lines.map((line) => (
    <div key={line.key} className="py-2">
      <strong>
        {line.qty} × {items[line.i].name}
      </strong>
      <span className="block">{money(unit(line) * line.qty)}</span>
      <small>{options(line)}</small>
    </div>
  ));
}

export function Bag({ lines, onChange, onCheckout, onClose }) {
  return (
    <div className="flex min-h-full flex-col">
      {lines.length ? (
        <>
          <div className="space-y-5">
            {lines.map((line) => (
              <article className="flex gap-3 border-b border-terracotta/15 pb-4" key={line.key}>
                <img
                  src={"/images/" + photos[line.i]}
                  alt=""
                  className="h-16 w-16 shrink-0 rounded-xl bg-[#ffe4ec] object-cover"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-bold leading-snug">{items[line.i].name}</h3>
                      <p className="mt-1 text-xs text-muted">{options(line) || "No added options"}</p>
                    </div>
                    <b className="shrink-0 text-sm">{money(unit(line) * line.qty)}</b>
                  </div>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-1">
                    <Quantity value={line.qty} onChange={(n) => onChange(line.key, n)} />
                    <button
                      type="button"
                      className="min-h-11 px-2 text-sm font-semibold text-muted underline underline-offset-2 hover:text-espresso"
                      onClick={() => onChange(line.key, 0)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <button type="button" className="my-3 flex min-h-11 items-center justify-center gap-2 rounded-xl border border-terracotta/25 text-sm font-bold text-terracotta hover:bg-sand" onClick={onClose}>A few more bites? <span aria-hidden="true">→</span></button>
          <div className="sticky bottom-0 mt-auto bg-cream pt-4 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
            <div className="flex items-center justify-between text-lg">
              <span className="font-semibold">Food subtotal</span>
              <b>{money(subtotal(lines))}</b>
            </div>
            <p className="mt-2 text-xs text-muted">Taxes and delivery fees excluded.</p>
            <button type="button" className="mt-5 min-h-12 w-full rounded-xl bg-[#c44f2c] px-5 text-sm font-extrabold text-white transition hover:bg-espresso" onClick={onCheckout}>
              Continue to checkout
            </button>
          </div>
        </>
      ) : (
        <div className="flex min-h-[calc(100vh-8rem)] flex-col text-center">
          <div className="flex flex-1 flex-col items-center justify-center">
            <span className="grid h-16 w-16 place-items-center rounded-full bg-[#fff3f6]">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7" aria-hidden="true">
                <path d="M3 4h2l2.2 10.1a2 2 0 0 0 2 1.6h8.4a2 2 0 0 0 2-1.6L21 8H6" />
                <circle cx="10" cy="20" r="1" />
                <circle cx="18" cy="20" r="1" />
              </svg>
            </span>
            <h3 className="mt-3 max-w-[240px] text-2xl font-extrabold leading-tight">Your cart is empty</h3>
            <p className="mt-1 text-sm text-muted">Add something delicious to get started.</p>
          </div>
          <button type="button" className="min-h-12 w-full rounded-xl bg-[#c44f2c] px-5 text-sm font-extrabold text-white transition hover:bg-espresso" onClick={onClose}>
            Browse menu
          </button>
        </div>
      )}
    </div>
  );
}

export function Account({ initialTab = "login" }) {
  const [tab, setTab] = useState(initialTab);
  const [loginMethod, setLoginMethod] = useState("phone");
  const [message, setMessage] = useState("");

  function submit(event) {
    event.preventDefault();
    setMessage("Demo only — account login and registration are not connected yet.");
  }

  const tabClass = (name) =>
    `min-h-12 border-b-2 px-3 text-sm font-bold transition ${
      tab === name
        ? "border-espresso text-espresso"
        : "border-transparent text-muted hover:text-espresso"
    }`;

  return (
    <div className="flex min-h-full flex-col">
      <div className="flex border-b border-black/10">
        <button type="button" className={tabClass("login")} aria-pressed={tab === "login"} onClick={() => { setTab("login"); setMessage(""); }}>
          Login
        </button>
        <button type="button" className={tabClass("registration")} aria-pressed={tab === "registration"} onClick={() => { setTab("registration"); setMessage(""); }}>
          Registration
        </button>
      </div>

      <form className="mt-6 flex min-h-[calc(100vh-13rem)] flex-1 flex-col" onSubmit={submit}>
        {tab === "registration" && (
          <label className="mb-5 block text-sm font-bold">
            Your name *
            <input className="input" type="text" name="name" autoComplete="name" placeholder="Full name" required />
          </label>
        )}

        {tab === "login" && (
          <div className="mb-5 flex gap-5">
            <button type="button" className={`min-h-10 text-sm font-semibold ${loginMethod === "phone" ? "text-terracotta" : "text-muted"}`} onClick={() => { setLoginMethod("phone"); setMessage(""); }}>
              Phone number
            </button>
            <button type="button" className={`min-h-10 text-sm font-semibold ${loginMethod === "email" ? "text-terracotta" : "text-muted"}`} onClick={() => { setLoginMethod("email"); setMessage(""); }}>
              Email
            </button>
          </div>
        )}

        {(tab === "registration" || loginMethod === "phone") && (
          <label className="mb-5 block text-sm font-bold">
            {tab === "registration" ? "Enter your phone number *" : "Phone number *"}
            <div className="mt-1.5 flex overflow-hidden rounded-full border border-espresso/10 bg-[#fff3f6] focus-within:border-olive">
              <span className="flex shrink-0 items-center px-4 text-sm font-bold">🇳🇬 +234</span>
              <input
                className="min-w-0 flex-1 bg-transparent px-3 py-3 text-sm outline-none"
                type="tel"
                name="phone"
                autoComplete="tel-national"
                placeholder="Phone number"
                required
              />
            </div>
          </label>
        )}

        {tab === "registration" && (
          <p className="-mt-2 mb-5 text-xs text-muted">We would send a verification code to WhatsApp when account services are connected.</p>
        )}

        {(tab === "registration" || loginMethod === "email") && (
          <label className="mb-5 block text-sm font-bold">
            {tab === "registration" ? "Enter your email *" : "Email address *"}
            <input className="input" type="email" name="email" autoComplete="email" placeholder="Your email" required />
          </label>
        )}

        {tab === "registration" && (
          <p className="-mt-2 mb-5 text-xs text-muted">Your name, phone number and email are required.</p>
        )}

        {message && (
          <p className="mb-4 rounded-xl bg-[#fff4e8] p-3 text-sm font-semibold text-brown" role="status">
            {message}
          </p>
        )}
        <p className="mb-5 text-xs text-muted">Demo form only. Don’t enter real account credentials.</p>
        <button type="submit" className="mt-auto min-h-12 w-full rounded-xl bg-[#c44f2c] px-5 text-sm font-extrabold text-white transition hover:bg-espresso">
          {tab === "registration" ? "Create Account" : "Login"}
        </button>
      </form>
    </div>
  );
}

export function MobileMenu({
  categories,
  location,
  onLocationChange,
  onAccount,
  onSelectCategory,
  onClose,
}) {
  const [productsOpen, setProductsOpen] = useState(false);
  const [editingLocation, setEditingLocation] = useState(false);
  const [locationDraft, setLocationDraft] = useState(location);

  useEffect(() => setLocationDraft(location), [location]);

  function saveLocation(event) {
    event.preventDefault();
    const nextLocation = locationDraft.trim();
    if (!nextLocation) return;
    onLocationChange(nextLocation);
    setEditingLocation(false);
  }

  return (
    <div className="flex min-h-full flex-col">
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          className="min-h-11 rounded-lg bg-[#c44f2c] px-3 text-xs font-extrabold text-white"
          onClick={() => onAccount("login")}
        >
          Sign in
        </button>
        <button
          type="button"
          className="min-h-11 rounded-lg border border-black/10 px-3 text-xs font-extrabold"
          onClick={() => onAccount("registration")}
        >
          Create account
        </button>
      </div>

      <div className="mt-4">
        {editingLocation ? (
          <form onSubmit={saveLocation} className="rounded-xl bg-[#fff3f6] p-3">
            <label htmlFor="mobile-delivery-location" className="text-xs font-bold">
              Delivery zone
            </label>
            <div className="mt-2 flex gap-2">
              <input
                id="mobile-delivery-location"
                autoFocus
                className="min-w-0 flex-1 rounded-lg border border-black/10 bg-white px-3 py-2 text-sm outline-none focus:border-olive"
                value={locationDraft}
                onChange={(event) => setLocationDraft(event.target.value)}
                placeholder="Enter area or address"
                required
              />
              <button type="submit" className="min-h-10 rounded-lg bg-olive px-3 text-xs font-bold text-white">
                Save
              </button>
            </div>
          </form>
        ) : (
          <button
            type="button"
            className="flex min-h-11 w-full items-center justify-between rounded-xl bg-[#fff3f6] px-3 text-left text-xs"
            onClick={() => setEditingLocation(true)}
          >
            <span className="flex min-w-0 items-center gap-2">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4 shrink-0" aria-hidden="true">
                <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
              <span className="truncate"><b className="mr-2">Select zone</b>{location}</span>
            </span>
            <span aria-hidden="true">⌄</span>
          </button>
        )}
      </div>

      <div className="mt-4 border-b border-black/15 pb-2">
        <button
          type="button"
          className="flex min-h-11 w-full items-center justify-between text-left text-sm font-bold"
          aria-expanded={productsOpen}
          onClick={() => setProductsOpen((open) => !open)}
        >
          Products
          <span className={`grid h-7 w-7 place-items-center rounded-full bg-[#fff3f6] transition-transform ${productsOpen ? "rotate-180" : ""}`} aria-hidden="true">
            ⌄
          </span>
        </button>
        {productsOpen && (
          <nav aria-label="Product categories" className="mt-1 flex flex-col">
            {categories.map((option) => (
              <button
                key={option.key}
                type="button"
                className="min-h-10 px-2 text-left text-sm text-brown transition hover:text-espresso"
                onClick={() => onSelectCategory(option.key)}
              >
                {option.key === "All" ? "All products" : option.label}
              </button>
            ))}
          </nav>
        )}
      </div>

      <nav aria-label="Information" className="mt-3 flex flex-col items-start">
        {["Contact Us", "FAQs", "Delivery Policy", "Refunds & Cancellations", "About Us"].map((label) => (
          <a
            key={label}
            className="flex min-h-8 items-center text-xs font-semibold transition hover:text-terracotta"
            href="#site-footer"
            onClick={onClose}
          >
            {label}
          </a>
        ))}
      </nav>

      <div className="mt-auto border-t border-black/15 pt-5">
        <p className="mb-3 text-xs font-bold">Download our app for the best experience</p>
        <div className="flex gap-2 text-[10px]">
          <a href="#" className="rounded-md border border-black/20 px-2 py-1 font-bold"> App Store</a>
          <a href="#" className="rounded-md border border-black/20 px-2 py-1 font-bold">▶ Google Play</a>
        </div>
      </div>
    </div>
  );
}

export function Checkout({ lines, onOrder }) {
  const [method, setMethod] = useState("Dine-in");
  const table = new URLSearchParams(location.search).get("table") || "";
  return (
    <>
      <div className="grid grid-cols-3 gap-2">
        {["Dine-in", "Pickup", "Delivery"].map((m) => (
          <button
            key={m}
            className={`min-h-11 rounded-xl border text-sm font-semibold transition ${m === method ? "border-olive bg-[#ffe4ec] text-olive" : "border-espresso/15 hover:bg-sand"}`}
            aria-pressed={m === method}
            onClick={() => setMethod(m)}
          >
            {m}
          </button>
        ))}
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onOrder(method);
        }}
      >
        <label className="mt-5 block">
          <span className="block text-sm font-bold">Name</span>
          <input className="input" required autoComplete="name" />
        </label>
        {method === "Dine-in" ? (
          <label className="mt-4 block">
            <span className="block text-sm font-bold">Table number</span>
            <input className="input" key="table" required defaultValue={table} />
          </label>
        ) : (
          <label className="mt-4 block">
            <span className="block text-sm font-bold">Phone number</span>
            <input className="input" key="phone" required autoComplete="tel" type="tel" />
          </label>
        )}
        {method === "Pickup" && (
          <label className="mt-4 block">
            <span className="block text-sm font-bold">Collection time</span>
            <input className="input" required type="time" />
          </label>
        )}
        {method === "Delivery" && (
          <label className="mt-4 block">
            <span className="block text-sm font-bold">Delivery address</span>
            <textarea className="input" required autoComplete="street-address" />
          </label>
        )}
        <h3 className="mt-6 text-lg font-extrabold">Order summary</h3>
        <Summary lines={lines} />
        <div className="mt-4 flex items-center justify-between border-t border-black/10 pt-4">
          <span className="font-semibold">Food subtotal</span>
          <b>{money(subtotal(lines))}</b>
        </div>
        <p className="mt-2 text-xs leading-relaxed text-muted">
          Simulated checkout. VAT, Lagos Consumption Tax and delivery charges
          are excluded. No payment is taken or order sent.
        </p>
        <button className="btn mt-5 w-full">Place demo order</button>
      </form>
    </>
  );
}

export function Receipt({ order, onClose }) {
  const [stage, setStage] = useState(0);
  useEffect(() => {
    const preparing = setTimeout(() => setStage(1), 5000),
      ready = setTimeout(() => setStage(2), 12000);
    return () => {
      clearTimeout(preparing);
      clearTimeout(ready);
    };
  }, []);
  return (
    <div className="text-center">
      <p className="mt-4 text-sm text-muted">
        {order.method} · Order reference {order.ref}
      </p>
      <div className="my-6 rounded-xl bg-[#fff3f6] p-4 text-left">
        <Summary lines={order.lines} />
        <strong className="mt-3 block">Food subtotal · {money(subtotal(order.lines))}</strong>
      </div>
      <div className="space-y-3 text-left" aria-live="polite">
        {["Order received", "Preparing", "Ready"].map((name, i) => (
          <div className={`rounded-xl border p-3 text-sm font-semibold ${i <= stage ? "border-olive bg-[#ffe4ec] text-olive" : "border-espresso/10 text-muted"}`} key={name}>
            {i <= stage ? "✓" : "○"} {name}
          </div>
        ))}
      </div>
      <p className="mt-4 text-xs text-muted">Simulated order only.</p>
      <button className="mt-6 min-h-12 w-full rounded-xl bg-[#c44f2c] px-5 text-sm font-extrabold text-white" onClick={onClose}>
        Continue shopping
      </button>
    </div>
  );
}
