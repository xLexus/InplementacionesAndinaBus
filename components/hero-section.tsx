export function HeroSection() {
  return (
    <section className="relative h-[400px] overflow-hidden bg-gradient-to-br from-primary via-primary/90 to-primary/80">
      <div className="absolute inset-0">
        <img
          src="/modern-bus-terminal-exterior-with-glass-facade-and.jpg"
          alt="Terminal Andina Bus"
          className="h-full w-full object-cover opacity-30"
        />
      </div>
      <div className="relative mx-auto flex h-full max-w-7xl items-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h1 className="text-balance text-4xl font-bold text-primary-foreground sm:text-5xl lg:text-6xl">
            Terminal Andina Bus
          </h1>
          <p className="mt-4 text-pretty text-lg text-primary-foreground/90 sm:text-xl">
            Conectando destinos, acercando personas
          </p>
        </div>
      </div>
    </section>
  )
}
