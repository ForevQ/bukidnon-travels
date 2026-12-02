import { Reveal } from "./Reveal";
import {
  ArrowRightIcon,
  CompassIcon,
  TreePineIcon,
  UsersIcon,
} from "./icons";

const features = [
  {
    icon: TreePineIcon,
    title: "Cool highland air",
    text: "Pine forests, misty mornings, and mountain weather that calls for a light jacket.",
  },
  {
    icon: UsersIcon,
    title: "Living indigenous culture",
    text: "Seven tribes keep Bukidnon's music, weaving, rituals, and oral traditions alive.",
  },
  {
    icon: CompassIcon,
    title: "Room to roam",
    text: "Cloud-catching peaks, wild rivers, quiet farms, and waterfalls at every turn.",
  },
];

export function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-sand-50 py-24 lg:py-32">
      <div className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-forest-100/60 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <Reveal>
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <img
                src="/images/panimahawa-2.jpg"
                alt="Panimahawa Ridge at sunrise"
                className="h-full max-h-[520px] w-full rounded-[2rem] object-cover shadow-xl shadow-forest-900/10"
                loading="lazy"
              />
              <div className="space-y-4 pt-10">
                <img
                  src="/images/bukidnon-landmarks.jpg"
                  alt="Landmarks of Bukidnon"
                  className="aspect-square w-full rounded-[2rem] object-cover shadow-xl shadow-forest-900/10"
                  loading="lazy"
                />
                <div className="rounded-[2rem] bg-forest-800 p-6 text-white shadow-xl shadow-forest-900/15">
                  <TreePineIcon className="h-8 w-8 text-gold-400" />
                  <p className="mt-4 font-display text-2xl font-semibold leading-snug">
                    Cool air.
                    <br />
                    Warm people.
                  </p>
                  <p className="mt-2 text-sm text-white/70">
                    The Bukidnon way of welcoming every traveler.
                  </p>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-6 left-6 rounded-2xl border border-forest-900/5 bg-white px-5 py-4 shadow-lg shadow-forest-900/10">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-forest-500">
                The name says it all
              </p>
              <p className="mt-1 font-display text-lg font-semibold text-forest-900">
                <span className="italic text-gold-600">Bukid</span> — mountain
              </p>
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-gold-600">
              Welcome to Bukidnon
            </p>
            <h2 className="text-balance mt-4 font-display text-4xl font-bold leading-tight text-forest-950 sm:text-5xl">
              A highland paradise in the heart of Mindanao.
            </h2>
          </Reveal>

          <Reveal delay={100}>
            <p className="mt-6 text-base leading-relaxed text-forest-900/70 sm:text-lg">
              Bukidnon is a landlocked province in Northern Mindanao, where the lowlands give way
              to pine-covered ridges, rice terraces, coffee farms, and some of the highest peaks
              in the Philippines. It is both the region's food basket and its eco-tourism and
              cultural heritage capital.
            </p>
            <p className="mt-4 text-base leading-relaxed text-forest-900/70">
              Come for the adventure. Stay for the quiet mornings, the generous tables, and the
              stories of the people who call these mountains home.
            </p>
          </Reveal>

          <div className="mt-9 space-y-6">
            {features.map((feature, i) => (
              <Reveal key={feature.title} delay={150 + i * 80}>
                <div className="flex gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-forest-100 text-forest-700">
                    <feature.icon className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-forest-900">
                      {feature.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-forest-900/65">
                      {feature.text}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={350}>
            <a
              href="#destinations"
              className="group mt-10 inline-flex items-center gap-2 text-sm font-bold text-forest-800 transition-colors hover:text-gold-600"
            >
              See all the beautiful spots
              <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}