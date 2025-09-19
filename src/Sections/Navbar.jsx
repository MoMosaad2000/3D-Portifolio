import { useState, useCallback } from "react";
import { AnimatePresence, motion as Motion} from "framer-motion";
import PageTransition from "../components/PageTransition";

function Navigation({ vertical = false, onNavigate = () => {} }) {
  const items = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "work", label: "Work" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <ul className={vertical ? "flex flex-col gap-1" : "flex items-center gap-6"}>
      {items.map((item) => (
        <li key={item.id}>
          <button
            onClick={() => onNavigate(item.id)}
            className={
              vertical
                ? "block rounded-lg px-3 py-2 text-neutral-200 hover:text-white hover:bg-white/10"
                : "text-neutral-200 hover:text-white transition-colors"
            }
          >
            {item.label}
          </button>
        </li>
      ))}
    </ul>
  );
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [showTransition, setShowTransition] = useState(false);

  const scrollToId = useCallback((id) => {
    const el = document.getElementById(id);
    if (!el) return;

    setShowTransition(true);

    // لو عندك هيدر ثابت وعايز تعوّض ارتفاعه، غيّر 0 إلى قيمة البادنغ المطلوبة
    const offset = 0; 
    const y = el.getBoundingClientRect().top + window.scrollY - offset;

    setTimeout(() => {
      window.scrollTo({ top: y, behavior: "smooth" });
      setIsOpen(false);
      setTimeout(() => setShowTransition(false), 350);
    }, 50);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 w-full backdrop-blur-lg bg-black/20">
      <PageTransition show={showTransition} />

      <div className="mx-auto max-w-7xl px-4">
        <div className="flex items-center justify-between py-3">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              scrollToId("home");
            }}
            className="text-xl font-bold transition-colors text-neutral-200 hover:text-white"
          >
            Mohamed Mosaad
          </a>

          {/* Desktop nav */}
          <nav className="hidden sm:flex">
            <Navigation onNavigate={scrollToId} />
          </nav>

          {/* Mobile toggle */}
          <button
            onClick={() => setIsOpen((v) => !v)}
            type="button"
            aria-label="Toggle menu"
            aria-expanded={isOpen}
            aria-controls="mobile-nav"
            className="sm:hidden p-2 rounded-md hover:bg-white/10 active:scale-95 transition focus:outline-none"
          >
            <span className="sr-only">Open menu</span>
            <div className="w-6 h-0.5 bg-white mb-1.5" />
            <div className="w-6 h-0.5 bg-white mb-1.5" />
            <div className="w-6 h-0.5 bg-white" />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <Motion.nav
            id="mobile-nav"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute right-4 top-[64px] z-50 sm:hidden w-56 rounded-2xl border border-white/10 bg-black/70 backdrop-blur-xl p-2 shadow-xl"
          >
            <Navigation vertical onNavigate={scrollToId} />
          </Motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
