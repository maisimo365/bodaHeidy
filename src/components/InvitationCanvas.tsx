export function InvitationCanvas() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-ivory p-4 text-navy sm:p-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(21,44,67,0.08),transparent_42%),radial-gradient(circle_at_bottom_right,rgba(15,38,71,0.08),transparent_42%),radial-gradient(circle_at_center,rgba(241,223,185,0.35),transparent_70%)]"
      />
      <section className="relative min-h-[calc(100vh-2rem)] w-full max-w-2xl border border-gold/65 bg-ivory/95 p-2.5 shadow-[0_20px_60px_-20px_rgba(15,38,71,0.18)] sm:min-h-[calc(100vh-4rem)] sm:p-3.5">
        <div className="h-full min-h-[calc(100vh-3.5rem)] w-full border border-gold-light/60 bg-[linear-gradient(180deg,rgba(250,246,235,0.98)_0%,rgba(244,236,218,0.55)_50%,rgba(250,246,235,0.98)_100%)] sm:min-h-[calc(100vh-5.75rem)]" />
      </section>
    </main>
  );
}
