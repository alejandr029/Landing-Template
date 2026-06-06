import { useState, useEffect, useCallback } from "react";

const testimonials = [
  {
    name: "Sara Martínez",
    pet: "Max — Golden Retriever",
    quote:
      "¡El personal es increíble! Max odiaba los baños, pero ahora se emociona cada vez que llegamos al estacionamiento. El cuidado suave que brindan es incomparable. ¡Hasta mueve la cola en la puerta!",
    rating: 5,
  },
  {
    name: "Miguel Torres",
    pet: "Bella — Shih Tzu",
    quote:
      "El corte de Bella siempre queda perfecto. Escuchan exactamente lo que quiero y lo logran siempre. He ido a muchos groomers y nadie se compara. ¡Muy recomendado!",
    rating: 5,
  },
  {
    name: "Emilia Chen",
    pet: "Coco — Cavapoo",
    quote:
      "¡Me encanta el paquete de spa! Coco regresa oliendo fresco, viéndose hermosa y súper relajada. Es como si hubiera ido a un resort para perritos. El pañuelo al final es el detalle más tierno.",
    rating: 5,
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className="text-yellow-400 text-lg">★</span>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [active, setActive] = useState(0);

  const next = useCallback(() => setActive((a) => (a + 1) % testimonials.length), []);
  const goTo = useCallback((i: number) => setActive(i), []);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  const t = testimonials[active];

  return (
    <section id="testimonials" className="py-24 bg-surface">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center mb-16">
          <span className="text-primary text-sm font-semibold uppercase tracking-wider">Testimonials</span>
          <h2 className="text-3xl md:text-4xl font-bold text-dark mt-2">Lo Que Dicen Los Dueños</h2>
          <p className="text-dark/60 mt-4 max-w-lg mx-auto">
            No confíes solo en nuestra palabra. Esto es lo que dicen nuestros clientes felices.
          </p>
        </div>

        <div className="relative max-w-2xl mx-auto">
          <svg
            width="48"
            height="48"
            viewBox="0 0 48 48"
            fill="none"
            className="mx-auto mb-6 opacity-20"
          >
            <path d="M16 36H8c-2 0-4-2-4-4v-8c0-6 4-12 12-12l2 4c-4 0-6 3-6 6v6h4v8Zm24 0h-8c-2 0-4-2-4-4v-8c0-6 4-12 12-12l2 4c-4 0-6 3-6 6v6h4v8Z" fill="#831843" />
          </svg>

          <div
            key={active}
            className="animate-[fadeIn_0.4s_ease] text-center"
          >
            <p className="text-lg md:text-xl text-dark/80 leading-relaxed mb-8 italic">
              "{t.quote}"
            </p>
            <Stars count={t.rating} />
            <div className="mt-4 font-bold text-dark">{t.name}</div>
            <div className="text-sm text-dark/50">{t.pet}</div>
          </div>

          <div className="flex items-center justify-center gap-2 mt-10">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  i === active ? "bg-primary scale-125" : "bg-primary/30 hover:bg-primary/50"
                }`}
                aria-label={`Ir al testimonio ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
