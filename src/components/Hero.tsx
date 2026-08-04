export function Hero() {
  return (
    <section
      id="inicio"
      className="relative isolate overflow-hidden"
      aria-label="Coleção em destaque"
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1600&q=80)",
        }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(58,42,45,0.72)_0%,rgba(140,90,98,0.45)_55%,rgba(250,242,244,0.35)_100%)]" />
      <div className="absolute inset-0 opacity-40 [background-image:radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.35),transparent_40%),radial-gradient(circle_at_80%_70%,rgba(255,220,226,0.25),transparent_35%)]" />

      <div className="relative mx-auto flex min-h-[52vh] max-w-6xl flex-col justify-end px-4 py-14 sm:min-h-[48vh] sm:px-6 sm:py-16 md:min-h-[420px]">
        <p className="animate-fade-up mb-3 text-xs font-medium tracking-[0.28em] text-white/80 uppercase">
          Nova temporada
        </p>
        <h1 className="font-display animate-fade-up animation-delay-100 max-w-xl text-4xl leading-tight text-white sm:text-5xl md:text-6xl">
          Coleção Primavera
        </h1>
        <p className="animate-fade-up animation-delay-200 mt-3 max-w-md text-base text-white/90 sm:text-lg">
          Peças exclusivas para brilhar no dia a dia — elegância leve, brilho
          suave.
        </p>
        <a
          href="#vitrine"
          className="animate-fade-up animation-delay-300 mt-7 inline-flex w-fit items-center rounded-full bg-white px-6 py-3 text-sm font-medium tracking-wide text-[var(--ink)] transition hover:bg-[var(--blush)] active:scale-[0.98]"
        >
          Ver peças
        </a>
      </div>
    </section>
  );
}
