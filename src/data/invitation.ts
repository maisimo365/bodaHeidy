export interface Coordinates {
  lat: number;
  lng: number;
}

export interface GuestInvitation {
  slug: string;
  guestName: string;
  date: string;
  coordinates: Coordinates;
  message: string;
}

export const invitations: Record<string, GuestInvitation> = {};

export function getGuestBySlug(slug: string): GuestInvitation | undefined {
  return invitations[slug];
}
