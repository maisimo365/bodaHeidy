import Image from "next/image";
import { WeddingCountdown } from "./WeddingCountdown";

export function InvitationCanvas() {
  return (
    <main className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-ivory p-4 text-navy sm:p-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(21,44,67,0.08),transparent_42%),radial-gradient(circle_at_bottom_right,rgba(15,38,71,0.08),transparent_42%),radial-gradient(circle_at_center,rgba(241,223,185,0.35),transparent_70%)]"
      />

      {/* Tarjeta de invitación digital con doble frame dorado */}
      <section className="relative w-full max-w-2xl border border-gold/65 bg-ivory/95 p-2 shadow-[0_20px_60px_-20px_rgba(15,38,71,0.18)] sm:p-3.5">
        <div className="relative flex w-full flex-col items-center justify-center overflow-hidden border border-gold-light/60 bg-[linear-gradient(180deg,rgba(250,246,235,0.98)_0%,rgba(244,236,218,0.55)_50%,rgba(250,246,235,0.98)_100%)] px-5 py-12 text-center sm:px-12 sm:py-20">
          <Image
            src="/provisional.webp"
            alt=""
            fill
            aria-hidden="true"
            priority
            className="pointer-events-none scale-105 object-cover object-center opacity-15 blur-sm mix-blend-multiply"
          />

          <header className="relative z-10 flex max-w-md flex-col items-center">
            <p className="font-serif text-[11px] leading-relaxed uppercase tracking-[0.18em] text-navy-soft sm:text-sm sm:tracking-[0.22em]">
              Junto con sus familias, están
              <br />
              cordialmente invitados
              <br />a la boda de
            </p>

            <h1 className="mt-7 flex flex-col items-center text-navy sm:mt-10">
              <span className="font-script text-6xl leading-[0.95] sm:text-8xl sm:leading-none">
                Heidy
              </span>

              <span className="my-2 flex items-center gap-3 sm:my-3 sm:gap-4">
                <span className="h-px w-10 bg-gold sm:w-16" aria-hidden="true" />
                <span className="font-serif text-xs uppercase tracking-[0.2em] text-navy-soft sm:text-base">
                  Y
                </span>
                <span className="h-px w-10 bg-gold sm:w-16" aria-hidden="true" />
              </span>

              <span className="font-script text-6xl leading-[0.95] sm:text-8xl sm:leading-none">
                Edwin
              </span>
            </h1>
          </header>

          <WeddingCountdown />

          <blockquote className="relative z-10 mt-6 w-full max-w-md text-left font-serif text-[10px] leading-relaxed tracking-[0.04em] text-navy-soft sm:mt-10 sm:text-sm sm:tracking-[0.06em]">
            <p className="uppercase">
              Porque la paciencia en el amor completa
              <br />
              nuestra obra y no hace
            </p>
            <div className="flex items-baseline justify-between gap-4">
              <span className="uppercase">Íntegros y firmes</span>
              <cite className="shrink-0 not-italic">Sant. 1:4</cite>
            </div>
          </blockquote>

          <div
            aria-label="Sábado 23 de enero de 2027 a las 5:00 PM"
            className="relative z-10 mt-8 grid w-full max-w-md grid-cols-[1fr_auto_1fr] items-center gap-3 font-serif text-navy-soft sm:mt-12 sm:gap-6"
          >
            <div className="flex flex-col items-center">
              <span className="h-px w-full bg-gold" aria-hidden="true" />
              <span className="py-2 text-[11px] uppercase tracking-[0.16em] sm:py-2.5 sm:text-sm sm:tracking-[0.18em]">
                SABADO
              </span>
              <span className="h-px w-full bg-gold" aria-hidden="true" />
            </div>

            <div className="flex flex-col items-center border-x border-gold px-4 py-0.5 sm:px-7">
              <span className="text-[11px] tracking-[0.12em] sm:text-sm">Enero</span>
              <span className="my-0.5 text-3xl leading-none text-navy sm:text-5xl">
                23
              </span>
              <span className="text-[11px] tracking-[0.15em] sm:text-sm">2027</span>
            </div>

            <div className="flex flex-col items-center">
              <span className="h-px w-full bg-gold" aria-hidden="true" />
              <span className="py-2 text-[11px] tracking-[0.12em] sm:py-2.5 sm:text-sm sm:tracking-[0.14em]">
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
