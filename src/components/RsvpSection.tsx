"use client";

import { Check, Loader2, X } from "lucide-react";
import { useState } from "react";

interface RsvpSectionProps {
  slug: string;
  passes?: number;
  initialAttendance?: string | null;
}

export function RsvpSection({
  slug,
  passes,
  initialAttendance,
}: RsvpSectionProps) {
  const [attendance, setAttendance] = useState(
    initialAttendance ?? "PENDIENTE"
  );
  const [editing, setEditing] = useState(
    !initialAttendance || initialAttendance === "PENDIENTE"
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (nextStatus: "CONFIRMADO" | "RECHAZADO") => {
    setSaving(true);
    setError(null);

    try {
      const response = await fetch(
        `/api/invitados/${encodeURIComponent(slug)}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            asistencia: nextStatus,
          }),
        }
      );

      const payload = (await response.json()) as {
        invitado?: { asistencia?: string | null };
        error?: string;
      };

      if (!response.ok) {
        throw new Error(payload.error ?? "No se pudo guardar tu respuesta.");
      }

      setAttendance(payload.invitado?.asistencia ?? nextStatus);
      setEditing(false);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "No se pudo guardar tu respuesta."
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <section
      aria-label="Confirmación de asistencia"
      className="relative z-10 mt-10 flex w-full max-w-md flex-col items-center border-t border-gold/55 pt-8 text-center sm:mt-12 sm:pt-10"
    >
      <p className="font-serif text-[10px] uppercase tracking-[0.22em] text-gold-warm sm:text-xs">
        Confirmación de asistencia
      </p>

      {!editing && attendance !== "PENDIENTE" ? (
        <div className="mt-4 flex w-full flex-col items-center border border-gold/55 bg-ivory/85 px-5 py-6">
          <div
            className={`flex h-10 w-10 items-center justify-center rounded-full border ${
              attendance === "CONFIRMADO"
                ? "border-sage/50 bg-sage/15 text-sage-deep"
                : "border-navy/25 bg-navy/10 text-navy"
            }`}
          >
            {attendance === "CONFIRMADO" ? (
              <Check className="h-5 w-5" aria-hidden="true" />
            ) : (
              <X className="h-5 w-5" aria-hidden="true" />
            )}
          </div>

          <h3 className="mt-3 font-serif text-lg font-medium text-navy sm:text-xl">
            {attendance === "CONFIRMADO"
              ? "¡Asistencia confirmada!"
              : "Respuesta registrada"}
          </h3>

          <p className="mt-1 font-serif text-xs leading-relaxed text-navy-soft sm:text-sm">
            {attendance === "CONFIRMADO"
              ? `Nos alegra muchísimo contar contigo${
                  typeof passes === "number"
                    ? ` (${passes} ${passes === 1 ? "pase" : "pases"})`
                    : ""
                }.`
              : "Lamentamos que no puedas acompañarnos. ¡Gracias por avisarnos!"}
          </p>

          <button
            type="button"
            onClick={() => setEditing(true)}
            className="mt-4 font-serif text-[11px] uppercase tracking-[0.16em] text-gold-deep underline underline-offset-4 transition-colors hover:text-navy"
          >
            Cambiar respuesta
          </button>
        </div>
      ) : (
        <div className="mt-4 flex w-full flex-col items-center">
          <p className="font-serif text-xs leading-relaxed text-navy-soft sm:text-sm">
            Por favor confirma tu asistencia
            {typeof passes === "number"
              ? ` (${passes} ${passes === 1 ? "pase reservado" : "pases reservados"})`
              : ""}
          </p>

          {error && (
            <p className="mt-3 font-serif text-xs text-navy">{error}</p>
          )}

          <div className="mt-5 grid w-full grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              type="button"
              disabled={saving}
              onClick={() => void handleSubmit("CONFIRMADO")}
              className="inline-flex items-center justify-center gap-2 border border-navy bg-navy px-4 py-2.5 font-serif text-xs uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-navy-deep disabled:opacity-50"
            >
              {saving ? (
                <Loader2
                  className="h-3.5 w-3.5 animate-spin"
                  aria-hidden="true"
                />
              ) : (
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>Confirmar asistencia</span>
            </button>

            <button
              type="button"
              disabled={saving}
              onClick={() => void handleSubmit("RECHAZADO")}
              className="inline-flex items-center justify-center gap-2 border border-gold bg-ivory/90 px-4 py-2.5 font-serif text-xs uppercase tracking-[0.16em] text-navy-soft transition-colors hover:bg-cream disabled:opacity-50"
            >
              <span>No podré asistir</span>
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
