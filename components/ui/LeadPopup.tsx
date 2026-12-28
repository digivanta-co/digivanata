"use client";

import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "dv_lead_popup_seen";
const DELAY_MS = 5000;

const FIELD =
  "w-full rounded-lg border border-[var(--gd-line)] bg-[var(--gd-soft)] px-4 py-3 text-[0.92rem] text-[var(--gd-ink)] outline-none transition-all duration-300 placeholder:text-[rgba(91,100,120,0.6)] focus:border-[var(--gd-blue)] focus:bg-white focus:shadow-[0_0_0_4px_rgba(40,111,171,0.12)]";

type Status = "idle" | "sending" | "sent" | "error";

export default function LeadPopup() {
  const [open, setOpen] = useState(false);
  const [entered, setEntered] = useState(false);
  const [status, setStatus] = useState<Status>("idle");

  // First visit only: show once, 5s after load. Flag set on show so it never nags again.
  useEffect(() => {
    if (localStorage.getItem(STORAGE_KEY)) return;
    const t = setTimeout(() => {
      localStorage.setItem(STORAGE_KEY, "1");
      setOpen(true);
    }, DELAY_MS);
    return () => clearTimeout(t);
  }, []);

  const close = useCallback(() => {
    setEntered(false);
    setTimeout(() => setOpen(false), 200); // let the exit transition finish
  }, []);

  // Entrance transition, Esc-to-close, background scroll lock — only while open.
  useEffect(() => {
    if (!open) return;
    const raf = requestAnimationFrame(() => setEntered(true));
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, close]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    data.append("access_key", process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "");
    data.append("from_name", "Digivanta Website Popup");
    data.append("subject", "New lead — website popup");
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      const json = await res.json();
      if (json.success) {
        setStatus("sent");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (!open) return null;

  const sending = status === "sending";

  return (
    <div
      className="gd fixed inset-0 z-[9999] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Get a free consultation"
    >
      <button
        type="button"
        aria-label="Close"
        onClick={close}
        className={`absolute inset-0 bg-[rgba(12,36,61,0.55)] backdrop-blur-sm transition-opacity duration-200 ${entered ? "opacity-100" : "opacity-0"}`}
      />

      <div
        className={`relative w-full max-w-[440px] rounded-2xl border border-[var(--gd-line)] bg-white p-7 shadow-[0_30px_80px_rgba(12,36,61,0.3)] transition-all duration-200 ${entered ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-3 scale-95"}`}
      >
        <button
          type="button"
          aria-label="Close"
          onClick={close}
          className="absolute right-4 top-4 grid size-8 place-items-center rounded-full text-[var(--gd-muted)] transition-colors hover:bg-[var(--gd-soft)] hover:text-[var(--gd-ink)]"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>

        {status === "sent" ? (
          <div className="py-6 text-center">
            <span className="mx-auto grid size-14 place-items-center rounded-full bg-[#1fb355] text-white">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 6 9 17l-5-5" />
              </svg>
            </span>
            <h3 className="gd-display mt-4 text-[1.3rem] text-[var(--gd-ink)]">Thank you!</h3>
            <p className="mt-2 text-[0.92rem] leading-relaxed text-[var(--gd-muted)]">
              We&apos;ve got your details and will reach out within 24 hours.
            </p>
          </div>
        ) : (
          <>
            <span className="text-[0.7rem] font-bold uppercase tracking-[0.14em] text-[var(--gd-gold)]">
              Free Consultation
            </span>
            <h2 className="gd-display mt-2 text-[1.5rem] leading-tight text-[var(--gd-ink)]">
              Let&apos;s grow your business
            </h2>
            <p className="mt-2 text-[0.9rem] leading-relaxed text-[var(--gd-muted)]">
              Tell us a bit about you and our team will get back within 24 hours.
            </p>

            <form onSubmit={handleSubmit} className="mt-5 grid gap-3">
              <input name="name" type="text" placeholder="Your Name *" required aria-label="Your Name" className={FIELD} />
              <input name="email" type="email" placeholder="Email *" required aria-label="Email" className={FIELD} />
              <input name="phone" type="tel" placeholder="Phone Number *" required aria-label="Phone Number" className={FIELD} />

              {/* Honeypot: bots fill this, real users never see it */}
              <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: "none" }} />

              {status === "error" ? (
                <p className="text-[0.85rem] text-[#d6453c]">
                  Something went wrong. Please try again, or email info@digivanta.co.
                </p>
              ) : null}

              <button
                type="submit"
                disabled={sending}
                className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-[linear-gradient(120deg,#0C243D,#286FAB)] px-6 py-3.5 text-[0.9rem] font-semibold text-white shadow-[0_16px_38px_rgba(12,36,61,0.28)] transition-all duration-300 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {sending ? "Sending…" : "Get a Free Consultation"}
              </button>
              <p className="text-center text-[0.72rem] text-[var(--gd-muted)]">No spam. We respect your privacy.</p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
