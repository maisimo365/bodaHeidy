export function InvitationCanvas() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-ivory p-4 text-navy sm:p-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(21,44,67,0.08),transparent_42%),radial-gradient(circle_at_bottom_right,rgba(15,38,71,0.08),transparent_42%),radial-gradient(circle_at_center,rgba(241,223,185,0.35),transparent_70%)]"
      />

      {/* Tarjeta de invitación digital con doble frame dorado */}
      <section className="relative min-h-[calc(100vh-2rem)] w-full max-w-2xl border border-gold/65 bg-ivory/95 p-2.5 shadow-[0_20px_60px_-20px_rgba(15,38,71,0.18)] sm:min-h-[calc(100vh-4rem)] sm:p-3.5">
        <div className="flex h-full min-h-[calc(100vh-3.5rem)] w-full flex-col items-center border border-gold-light/60 bg-[linear-gradient(180deg,rgba(250,246,235,0.98)_0%,rgba(244,236,218,0.55)_50%,rgba(250,246,235,0.98)_100%)] px-6 py-14 text-center sm:min-h-[calc(100vh-5.75rem)] sm:px-12 sm:py-20">
          <header className="flex max-w-md flex-col items-center">
            <p className="font-serif text-xs uppercase tracking-[0.22em] text-navy-soft sm:text-sm">
              Junto con sus familias, están
              <br />
              cordialmente invitados
              <br />a la boda de
            </p>

            <h1 className="mt-8 flex flex-col items-center text-navy sm:mt-10">
              <span className="font-script text-7xl leading-none sm:text-8xl">
                Heidy
              </span>

              <span className="my-2 flex items-center gap-4 sm:my-3">
                <span className="h-px w-12 bg-gold sm:w-16" aria-hidden="true" />
                <span className="font-serif text-sm uppercase tracking-[0.2em] text-navy-soft sm:text-base">
                  Y
                </span>
                <span className="h-px w-12 bg-gold sm:w-16" aria-hidden="true" />
              </span>

              <span className="font-script text-7xl leading-none sm:text-8xl">
                Edwin
              </span>
            </h1>
          </header>

          <blockquote className="mt-10 w-full max-w-md text-left font-serif text-xs leading-relaxed tracking-[0.06em] text-navy-soft sm:mt-12 sm:text-sm">
            <p className="uppercase">
              Porque la paciencia en el amor completa
              <br />
              nuestra obra y no hace
            </p>
            <div className="flex items-baseline justify-between gap-4">
              <span className="uppercase">Íntegros y firmes</span>
              <cite className="not-italic">Sant. 1:4</cite>
            </div>
          </blockquote>

          <div
            aria-label="Sábado 23 de enero de 2027 a las 5:00 PM"
            className="mt-10 grid w-full max-w-md grid-cols-[1fr_auto_1fr] items-center gap-4 font-serif text-navy-soft sm:mt-12 sm:gap-6"
          >
            <div className="flex flex-col items-center">
              <span className="h-px w-full bg-gold" aria-hidden="true" />
              <span className="py-2.5 text-xs uppercase tracking-[0.18em] sm:text-sm">
                SABADO
              </span>
              <span className="h-px w-full bg-gold" aria-hidden="true" />
            </div>

            <div className="flex flex-col items-center border-x border-gold px-5 py-0.5 sm:px-7">
              <span className="text-xs tracking-[0.12em] sm:text-sm">Enero</span>
              <span className="my-0.5 text-4xl leading-none text-navy sm:text-5xl">
                23
              </span>
              <span className="text-xs tracking-[0.15em] sm:text-sm">2027</span>
            </div>

            <div className="flex flex-col items-center">
              <span className="h-px w-full bg-gold" aria-hidden="true" />
              <span className="py-2.5 text-xs tracking-[0.14em] sm:text-sm">
                5:00 PM
              </span>
              <span className="h-px w-full bg-gold" aria-hidden="true" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
