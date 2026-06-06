const services = [
  {
    title: "Baño y Cepillado",
    price: "$30",
    desc: "Champú suave, tratamiento acondicionador, secado y cepillado completo para mantener el pelaje de tu mascota brillante y saludable.",
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
        <path d="M6 18c0-4 4-6 4-6s4 2 4 6v4c0 2-2 3-4 3s-4-1-4-3v-4Z" fill="#fce7f3" stroke="#f472b6" strokeWidth="1.5" />
        <path d="M14 18c0-4 4-6 4-6s4 2 4 6v4c0 2-2 3-4 3s-4-1-4-3v-4Z" fill="#fce7f3" stroke="#f472b6" strokeWidth="1.5" />
        <path d="M22 18c0-4 4-6 4-6s4 2 4 6v4c0 2-2 3-4 3s-4-1-4-3v-4Z" fill="#fce7f3" stroke="#f472b6" strokeWidth="1.5" />
        <path d="M10 12c-.8 0-1.5.7-1.5 1.5s.7 1.5 1.5 1.5M18 12c-.8 0-1.5.7-1.5 1.5s.7 1.5 1.5 1.5M26 12c-.8 0-1.5.7-1.5 1.5s.7 1.5 1.5 1.5" fill="#ec4899" />
      </svg>
    ),
  },
  {
    title: "Corte y Estilizado",
    price: "$45",
    desc: "Cortes específicos por raza o estilos personalizados según tus preferencias. Incluye lavado, secado y acabados premium.",
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
        <circle cx="12" cy="18" r="8" fill="#fce7f3" stroke="#f472b6" strokeWidth="1.5" />
        <circle cx="24" cy="18" r="8" fill="#fce7f3" stroke="#f472b6" strokeWidth="1.5" />
        <circle cx="12" cy="16" r="1.5" fill="#ec4899" />
        <circle cx="24" cy="16" r="1.5" fill="#ec4899" />
        <path d="M8 22c2 2 6 2 8 0M20 22c2 2 6 2 8 0" stroke="#ec4899" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M18 4L20 8h4l-3 3 1 4-4-2-4 2 1-4-3-3h4l2-4Z" fill="#f472b6" />
      </svg>
    ),
  },
  {
    title: "Corte de Uñas y Cuidado de Patas",
    price: "$20",
    desc: "Corte de uñas seguro y sin estrés, hidratación de almohadillas y cuidado suave para las patas sensibles de tu mascota.",
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
        <path d="M6 28c0-4 2-6 2-6s2 2 2 6v2h-4v-2Z" fill="#fce7f3" stroke="#f472b6" strokeWidth="1.5" />
        <path d="M12 28c0-4 2-6 2-6s2 2 2 6v2h-4v-2Z" fill="#fce7f3" stroke="#f472b6" strokeWidth="1.5" />
        <path d="M18 28c0-4 2-6 2-6s2 2 2 6v2h-4v-2Z" fill="#fce7f3" stroke="#f472b6" strokeWidth="1.5" />
        <path d="M24 28c0-4 2-6 2-6s2 2 2 6v2h-4v-2Z" fill="#fce7f3" stroke="#f472b6" strokeWidth="1.5" />
        <circle cx="10" cy="8" r="5" fill="#fce7f3" stroke="#f472b6" strokeWidth="1.5" />
        <circle cx="10" cy="6" r="1.2" fill="#ec4899" />
        <circle cx="13" cy="6" r="1.2" fill="#ec4899" />
        <path d="M8 10c1 1 3 1 4 0" stroke="#ec4899" strokeWidth="1" strokeLinecap="round" />
        <path d="M10 3c0-2 2-3 2-3" stroke="#f472b6" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Spa y Bienestar",
    price: "$60",
    desc: "El máximo consentimiento: baño de aromaterapia, desenredado de pelaje, cepillado dental, limpieza de oídos y un pañuelo elegante de regalo.",
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
        <circle cx="18" cy="18" r="12" fill="#fce7f3" stroke="#f472b6" strokeWidth="1.5" />
        <circle cx="18" cy="16" r="1.8" fill="#ec4899" />
        <circle cx="23" cy="16" r="1.8" fill="#ec4899" />
        <path d="M12 20c2 3 5 4 8 5s8-2 10-5" stroke="#ec4899" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M13 8c-1-1-2 0-2 2s2 2 2 2M23 8c1-1 2 0 2 2s-2 2-2 2" stroke="#f472b6" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M16 28c0 3 2 5 2 5s2-2 2-5" stroke="#f472b6" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="9" cy="10" r="1" fill="#ec4899" />
        <circle cx="27" cy="10" r="1" fill="#ec4899" />
      </svg>
    ),
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-surface">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center mb-16">
          <span className="text-primary text-sm font-semibold uppercase tracking-wider">Lo Que Ofrecemos</span>
          <h2 className="text-3xl md:text-4xl font-bold text-dark mt-2">Nuestros Servicios</h2>
          <p className="text-dark/60 mt-4 max-w-lg mx-auto">
            Desde un baño rápido hasta un día completo de spa, tenemos todo lo que tu mascota necesita para verse y sentirse increíble.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s) => (
            <div
              key={s.title}
              className="group rounded-2xl bg-white p-8 text-center shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-accent/30"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-accent mb-5 group-hover:bg-primary/10 transition-colors">
                {s.icon}
              </div>
              <h3 className="text-lg font-bold text-dark mb-2">{s.title}</h3>
              <p className="text-primary font-bold text-xl mb-3">{s.price}</p>
              <p className="text-dark/60 text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
