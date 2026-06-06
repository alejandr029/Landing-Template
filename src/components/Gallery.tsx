import { useState, useEffect, useCallback, useRef } from "react";

const images = [
  { src: "/Images/img2.jpg", alt: "Perro esponjoso después del grooming" },
  { src: "/Images/img3.jpg", alt: "Mascota feliz siendo cepillada" },
  { src: "/Images/img4.jpg", alt: "Perro lindo con corte fresco" },
];

export default function Gallery() {
  const [selected, setSelected] = useState<number | null>(null);
  const [direction, setDirection] = useState<"right" | "left">("right");
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const close = useCallback(() => setSelected(null), []);

  const prev = useCallback(() => {
    setDirection("left");
    setSelected((s) => (s === null ? null : s === 0 ? images.length - 1 : s - 1));
  }, []);

  const next = useCallback(() => {
    setDirection("right");
    setSelected((s) => (s === null ? null : s === images.length - 1 ? 0 : s + 1));
  }, []);

  useEffect(() => {
    if (selected === null) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);

    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(next, 4000);

    return () => {
      window.removeEventListener("keydown", onKey);
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [selected, close, prev, next]);

  return (
    <section id="gallery" className="py-24 bg-light">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center mb-16">
          <span className="text-primary text-sm font-semibold uppercase tracking-wider">Galería</span>
          <h2 className="text-3xl md:text-4xl font-bold text-dark mt-2">Nuestros Clientes Felices</h2>
          <p className="text-dark/60 mt-4 max-w-lg mx-auto">
            Mira algunos de nuestros amigos peludos después de sus sesiones de consentimiento. Cada mascota sale viéndose y sintiéndose de lo mejor.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((img, i) => (
            <button
              key={img.src}
              onClick={() => setSelected(i)}
              className="group relative overflow-hidden rounded-2xl cursor-pointer focus:outline-none focus:ring-4 focus:ring-primary/30 transition-transform hover:scale-[1.02]"
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-72 object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <span className="text-white text-sm font-medium">Haz clic para ver</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selected !== null && (
        <div
          className="fixed inset-0 z-50 bg-dark/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={close}
        >
          <button
            onClick={close}
            className="absolute top-6 right-6 text-white/80 hover:text-white transition-colors z-10"
            aria-label="Cerrar visor"
          >
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M18 6L6 18M6 6l12 12" /></svg>
          </button>

          <button
            onClick={(e) => { e.stopPropagation(); prev(); }}
            className="absolute left-6 text-white/80 hover:text-white transition-colors z-10"
            aria-label="Imagen anterior"
          >
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M15 18l-6-6 6-6" /></svg>
          </button>

          <button
            onClick={(e) => { e.stopPropagation(); next(); }}
            className="absolute right-6 text-white/80 hover:text-white transition-colors z-10"
            aria-label="Imagen siguiente"
          >
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M9 18l6-6-6-6" /></svg>
          </button>

          <div
            className="relative max-w-4xl max-h-[85vh] rounded-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              key={selected}
              src={images[selected].src}
              alt={images[selected].alt}
              className="max-w-full max-h-[85vh] object-contain rounded-2xl"
              style={{
                animation: `${direction === "right" ? "slideInRight" : "slideInLeft"} 0.35s ease`,
              }}
            />
          </div>

          <div className="absolute bottom-6 flex gap-2">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={(e) => { e.stopPropagation(); setSelected(i); }}
                className={`w-3 h-3 rounded-full transition-all ${
                  i === selected ? "bg-primary scale-125" : "bg-white/40 hover:bg-white/60"
                }`}
                aria-label={`Ir a imagen ${i + 1}`}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}