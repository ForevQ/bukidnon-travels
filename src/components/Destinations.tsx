import { useMemo, useState } from "react";
import { categories, destinations, moreGems, type Category, type Destination } from "../data/destinations";
import { cn } from "../utils/cn";
import { Reveal } from "./Reveal";
import {
  ArrowRightIcon,
  MapPinIcon,
  SearchIcon,
} from "./icons";

interface DestinationsProps {
  onSelect: (destination: Destination) => void;
}

export function Destinations({ onSelect }: DestinationsProps) {
  const [category, setCategory] = useState<"All" | Category>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return destinations.filter((d) => {
      const matchesCategory = category === "All" || d.category === category;
      const matchesQuery =
        !q ||
        [d.name, d.location, d.tagline, d.category]
          .join(" ")
          .toLowerCase()
          .includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  return (
    <section id="destinations" className="bg-forest-50/60 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-sm font-bold uppercase tracking-[0.25em] text-gold-600">
                Explore Bukidnon
              </p>
              <h2 className="text-balance mt-4 font-display text-4xl font-bold leading-tight text-forest-950 sm:text-5xl">
                Beautiful spots, waiting for you.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-forest-900/65">
                From the country's highest summits to quiet farm roads and jungle pools — pick a
                category, search a town, and find your next Bukidnon story.
              </p>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <label className="relative block w-full lg:w-80">
              <span className="sr-only">Search destinations</span>
              <SearchIcon className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-forest-500" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search a place or town..."
                className="w-full rounded-full border border-forest-900/10 bg-white py-3 pl-12 pr-5 text-sm text-forest-900 outline-none transition-shadow placeholder:text-forest-900/40 focus:border-forest-500 focus:ring-4 focus:ring-forest-500/10"
              />
            </label>
          </Reveal>
        </div>

        <Reveal delay={150}>
          <div className="no-scrollbar mt-10 flex gap-2 overflow-x-auto pb-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={cn(
                  "shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition-all",
                  category === cat
                    ? "bg-forest-800 text-white shadow-md shadow-forest-900/15"
                    : "border border-forest-900/10 bg-white text-forest-900/70 hover:border-forest-500 hover:text-forest-800"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-6 flex items-center justify-between text-sm text-forest-900/55">
          <p>
            Showing <span className="font-semibold text-forest-800">{filtered.length}</span> of{" "}
            {destinations.length} featured spots
          </p>
          {(category !== "All" || query) && (
            <button
              type="button"
              onClick={() => {
                setCategory("All");
                setQuery("");
              }}
              className="font-semibold text-forest-700 underline-offset-4 hover:underline"
            >
              Reset filters
            </button>
          )}
        </div>

        {filtered.length > 0 ? (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((destination, i) => (
              <Reveal key={destination.id} delay={(i % 3) * 80} className="h-full">
                <button
                  type="button"
                  onClick={() => onSelect(destination)}
                  className="group flex h-full w-full flex-col overflow-hidden rounded-[1.75rem] border border-forest-900/5 bg-white text-left shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-forest-900/10"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={destination.image}
                      alt={destination.imageAlt ?? destination.name}
                      className="card-image h-full w-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest-950/50 via-transparent to-transparent" />
                    <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-forest-800 shadow-sm">
                      {destination.category}
                    </span>
                    {destination.elevation && (
                      <span className="absolute bottom-4 right-4 rounded-full bg-forest-950/70 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                        {destination.elevation}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gold-600">
                      <MapPinIcon className="h-3.5 w-3.5" />
                      {destination.location}
                    </p>
                    <h3 className="mt-2 font-display text-xl font-bold leading-snug text-forest-950">
                      {destination.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-forest-900/60">
                      {destination.tagline}
                    </p>
                    <span className="mt-auto flex items-center justify-between border-t border-forest-900/5 pt-5 text-sm font-bold text-forest-800">
                      Discover this spot
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-forest-50 text-forest-700 transition-colors group-hover:bg-forest-800 group-hover:text-white">
                        <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </span>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-[2rem] border border-dashed border-forest-900/15 bg-white py-20 text-center">
            <SearchIcon className="mx-auto h-10 w-10 text-forest-300" />
            <h3 className="mt-4 font-display text-2xl font-semibold text-forest-900">
              No spots found
            </h3>
            <p className="mt-2 text-sm text-forest-900/60">
              Try another keyword or browse all categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory("All");
                setQuery("");
              }}
              className="mt-6 rounded-full bg-forest-800 px-6 py-2.5 text-sm font-semibold text-white"
            >
              Show all destinations
            </button>
          </div>
        )}

        <Reveal>
          <div className="mt-16 rounded-[2rem] border border-forest-900/5 bg-white p-7 shadow-sm lg:p-10">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-gold-600">
                  Keep exploring
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-forest-950 sm:text-3xl">
                  More Bukidnon gems
                </h3>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-forest-900/60">
                The province is full of smaller wonders. Add these to a longer itinerary or ask a
                local guide about the hidden spots near your route.
              </p>
            </div>
            <div className="mt-7 flex flex-wrap gap-2.5">
              {moreGems.map((gem) => (
                <button
                  key={gem.id}
                  type="button"
                  onClick={() => onSelect(gem)}
                  className="group inline-flex items-center gap-2 rounded-full border border-forest-900/10 bg-forest-50/70 px-4 py-2 text-sm text-forest-800 transition-colors hover:border-forest-500 hover:bg-white"
                >
                  <MapPinIcon className="h-3.5 w-3.5 text-gold-600" />
                  <span className="font-semibold">{gem.name}</span>
                  <span className="text-forest-900/45">· {gem.location}</span>
                  <ArrowRightIcon className="h-3.5 w-3.5 text-forest-900/40 transition-transform group-hover:translate-x-0.5 group-hover:text-forest-600" />
                </button>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}