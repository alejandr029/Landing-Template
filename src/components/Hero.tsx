export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="/Images/Imq1.jpg"
          alt="Perro feliz después del grooming"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark/50 via-dark/30 to-light" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto pt-20">
        <div className="inline-flex items-center gap-2 rounded-full bg-white/20 backdrop-blur-sm px-4 py-2 text-sm text-white mb-8 border border-white/20">
          <span className="text-lg">🐾</span>
          Donde Cada Mascota Se Siente Como En Familia
        </div>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white mb-6 leading-tight">
          Consiente a Tu
          <br />
          <span className="text-primary">Amigo Peludo</span>
        </h1>

        <p className="text-lg text-white/80 mb-10 max-w-xl mx-auto leading-relaxed">
          Servicios profesionales de grooming con amor y cuidado. Dale a tu mascota la experiencia de spa que se merece.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#services"
            className="rounded-full bg-primary px-8 py-4 text-base font-semibold text-white hover:bg-primary-dark transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
          >
            Explorar Servicios
          </a>
          <a
            href="#contact"
            className="rounded-full bg-white/10 backdrop-blur-sm border border-white/30 px-8 py-4 text-base font-semibold text-white hover:bg-white/20 transition-all"
          >
            Contáctanos
          </a>
        </div>

        <div className="mt-16 flex items-center justify-center gap-10 text-white/60">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">5k+</div>
            <div className="text-xs">Mascotas Felices</div>
          </div>
          <div className="w-px h-10 bg-white/20" />
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">10+</div>
            <div className="text-xs">Años de Exp</div>
          </div>
          <div className="w-px h-10 bg-white/20" />
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">⭐ 4.9</div>
            <div className="text-xs">Calificación</div>
          </div>
        </div>
      </div>
    </section>
  );
}
