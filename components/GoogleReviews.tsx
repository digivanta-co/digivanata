import { REVIEWS, REVIEWS_SUMMARY } from "@/lib/reviews-data";

function Stars({ rating }: { rating: number }) {
  const rounded = Math.round(rating);
  return (
    <span className="inline-flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <svg
          key={i}
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="currentColor"
          className={i <= rounded ? "text-[#fbbc05]" : "text-[var(--gd-line)]"}
          aria-hidden="true"
        >
          <path d="M12 2l2.9 6.3 6.9.6-5.2 4.6 1.6 6.7L12 17.3 5.8 20.8l1.6-6.7L2.2 8.9l6.9-.6z" />
        </svg>
      ))}
    </span>
  );
}

export default function GoogleReviews() {
  if (REVIEWS.length === 0) return null;
  const { rating, total, googleUrl } = REVIEWS_SUMMARY;

  return (
    <section className="gd bg-[var(--gd-soft)] py-[clamp(3.5rem,7vw,6rem)]">
      <div className="container max-w-6xl">
        {/* Header */}
        <div className="flex flex-col items-center gap-3 text-center">
          <span className="text-[0.72rem] font-bold uppercase tracking-[0.16em] text-[var(--gd-gold)]">
            What our clients say
          </span>
          <h2 className="gd-display text-[clamp(1.8rem,4vw,2.8rem)] leading-tight text-[var(--gd-ink)]">
            Reviews from Google
          </h2>
          <div className="mt-1 flex flex-wrap items-center justify-center gap-2 text-[var(--gd-muted)]">
            <span className="text-2xl font-bold text-[var(--gd-ink)]">{rating.toFixed(1)}</span>
            <Stars rating={rating} />
            <span className="text-[0.9rem]">
             
            </span>
          </div>
        </div>

        {/* Review cards */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {REVIEWS.map((r, i) => (
            <figure
              key={i}
              className="flex flex-col rounded-2xl border border-[var(--gd-line)] bg-white p-6 shadow-[0_8px_24px_rgba(13,18,41,0.045)]"
            >
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-full bg-[var(--gd-navy)] text-sm font-bold text-white">
                  {r.author.charAt(0).toUpperCase()}
                </span>
                <div className="min-w-0">
                  <figcaption className="truncate font-semibold text-[var(--gd-ink)]">{r.author}</figcaption>
                  {r.date ? <span className="text-[0.78rem] text-[var(--gd-muted)]">{r.date}</span> : null}
                </div>
                {/* Google "G" mark */}
                <svg className="ml-auto size-5 shrink-0" viewBox="0 0 48 48" aria-hidden="true">
                  <path fill="#4285F4" d="M45.1 24.5c0-1.6-.1-3.1-.4-4.5H24v8.5h11.8c-.5 2.7-2 5-4.4 6.6v5.5h7.1c4.1-3.8 6.6-9.4 6.6-16.1z" />
                  <path fill="#34A853" d="M24 46c5.9 0 10.9-2 14.5-5.4l-7.1-5.5c-2 1.3-4.5 2.1-7.4 2.1-5.7 0-10.5-3.8-12.2-9H4.5v5.7C8.1 41.1 15.4 46 24 46z" />
                  <path fill="#FBBC05" d="M11.8 28.2c-.4-1.3-.7-2.7-.7-4.2s.2-2.9.7-4.2v-5.7H4.5C3 17.1 2.1 20.4 2.1 24s.9 6.9 2.4 9.9l7.3-5.7z" />
                  <path fill="#EA4335" d="M24 10.8c3.2 0 6.1 1.1 8.4 3.3l6.3-6.3C34.9 4.1 29.9 2 24 2 15.4 2 8.1 6.9 4.5 14.1l7.3 5.7c1.7-5.2 6.5-9 12.2-9z" />
                </svg>
              </div>
              <div className="mt-3">
                <Stars rating={r.rating} />
              </div>
              <blockquote className="mt-3 text-[0.92rem] leading-relaxed text-[var(--gd-muted)] [-webkit-box-orient:vertical] [-webkit-line-clamp:6] [display:-webkit-box] overflow-hidden">
                {r.text}
              </blockquote>
            </figure>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-10 text-center">
          <a
            href={googleUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--gd-line)] bg-white px-6 py-3 text-[0.88rem] font-semibold text-[var(--gd-ink)] transition-colors hover:border-[var(--gd-blue)] hover:text-[var(--gd-blue)]"
          >
            See all reviews on Google
          </a>
        </div>
      </div>
    </section>
  );
}
