export interface InvitadoRecord {
  id: number;
  nombre: string;
  slug: string;
  pases: number | null;
  asistencia: string | null;
  mensaje: string | null;
}

export async function getInvitadoBySlug(
  slug: string
): Promise<InvitadoRecord | null> {
  const backendUrl = process.env.AMPLIFY_BACKEND_URL;
  const publishableKey = process.env.AMPLIFY_BACKEND_PUBLISHABLE_KEY;

  if (!backendUrl || !publishableKey) {
    return null;
  }

  const baseUrl = backendUrl.replace(/\/+$/, "");
  const response = await fetch(
    `${baseUrl}/rest/invitados?slug=eq.${encodeURIComponent(
      slug
    )}&select=id,nombre,slug,pases,asistencia,mensaje&limit=1`,
    {
      headers: {
        apikey: publishableKey,
      },
      cache: "no-store",
    }
  );

  if (!response.ok) {
    return null;
  }

  const rows = (await response.json()) as InvitadoRecord[];
  return rows[0] ?? null;
}
