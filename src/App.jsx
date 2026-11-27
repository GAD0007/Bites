import React, { useEffect, useState } from "react";
import { Header, Hero, SiteFooter } from "./Layout";
import { Modal, Details, Bag, Account, MobileMenu, Checkout, Receipt, subtotal } from "./Order";
import { items, photos, sides, money } from "./menu";
import "./style.css";

const storageKey = "bites-v1";
const exploreCategories = [
  { key: "All", label: "All", image: "ZnpPE4yCcXsfCZlTqHmlSAxDEh5tcjfIp13LOdqC.webp" },
  { key: "Popular", label: "Popular", image: "3NehhjFHcYZhe7lV0kJd0JBZTq8sIb1fPJciun1L.webp", ids: [1, 4, 6] },
  { key: "New", label: "New", image: "V4yYfywJ6baYPiMofbDXwZHJD63jCmUa8mjLtk52.webp", ids: [2, 5, 8] },
  { key: "Sandwiches", label: "Sandwiches", image: "e8SFfxHlTJv8PFeQkUHbNVMVjT5VYgPVHfvG4GBM-large.webp" },
  { key: "Inspired by FORNO", label: "Pizza", image: "bB0LMGyIRyrPg65snIPDEO0BRatYO5xEWU0FWShr-large.webp" },
  { key: "Green Bowls", label: "Healthy Bowls", image: "hvlsway87ihkDXklfgYbaflx9S1bADIrVGArZOjx-large.webp" },
  { key: "Breakfast", label: "Breakfast", image: "coOlwCm87pcfNC73mt19VGAAgO0ozFCqPcQeuWKY-large.webp" },
  { key: "Sweet Treats", label: "Sweet Treats", image: "EPNRorITx1Vgcq5Bui9C40MExTUCuKs9t9ccN2xM-large.webp" },
  { key: "Vegetarian", label: "Vegetarian", image: "aaJXne0fpsQtuRvS4CJwf0tUYz0pB11Qc7E6gu7x-large.webp", ids: [6, 8] },
  { key: "Spicy", label: "Spicy Picks", image: "eVLyG6t9SqHHifRiiBwc7eSAdk3xAB7TKL1BTIft-large.webp", ids: [2, 4, 5] },
];

function CategorySelector({ category, onSelect }) {
  return (
    <div className="flex gap-4 overflow-x-auto pb-3 pt-2 [scrollbar-width:none] md:gap-6" aria-label="Filter menu by category">
      {exploreCategories.map((option) => (
        <button
          key={option.key}
          className="group flex w-[72px] shrink-0 flex-col items-center gap-2 text-center text-xs font-bold md:w-[92px] md:text-sm"
          aria-pressed={category === option.key}
          onClick={() => onSelect(option.key)}
        >
          <span className={`grid h-[64px] w-[64px] place-items-center overflow-hidden rounded-full bg-[#ffe4ec] p-1.5 transition md:h-[88px] md:w-[88px] ${category === option.key ? "ring-2 ring-terracotta" : "group-hover:ring-2 group-hover:ring-terracotta/40"}`}>
            {["Inspired by FORNO", "Breakfast", "Sweet Treats", "Vegetarian", "Spicy"].includes(option.key) ? <span aria-hidden="true" className="text-3xl">{{"Inspired by FORNO":"🍕", Breakfast:"🥞", "Sweet Treats":"🍰", Vegetarian:"🥬", Spicy:"🌶️"}[option.key]}</span> : <img className="h-full w-full rounded-full object-cover" src={`/images/${option.image}`} alt="" loading="lazy" />}
          </span>
          <span className="leading-tight">{option.label}</span>
        </button>
      ))}
    </div>
  );
}

function readBag() {
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey) ?? localStorage.getItem("panu-v4") ?? "[]");
    return Array.isArray(stored)
      ? stored.filter(
          (line) =>
            line &&
            items[line.i] &&
            Number.isInteger(line.qty) &&
            line.qty > 0 &&
            Array.isArray(line.extra) &&
            line.extra.every((i) => sides[i]) &&
            typeof line.key === "string" &&
            typeof line.note === "string" &&
            typeof line.bread === "string",
        )
      : [];
  } catch {
    return [];
  }
}

function readDeliveryLocation() {
  try {
    return localStorage.getItem("bites-delivery-location") ?? localStorage.getItem("panu-delivery-location") ?? "Lekki, Lagos";
  } catch {
    return "Lekki, Lagos";
  }
}

function productIndexFromPath(pathname) {
  const match = pathname.match(/^\/product\/(\d+)\/?$/);
  if (!match) return null;
  const index = items.findIndex((item) => item.id === Number(match[1]));
  return index < 0 ? null : index;
}

function ProductCard({ item, index, onSelect }) {
  return (
    <article className="group flex min-w-0 flex-col">
      <button
        className="relative block aspect-square w-full overflow-hidden rounded-xl bg-[#ffe4ec]"
        onClick={() => onSelect(index)}
        aria-label={"View " + item.name}
      >
        {index === 1 && <span className="absolute left-2 top-2 z-10 rounded-full bg-[#ffe4ec] px-3 py-1 text-xs font-bold text-[#a83e20]">NEW</span>}
        {index === 3 && <span className="absolute left-2 top-2 z-10 rounded-full bg-[#b72c61] px-3 py-1 text-xs font-bold text-white">-15%</span>}
        <img
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          src={"/images/" + photos[index]}
          alt={item.name}
          loading="lazy"
        />
      </button>
      <div className="flex flex-1 flex-col pt-2.5">
        <button
          className="min-h-[3em] text-left text-sm font-bold leading-snug md:text-base"
          onClick={() => onSelect(index)}
        >
          {item.name}
        </button>
        <div className="mt-auto flex items-center justify-between gap-1 pt-2"><span className="text-sm font-extrabold md:text-base">{money(item.price)}</span><button
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-terracotta text-white transition hover:brightness-90 active:scale-95"
          aria-label={"Customise " + item.name}
          onClick={() => onSelect(index)}
        >
          <span className="text-2xl font-light leading-none">+</span>
        </button></div>
      </div>
    </article>
  );
}

export default function App() {
  const [category, setCategory] = useState("All"),
    [search, setSearch] = useState(""),
    [searchOpen, setSearchOpen] = useState(false);
  const [deliveryLocation, setDeliveryLocation] = useState(readDeliveryLocation);
  const [accountTab, setAccountTab] = useState("login");
  const [fullMenu, setFullMenu] = useState(
    () => window.location.pathname.replace(/\/+$/, "") === "/menu",
  );
  const [selectedProductIndex, setSelectedProductIndex] = useState(
    () => productIndexFromPath(window.location.pathname),
  );
  const [productReturnToMenu, setProductReturnToMenu] = useState(false);
  const [lines, setLines] = useState(readBag),
    [panel, setPanel] = useState(null),
    [order, setOrder] = useState(null);
  useEffect(() => {
    const syncPage = () => {
      const pathname = window.location.pathname;
      setFullMenu(window.location.pathname.replace(/\/+$/, "") === "/menu");
      setSelectedProductIndex(productIndexFromPath(pathname));
    };
    window.addEventListener("popstate", syncPage);
    return () => window.removeEventListener("popstate", syncPage);
  }, []);
  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(lines));
    } catch {
      /* Private browsing may disable storage. */
    }
  }, [lines]);
  const count = lines.reduce((sum, line) => sum + line.qty, 0);
  const selectedCategory = exploreCategories.find((option) => option.key === category);
  const matches = items.filter(
    (item) =>
      (category === "All" ||
        (selectedCategory?.ids
          ? selectedCategory.ids.includes(item.id)
          : category === item.cat)) &&
      (item.name + " " + item.desc)
        .toLowerCase()
        .includes(search.trim().toLowerCase()),
  );
  const activeListTitle =
    category === "All" ? "Find your next bite." : selectedCategory?.label || "Full Menu";
  function showItem(i) {
    if (selectedProductIndex === null) setProductReturnToMenu(fullMenu);
    window.history.pushState(null, "", "/product/" + items[i].id + window.location.search);
    setSelectedProductIndex(i);
    setFullMenu(false);
    window.scrollTo(0, 0);
  }
  function returnFromProduct() {
    const returnToMenu = productReturnToMenu;
    window.history.replaceState(null, "", (returnToMenu ? "/menu" : "/") + window.location.search);
    setSelectedProductIndex(null);
    setFullMenu(returnToMenu);
    window.scrollTo(0, 0);
  }
  function changeDeliveryLocation(nextLocation) {
    setDeliveryLocation(nextLocation);
    try {
      localStorage.setItem("bites-delivery-location", nextLocation);
    } catch {
      /* Storage may be unavailable. */
    }
  }
  function openAccount(tab = "login") {
    setAccountTab(tab);
    setPanel("account");
  }
  function selectMobileCategory(nextCategory) {
    setCategory(nextCategory);
    setSearch("");
    setSearchOpen(false);
    setPanel(null);
    const path = window.location.pathname.replace(/\/+$/, "");
    const openingMenuPage = path.startsWith("/product/");
    if (openingMenuPage) {
      window.history.pushState(null, "", "/menu" + window.location.search);
      setSelectedProductIndex(null);
      setFullMenu(true);
    } else {
      setFullMenu(path === "/menu");
    }
    requestAnimationFrame(() => {
      const target = openingMenuPage || path === "/menu" ? "full-menu" : "dishes";
      document.getElementById(target)?.scrollIntoView({ behavior: "smooth" });
    });
  }
  function add(line) {
    const key = JSON.stringify([line.i, line.bread, line.extra, line.note]);
    setLines((prev) =>
      prev.some((x) => x.key === key)
        ? prev.map((x) => (x.key === key ? { ...x, qty: x.qty + line.qty } : x))
        : [...prev, { ...line, key }],
    );
    setPanel("bag");
  }
  function change(key, qty) {
    setLines((prev) =>
      prev
        .map((x) => (x.key === key ? { ...x, qty } : x))
        .filter((x) => x.qty > 0),
    );
  }
  function submit(method) {
    setOrder({
      ref: "BT-" + crypto.randomUUID().slice(0, 8).toUpperCase(),
      method,
      lines,
    });
    setLines([]);
    setPanel("done");
  }
  function toggleSearch() {
    setSearchOpen(!searchOpen);
    setSearch("");
    setCategory("All");
    if (!searchOpen) {
      requestAnimationFrame(() => {
        const searchId = fullMenu ? "full-menu-search" : "menu";
        document.getElementById(searchId)?.scrollIntoView();
      });
    }
  }
  function openFullMenu() {
    if (!fullMenu) window.history.pushState(null, "", "/menu" + window.location.search);
    setCategory("All");
    setSearch("");
    setSearchOpen(false);
    setFullMenu(true);
    window.scrollTo(0, 0);
  }
  function returnToHome() {
    window.history.replaceState(null, "", "/" + window.location.search);
    setFullMenu(false);
    window.scrollTo(0, 0);
  }
  const close = () => setPanel(null);
  const fullMenuMatches = matches;
  const selectedProduct =
    selectedProductIndex === null ? null : items[selectedProductIndex];
  const relatedProducts = selectedProduct
    ? items
        .filter((item) => item.cat === selectedProduct.cat && item.id !== selectedProduct.id)
        .slice(0, 4)
    : [];
  return (
    <>
      <Header
        count={count}
        onBag={() => setPanel("bag")}
        onAccount={() => openAccount("login")}
        onOpenMenu={() => setPanel("mobile-menu")}
        onSearch={toggleSearch}
        location={deliveryLocation}
        onLocationChange={changeDeliveryLocation}
      />
      <main className="mx-auto w-[calc(100%-2rem)] max-w-[1440px] pb-28 md:pb-6">
        {selectedProductIndex !== null ? (
          <section className="mt-3 md:mt-6 md:px-4">
            <button
              type="button"
              onClick={returnFromProduct}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg px-2 text-sm font-bold transition hover:bg-sand"
            >
              <span aria-hidden="true">←</span> Back to menu
            </button>
            <div className="mt-4">
              <Details key={selectedProductIndex} index={selectedProductIndex} onAdd={add} />
            </div>
            {relatedProducts.length > 0 && (
              <section className="mt-10 border-t border-black/10 pt-8">
                <h2 className="mb-5 text-2xl font-extrabold tracking-tight md:text-3xl">
                  You may also like
                </h2>
                <div className="grid grid-cols-2 gap-x-3 gap-y-6 md:grid-cols-3 md:gap-x-4 lg:grid-cols-4">
                  {relatedProducts.map((item) => (
                    <ProductCard
                      key={item.id}
                      item={item}
                      index={items.indexOf(item)}
                      onSelect={showItem}
                    />
                  ))}
                </div>
              </section>
            )}
          </section>
        ) : fullMenu ? (
          <section className="mt-6 scroll-mt-24 md:mt-8" id="full-menu">
            <div className="mb-4 flex flex-wrap items-start justify-between gap-4">
              <div>
                <h1 className="text-2xl font-extrabold tracking-tight md:text-4xl">{category === "All" ? "Full Menu" : activeListTitle}</h1>
                <p className="mt-1 font-semibold text-muted">{fullMenuMatches.length} {fullMenuMatches.length === 1 ? "item" : "items"}</p>
              </div>
              <button onClick={returnToHome} className="inline-flex items-center gap-2 rounded-lg bg-[#c44f2c] px-4 py-2.5 text-sm font-bold text-white">← Back to home</button>
            </div>
            <div className="mb-5">
              <p className="font-bold">Browse by category</p>
              <CategorySelector category={category} onSelect={setCategory} />
            </div>
            {searchOpen && (
              <input
                id="full-menu-search"
                className="input mb-5 max-w-md rounded-full px-5"
                autoFocus
                aria-label="Search dishes or ingredients"
                type="search"
                placeholder="Search dishes or ingredients"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            )}
            <div className="grid grid-cols-2 gap-x-3 gap-y-6 md:grid-cols-3 md:gap-x-4 lg:grid-cols-4">
              {fullMenuMatches.map((item) => (
                <ProductCard key={item.id} item={item} index={items.indexOf(item)} onSelect={showItem} />
              ))}
            </div>
            {!fullMenuMatches.length && <p className="py-6 text-muted">No dishes found.</p>}
          </section>
        ) : (
          <>
        <Hero />
        <section className="mt-6 scroll-mt-24 md:mt-8" id="menu">
          <div className="mb-5 flex items-center justify-between gap-4">
            <h2 className="text-2xl font-extrabold tracking-tight md:text-4xl">What are you craving?</h2>

          </div>
          {searchOpen && (
            <input
              className="input mb-3 max-w-md rounded-full px-5"
              autoFocus
              aria-label="Search dishes or ingredients"
              type="search"
              placeholder="Search dishes or ingredients"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          )}
          <CategorySelector category={category} onSelect={setCategory} />
          {category === "Breakfast" && (
            <p className="mb-3 text-sm text-muted">
              Breakfast · 8 AM – 12 noon daily
            </p>
          )}
        </section>

        <section className="mt-4 scroll-mt-24 md:mt-6" id="dishes">
          <div className="mb-4 flex items-start justify-between gap-4">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight md:text-4xl">{activeListTitle}</h2>
              <p className="mt-1 font-semibold text-muted">{matches.length} {matches.length === 1 ? "item" : "items"}</p>
            </div>
            <button onClick={openFullMenu} className="inline-flex items-center gap-2 rounded-lg bg-[#c44f2c] px-4 py-2.5 text-sm font-bold text-white">Full menu <span className="text-xl">→</span></button>
          </div>
          <div className="grid grid-cols-2 gap-x-3 gap-y-6 md:grid-cols-3 md:gap-x-4 lg:grid-cols-4">
            {matches.map((item) => (
              <ProductCard key={item.id} item={item} index={items.indexOf(item)} onSelect={showItem} />
            ))}
          </div>
          {!matches.length && <p className="py-6 text-muted">No dishes found.</p>}

        </section>
          </>
        )}
        <SiteFooter />
      </main>
      {count > 0 && selectedProductIndex === null && !panel && (
        <button
          id="bar"
          className="btn fixed inset-x-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-10 justify-between px-6 shadow-md shadow-espresso/10 md:hidden"
          onClick={() => setPanel("bag")}
        >
          <span>
            {count} {count === 1 ? "item" : "items"} · {money(subtotal(lines))}
          </span>
          <span>View Bag</span>
        </button>
      )}
      {panel && (
        <Modal
          key={panel}
          title={{
            bag: "Your order",
            account: "Your account",
            "mobile-menu": "Menu",
            checkout: "Checkout",
            done: "Thank you",
          }[panel]}
          onClose={close}
        >
          {panel === "bag" && (
            <Bag
              lines={lines}
              onChange={change}
              onCheckout={() => setPanel("checkout")}
              onClose={() => { setPanel(null); setSelectedProductIndex(null); setFullMenu(true); setCategory("All"); setSearch(""); setSearchOpen(false); window.history.pushState(null, "", "/menu" + window.location.search); window.scrollTo(0, 0); }}
            />
          )}
          {panel === "account" && <Account initialTab={accountTab} />}
          {panel === "mobile-menu" && (
            <MobileMenu
              categories={exploreCategories}
              location={deliveryLocation}
              onLocationChange={changeDeliveryLocation}
              onAccount={openAccount}
              onSelectCategory={selectMobileCategory}
              onClose={close}
            />
          )}
          {panel === "checkout" && <Checkout lines={lines} onOrder={submit} />}
          {panel === "done" && <Receipt order={order} onClose={close} />}
        </Modal>
      )}
    </>
  );
}
