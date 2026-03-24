"use client";

/**
 * Carte Google Maps (embed) et Calendly — URLs dans .env (NEXT_PUBLIC_*).
 */
export function ContactEmbeds() {
  const mapsUrl = process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL;
  const calendlyUrl = process.env.NEXT_PUBLIC_CALENDLY_URL;

  if (!mapsUrl && !calendlyUrl) return null;

  return (
    <div className="grid gap-8">
      {mapsUrl ? (
        <section>
          <h2 className="text-lg font-semibold text-foreground">Localisation</h2>
          <div className="mt-3 aspect-video overflow-hidden rounded-xl border border-border bg-muted">
            <iframe
              src={mapsUrl}
              className="h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Carte — NexaFlow"
              allowFullScreen
            />
          </div>
        </section>
      ) : null}
      {calendlyUrl ? (
        <section>
          <h2 className="text-lg font-semibold text-foreground">Prendre rendez-vous</h2>
          <div className="mt-3 min-h-[650px] overflow-hidden rounded-xl border border-border bg-muted">
            <iframe
              src={calendlyUrl}
              className="h-[650px] w-full border-0"
              loading="lazy"
              title="Calendly — NexaFlow"
            />
          </div>
        </section>
      ) : null}
    </div>
  );
}
