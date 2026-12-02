import { experiences } from "../data/destinations";
import { Reveal } from "./Reveal";
import {
  CoffeeIcon,
  CompassIcon,
  MountainIcon,
  WavesIcon,
} from "./icons";

const iconMap = {
  mountain: MountainIcon,
  waves: WavesIcon,
  compass: CompassIcon,
  coffee: CoffeeIcon,
};

export function Experiences() {
  return (
    <section id="experiences" className="relative overflow-hidden bg-forest-950 py-24 lg:py-32">
      <div className="pointer-events-none absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-forest-700/25 blur-3xl" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-gold-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-gold-400">
              Things to do
            </p>
            <h2 className="text-balance mt-4 font-display text-4xl font-bold leading-tight text-white sm:text-5xl">
              Choose your kind of adventure.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-white/65">
              Bukidnon rewards every pace — from heart-pumping summit bids to slow mornings with
              coffee and a mountain view.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {experiences.map((experience, i) => {
            const Icon = iconMap[experience.icon as keyof typeof iconMap];
            return (
              <Reveal key={experience.title} delay={i * 90} className="h-full">
                <article className="group relative h-[420px] overflow-hidden rounded-[2rem] shadow-xl shadow-black/20">
                  <img
                    src={experience.image}
                    alt={experience.title}
                    className="card-image absolute inset-0 h-full w-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/45 to-transparent" />
                  <span className="absolute right-5 top-5 font-display text-sm font-semibold text-white/60">
                    0{i + 1}
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-white/15 text-gold-400 backdrop-blur-sm">
                      <Icon className="h-6 w-6" />
                    </span>
                    <h3 className="mt-5 font-display text-2xl font-bold leading-snug text-white">
                      {experience.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/70">
                      {experience.text}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}