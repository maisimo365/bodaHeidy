"use client";

import { Check, Link2, Loader2 } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

const INVITATION_BASE_URL = "https://edwinyheidy.amplify.app";

interface Invitado {
  id: number;
  nombre: string;
  slug: string;
  pases: number | null;
  asistencia: string | null;
  mensaje: string | null;
}

export default function AdminPanelPage() {
  const [invitados, setInvitados] = useState<Invitado[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [nombre, setNombre] = useState("");
  const [pases, setPases] = useState(1);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<number | null>(null);

  useEffect(() => {
    let active = true;

    async function loadInvitados() {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch("/api/invitados", { cache: "no-store" });
        const payload = (await response.json()) as {
          invitados?: Invitado[];
          error?: string;
        };

        if (!response.ok) {
          throw new Error(payload.error ?? "Error al cargar invitados");
        }

        if (active) {
          setInvitados(payload.invitados ?? []);
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error ? err.message : "Error al cargar invitados"
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    void loadInvitados();

    return () => {
      active = false;
    };
  }, []);

  const handleCreateInvitado = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedNombre = nombre.trim();
    if (!trimmedNombre) {
      setFormError("Ingresa el nombre del invitado.");
      return;
    }

    setSaving(true);
    setFormError(null);

    try {
      const response = await fetch("/api/invitados", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre: trimmedNombre, pases }),
      });
      const payload = (await response.json()) as {
        invitado?: Invitado;
        error?: string;
      };

      if (!response.ok || !payload.invitado) {
        throw new Error(payload.error ?? "Error al guardar invitado");
      }

      const created = payload.invitado;
      setInvitados((prev) =>
        [...prev, created].sort((a, b) =>
          a.nombre.localeCompare(b.nombre, "es")
        )
      );
      setNombre("");
      setPases(1);
      setShowForm(false);
    } catch (err) {
      setFormError(
        err instanceof Error ? err.message : "Error al guardar invitado"
      );
    } finally {
      setSaving(false);
    }
  };

  const handleCopyLink = async (id: number, slug: string) => {
    const cleanSlug = slug.replace(/^\/+/, "");
    const baseUrl =
      typeof window !== "undefined"
        ? window.location.origin
        : INVITATION_BASE_URL;
    const fullUrl = `${baseUrl}/${cleanSlug}`;
    await navigator.clipboard.writeText(fullUrl);
    setCopiedId(id);
    setTimeout(() => {
      setCopiedId((prev) => (prev === id ? null : prev));
    }, 1500);
  };

  return (
    <main className="relative flex min-h-dvh items-start justify-center overflow-x-hidden bg-ivory p-4 py-8 text-navy sm:p-8 sm:py-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(21,44,67,0.08),transparent_42%),radial-gradient(circle_at_bottom_right,rgba(15,38,71,0.08),transparent_42%),radial-gradient(circle_at_center,rgba(241,223,185,0.35),transparent_70%)]"
      />

      {/* Tarjeta con fondo marfil, flores en esquinas y acentos en azul marino */}
      <section className="relative w-full max-w-5xl overflow-hidden border border-gold/65 bg-ivory/95 p-2 shadow-[0_20px_60px_-20px_rgba(15,38,71,0.22)] sm:p-3.5">
        <div className="relative z-20 border border-gold-light/60 bg-[linear-gradient(180deg,rgba(250,246,235,0.94)_0%,rgba(244,236,218,0.5)_50%,rgba(250,246,235,0.94)_100%)] px-4 py-10 sm:px-12 sm:py-14">
          <header className="mb-8 flex flex-col items-center text-center">
            <p className="font-script text-4xl leading-none text-navy sm:text-5xl">
              Heidy &amp; Edwin
            </p>
            <div className="my-3 flex items-center gap-3">
              <span
                className="h-px w-10 bg-gold sm:w-14"
                aria-hidden="true"
              />
              <span className="font-serif text-[10px] uppercase tracking-[0.22em] text-dusty-blue sm:text-xs">
                Lista oficial
              </span>
              <span
                className="h-px w-10 bg-gold sm:w-14"
                aria-hidden="true"
              />
            </div>
            <h1 className="font-serif text-2xl font-medium tracking-[0.04em] text-navy sm:text-3xl">
              Vista de invitados
            </h1>
          </header>

          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-y border-gold/45 py-2.5">
            <div className="flex flex-wrap items-center gap-4 font-serif text-xs uppercase tracking-[0.14em] text-navy-soft sm:gap-6">
              <span>
                Invitados:{" "}
                <strong className="font-semibold text-navy tabular-nums">
                  {invitados.length}
                </strong>
              </span>
              <span>
                Total pases:{" "}
                <strong className="font-semibold text-navy tabular-nums">
                  {invitados.reduce((acc, item) => acc + (item.pases ?? 1), 0)}
                </strong>
              </span>
            </div>

            <button
              type="button"
              onClick={() => setShowForm((prev) => !prev)}
              aria-expanded={showForm}
              className="border border-navy bg-navy px-4 py-2 font-serif text-xs uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-navy-deep sm:text-sm"
            >
              Nuevo Invitado
            </button>
          </div>

          {showForm && (
            <form
              onSubmit={(e) => void handleCreateInvitado(e)}
              className="mb-6 border border-powder-blue/65 bg-powder-blue/10 p-4 sm:p-5"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="flex flex-col gap-1.5 text-left">
                  <span className="font-serif text-xs uppercase tracking-[0.15em] text-navy-soft">
                    Nombre
                  </span>
                  <input
                    type="text"
                    required
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    placeholder="Nombre del invitado"
                    className="border border-powder-blue/70 bg-white px-3 py-2 font-serif text-sm text-navy placeholder:text-dusty-blue/70 focus:border-navy focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1.5 text-left">
                  <span className="font-serif text-xs uppercase tracking-[0.15em] text-navy-soft">
                    Pases
                  </span>
                  <select
                    value={pases}
                    onChange={(e) => setPases(Number(e.target.value))}
                    className="border border-powder-blue/70 bg-white px-3 py-2 font-serif text-sm tabular-nums text-navy focus:border-navy focus:outline-none"
                  >
                    {Array.from({ length: 15 }, (_, index) => index + 1).map(
                      (count) => (
                        <option key={count} value={count}>
                          {count} {count === 1 ? "pase" : "pases"}
                        </option>
                      )
                    )}
                  </select>
                </label>
              </div>

              {formError && (
                <p className="mt-3 font-serif text-xs text-navy">
                  {formError}
                </p>
              )}

              <div className="mt-4 flex justify-end gap-3">
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => {
                    setFormError(null);
                    setShowForm(false);
                  }}
                  className="border border-powder-blue bg-white px-4 py-1.5 font-serif text-xs uppercase tracking-[0.14em] text-navy-soft transition-colors hover:bg-powder-blue/15 disabled:opacity-50"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 border border-navy bg-navy px-4 py-1.5 font-serif text-xs uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-navy-deep disabled:opacity-50"
                >
                  {saving && (
                    <Loader2
                      className="h-3.5 w-3.5 animate-spin"
                      aria-hidden="true"
                    />
                  )}
                  <span>{saving ? "Guardando..." : "Guardar"}</span>
                </button>
              </div>
            </form>
          )}

          {error && (
            <p className="mb-6 border border-navy/25 bg-powder-blue/15 p-3 text-center font-serif text-sm text-navy">
              {error}
            </p>
          )}

          {loading ? (
            <div className="flex flex-col items-center justify-center gap-3 py-10">
              <Loader2
                className="h-7 w-7 animate-spin text-navy"
                aria-hidden="true"
              />
              <p className="font-serif text-sm tracking-[0.08em] text-navy-soft">
                Cargando invitados...
              </p>
            </div>
          ) : invitados.length === 0 && !error ? (
            <p className="py-8 text-center font-serif text-sm tracking-[0.08em] text-navy-soft">
              No hay invitados registrados.
            </p>
          ) : (
            <div className="overflow-x-auto border border-gold/60 bg-ivory/90 shadow-[0_12px_36px_-18px_rgba(15,38,71,0.18)]">
              <table className="w-full border-collapse text-left text-sm">
                <thead className="border-b-2 border-gold/70 bg-navy font-serif text-xs uppercase tracking-[0.16em] text-ivory">
                  <tr>
                    <th className="w-14 px-5 py-4 text-center font-medium">
                      #
                    </th>
                    <th className="px-5 py-4 font-medium">Nombre</th>
                    <th className="px-5 py-4 text-center font-medium">Pases</th>
                    <th className="px-5 py-4 font-medium">Asistencia</th>
                    <th className="px-5 py-4 text-right font-medium">Enlace</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gold-light/45">
                  {invitados.map((invitado, index) => {
                    const status = invitado.asistencia ?? "PENDIENTE";
                    const pasesCount = invitado.pases ?? 1;
                    const isCopied = copiedId === invitado.id;
                    const dotColor =
                      status === "CONFIRMADO"
                        ? "bg-sage"
                        : status === "RECHAZADO"
                          ? "bg-navy-soft/60"
                          : "bg-gold";

                    return (
                      <tr
                        key={invitado.id}
                        className="transition-colors even:bg-cream/30 hover:bg-powder-blue/15"
                      >
                        <td className="px-5 py-3.5 text-center font-serif text-sm tabular-nums text-dusty-blue">
                          {index + 1}
                        </td>
                        <td className="px-5 py-3.5 font-serif text-base font-medium text-navy">
                          {invitado.nombre}
                        </td>
                        <td className="px-5 py-3.5 text-center font-serif text-sm tabular-nums text-navy-soft">
                          {pasesCount} {pasesCount === 1 ? "pase" : "pases"}
                        </td>
                        <td className="px-5 py-3.5 font-serif text-xs uppercase tracking-[0.15em] text-navy-soft">
                          <span className="inline-flex items-center gap-2">
                            <span
                              className={`h-2 w-2 rounded-full ${dotColor}`}
                              aria-hidden="true"
                            />
                            {status}
                          </span>
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          <button
                            type="button"
                            onClick={() =>
                              void handleCopyLink(invitado.id, invitado.slug)
                            }
                            title={`Copiar enlace /${invitado.slug}`}
                            className={`inline-flex items-center gap-1.5 border px-3 py-1.5 font-serif text-[11px] uppercase tracking-[0.14em] transition-colors ${
                              isCopied
                                ? "border-sage bg-sage/15 text-sage-deep"
                                : "border-navy/35 bg-white/80 text-navy hover:bg-navy hover:text-ivory"
                            }`}
                          >
                            {isCopied ? (
                              <Check
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                            ) : (
                              <Link2
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                            )}
                            <span>{isCopied ? "Copiado" : "Copiar link"}</span>
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Arreglo floral superior izquierdo */}
        <Image
          src="/flores.png"
          alt=""
          width={360}
          height={480}
          aria-hidden="true"
          priority
          className="pointer-events-none absolute top-0 left-0 z-10 h-auto w-36 object-contain object-left-top opacity-90 sm:w-64"
        />

        {/* Arreglo floral inferior derecho */}
        <Image
          src="/flores.png"
          alt=""
          width={360}
          height={480}
          aria-hidden="true"
          priority
          className="pointer-events-none absolute right-0 bottom-0 z-10 h-auto w-36 rotate-180 object-contain object-left-top opacity-90 sm:w-64"
        />
      </section>
    </main>
  );
}
