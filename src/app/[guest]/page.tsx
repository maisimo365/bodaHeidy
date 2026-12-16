import type { Metadata } from "next";
import { getGuestBySlug } from "@/data/invitation";

interface GuestPageProps {
  params: Promise<{ guest: string }>;
}

export async function generateMetadata({
  params,
}: GuestPageProps): Promise<Metadata> {
  const { guest: slug } = await params;
  const guest = getGuestBySlug(slug);

  const title = guest?.guestName ?? slug;
  const description = guest?.message ?? "";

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
  await params;

  return <main className="min-h-screen" />;
}
