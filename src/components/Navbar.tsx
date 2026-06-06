import { useState, useEffect } from "react";

const sections = [
  { label: "Inicio", href: "#hero" },
  { label: "Servicios", href: "#services" },
  { label: "Galería", href: "#gallery" },
  { label: "Testimonios", href: "#testimonials" },
  { label: "Contacto", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-light/95 backdrop-blur-sm shadow-md py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="mx-auto max-w-6xl px-6 flex items-center justify-between">
        <a href="#hero" className="flex items-center gap-2 text-xl font-bold text-primary">
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="14" fill="#fce7f3" stroke="#f472b6" strokeWidth="2" />
            <path d="M10 18c0-2 2-4 2-6 0 0 1-1 2-1s2 1 2 1v6c0 1-1 2-2 2s-2-1-2-2ZM18 18c0-2 2-4 2-6 0 0 1-1 2-1s2 1 2 1v6c0 1-1 2-2 2s-2-1-2-2Z" fill="#ec4899" />
            <circle cx="13" cy="12" r="1" fill="#f472b6" />
            <circle cx="19" cy="12" r="1" fill="#f472b6" />
            <path d="M13 15c.5.5 1.5.5 2 0M17 15c.5.5 1.5.5 2 0" stroke="#f472b6" strokeWidth="1" strokeLinecap="round" />
          </svg>
          PetGrooming
        </a>

        <div className="hidden md:flex items-center gap-8">
          {sections.map((s) => (
            <a
              key={s.href}
              href={s.href}
              className="text-sm font-medium text-dark/70 hover:text-primary transition-colors"
            >
              {s.label}
            </a>
          ))}
          <a
            href="#contact"
            className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-white hover:bg-primary-dark transition-colors shadow-md"
          >
            Reservar
          </a>
        </div>

        <button
          className="md:hidden text-dark p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Alternar menú"
        >
          {menuOpen ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12" /></svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 6h16M4 12h16M4 18h16" /></svg>
          )}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-light border-t border-accent/50 shadow-lg">
          <div className="flex flex-col px-6 py-4 gap-4">
            {sections.map((s) => (
              <a
                key={s.href}
                href={s.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm font-medium text-dark/70 hover:text-primary transition-colors"
              >
                {s.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="rounded-full bg-primary text-center px-5 py-2 text-sm font-semibold text-white hover:bg-primary-dark transition-colors"
            >
              Reservar
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
