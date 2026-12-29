import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import { CONTACT } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Thank You",
  description: "Thanks for reaching out to Digivanta — we'll be in touch shortly.",
  // Thank-you pages shouldn't appear in search results.
  robots: { index: false, follow: false },
  alternates: { canonical: "/thank-you" },
};

export default function ThankYouPage() {
  return (
    <main className="gd flex flex-1 items-center justify-center bg-[var(--gd-soft)] px-6 py-24 text-center">
      {/* Count a successful contact submission as a Lead conversion in Meta Pixel */}
      <Script id="lead-conversion" strategy="afterInteractive">
        {`if(window.fbq){fbq('track','Lead');}`}
      </Script>

      <div className="max-w-xl">
        <span className="mx-auto grid size-20 place-items-center rounded-full bg-[#1fb355] text-white shadow-[0_18px_40px_rgba(31,179,85,0.35)]">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </span>

        <span className="mt-8 block text-[0.72rem] font-bold uppercase tracking-[0.18em] text-[var(--gd-gold)]">
          Message received
        </span>
        <h1 className="gd-display mt-3 text-[clamp(2.2rem,5vw,3.4rem)] font-extrabold leading-tight text-[var(--gd-ink)]">
          Thank you!
        </h1>
        <p className="mx-auto mt-5 max-w-md text-[1.02rem] leading-relaxed text-[var(--gd-muted)]">
          We&apos;ve received your message and a Digivanta specialist will get back to you within 24 hours. In the meantime, feel free to look around.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-[linear-gradient(120deg,#0C243D,#286FAB)] px-7 py-3.5 text-[0.9rem] font-semibold text-white shadow-[0_16px_38px_rgba(12,36,61,0.28)] transition-transform duration-300 hover:-translate-y-0.5"
          >
            Back to Home
          </Link>
          <a
            href={CONTACT.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--gd-line)] bg-white px-7 py-3.5 text-[0.9rem] font-semibold text-[var(--gd-ink)] transition-colors duration-300 hover:border-[var(--gd-blue)] hover:text-[var(--gd-blue)]"
          >
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </main>
  );
}
