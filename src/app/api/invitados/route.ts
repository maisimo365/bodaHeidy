import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

function getAmplifyConfig() {
  const backendUrl = process.env.AMPLIFY_BACKEND_URL;
  const publishableKey = process.env.AMPLIFY_BACKEND_PUBLISHABLE_KEY;

  if (!backendUrl || !publishableKey) {
    return null;
  }

  return {
    baseUrl: backendUrl.replace(/\/+$/, ""),
    publishableKey,
  };
}

function slugifyNombre(nombre: string): string {
  const base = nombre
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return base || `invitado-${Date.now()}`;
}

export async function GET() {
  const config = getAmplifyConfig();
  if (!config) {
    return NextResponse.json(
      {
        error:
          "Faltan AMPLIFY_BACKEND_URL o AMPLIFY_BACKEND_PUBLISHABLE_KEY en el entorno.",
      },
      { status: 500 }
    );
  }

  const response = await fetch(
    `${config.baseUrl}/rest/invitados?select=id,nombre,slug,pases,asistencia,mensaje,created_at&order=nombre.asc`,
    {
      headers: {
        apikey: config.publishableKey,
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

export async function POST(request: Request) {
  const config = getAmplifyConfig();
  if (!config) {
    return NextResponse.json(
      {
        error:
          "Faltan AMPLIFY_BACKEND_URL o AMPLIFY_BACKEND_PUBLISHABLE_KEY en el entorno.",
      },
      { status: 500 }
    );
  }

  const body = (await request.json().catch(() => null)) as {
    nombre?: unknown;
    pases?: unknown;
  } | null;

  const nombre = typeof body?.nombre === "string" ? body.nombre.trim() : "";
  if (!nombre) {
    return NextResponse.json(
      { error: "El nombre del invitado es obligatorio." },
      { status: 400 }
    );
  }

  const parsedPases = Number(body?.pases);
  const pases =
    Number.isInteger(parsedPases) && parsedPases >= 1
      ? Math.min(15, parsedPases)
      : 1;

  const baseSlug = slugifyNombre(nombre);

  // Buscar si ya existen slugs similares para evitar colisiones
  const existingRes = await fetch(
    `${config.baseUrl}/rest/invitados?select=slug&slug=like.${encodeURIComponent(
      baseSlug
    )}*`,
    {
      headers: { apikey: config.publishableKey },
      cache: "no-store",
    }
  );

  let slug = baseSlug;
  if (existingRes.ok) {
    const existing = (await existingRes.json()) as Array<{ slug: string }>;
    const taken = new Set(existing.map((item) => item.slug));
    if (taken.has(slug)) {
      let suffix = 2;
      while (taken.has(`${baseSlug}-${suffix}`)) {
        suffix += 1;
      }
      slug = `${baseSlug}-${suffix}`;
    }
  }

  const insertRes = await fetch(`${config.baseUrl}/rest/invitados`, {
    method: "POST",
    headers: {
      apikey: config.publishableKey,
      "Content-Type": "application/json",
      Prefer: "return=representation",
    },
    body: JSON.stringify({
      nombre,
      slug,
      pases,
      asistencia: "PENDIENTE",
    }),
    cache: "no-store",
  });

  if (!insertRes.ok) {
    const detail = await insertRes.text();
    return NextResponse.json(
      { error: `Error al guardar invitado (${insertRes.status}): ${detail}` },
      { status: insertRes.status }
    );
  }

  const created = (await insertRes.json()) as unknown[];
  return NextResponse.json({ invitado: created[0] ?? null }, { status: 201 });
}
