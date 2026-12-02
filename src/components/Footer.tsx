import { Reveal } from "./Reveal";
import {
  ArrowRightIcon,
  ArrowUpIcon,
  MountainIcon,
} from "./icons";

const exploreLinks = [
  { label: "Destinations", href: "#destinations" },
  { label: "Experiences", href: "#experiences" },
  { label: "Living culture", href: "#culture" },
  { label: "3-day itinerary", href: "#plan" },
];

const topSpots = [
  "Dahilayan Adventure Park",
  "Mount Kitanglad",
  "Mount Dulang-Dulang",
  "Lake Apo",
  "Communal Ranch",
];

const credits = [
  {
    label: "Mount Kitanglad Range",
    href: "https://commons.wikimedia.org/wiki/File:Mount_Kitanglad_and_the_Kitanglad_Mountain_Range.jpg",
  },
  {
    label: "Dahilayan Adventure Park",
    href: "https://commons.wikimedia.org/wiki/File:Dahilayanadpark2.jpg",
  },
  {
    label: "Lake Apo",
    href: "https://commons.wikimedia.org/wiki/File:Lake_Apo_ValenciaBukidnon.jpg",
  },
  {
    label: "Panimahawa Ridge",
    href: "https://commons.wikimedia.org/wiki/File:Foggy_Morning_At_Panimahawa_Ridge.jpg",
  },
  {
    label: "Communal Ranch",
    href: "https://commons.wikimedia.org/wiki/File:Communal_Ranch.jpg",
  },
  {
    label: "Kaamulan Festival",
    href: "https://commons.wikimedia.org/wiki/File:Kaamulan_Festival_-_Street_Dancing.jpg",
  },
  {
    label: "Alalum Falls",
    href: "https://commons.wikimedia.org/wiki/File:Ph_bukidnon_sumilao_alalumfalls.jpg",
  },
  {
    label: "Blue Water Cave",
    href: "https://commons.wikimedia.org/wiki/File:Pulangi_Blue_Water_Cave_-_Bukidnon.jpg",
  },
];

export function Footer() {
  return (
    <footer className="bg-forest-950 text-white">
      <div className="relative overflow-hidden">
        <img
          src="/images/kalatungan.jpg"
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-30"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-950 via-forest-950/90 to-forest-950/70" />
        <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 py-16 lg:flex-row lg:items-center lg:px-8 lg:py-20">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-sm font-bold uppercase tracking-[0.25em] text-gold-400">
                Your next story is waiting
              </p>
              <h2 className="text-balance mt-4 font-display text-4xl font-bold leading-tight sm:text-5xl">
                Ready to roam the highlands?
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-white/70">
                Pack your sense of wonder, bring a light jacket, and let Bukidnon show you a
                side of Mindanao that stays with you long after the journey home.
              </p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="flex flex-wrap gap-3">
              <a
                href="#destinations"
                className="group inline-flex items-center gap-2 rounded-full bg-gold-400 px-7 py-3.5 text-sm font-bold text-forest-950 transition-colors hover:bg-gold-500"
              >
                Start exploring
                <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#home"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
              >
                <ArrowUpIcon className="h-4 w-4" />
                Back to top
              </a>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-gold-400">
                <MountainIcon className="h-6 w-6" />
              </span>
              <div>
                <p className="font-display text-xl font-bold">Bukidnon Travels</p>
                <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-white/50">
                  Highlands of Mindanao
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-white/60">
              An independent travel guide to the beautiful spots of Bukidnon, Philippines —
              researched from local travel stories, community knowledge, and the people who call
              the highlands home.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.22em] text-white/45">
              Explore
            </h3>
            <ul className="mt-5 space-y-3">
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/70 transition-colors hover:text-gold-400"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.22em] text-white/45">
              Top spots
            </h3>
            <ul className="mt-5 space-y-3">
              {topSpots.map((spot) => (
                <li key={spot} className="text-sm text-white/70">
                  {spot}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <details className="group mt-12 rounded-2xl border border-white/10 bg-white/5 p-5">
          <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-semibold text-white/75 transition-colors hover:text-white">
            Photo credits & sources
            <span className="text-xs text-white/40 transition-transform group-open:rotate-180">
              ▼
            </span>
          </summary>
          <p className="mt-4 max-w-3xl text-xs leading-relaxed text-white/50">
            Destination photography comes from Wikimedia Commons contributors and independent
            travel photographers. Images are used for editorial travel promotion; copyright and
            Creative Commons licenses remain with their respective owners. Select a file below
            to view its author and license. The Miabo Cave photos were supplied by the site owner.
            The “More Bukidnon gems” photos — Limunsudan Falls, Kiokong Wall, Tagolwanen mats,
            Ultra Winds, Mount Capistrano, Greek Hills, Hobbit Houses, Nasuli Spring, Kibalabag
            Falls, Sagumata &amp; Kimatahay Falls, Overview Park, and Kumaykay River Farm — are
            used for editorial illustration, credited to their respective photographers and
            travel-media sources.
          </p>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
            {credits.map((credit) => (
              <a
                key={credit.label}
                href={credit.href}
                target="_blank"
                rel="noreferrer"
                className="text-xs text-gold-400/80 underline-offset-4 transition-colors hover:text-gold-400 hover:underline"
              >
                {credit.label}
              </a>
            ))}
            <a
              href="https://commons.wikimedia.org/wiki/File:Limunsudan_Falls.jpg"
              target="_blank"
              rel="noreferrer"
              className="text-xs text-gold-400/80 underline-offset-4 transition-colors hover:text-gold-400 hover:underline"
            >
              Limunsudan Falls
            </a>
            <a
              href="https://commons.wikimedia.org/wiki/File:Kiokong_Wall.jpg"
              target="_blank"
              rel="noreferrer"
              className="text-xs text-gold-400/80 underline-offset-4 transition-colors hover:text-gold-400 hover:underline"
            >
              Kiokong Wall
            </a>
            <a
              href="https://commons.wikimedia.org/wiki/File:Ikam_Marife_Ganahon_Malaybalay_Higaonon_Manobo_matsA.jpg"
              target="_blank"
              rel="noreferrer"
              className="text-xs text-gold-400/80 underline-offset-4 transition-colors hover:text-gold-400 hover:underline"
            >
              Tagolwanen mats
            </a>
            <a
              href="https://commons.wikimedia.org/wiki/File:UltraWindsResort.jpg"
              target="_blank"
              rel="noreferrer"
              className="text-xs text-gold-400/80 underline-offset-4 transition-colors hover:text-gold-400 hover:underline"
            >
              Ultra Winds
            </a>
            <a
              href="https://commons.wikimedia.org/wiki/File:Mt._Capistrano.JPG"
              target="_blank"
              rel="noreferrer"
              className="text-xs text-gold-400/80 underline-offset-4 transition-colors hover:text-gold-400 hover:underline"
            >
              Mount Capistrano
            </a>
          </div>
        </details>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-7 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Bukidnon Travels. Made for the love of the highlands.</p>
          <p>Descriptions researched from Philippine travel guides and community sources.</p>
        </div>
      </div>
    </footer>
  );
}