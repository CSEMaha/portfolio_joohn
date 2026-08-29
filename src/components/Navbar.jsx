import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [condensed, setCondensed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setCondensed(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        className="fixed top-0 left-0 right-0 z-[9000] flex justify-center"
        initial={false}
        animate={{ paddingTop: condensed ? 14 : 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.nav
          className="flex items-center justify-between backdrop-blur-md"
          initial={false}
          animate={{
            width: condensed ? "min(92vw, 780px)" : "100vw",
            borderRadius: condensed ? 999 : 0,
            backgroundColor: condensed
              ? "rgba(16,19,31,0.75)"
              : "rgba(16,19,31,0)",
            borderColor: condensed
              ? "rgba(201,122,46,0.35)"
              : "rgba(201,122,46,0)",
            paddingLeft: condensed ? 22 : 28,
            paddingRight: condensed ? 14 : 28,
            paddingTop: condensed ? 10 : 22,
            paddingBottom: condensed ? 10 : 22,
          }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          style={{ borderWidth: 1, borderStyle: "solid" }}
        >
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2 group">
            <span className="font-display font-bold text-white text-lg tracking-tight">
              JD.
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-amber group-hover:scale-150 transition-transform" />
          </a>

          {/* Center links - desktop */}
          <ul className="hidden md:flex items-center gap-8">
            {LINKS.map((link) => (
              <li key={link.label} className="relative group">
                <a
                  href={link.href}
                  className="text-sm font-body text-cream/90 hover:text-white transition-colors"
                >
                  {link.label}
                </a>
                <span className="absolute -bottom-1 left-0 h-[1.5px] w-0 bg-amber transition-all duration-300 group-hover:w-full" />
              </li>
            ))}
          </ul>

          {/* CTA - desktop */}
          <a
            href="#contact"
            className="hidden md:inline-flex items-center rounded-full px-5 py-2 text-sm font-semibold bg-amber text-navy hover:shadow-[0_0_24px_rgba(201,122,46,0.55)] transition-shadow"
          >
            Hire Me
          </a>

          {/* Hamburger - mobile */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            aria-label="Toggle menu"
            onClick={() => setMobileOpen((v) => !v)}
          >
            <span
              className={`block h-[1.5px] w-6 bg-cream transition-transform ${
                mobileOpen ? "translate-y-[7px] rotate-45" : ""
              }`}
            />
            <span
              className={`block h-[1.5px] w-6 bg-cream transition-opacity ${
                mobileOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block h-[1.5px] w-6 bg-cream transition-transform ${
                mobileOpen ? "-translate-y-[7px] -rotate-45" : ""
              }`}
            />
          </button>
        </motion.nav>
      </motion.header>

      {/* Mobile full-width panel */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-[8999] bg-navy flex flex-col items-center justify-center gap-8 md:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.45, ease: [0.65, 0, 0.35, 1] }}
          >
            {LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-3xl font-display font-semibold text-cream relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-amber transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-4 rounded-full px-8 py-3 text-base font-semibold bg-amber text-navy"
            >
              Hire Me
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
