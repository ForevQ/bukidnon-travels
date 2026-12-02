import { useState } from "react";
import { itinerary } from "../data/destinations";
import { cn } from "../utils/cn";
import { Reveal } from "./Reveal";
import {
  BackpackIcon,
  BusIcon,
  CalendarIcon,
  CheckIcon,
  ClockIcon,
} from "./icons";

const practical = [
  {
    icon: BusIcon,
    title: "Getting there",
    items: [
      "Via Cagayan de Oro: fly to Laguindingan (CGY), then take a bus or van from Agora Terminal — about 2 hours to Manolo Fortich, 3 to Malaybalay, and 4 to Valencia.",
      "Via Davao: fly to Davao (DVO), then ride a bus from Ecoland Terminal to Valencia or Malaybalay in roughly 5–6 hours.",
    ],
  },
  {
    icon: CalendarIcon,
    title: "Best time to visit",
    items: [
      "November to May is generally drier and best for hiking, farm tours, and waterfall trips.",
      "Visit from mid-February to March 10 for the Kaamulan Festival in Malaybalay.",
      "Mountain weather changes fast — start hikes early and pack a light rain layer year-round.",
    ],
  },
  {
    icon: BackpackIcon,
    title: "Travel smart",
    items: [
      "Hire accredited local guides and secure permits for Kitanglad and Dulang-Dulang climbs.",
      "Bring a light jacket, broken-in shoes, sun protection, and cash in small bills for rural stops.",
      "Respect ancestral domains and ask permission before photographing people or ceremonies.",
    ],
  },
];

export function PlanTrip() {
  const [activeDay, setActiveDay] = useState(0);
  const active = itinerary[activeDay];

  return (
    <section id="plan" className="bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-sm font-bold uppercase tracking-[0.25em] text-gold-600">
                Plan your trip
              </p>
              <h2 className="text-balance mt-4 font-display text-4xl font-bold leading-tight text-forest-950 sm:text-5xl">
                Three days in the highlands.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-forest-900/65">
                A relaxed first-timer's route through Malaybalay, Impasug-ong, Manolo Fortich,
                and Valencia — with room for detours and slow mornings.
              </p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="inline-flex items-center gap-3 rounded-2xl border border-forest-900/10 bg-sand-50 px-5 py-4">
              <ClockIcon className="h-6 w-6 text-gold-600" />
              <div>
                <p className="text-sm font-bold text-forest-900">3 days · 2 nights</p>
                <p className="text-xs text-forest-900/55">Best with a rented vehicle or local driver</p>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal>
            <div className="overflow-hidden rounded-[2rem] border border-forest-900/5 bg-sand-50 shadow-sm">
              <div className="flex border-b border-forest-900/5 bg-white p-2" role="tablist">
                {itinerary.map((day, i) => (
                  <button
                    key={day.day}
                    type="button"
                    role="tab"
                    aria-selected={activeDay === i}
                    onClick={() => setActiveDay(i)}
                    className={cn(
                      "flex-1 rounded-2xl px-3 py-3 text-sm font-bold transition-all",
                      activeDay === i
                        ? "bg-forest-800 text-white shadow-md"
                        : "text-forest-900/55 hover:bg-forest-50 hover:text-forest-800"
                    )}
                  >
                    {day.day}
                  </button>
                ))}
              </div>

              <div className="p-6 sm:p-8">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold-600">
                  {active.day} · Suggested route
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-forest-950 sm:text-3xl">
                  {active.title}
                </h3>

                <ol className="relative mt-8 space-y-7 border-l border-forest-800/15 pl-7">
                  {active.stops.map((stop) => (
                    <li key={stop.time} className="relative">
                      <span className="absolute -left-[34px] top-1 flex h-4 w-4 items-center justify-center rounded-full border-[3px] border-sand-50 bg-gold-500 shadow-sm" />
                      <p className="text-xs font-bold uppercase tracking-wider text-forest-500">
                        {stop.time}
                      </p>
                      <h4 className="mt-1 font-display text-lg font-semibold text-forest-900">
                        {stop.title}
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-forest-900/60">
                        {stop.text}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </Reveal>

          <div className="space-y-5">
            {practical.map((card, i) => (
              <Reveal key={card.title} delay={i * 90}>
                <div className="rounded-[2rem] border border-forest-900/5 bg-sand-50 p-6 sm:p-7">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-forest-800 text-gold-400">
                      <card.icon className="h-5 w-5" />
                    </span>
                    <h3 className="font-display text-xl font-bold text-forest-950">
                      {card.title}
                    </h3>
                  </div>
                  <ul className="mt-5 space-y-3">
                    {card.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm leading-relaxed text-forest-900/65"
                      >
                        <CheckIcon
                          className="mt-1 h-4 w-4 shrink-0 text-gold-600"
                          strokeWidth={2.5}
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}