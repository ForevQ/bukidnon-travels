import { useEffect, useState } from "react";
import { About } from "./components/About";
import { Culture } from "./components/Culture";
import { DestinationModal } from "./components/DestinationModal";
import { Destinations } from "./components/Destinations";
import { Experiences } from "./components/Experiences";
import { Featured } from "./components/Featured";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Navbar } from "./components/Navbar";
import { PlanTrip } from "./components/PlanTrip";
import { ArrowUpIcon } from "./components/icons";
import type { Destination } from "./data/destinations";
import { cn } from "./utils/cn";

export default function App() {
  const [selected, setSelected] = useState<Destination | null>(null);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-sand-50">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Destinations onSelect={setSelected} />
        <Featured onSelect={setSelected} />
        <Experiences />
        <Culture />
        <PlanTrip />
      </main>
      <Footer />

      {selected && (
        <DestinationModal destination={selected} onClose={() => setSelected(null)} />
      )}

      <button
        type="button"
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={cn(
          "fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-forest-800 text-white shadow-lg shadow-forest-950/25 transition-all duration-300 hover:bg-forest-700",
          showTop
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-4 opacity-0"
        )}
      >
        <ArrowUpIcon className="h-5 w-5" />
      </button>
    </div>
  );
}