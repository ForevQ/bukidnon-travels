import { tribes } from "../data/destinations";
import { Reveal } from "./Reveal";
import { CalendarIcon, MapPinIcon, UsersIcon } from "./icons";

export function Culture() {
  return (
    <section id="culture" className="relative overflow-hidden bg-sand-50 py-24 lg:py-32">
      <div className="pointer-events-none absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-gold-400/10 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <Reveal>
          <div className="relative pb-10 sm:pb-0">
            <div className="overflow-hidden rounded-[2.5rem] shadow-2xl shadow-forest-900/15">
              <img
                src="/images/kaamulan-manobo.jpg"
                alt="Women in traditional Manobo dress at the Kaamulan Festival"
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-0 right-4 w-44 overflow-hidden rounded-3xl border-4 border-sand-50 shadow-xl sm:-bottom-8 sm:right-8 sm:w-56">
              <img
                src="/images/kaamulan-festival.jpg"
                alt="Kaamulan Festival celebration in Malaybalay"
                className="aspect-square w-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="absolute left-5 top-5 rounded-2xl bg-forest-950/70 px-4 py-3 text-white backdrop-blur-sm">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em]">
                <MapPinIcon className="h-4 w-4 text-gold-400" />
                Malaybalay City
              </p>
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-gold-600">
              Living heritage
            </p>
            <h2 className="text-balance mt-4 font-display text-4xl font-bold leading-tight text-forest-950 sm:text-5xl">
              One province. Seven tribes. A culture that gathers.
            </h2>
          </Reveal>

          <Reveal delay={100}>
            <p className="mt-6 text-base leading-relaxed text-forest-900/70 sm:text-lg">
              Long before Bukidnon became a travel destination, it was — and remains — the
              ancestral home of seven indigenous peoples. Their languages, weaving, music, and
              rituals are not museum pieces; they are part of everyday life in the highlands.
            </p>
          </Reveal>

          <Reveal delay={150}>
            <div className="mt-7 flex flex-wrap gap-2">
              {tribes.map((tribe) => (
                <span
                  key={tribe}
                  className="rounded-full border border-forest-800/15 bg-white px-4 py-2 text-sm font-semibold text-forest-800 shadow-sm"
                >
                  {tribe}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={200}>
            <div className="mt-8 rounded-[1.75rem] bg-forest-800 p-6 text-white sm:p-7">
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-gold-400">
                  <UsersIcon className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="font-display text-2xl font-bold">Kaamulan Festival</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">
                    From the Binukid word <span className="italic">amul</span>, meaning "to
                    gather," Kaamulan is a vibrant gathering of the seven tribes — a showcase of
                    street dancing, rituals, music, traditional dress, and indigenous food.
                  </p>
                  <p className="mt-4 flex items-center gap-2 text-sm font-semibold text-gold-400">
                    <CalendarIcon className="h-4 w-4" />
                    Mid-February to March 10 · Malaybalay City
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={250}>
            <p className="mt-6 text-sm leading-relaxed text-forest-900/60">
              Travel respectfully: ask permission before photographing people or ceremonies, buy
              directly from local artisans, and hire community guides when entering ancestral
              domains.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}