import React, { useEffect, useState } from "react";

const iconBtn = "relative grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#fff3f6] transition hover:bg-sand";
const svgProps = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round", className: "h-[22px] w-[22px]" };

export function Header({ count, onSearch, onBag, onAccount, onOpenMenu, location, onLocationChange }) {
  const [locationDraft, setLocationDraft] = useState(location);
  const [editingLocation, setEditingLocation] = useState(false);
  useEffect(() => setLocationDraft(location), [location]);

  function saveLocation(event) {
    event.preventDefault();
    const nextLocation = locationDraft.trim();
    if (!nextLocation) return;
    onLocationChange(nextLocation);
    setEditingLocation(false);
  }

  return (
    <header className="sticky top-0 z-30 border-b border-terracotta/10 bg-cream">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center gap-2 px-4 md:gap-7">
        <button aria-label="Open menu" onClick={onOpenMenu} className="grid h-11 w-8 shrink-0 place-items-center md:w-5"><svg {...svgProps}><path d="M4 7h16M4 12h16M4 17h16" /></svg></button>
        <a className="shrink-0" href="#"><img alt="Bites" className="h-auto w-[92px] mix-blend-multiply md:w-[105px]" src="/images/bites-logo.svg" /></a>
        <div className="relative hidden shrink-0 sm:block">
          <button onClick={() => setEditingLocation((open) => !open)} className="inline-flex h-11 items-center gap-1 whitespace-nowrap text-xs sm:text-sm font-bold" aria-expanded={editingLocation}>
            <svg {...svgProps} className="h-5 w-5 shrink-0"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></svg>
            <span className="max-w-[72px] truncate sm:max-w-[160px]">{location || "Select zone"}</span>
            <svg {...svgProps} className="h-4 w-4 shrink-0"><path d="m6 9 6 6 6-6" /></svg>
          </button>
          {editingLocation && (
            <form onSubmit={saveLocation} className="fixed left-4 right-4 top-20 z-50 rounded-2xl border border-black/10 bg-white p-4 shadow-2xl sm:absolute sm:left-0 sm:right-auto sm:top-12 sm:w-[320px]">
              <label className="mb-2 block text-xs font-bold uppercase tracking-wide text-brown" htmlFor="delivery-location">Delivery location</label>
              <div className="flex gap-2">
                <input id="delivery-location" autoFocus value={locationDraft} onChange={(event) => setLocationDraft(event.target.value)} placeholder="Enter area or address" className="min-w-0 flex-1 rounded-xl border border-black/15 px-3 py-2 text-sm outline-none focus:border-olive" />
                <button type="submit" className="rounded-xl bg-olive px-4 text-sm font-bold text-white">Save</button>
              </div>
              <p className="mt-2 text-xs text-muted">Enter the area where you want your order delivered.</p>
            </form>
          )}
        </div>
        <button onClick={onSearch} className="ml-auto hidden h-12 flex-1 items-center gap-3 rounded-full bg-[#fff3f6] px-5 text-left text-sm font-semibold text-[#7a6a5c] md:flex md:max-w-[650px]"><svg {...svgProps}><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 5 5" /></svg>Search Bites</button>
        <div className="ml-auto flex gap-2 md:ml-0">
          <button aria-label="Search" className={`${iconBtn} md:hidden`} onClick={onSearch}><svg {...svgProps}><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 5 5" /></svg></button>
          <button aria-label="Bag" className={iconBtn} onClick={onBag}><svg {...svgProps}><path d="M5 8h14l1 13H4L5 8Z" /><path d="M9 9V6a3 3 0 0 1 6 0v3" /></svg>{count > 0 && <b className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-terracotta px-1 text-xs text-white">{count}</b>}</button>
          <button aria-label="Account" className={`${iconBtn} hidden sm:grid`} onClick={onAccount}><svg {...svgProps}><circle cx="12" cy="8" r="3" /><path d="M5 21a7 7 0 0 1 14 0Z" /></svg></button>
        </div>
      </div>
      <button type="button" onClick={onOpenMenu} className="flex min-h-9 w-full items-center gap-2 border-t border-terracotta/10 px-4 text-xs font-semibold sm:hidden"><span aria-hidden="true">⌖</span> {location || "Select delivery zone"} <span aria-hidden="true">⌄</span></button>
    </header>
  );
}

const heroSlides = [
  { image: "images/hero-burger-v2.png", alt: "Smashed burger with fries and dipping sauce", title: ["Big flavour.", "No shortcuts."], copy: "Stacked, saucy and made for serious cravings.", action: "Explore the Menu" },
  { image: "images/hero-bowl-v2.png", alt: "Colourful grilled chicken and avocado bowl", title: ["Fresh food.", "Full energy."], copy: "Colourful bowls made with all the good stuff.", action: "Discover Fresh Bowls" },
  { image: "images/hero-pizza-v2.png", alt: "Blistered hot honey chicken pizza", title: ["Hot honey.", "Happier bites."], copy: "Bold, blistered and impossible not to share.", action: "See the Pizzas" },
  { image: "images/hero-breakfast-v2.png", alt: "Pancakes, waffles, berries and cinnamon roll breakfast", title: ["Slow mornings.", "Sweet starts."], copy: "Brunch favourites for every kind of morning.", action: "Explore Breakfast" },
];

export function Hero() {
  const [active, setActive] = useState(0);
  const goTo = (index) => setActive((index + heroSlides.length) % heroSlides.length);

  useEffect(() => {
    const timer = window.setInterval(() => setActive((current) => (current + 1) % heroSlides.length), 5000);
    return () => window.clearInterval(timer);
  }, []);

  const slide = heroSlides[active];
  return (
    <section className="relative mt-4 min-h-[240px] overflow-hidden rounded-2xl bg-espresso text-white md:min-h-[420px]" aria-roledescription="carousel" aria-label="Bites menu highlights">
      <img key={slide.image} className="hero-slide-image absolute inset-0 h-full w-full object-cover" src={"/" + slide.image} alt={slide.alt} loading="eager" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
      <div key={active} className="relative z-10 flex min-h-[240px] max-w-[960px] animate-sheet flex-col items-start justify-center px-5 py-8 md:min-h-[420px] md:px-[76px]">
        <div className="mb-3 hidden md:inline-flex items-center gap-3 md:gap-4" aria-label="Bites">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white md:h-14 md:w-14">
            <svg aria-hidden="true" viewBox="0 0 60 60" className="h-full w-full">
              <path d="M22 14v12m6-12v12m6-12v12m-12 0h12v5a6 6 0 0 1-6 6v9" fill="none" stroke="#c44f2c" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" />
            </svg>
          </span>
          <span className="text-4xl font-extrabold leading-none tracking-[-0.06em] text-white md:text-5xl">bites</span>
        </div>
        <h1 className="text-[clamp(1.9rem,5.2vw,4.5rem)] font-extrabold leading-[0.94] tracking-[-0.06em]">{slide.title.map((line) => <span className="block" key={line}>{line}</span>)}</h1>
        <p className="mt-3 max-w-md text-sm font-semibold leading-snug text-white/90 md:text-2xl">{slide.copy}</p>
        <a className="mt-4 inline-flex min-h-12 items-center rounded-lg bg-white px-6 text-sm font-extrabold text-espresso transition hover:bg-cream" href="#menu">{slide.action}</a>
      </div>
      <button type="button" onClick={() => goTo(active - 1)} aria-label="Previous slide" className="absolute left-4 top-1/2 hidden md:grid z-20 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/75 text-2xl text-black transition hover:bg-white">←</button>
      <button type="button" onClick={() => goTo(active + 1)} aria-label="Next slide" className="absolute right-4 top-1/2 hidden md:grid z-20 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/75 text-2xl text-black transition hover:bg-white">→</button>
      <div className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 gap-2">{heroSlides.map((item, index) => <button key={item.image} type="button" onClick={() => goTo(index)} aria-label={`Go to slide ${index + 1}`} aria-current={index === active ? "true" : undefined} className={`h-3 w-3 rounded-full transition ${index === active ? "scale-110 bg-white" : "bg-white/50 hover:bg-white/80"}`} />)}</div>
    </section>
  );
}

export function Community() {
  return (
    <>
      <section className="mt-12 grid overflow-hidden rounded-3xl bg-sand md:grid-cols-2 md:items-center" id="space">
        <img className="h-52 w-full object-cover md:h-full md:max-h-[380px]" src="/images/space.webp" alt="The interior of Bites cafe in Lekki" />
        <div className="flex flex-col items-start gap-4 p-6 md:p-14"><h2 className="font-serif text-4xl font-semibold leading-tight md:text-5xl">More than what’s<br /><i className="font-medium text-terracotta">on the menu.</i></h2><p className="text-brown">A space for good food, good people and unexpectedly good conversations.</p><a className="btn" href="https://www.instagram.com/" rel="noopener" target="_blank">Explore our community</a></div>
      </section>
      <footer className="mb-6 mt-6 flex flex-wrap items-center justify-center gap-6 rounded-3xl bg-espresso px-6 py-8 text-center text-sm text-cream/80"><img alt="Bites" className="h-8 w-auto brightness-0 invert" src="/images/bites-logo.svg" /><span>9 Otunba Adedoyin Ogungbe Crescent, Lekki Phase 1, Lagos</span><a href="tel:+2347074593765">0707 459 3765</a><a href="https://www.instagram.com/">@bites</a><span>Experience by Fortrano Technology</span></footer>
    </>
  );
}

export function SiteFooter() {
  const primaryLinks = ["Contact Us", "Privacy Policy", "Cookies Policy", "FAQs", "Terms & Conditions"];
  const secondaryLinks = ["Delivery Policy", "Payment Policy", "Refunds & Cancellations", "About Us"];
  return (
    <footer id="site-footer" className="mt-8 w-full rounded-2xl bg-[#ffe4ec] text-[#5c4230]">
      <div className="mx-auto grid max-w-[1240px] gap-12 px-6 py-14 md:grid-cols-[1.4fr_0.7fr_0.8fr] md:px-4 md:py-16">
        <div>
          <img alt="Bites" className="h-auto w-[120px] opacity-60 mix-blend-multiply" src="/images/bites-logo.svg" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed">Order good food for delivery or collection from our kitchen in Lekki, Lagos.</p>
          <div className="mt-8 flex flex-wrap gap-2">
            <a href="#" className="rounded-md border border-[#7d8492] px-3 py-2 text-xs font-bold"> Download on the<br /><span className="text-sm">App Store</span></a>
            <a href="#" className="rounded-md border border-[#7d8492] px-3 py-2 text-xs font-bold">▶ GET IT ON<br /><span className="text-sm">Google Play</span></a>
          </div>
        </div>
        <nav className="flex flex-col gap-5 font-semibold">
          {primaryLinks.map((link) => <a className="transition hover:text-espresso" href="#" key={link}>{link}</a>)}
        </nav>
        <nav className="flex flex-col gap-5 font-semibold">
          {secondaryLinks.map((link) => <a className="transition hover:text-espresso" href="#" key={link}>{link}</a>)}
        </nav>
      </div>
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-6 border-t border-[#b9c0cc] px-6 py-8 text-sm md:px-4">
        <div className="flex gap-5 text-lg"><a href="https://www.instagram.com/" aria-label="Instagram">◎</a><a href="#" aria-label="X">𝕏</a></div>
        <span className="grid h-14 w-14 place-items-center rounded-full border-2 border-[#aeb8c8] text-center text-[10px] font-bold leading-tight">GOOD<br />FOOD</span>
        <span>© 2026 Bites. All rights reserved.</span>
      </div>
    </footer>
  );
}
