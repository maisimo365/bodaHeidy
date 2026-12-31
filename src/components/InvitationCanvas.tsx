import { ExternalLink, MapPin } from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";
import { RsvpSection } from "./RsvpSection";
import { WeddingCountdown } from "./WeddingCountdown";

const LOCATIONS = [
  {
    id: "ceremonia",
    label: "Ceremonia",
    venue: 'Iglesia de Dios Reformada "Arocagua"',
    time: "10:30",
    mapsUrl: "https://maps.app.goo.gl/oujz2XyNQAdCnK3p6",
    embedUrl:
      "https://www.google.com/maps?q=-17.376187,-66.1070873&z=16&output=embed",
  },
  {
    id: "recepcion",
    label: "Recepción",
    venue: "Hacienda Emma - Salón de Eventos",
    time: "15:30",
    mapsUrl: "https://maps.app.goo.gl/ydVAjsmFFu4hZBJZ9",
    embedUrl:
      "https://www.google.com/maps?q=-17.3550541,-66.2126147&z=16&output=embed",
  },
] as const;

interface InvitationCanvasProps {
  slug?: string;
  guestName?: string;
  passes?: number;
  initialAttendance?: string | null;
}

interface InvitationCardProps {
  children: ReactNode;
  ariaLabel?: string;
  showFlowers?: boolean;
}

/** Tarjeta de invitación con marco dorado doble, flores en esquinas y fondo acuarela. */
function InvitationCard({
  children,
  ariaLabel,
  showFlowers = true,
}: InvitationCardProps) {
  return (
    <section
      aria-label={ariaLabel}
      className="relative w-full max-w-2xl @container bg-ivory/95 shadow-[0_20px_60px_-20px_rgba(15,38,71,0.18)]"
    >
      {/* Mesa principal de xd.vectorcraft. Las esquinas escalan con el ancho. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 text-gold">
        <svg
          viewBox="0 0 368.5 46"
          className="absolute top-0 w-full"
          fill="none"
          stroke="currentColor"
        >
          <path d="M79.46 19.84H331.65C331.65 29.24 339.27 36.85 348.66 36.85V46" />
          <path opacity=".7" d="M176.77 15.59H315.66 M338.41 27.44C341.43 31.51 345.23 32.6 350.07 32.6 M352.91 45.32V46" />
        </svg>
        <svg
          viewBox="0 475 368.5 35.24"
          className="absolute bottom-0 w-full"
          fill="none"
          stroke="currentColor"
        >
          <path d="M196.67 488.46H35.59C35.59 481.71 30.22 476.24 23.61 476.24V475" />
          <path opacity=".7" d="M186.14 493.72H32.6V492.71 M30.51 487.93C29.75 483.78 25.42 480.6 20.19 480.6H16.71V475" />
        </svg>
        {/* Una unidad del dibujo equivale a 100 / 368.5 unidades cqw. */}
        <span className="absolute top-[12.48cqw] right-[5.25%] bottom-[50.41%] w-[0.2714%] bg-current" />
        <span className="absolute top-[12.48cqw] right-[4.095%] bottom-[50.41%] w-[0.2714%] bg-gradient-to-b from-gold/70 to-transparent" />
        <span className="absolute top-[44.43%] bottom-[9.55cqw] left-[6.27%] w-[0.2714%] bg-current" />
        <span className="absolute top-[47.49%] bottom-[9.55cqw] left-[4.4%] w-[0.2714%] bg-gradient-to-t from-gold/70 to-transparent" />
      </div>
      {showFlowers && (
        <>
          <Image
            src="/flores-corner.png"
            alt=""
            width={369}
            height={510}
            aria-hidden="true"
            priority
            className="pointer-events-none absolute top-0 left-0 z-20 h-auto w-72 select-none sm:w-[28rem] md:w-[32rem]"
          />
          <Image
            src="/flores-corner.png"
            alt=""
            width={369}
            height={510}
            aria-hidden="true"
            priority
            className="pointer-events-none absolute right-0 bottom-0 z-20 h-auto w-72 rotate-180 select-none sm:w-[28rem] md:w-[32rem]"
          />
        </>
      )}
      <div className="relative flex w-full flex-col items-center justify-center overflow-hidden bg-[linear-gradient(180deg,rgba(250,246,235,0.98)_0%,rgba(244,236,218,0.55)_50%,rgba(250,246,235,0.98)_100%)] px-[9%] py-[max(3.625rem,14cqw)] text-center">
        <Image
          src="/provisional.webp"
          alt=""
          fill
          aria-hidden="true"
          priority
          className="pointer-events-none scale-105 object-cover object-center opacity-15 blur-sm mix-blend-multiply"
        />
        {children}
      </div>
    </section>
  );
}

export function InvitationCanvas({
  slug,
  guestName,
  passes,
  initialAttendance,
}: InvitationCanvasProps = {}) {
  return (
    <main className="relative flex min-h-dvh flex-col items-center justify-center overflow-x-hidden bg-ivory p-4 text-navy sm:p-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(21,44,67,0.08),transparent_42%),radial-gradient(circle_at_bottom_right,rgba(15,38,71,0.08),transparent_42%),radial-gradient(circle_at_center,rgba(241,223,185,0.35),transparent_70%)]"
      />

      {/* Tarjeta principal de invitación */}
      <InvitationCard ariaLabel="Invitación de boda">

          <header className="relative z-10 flex max-w-md flex-col items-center">
            {guestName && (
              <div className="mb-5 flex flex-col items-center border-b border-gold/50 pb-4 sm:mb-6">
                <span className="font-serif text-[10px] uppercase tracking-[0.22em] text-gold-warm sm:text-xs">
                  Invitación especial para
                </span>
                <span className="mt-1 font-serif text-lg font-medium tracking-[0.04em] text-navy sm:text-2xl">
                  {guestName}
                </span>
                {typeof passes === "number" && (
                  <span className="mt-1 font-serif text-[10px] uppercase tracking-[0.18em] text-navy-soft/85 sm:text-xs">
                    {passes}{" "}
                    {passes === 1 ? "pase reservado" : "pases reservados"}
                  </span>
                )}
              </div>
            )}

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

          <blockquote className="relative z-10 mt-6 w-full max-w-md text-center font-serif text-xs leading-relaxed tracking-[0.04em] text-navy-soft sm:mt-10 sm:text-base sm:tracking-[0.06em]">
            <cite className="block not-italic">Marcos 10:9</cite>
            <p className="mt-1">
              Por tanto, lo que Dios juntó,
              <br />
              no lo separe el hombre.
            </p>
          </blockquote>

          <div
            aria-label="Sábado 09 de enero de 2027"
            className="relative z-10 mt-8 flex w-full max-w-md items-center justify-center gap-5 font-serif text-navy-soft sm:mt-12 sm:gap-8"
          >
            <div className="flex flex-col items-center">
              <span className="h-px w-full bg-gold" aria-hidden="true" />
              <span className="px-4 py-2 text-[11px] uppercase tracking-[0.16em] sm:px-6 sm:py-2.5 sm:text-sm sm:tracking-[0.18em]">
                SABADO
              </span>
              <span className="h-px w-full bg-gold" aria-hidden="true" />
            </div>

            <div className="flex flex-col items-center border-x border-gold px-5 py-0.5 sm:px-8">
              <span className="text-[11px] tracking-[0.12em] sm:text-sm">Enero</span>
              <span className="my-0.5 text-3xl leading-none text-navy sm:text-5xl">
                09
              </span>
              <span className="text-[11px] tracking-[0.15em] sm:text-sm">2027</span>
            </div>
          </div>

          <section
            aria-label="Padres de los novios"
            className="relative z-10 mt-8 grid w-full max-w-md grid-cols-2 gap-4 text-center font-serif sm:mt-11 sm:gap-8"
          >
            <div>
              <h2 className="text-[10px] uppercase tracking-[0.14em] text-gold-warm sm:text-xs sm:tracking-[0.16em]">
                Padres de la novia
              </h2>
              <div className="mt-2 space-y-1 text-[11px] leading-snug text-navy-soft sm:mt-2.5 sm:text-sm sm:leading-relaxed">
                <p>
                  Concepción Edwin Romero
                  <br />
                  Donaire
                </p>
                <p>Aurelia Menacho Avillo</p>
              </div>
            </div>

            <div>
              <h2 className="text-[10px] uppercase tracking-[0.14em] text-gold-warm sm:text-xs sm:tracking-[0.16em]">
                Padres del novio
              </h2>
              <div className="mt-2 space-y-1 text-[11px] leading-snug text-navy-soft sm:mt-2.5 sm:text-sm sm:leading-relaxed">
                <p>Benedicto Blanco Mamani</p>
                <p>Emiliana Villca Alarcón</p>
              </div>
            </div>
          </section>

          <div
            aria-hidden="true"
            className="relative z-10 mt-8 flex items-center justify-center gap-3 sm:mt-10 sm:gap-4"
          >
            <span className="h-px w-10 bg-gold sm:w-14" />
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-5 w-5 text-gold-muted sm:h-6 sm:w-6"
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
            <span className="h-px w-10 bg-gold sm:w-14" />
          </div>
      </InvitationCard>

      {/* Sección independiente de ubicaciones y confirmación */}
      <InvitationCard ariaLabel="Ubicaciones del evento" showFlowers={false}>
          <div className="relative z-10 flex w-full max-w-md flex-col gap-8 text-center sm:gap-10">
            {LOCATIONS.map((location) => (
              <div key={location.id} className="flex flex-col items-center">
                <div className="flex items-center gap-2 text-gold-warm">
                  <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <p className="font-serif text-[10px] uppercase tracking-[0.2em] text-navy-soft sm:text-xs">
                    {location.label}
                  </p>
                </div>

                <h2 className="mt-1.5 font-serif text-lg font-medium tracking-[0.04em] text-navy sm:text-xl">
                  {location.venue}
                </h2>

                <p className="mt-1 font-serif text-xs uppercase tracking-[0.16em] text-gold-warm sm:text-sm">
                  Hora: {location.time}
                </p>

                <div className="relative mt-4 h-52 w-full overflow-hidden border border-gold/55 bg-cream/40 shadow-sm sm:h-60">
                  <iframe
                    title={`Mapa de ${location.label} - ${location.venue}`}
                    src={location.embedUrl}
                    width="100%"
                    height="100%"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                    className="absolute inset-0 block h-full w-full border-0"
                  />
                </div>

                <a
                  href={location.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 border border-gold bg-ivory/90 px-4 py-2 font-serif text-[11px] uppercase tracking-[0.16em] text-navy transition-colors hover:bg-cream sm:text-xs"
                >
                  <span>Abrir en Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            ))}
          </div>

          {slug && guestName && (
            <RsvpSection
              slug={slug}
              passes={passes}
              initialAttendance={initialAttendance}
            />
          )}
      </InvitationCard>

      {/* Sección de bendición y detalles de los padres */}
      <InvitationCard ariaLabel="Bendición y padres de los novios">
          <p className="relative z-10 font-serif text-[11px] leading-relaxed uppercase tracking-[0.18em] text-navy-soft sm:text-sm sm:tracking-[0.22em]">
            Con la bendición de Dios
            <br />
            y de nuestros padres
          </p>

          <div className="relative z-10 mt-8 grid w-full max-w-md grid-cols-2 gap-4 text-center font-serif sm:mt-10 sm:gap-8">
            <div>
              <h2 className="text-[10px] uppercase tracking-[0.14em] text-gold-warm sm:text-xs sm:tracking-[0.16em]">
                Padres del novio
              </h2>
              <div className="mt-2 space-y-1 text-[11px] leading-snug text-navy-soft sm:mt-2.5 sm:text-sm sm:leading-relaxed">
                <p>Benedicto Blanco Mamani</p>
                <p>Emiliana Villca Alarcón</p>
              </div>
            </div>

            <div>
              <h2 className="text-[10px] uppercase tracking-[0.14em] text-gold-warm sm:text-xs sm:tracking-[0.16em]">
                Padres de la novia
              </h2>
              <div className="mt-2 space-y-1 text-[11px] leading-snug text-navy-soft sm:mt-2.5 sm:text-sm sm:leading-relaxed">
                <p>
                  Concepción Edwin Romero
                  <br />
                  Donaire
                </p>
                <p>Aurelia Menacho Avillo</p>
              </div>
            </div>
          </div>

          <span
            aria-hidden="true"
            className="relative z-10 mt-8 h-px w-full max-w-md bg-gold/75 sm:mt-10"
          />
      </InvitationCard>
    </main>
  );
}
