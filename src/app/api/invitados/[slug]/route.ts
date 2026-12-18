import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const ALLOWED_STATUSES = new Set(["CONFIRMADO", "RECHAZADO"]);

export async function PATCH(
  request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const backendUrl = process.env.AMPLIFY_BACKEND_URL;
  const publishableKey = process.env.AMPLIFY_BACKEND_PUBLISHABLE_KEY;

  if (!backendUrl || !publishableKey) {
    return NextResponse.json(
      {
        error:
          "Faltan AMPLIFY_BACKEND_URL o AMPLIFY_BACKEND_PUBLISHABLE_KEY en el entorno.",
      },
      { status: 500 }
    );
  }

  const { slug } = await context.params;
  const body = (await request.json().catch(() => null)) as {
    asistencia?: unknown;
    mensaje?: unknown;
  } | null;

  const asistencia =
    typeof body?.asistencia === "string" ? body.asistencia.toUpperCase() : "";

  if (!ALLOWED_STATUSES.has(asistencia)) {
    return NextResponse.json(
      { error: "Estado de asistencia inválido." },
      { status: 400 }
    );
  }

  const baseUrl = backendUrl.replace(/\/+$/, "");
  const response = await fetch(
    `${baseUrl}/rest/invitados?slug=eq.${encodeURIComponent(slug)}`,
    {
      method: "PATCH",
      headers: {
        apikey: publishableKey,
        "Content-Type": "application/json",
        Prefer: "return=representation",
      },
      body: JSON.stringify({
        asistencia,
      }),
      cache: "no-store",
    }
  );

  if (!response.ok) {
    const detail = await response.text();
    return NextResponse.json(
      { error: `Error al actualizar asistencia (${response.status}): ${detail}` },
      { status: response.status }
    );
  }

  const updated = (await response.json()) as unknown[];
  if (!updated[0]) {
    return NextResponse.json(
      { error: "No se encontró el invitado." },
      { status: 404 }
    );
  }

  return NextResponse.json({ invitado: updated[0] });
}
