"use client";

import { useState } from "react";

type Deal = {
  title: string;
  store: string;
  price: string;
  was: string;
  url: string;
  image?: string;
};

const demoDeals: Deal[] = [
  { title: "TV 55" 4K QLED", store: "Best Buy", price: "$499", was: "$799", url: "#", image: "" },
  { title: "Outil sans fil 20V", store: "Home Depot", price: "$89", was: "$169", url: "#", image: "" },
  { title: "Lego Starship", store: "Walmart", price: "$39", was: "$69", url: "#", image: "" },
  { title: "Mixeur haute performance", store: "Canadian Tire", price: "$99", was: "$179", url: "#", image: "" },
];

export default function HomePage() {
  const [query, setQuery] = useState("");
  const [storeFilter, setStoreFilter] = useState<string>("all");

  const filtered = demoDeals.filter(d =>
    (storeFilter === "all" || d.store === storeFilter) &&
    (query.trim() === "" || d.title.toLowerCase().includes(query.toLowerCase()))
  );

  return (
    <div className="space-y-8">
      <section className="text-center space-y-4">
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight">Dénicheur de liquidations</h1>
        <p className="text-neutral-400 max-w-2xl mx-auto">
          Trouve rapidement les meilleures offres (Canada & USA). Intègre ensuite tes scrapers/iframes ici.
        </p>

        <div className="flex flex-col md:flex-row gap-3 items-center justify-center">
          <input
            className="input md:w-[420px]"
            placeholder="Ex.: meilleure TV 65 pouces, LEGO, perceuse…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <select className="input md:w-56" value={storeFilter} onChange={(e) => setStoreFilter(e.target.value)}>
            <option value="all">Tous les détaillants</option>
            <option value="Walmart">Walmart</option>
            <option value="Best Buy">Best Buy</option>
            <option value="Home Depot">Home Depot</option>
            <option value="Canadian Tire">Canadian Tire</option>
          </select>
          <button className="btn">Rechercher</button>
        </div>
      </section>

      <section className="grid-cards">
        {filtered.map((d, idx) => (
          <article key={idx} className="card">
            <div className="h-36 w-full rounded-xl border border-neutral-800 bg-neutral-900 mb-3 flex items-center justify-center">
              <span className="text-sm text-neutral-500">Image</span>
            </div>
            <div className="text-sm text-neutral-400">{d.store}</div>
            <h3 className="text-lg font-semibold">{d.title}</h3>
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold">{d.price}</span>
              <span className="line-through text-neutral-500">{d.was}</span>
            </div>
            <div className="mt-3 flex gap-2">
              <a className="btn" href={d.url}>Voir le deal</a>
              <button className="btn">Ajouter à ma liste</button>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
