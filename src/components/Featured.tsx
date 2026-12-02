import { destinations, type Destination } from "../data/destinations";
import { Reveal } from "./Reveal";
import {
  ArrowRightIcon,
  CameraIcon,
  CheckIcon,
  RouteIcon,
  TicketIcon,
  TreePineIcon,
} from "./icons";

const activities = [
  { icon: RouteIcon, label: "Dual zipline through the pines" },
  { icon: TicketIcon, label: "Forest Luge & Mountain Coaster" },
  { icon: TreePineIcon, label: "Cool pine forest trails" },
  { icon: CameraIcon, label: "Highland views & photo stops" },
];

interface FeaturedProps {
  onSelect: (destination: Destination) => void;
}

export function Featured({ onSelect }: FeaturedProps) {
  const dahilayan = destinations.find((d) => d.id === "dahilayan")!;

  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <Reveal>
          <div className="relative">
            <div className="overflow-hidden rounded-[2.5rem] shadow-2xl shadow-forest-900/15">
              <img
                src="/images/dahilayan-hero.jpg"
                alt="Dahilayan Adventure Park in Manolo Fortich, Bukidnon"
                className="aspect-[16/10] w-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-7 right-5 max-w-[240px] rounded-3xl bg-gold-400 p-6 shadow-xl shadow-forest-950/20 sm:right-8">
              <p className="font-display text-3xl font-bold text-forest-950">840 m</p>
              <p className="mt-1 text-sm font-semibold leading-snug text-forest-950/75">
                of dual-zipline adrenaline above the pine canopy
              </p>
            </div>
            <div className="absolute -left-4 top-8 rounded-2xl border border-white/40 bg-white/90 px-4 py-3 shadow-lg backdrop-blur-sm sm:-left-6">
              <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-forest-500">
                Manolo Fortich
              </p>
              <p className="font-display text-lg font-semibold text-forest-900">
                Adventure capital
              </p>
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-gold-600">
              Featured adventure
            </p>
            <h2 className="text-balance mt-4 font-display text-4xl font-bold leading-tight text-forest-950 sm:text-5xl">
              Dahilayan: play above the clouds.
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="mt-6 text-base leading-relaxed text-forest-900/70 sm:text-lg">
              There is a special kind of joy in zipping over a pine forest with the mountains of
              Bukidnon rolling out beneath you. Dahilayan pairs big-ticket thrills with crisp
              highland air, making it the province's favorite playground for families and
              adrenaline seekers alike.
            </p>
          </Reveal>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {activities.map((activity, i) => (
              <Reveal key={activity.label} delay={150 + i * 70}>
                <div className="flex items-center gap-3 rounded-2xl border border-forest-900/5 bg-sand-50 p-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-forest-100 text-forest-700">
                    <activity.icon className="h-5 w-5" />
                  </span>
                  <span className="text-sm font-semibold leading-snug text-forest-900">
                    {activity.label}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={400}>
            <div className="mt-9 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => onSelect(dahilayan)}
                className="group inline-flex items-center gap-2 rounded-full bg-forest-800 px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-forest-700"
              >
                Plan a Dahilayan day
                <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
              <p className="flex items-center gap-2 text-sm text-forest-900/60">
                <CheckIcon className="h-4 w-4 text-gold-600" strokeWidth={2.5} />
                Easy to combine with Camp Philips
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}