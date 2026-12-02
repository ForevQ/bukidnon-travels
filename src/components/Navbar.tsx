import { useEffect, useState } from "react";
import { cn } from "../utils/cn";
import {
  ArrowRightIcon,
  CloseIcon,
  MenuIcon,
  MountainIcon,
} from "./icons";

const links = [
  { label: "Destinations", href: "#destinations" },
  { label: "Experiences", href: "#experiences" },
  { label: "Culture", href: "#culture" },
  { label: "Plan Your Trip", href: "#plan" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        solid
          ? "border-b border-forest-900/5 bg-sand-50/95 shadow-sm backdrop-blur-md"
          : "bg-transparent"
      )}
    >
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
        <a href="#home" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
          <span
            className={cn(
              "flex h-11 w-11 items-center justify-center rounded-2xl transition-colors",
              solid ? "bg-forest-800 text-gold-400" : "bg-white/15 text-gold-400 backdrop-blur-sm"
            )}
          >
            <MountainIcon className="h-6 w-6" />
          </span>
          <span className="leading-tight">
            <span
              className={cn(
                "block font-display text-xl font-bold tracking-tight",
                solid ? "text-forest-900" : "text-white"
              )}
            >
              Bukidnon Travels
            </span>
            <span
              className={cn(
                "block text-[10px] font-semibold uppercase tracking-[0.28em]",
                solid ? "text-forest-600" : "text-white/70"
              )}
            >
              Highlands of Mindanao
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-gold-500",
                solid ? "text-forest-900/80" : "text-white/90"
              )}
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          href="#destinations"
          className={cn(
            "hidden items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all lg:inline-flex",
            solid
              ? "bg-forest-800 text-white hover:bg-forest-700"
              : "bg-white text-forest-900 hover:bg-gold-400"
          )}
        >
          Start exploring
          <ArrowRightIcon className="h-4 w-4" />
        </a>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
          className={cn(
            "flex h-11 w-11 items-center justify-center rounded-xl lg:hidden",
            solid ? "text-forest-900" : "text-white"
          )}
        >
          {open ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-forest-900/5 bg-sand-50 px-5 pb-8 pt-4 lg:hidden">
          <div className="flex flex-col gap-1">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 text-base font-medium text-forest-900 transition-colors hover:bg-forest-50"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#destinations"
              onClick={() => setOpen(false)}
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-forest-800 px-5 py-3 text-sm font-semibold text-white"
            >
              Start exploring
              <ArrowRightIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}