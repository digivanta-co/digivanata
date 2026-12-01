"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, reduced } from "@/animations/gsap";
import { ArrowRight, Check } from "@/components/ui/Icons";

const FIELD =
  "w-full rounded-lg border border-transparent bg-[var(--gd-soft)] px-5 py-4 text-[0.92rem] text-[var(--gd-ink)] outline-none transition-all duration-300 placeholder:text-[rgba(91,100,120,0.6)] focus:border-[var(--gd-blue)] focus:bg-white focus:shadow-[0_0_0_4px_rgba(40,111,171,0.12)]";

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const okRef = useRef<HTMLDivElement | null>(null);

  /* pop-in for the success panel */
  useEffect(() => {
    if (status !== "sent" || reduced() || !okRef.current) return;
    gsap.fromTo(
      okRef.current,
      { y: 16, scale: 0.96, autoAlpha: 0 },
      { y: 0, scale: 1, autoAlpha: 1, duration: 0.55, ease: "back.out(1.6)" }
    );
  }, [status]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    data.append("access_key", process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "");
    data.append("from_name", "Digivanta Website");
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

  if (status === "sent") {
    return (
      <div
        ref={okRef}
        className="rounded-2xl border border-[rgba(31,179,85,0.3)] bg-[rgba(31,179,85,0.07)] p-10 text-center"
      >
        <span className="mx-auto grid size-14 place-items-center rounded-full bg-[#1fb355] text-white [&_svg]:size-6">
          <Check />
        </span>
        <h3 className="gd-display m-0 mt-5 text-[1.3rem] text-[var(--gd-ink)]">Message sent.</h3>
        <p className="m-0 mt-2 text-[0.92rem] leading-relaxed text-[var(--gd-muted)]">
          Thank you! We&apos;ve received your message and typically respond within 24 hours.
        </p>
      </div>
    );
  }

  const sending = status === "sending";

  return (
    <form onSubmit={handleSubmit}>
      <div className="grid gap-5 sm:grid-cols-2">
        <input name="firstName" type="text" placeholder="First Name *" required aria-label="First Name" className={FIELD} />
        <input name="lastName" type="text" placeholder="Last Name *" required aria-label="Last Name" className={FIELD} />
        <input name="email" type="email" placeholder="Email *" required aria-label="Email" className={FIELD} />
        <input name="phone" type="tel" placeholder="Phone Number *" required aria-label="Phone Number" className={FIELD} />
        <input name="subject" type="text" placeholder="Subject *" required aria-label="Subject" className={FIELD + " sm:col-span-2"} />
        <textarea
          name="message"
          placeholder="Message *"
          required
          aria-label="Message"
          className={FIELD + " min-h-44 resize-y sm:col-span-2"}
        />
      </div>

      {/* Honeypot: bots fill this, real users never see it */}
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: "none" }} />

      {status === "error" ? (
        <p className="mt-4 text-[0.9rem] text-[#d6453c]">
          Something went wrong. Please try again, or email us directly at info@digivanta.co.
        </p>
      ) : null}

      {/* pill button + circular arrow, like the reference */}
      <div className="mt-6 flex items-center gap-3">
        <button
          type="submit"
          disabled={sending}
          className="inline-flex items-center gap-2 rounded-full bg-[linear-gradient(120deg,#0C243D,#286FAB)] px-7 py-3.5 text-[0.88rem] font-semibold text-white shadow-[0_16px_38px_rgba(12,36,61,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_46px_rgba(12,36,61,0.35)] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {sending ? "Sending…" : "Send Message"}
        </button>
        <button
          type="submit"
          disabled={sending}
          aria-label="Send message"
          className="grid size-12 place-items-center rounded-full bg-[var(--gd-navy)] text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--gd-blue)] disabled:cursor-not-allowed disabled:opacity-70 [&_svg]:size-4 [&_svg]:transition-transform [&_svg]:duration-300 hover:[&_svg]:translate-x-0.5"
        >
          <ArrowRight />
        </button>
      </div>
    </form>
  );
}
