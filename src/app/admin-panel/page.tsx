"use client";

import { useEffect, useState } from "react";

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

  return (
    <main className="min-h-screen bg-white p-6 text-neutral-900 sm:p-10">
      <div className="mx-auto max-w-5xl">
        <h1 className="mb-6 text-2xl font-semibold">Vista de invitados</h1>

        {error && (
          <p className="mb-4 rounded border border-red-200 bg-red-50 p-3 text-sm text-red-700">
            {error}
          </p>
        )}

        {loading ? (
          <p className="text-sm text-neutral-500">Cargando invitados...</p>
        ) : invitados.length === 0 && !error ? (
          <p className="text-sm text-neutral-500">
            No hay invitados registrados.
          </p>
        ) : (
          <div className="overflow-x-auto rounded border border-neutral-200">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="bg-neutral-50 text-neutral-600">
                <tr className="border-b border-neutral-200">
                  <th className="px-4 py-3 font-medium">Nombre</th>
                  <th className="px-4 py-3 font-medium">Slug</th>
                  <th className="px-4 py-3 font-medium">Pases</th>
                  <th className="px-4 py-3 font-medium">Asistencia</th>
                  <th className="px-4 py-3 font-medium">Mensaje</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200">
                {invitados.map((invitado) => (
                  <tr key={invitado.id} className="hover:bg-neutral-50/70">
                    <td className="px-4 py-3 font-medium">{invitado.nombre}</td>
                    <td className="px-4 py-3 font-mono text-xs text-neutral-600">
                      {invitado.slug}
                    </td>
                    <td className="px-4 py-3">{invitado.pases ?? 1}</td>
                    <td className="px-4 py-3">
                      {invitado.asistencia ?? "PENDIENTE"}
                    </td>
                    <td className="px-4 py-3 text-neutral-600">
                      {invitado.mensaje ?? "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  );
}
