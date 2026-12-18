"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";

interface InvitationEnvelopeProps {
  children: ReactNode;
  guestName?: string;
  passes?: number;
}

type EnvelopePhase = "closed" | "unsealing" | "rising" | "revealing" | "opened";

const SPARKLES = [
  { top: "38%", left: "28%", delay: "0ms", size: "h-2 w-2" },
  { top: "32%", left: "68%", delay: "90ms", size: "h-1.5 w-1.5" },
  { top: "24%", left: "46%", delay: "160ms", size: "h-2.5 w-2.5" },
  { top: "48%", left: "20%", delay: "220ms", size: "h-1.5 w-1.5" },
  { top: "44%", left: "78%", delay: "120ms", size: "h-2 w-2" },
  { top: "18%", left: "58%", delay: "260ms", size: "h-1.5 w-1.5" },
] as const;

export function InvitationEnvelope({
  children,
  guestName,
  passes,
}: InvitationEnvelopeProps) {
  const [phase, setPhase] = useState<EnvelopePhase>("closed");
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach(clearTimeout);
    };
  }, []);

  const handleOpen = () => {
    if (phase !== "closed") return;

    setPhase("unsealing");

    timersRef.current.push(
      setTimeout(() => setPhase("rising"), 420),
      setTimeout(() => setPhase("revealing"), 1180),
      setTimeout(() => setPhase("opened"), 1650)
    );
  };

  if (phase === "opened") {
    return (
      <div className="animate-[fadeIn_750ms_cubic-bezier(0.22,1,0.36,1)_both]">
        {children}
      </div>
    );
  }

  const isClosed = phase === "closed";
  const isUnsealing = phase === "unsealing";
  const isRising = phase === "rising";
  const isRevealing = phase === "revealing";
  const flapOpen = isUnsealing || isRising || isRevealing;
  const cardRaised = isRising || isRevealing;

  return (
    <div className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-ivory px-4 py-10 text-navy">
      {/* Fondo ambiental cálido */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-700 bg-[radial-gradient(circle_at_top_left,rgba(21,44,67,0.1),transparent_45%),radial-gradient(circle_at_bottom_right,rgba(15,38,71,0.1),transparent_45%),radial-gradient(circle_at_center,rgba(241,223,185,0.48),transparent_72%)] ${
          isRevealing ? "opacity-40" : "opacity-100"
        }`}
      />

      {/* Flores decorativas en esquinas */}
      <Image
        src="/flores.png"
        alt=""
        width={320}
        height={420}
        aria-hidden="true"
        priority
        className={`pointer-events-none absolute top-0 left-0 h-auto w-36 object-contain object-left-top transition-opacity duration-700 sm:w-56 ${
          isRevealing ? "opacity-0" : "opacity-75"
        }`}
      />
      <Image
        src="/flores.png"
        alt=""
        width={320}
        height={420}
        aria-hidden="true"
        priority
        className={`pointer-events-none absolute right-0 bottom-0 h-auto w-36 rotate-180 object-contain object-left-top transition-opacity duration-700 sm:w-56 ${
          isRevealing ? "opacity-0" : "opacity-75"
        }`}
      />

      {/* Texto introductorio */}
      <div
        className={`relative z-10 mb-8 text-center transition-all duration-500 sm:mb-10 ${
          !isClosed ? "-translate-y-4 opacity-0" : "opacity-100"
        }`}
      >
        <p className="font-serif text-[11px] uppercase tracking-[0.26em] text-gold-warm sm:text-xs">
          {guestName ? "Invitación especial para" : "Con la bendición de Dios y nuestras familias"}
        </p>
        <h1 className="mt-2 font-script text-5xl leading-none text-navy sm:text-6xl">
          {guestName ?? "Heidy & Edwin"}
        </h1>
        {guestName && typeof passes === "number" && (
          <p className="mt-2 font-serif text-[11px] uppercase tracking-[0.2em] text-navy-soft sm:text-xs">
            Válida por {passes} {passes === 1 ? "pase" : "pases"}
          </p>
        )}
      </div>

      {/* Sobre interactivo */}
      <button
        type="button"
        onClick={handleOpen}
        aria-label="Abrir invitación de boda de Heidy y Edwin"
        className={`group relative z-10 w-full max-w-[340px] cursor-pointer focus:outline-none sm:max-w-[440px] ${
          !isClosed ? "pointer-events-none" : ""
        }`}
        style={{ perspective: "1400px" }}
      >
        {/* Destellos dorados al romper el sello */}
        {!isClosed && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-8 z-40"
          >
            {SPARKLES.map((sparkle, index) => (
              <span
                key={index}
                style={{
                  top: sparkle.top,
                  left: sparkle.left,
                  animationDelay: sparkle.delay,
                }}
                className={`absolute ${sparkle.size} rotate-45 bg-gold-light opacity-0 shadow-[0_0_10px_rgba(222,193,134,0.95)] animate-[ping_900ms_ease-out_forwards]`}
              />
            ))}
          </div>
        )}

        <div
          className={`relative aspect-[4/3] w-full transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isRevealing
              ? "translate-y-10 scale-95 opacity-0"
              : isClosed
                ? "group-hover:-translate-y-1.5 group-hover:shadow-[0_34px_80px_-20px_rgba(15,38,71,0.35)]"
                : ""
          } shadow-[0_26px_65px_-18px_rgba(15,38,71,0.3)]`}
        >
          {/* Cuerpo base del sobre con doble filo dorado */}
          <div className="absolute inset-0 border border-gold/80 bg-cream" />
          <div className="pointer-events-none absolute inset-1.5 border border-gold-light/45" />

          {/* Tarjeta interior que sale hacia arriba cuando se abre la solapa */}
          <div
            className={`absolute inset-x-4 top-3 bottom-3 flex flex-col items-center justify-center border border-gold/80 bg-ivory px-4 text-center transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isRevealing
                ? "-translate-y-44 scale-110 shadow-[0_28px_60px_-15px_rgba(15,38,71,0.35)]"
                : cardRaised
                  ? "z-20 -translate-y-28 scale-[1.03] shadow-[0_22px_45px_-14px_rgba(15,38,71,0.28)] sm:-translate-y-36"
                  : "z-10 translate-y-0 shadow-sm"
            }`}
          >
            <div className="flex h-full w-full flex-col items-center justify-center border border-gold-light/60 p-3">
              <span className="font-serif text-[9px] uppercase tracking-[0.22em] text-gold-warm sm:text-[10px]">
                Nuestra Boda
              </span>
              <span className="mt-1 font-script text-3xl text-navy sm:text-4xl">
                Heidy &amp; Edwin
              </span>
              <span className="mt-1.5 h-px w-12 bg-gold/70" />
              <span className="mt-1.5 font-serif text-[10px] tracking-[0.18em] text-navy-soft">
                23 · ENERO · 2027
              </span>
            </div>
          </div>

          {/* Solapa izquierda */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(135deg,#faf6eb_0%,#f1dfb9_100%)]"
            style={{ clipPath: "polygon(0 0, 52% 52%, 0 100%)" }}
          />

          {/* Solapa derecha */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(225deg,#faf6eb_0%,#f1dfb9_100%)]"
            style={{ clipPath: "polygon(100% 0, 48% 52%, 100% 100%)" }}
          />

          {/* Solapa inferior */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(0deg,#f4ecda_0%,#faf6eb_85%)]"
            style={{ clipPath: "polygon(0 100%, 50% 45%, 100% 100%)" }}
          />

          {/* Líneas doradas sutiles de los pliegues inferiores */}
          <svg
            aria-hidden="true"
            viewBox="0 0 400 300"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 z-10 h-full w-full"
          >
            <line
              x1="0"
              y1="300"
              x2="200"
              y2="135"
              stroke="rgba(198,166,113,0.55)"
              strokeWidth="1"
            />
            <line
              x1="400"
              y1="300"
              x2="200"
              y2="135"
              stroke="rgba(198,166,113,0.55)"
              strokeWidth="1"
            />
          </svg>

          {/* Solapa superior triangular que se abre en 3D */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 origin-top transition-transform duration-600 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              transformStyle: "preserve-3d",
              transform: flapOpen ? "rotateX(178deg)" : "rotateX(0deg)",
              zIndex: flapOpen ? 5 : 20,
            }}
          >
            <div
              className="absolute inset-0 bg-[linear-gradient(180deg,#faf6eb_0%,#f1dfb9_100%)] drop-shadow-[0_8px_14px_rgba(15,38,71,0.16)]"
              style={{ clipPath: "polygon(0 0, 100% 0, 50% 56%)" }}
            />
            <svg
              viewBox="0 0 400 300"
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full"
            >
              <polyline
                points="0,0 200,168 400,0"
                fill="none"
                stroke="rgba(198,166,113,0.8)"
                strokeWidth="1.25"
              />
            </svg>
          </div>

          {/* Sello de lacre orgánico premium con relieve, corona floral y destello */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute top-[54%] left-1/2 z-30 h-24 w-24 -translate-x-1/2 -translate-y-1/2 transition-all duration-400 ease-out sm:h-28 sm:w-28 ${
              !isClosed
                ? "scale-125 opacity-0"
                : "group-hover:scale-105"
            }`}
          >
            {/* Onda de luz dorada al abrir */}
            {!isClosed && (
              <span className="absolute inset-0 rounded-full border-2 border-gold-light animate-ping" />
            )}

            {/* Halo dorado suave detrás del sello */}
            <div className="absolute inset-2 rounded-full bg-gold-light/25 blur-md transition-opacity duration-500 group-hover:bg-gold-light/45" />

            <svg
              viewBox="0 0 120 120"
              className="relative h-full w-full drop-shadow-[0_10px_18px_rgba(15,38,71,0.45)]"
            >
              <defs>
                <radialGradient id="waxBody" cx="35%" cy="30%" r="70%">
                  <stop offset="0%" stopColor="#2c4d7a" />
                  <stop offset="48%" stopColor="#152c43" />
                  <stop offset="85%" stopColor="#0f2647" />
                  <stop offset="100%" stopColor="#081426" />
                </radialGradient>

                <radialGradient id="waxInner" cx="62%" cy="65%" r="65%">
                  <stop offset="0%" stopColor="#223e66" />
                  <stop offset="65%" stopColor="#122742" />
                  <stop offset="100%" stopColor="#09172b" />
                </radialGradient>

                <linearGradient
                  id="goldFoil"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#f7e8c4" />
                  <stop offset="45%" stopColor="#dec186" />
                  <stop offset="75%" stopColor="#b3945a" />
                  <stop offset="100%" stopColor="#f1dfb9" />
                </linearGradient>

                <clipPath id="sealClip">
                  <circle cx="60" cy="60" r="38" />
                </clipPath>
              </defs>

              <path
                d="M60 7 C70 6, 79 11, 86 15 C95 19, 104 25, 107 35 C110 43, 114 51, 113 61 C112 70, 108 79, 104 87 C99 95, 92 103, 83 107 C74 111, 66 114, 56 113 C47 112, 38 109, 30 104 C22 99, 15 92, 12 83 C8 74, 6 65, 8 55 C9 46, 12 37, 17 29 C22 21, 29 15, 38 12 C46 9, 53 8, 60 7 Z"
                fill="url(#waxBody)"
                stroke="rgba(222,193,134,0.38)"
                strokeWidth="1"
              />

              <path
                d="M22 36 C28 23, 42 14, 59 13 C74 12, 88 19, 96 31"
                fill="none"
                stroke="rgba(255,255,255,0.22)"
                strokeWidth="2"
                strokeLinecap="round"
              />

              <circle
                cx="60"
                cy="60"
                r="38"
                fill="url(#waxInner)"
                stroke="url(#goldFoil)"
                strokeWidth="1.8"
              />
              <circle
                cx="60"
                cy="60"
                r="33.5"
                fill="none"
                stroke="rgba(222,193,134,0.45)"
                strokeWidth="0.75"
                strokeDasharray="2 2.5"
              />

              <g
                fill="none"
                stroke="url(#goldFoil)"
                strokeWidth="1.15"
                strokeLinecap="round"
                opacity="0.92"
              >
                <path d="M56 86 C42 84, 33 73, 33 59 C33 48, 39 39, 47 35" />
                <path d="M36 71 C32 69, 30 66, 31 62" />
                <path d="M34 61 C30 58, 29 54, 31 51" />
                <path d="M37 51 C34 47, 34 43, 37 41" />
                <path d="M43 42 C41 38, 42 35, 45 34" />
                <path d="M44 80 C41 77, 40 73, 42 71" />

                <path d="M64 86 C78 84, 87 73, 87 59 C87 48, 81 39, 73 35" />
                <path d="M84 71 C88 69, 90 66, 89 62" />
                <path d="M86 61 C90 58, 91 54, 89 51" />
                <path d="M83 51 C86 47, 86 43, 83 41" />
                <path d="M77 42 C79 38, 78 35, 75 34" />
                <path d="M76 80 C79 77, 80 73, 78 71" />
              </g>

              <text
                x="60"
                y="64"
                textAnchor="middle"
                fill="url(#goldFoil)"
                className="font-serif text-[16px] font-semibold tracking-[0.08em]"
                style={{
                  filter: "drop-shadow(0 1px 1px rgba(0,0,0,0.65))",
                }}
              >
                H&amp;E
              </text>

              <path
                d="M60 28 L61.8 32 L65.8 33.8 L61.8 35.6 L60 39.6 L58.2 35.6 L54.2 33.8 L58.2 32 Z"
                fill="url(#goldFoil)"
                opacity="0.85"
              />

              <g clipPath="url(#sealClip)">
                <rect
                  x="0"
                  y="-10"
                  width="26"
                  height="140"
                  fill="rgba(255,250,235,0.2)"
                  className="animate-[sealShimmer_4.5s_ease-in-out_infinite]"
                />
              </g>
            </svg>
          </div>
        </div>
      </button>

      {/* Indicador inferior */}
      <div
        className={`relative z-10 mt-8 flex flex-col items-center gap-2 transition-all duration-500 sm:mt-10 ${
          !isClosed ? "translate-y-2 opacity-0" : "opacity-100"
        }`}
      >
        <span className="h-px w-10 bg-gold/60" aria-hidden="true" />
        <p className="animate-pulse font-serif text-xs uppercase tracking-[0.22em] text-navy-soft sm:text-sm">
          Toca el sello para abrir tu invitación
        </p>
      </div>
    </div>
  );
}
