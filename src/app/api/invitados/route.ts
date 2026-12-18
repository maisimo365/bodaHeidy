import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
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

  const baseUrl = backendUrl.replace(/\/+$/, "");
  const response = await fetch(
    `${baseUrl}/rest/invitados?select=id,nombre,slug,pases,asistencia,mensaje,created_at&order=nombre.asc`,
    {
      headers: {
        apikey: publishableKey,
      },
      cache: "no-store",
    }
  );

  if (!response.ok) {
    const detail = await response.text();
    return NextResponse.json(
      { error: `Error al consultar invitados (${response.status}): ${detail}` },
      { status: response.status }
    );
  }

  const invitados = await response.json();
  return NextResponse.json({ invitados });
}
