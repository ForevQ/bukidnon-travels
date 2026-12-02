import { Reveal } from "./Reveal";
import {
  ArrowDownIcon,
  ArrowRightIcon,
  MapPinIcon,
  SparklesIcon,
} from "./icons";

const stats = [
  { value: "2,941 m", label: "Mt. Dulang-Dulang — 2nd highest in the PH" },
  { value: "7", label: "Indigenous tribes, one living culture" },
  { value: "20+", label: "Waterfalls, peaks, lakes & farm escapes" },
  { value: "1", label: "Food basket of Mindanao" },
];

export function Hero() {
  return (
    <section id="home" className="relative flex min-h-[100svh] items-center overflow-hidden">
      <img
        src="/images/kitanglad-range.jpg"
        alt="Mount Kitanglad and the Kitanglad Mountain Range in Bukidnon"
        className="absolute inset-0 h-full w-full object-cover"
        fetchPriority="high"
      />
      <div className="hero-gradient absolute inset-0" />

      <div className="relative mx-auto w-full max-w-7xl px-5 pb-32 pt-36 lg:px-8 lg:pb-36 lg:pt-40">
        <div className="max-w-3xl">
          <Reveal>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-white backdrop-blur-sm">
              <SparklesIcon className="h-4 w-4 text-gold-400" />
              The Food Basket of Mindanao
            </div>
          </Reveal>

          <Reveal delay={100}>
            <h1 className="text-balance font-display text-5xl font-bold leading-[1.05] text-white sm:text-6xl lg:text-7xl">
              Where the <span className="italic text-gold-400">mountains</span>
              <br className="hidden sm:block" /> touch the sky.
            </h1>
          </Reveal>

          <Reveal delay={200}>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
              Bukidnon is the cool, green heart of Northern Mindanao — a land of cloud-catching
              peaks, hidden waterfalls, pineapple horizons, and seven indigenous tribes. This is
              your guide to its most beautiful places.
            </p>
          </Reveal>

          <Reveal delay={300}>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#destinations"
                className="group inline-flex items-center gap-2 rounded-full bg-gold-400 px-7 py-3.5 text-sm font-bold text-forest-950 shadow-lg shadow-black/20 transition-all hover:bg-gold-500 hover:shadow-xl"
              >
                Explore destinations
                <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#plan"
                className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
              >
                <MapPinIcon className="h-4 w-4" />
                Plan your trip
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={400}>
          <div className="mt-16 grid max-w-4xl grid-cols-2 gap-x-6 gap-y-8 border-t border-white/20 pt-8 sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label}>
                <div className="font-display text-3xl font-bold text-white sm:text-4xl">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs leading-snug text-white/70 sm:text-sm">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      <a
        href="#about"
        aria-label="Scroll to discover"
        className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-white/70 transition-colors hover:text-white"
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.3em]">Discover</span>
        <ArrowDownIcon className="h-5 w-5 animate-bounce-slow" />
      </a>
    </section>
  );
}