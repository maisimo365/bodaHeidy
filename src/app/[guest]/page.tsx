import type { Metadata } from "next";
import { InvitationCanvas } from "@/components/InvitationCanvas";
import { InvitationEnvelope } from "@/components/InvitationEnvelope";
import { getInvitadoBySlug } from "@/lib/invitados";

export const dynamic = "force-dynamic";

interface GuestPageProps {
  params: Promise<{ guest: string }>;
}

export async function generateMetadata({
  params,
}: GuestPageProps): Promise<Metadata> {
  const { guest: slug } = await params;
  const invitado = await getInvitadoBySlug(slug);

  const title = invitado
    ? `Invitación para ${invitado.nombre} | Heidy & Edwin`
    : "Heidy & Edwin | Invitación de Boda";
  const description = invitado
    ? `Invitación especial para ${invitado.nombre} (${invitado.pases ?? 1} ${
        (invitado.pases ?? 1) === 1 ? "pase" : "pases"
      }) a la boda de Heidy y Edwin.`
    : "Junto con sus familias, están cordialmente invitados a la boda de Heidy y Edwin.";

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      locale: "es_ES",
      type: "website",
    },
  };
}

export default async function GuestPage({ params }: GuestPageProps) {
  const { guest: slug } = await params;
  const invitado = await getInvitadoBySlug(slug);

  const guestName = invitado?.nombre;
  const passes = invitado?.pases ?? undefined;

  return (
    <InvitationEnvelope guestName={guestName} passes={passes}>
      <InvitationCanvas
        slug={invitado?.slug}
        guestName={guestName}
        passes={passes}
        initialAttendance={invitado?.asistencia}
      />
    </InvitationEnvelope>
  );
}
