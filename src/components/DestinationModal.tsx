import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import type { Destination } from "../data/destinations";
import { cn } from "../utils/cn";
import {
  CheckIcon,
  ClockIcon,
  CloseIcon,
  CompassIcon,
  ExternalLinkIcon,
  MapPinIcon,
} from "./icons";

interface DestinationModalProps {
  destination: Destination;
  onClose: () => void;
}

export function DestinationModal({ destination, onClose }: DestinationModalProps) {
  const [activePhoto, setActivePhoto] = useState(0);
  const photos = [
    { src: destination.image, alt: destination.imageAlt ?? destination.name },
    ...(destination.gallery ?? []),
  ];
  const photo = photos[activePhoto] ?? photos[0];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (photos.length < 2) return;
      if (e.key === "ArrowRight") setActivePhoto((i) => (i + 1) % photos.length);
      if (e.key === "ArrowLeft") setActivePhoto((i) => (i - 1 + photos.length) % photos.length);
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [onClose, photos.length]);

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${destination.name}, ${destination.location}, Bukidnon, Philippines`
  )}`;

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={destination.name}
    >
      <div
        className="absolute inset-0 bg-forest-950/75 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative flex max-h-[92svh] w-full max-w-3xl flex-col overflow-hidden rounded-t-[2rem] bg-sand-50 shadow-2xl sm:rounded-[2rem]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close details"
          className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-forest-950/60 text-white backdrop-blur-sm transition-colors hover:bg-forest-950"
        >
          <CloseIcon className="h-5 w-5" />
        </button>

        <div className="relative h-64 shrink-0 sm:h-80">
          <img
            src={photo.src}
            alt={photo.alt}
            className="h-full w-full object-cover"
            style={{ objectPosition: activePhoto === 0 ? destination.imagePosition : undefined }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-forest-950/10 to-transparent" />
          <div className="absolute bottom-5 left-6 right-6">
            <span className="inline-flex rounded-full bg-gold-400 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-forest-950">
              {destination.category}
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
              {destination.name}
            </h2>
            <p className="mt-2 flex items-center gap-1.5 text-sm font-medium text-white/85">
              <MapPinIcon className="h-4 w-4 text-gold-400" />
              {destination.location}, Bukidnon
            </p>
          </div>
        </div>

        {photos.length > 1 && (
          <div
            className="no-scrollbar flex shrink-0 gap-2 overflow-x-auto px-6 py-3 sm:px-8"
            role="group"
            aria-label={`${destination.name} photos`}
          >
            {photos.map((item, i) => (
              <button
                key={item.src}
                type="button"
                onClick={() => setActivePhoto(i)}
                aria-label={`Show photo ${i + 1} of ${photos.length}`}
                aria-pressed={i === activePhoto}
                className={cn(
                  "h-14 w-14 shrink-0 overflow-hidden rounded-xl transition-opacity sm:h-16 sm:w-16",
                  i === activePhoto
                    ? "ring-2 ring-forest-800 ring-offset-2 ring-offset-sand-50"
                    : "opacity-60 hover:opacity-100"
                )}
              >
                <img src={item.src} alt="" className="h-full w-full object-cover" loading="lazy" />
              </button>
            ))}
          </div>
        )}

        <div className="overflow-y-auto p-6 sm:p-8">
          <p className="text-base leading-relaxed text-forest-900/75">
            {destination.description}
          </p>

          <div className="mt-7">
            <h3 className="text-xs font-bold uppercase tracking-[0.22em] text-gold-600">
              Why you'll love it
            </h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {destination.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-3 rounded-2xl border border-forest-900/5 bg-white p-4 text-sm leading-snug text-forest-900/75"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-forest-100 text-forest-700">
                    <CheckIcon className="h-3 w-3" strokeWidth={3} />
                  </span>
                  {highlight}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            <div className="flex gap-3 rounded-2xl bg-forest-800 p-5 text-white">
              <ClockIcon className="h-6 w-6 shrink-0 text-gold-400" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-white/60">
                  Best time to visit
                </p>
                <p className="mt-1 text-sm leading-relaxed text-white/90">
                  {destination.bestTime}
                </p>
              </div>
            </div>
            <div className="flex gap-3 rounded-2xl border border-forest-900/10 bg-white p-5">
              <CompassIcon className="h-6 w-6 shrink-0 text-forest-600" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-forest-900/45">
                  Ideal for
                </p>
                <p className="mt-1 text-sm leading-relaxed text-forest-900/75">
                  {destination.idealFor}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-forest-800 px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-forest-700"
            >
              Open in Google Maps
              <ExternalLinkIcon className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center justify-center rounded-full border border-forest-900/15 bg-white px-6 py-3.5 text-sm font-semibold text-forest-800 transition-colors hover:bg-forest-50"
            >
              Keep exploring
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}