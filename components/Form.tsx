"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { site } from "@/lib/site";

type Status = "idle" | "sending" | "sent" | "error";

/**
 * Posts to NEXT_PUBLIC_FORM_ENDPOINT (e.g. Formspree) as JSON.
 * If no endpoint is configured, opens the visitor's email client with the form contents instead.
 */
export function Form({
  subject,
  children,
  submitLabel = "Send",
  successTitle = "Thank you.",
  successBody = "We’ve received your message and will be in touch.",
  tone = "dark",
}: {
  subject: string;
  children: ReactNode;
  submitLabel?: string;
  successTitle?: string;
  successBody?: string;
  tone?: "dark" | "light";
}) {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;

    // Honeypot: bots fill hidden fields.
    if (data._gotcha) return;
    delete data._gotcha;

    if (!site.formEndpoint) {
      const body = Object.entries(data)
        .map(([k, v]) => `${k}: ${v}`)
        .join("\n");
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
        `[Kin by Voice] ${subject}`,
      )}&body=${encodeURIComponent(body)}`;
      setStatus("sent");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(site.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ _subject: `[Kin by Voice] ${subject}`, form: subject, ...data }),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  const light = tone === "light";

  if (status === "sent") {
    return (
      <div
        role="status"
        className={`rounded-2xl border p-8 ${light ? "border-paper/15 bg-paper/5 text-paper" : "border-line bg-white"}`}
      >
        <p className="font-display text-3xl font-light">{successTitle}</p>
        <p className={`mt-3 ${light ? "text-paper/70" : "text-ink/70"}`}>{successBody}</p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className={`mt-6 text-sm font-semibold underline underline-offset-4 ${light ? "text-gold-light" : "text-gold"}`}
        >
          Send another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate={false}>
      {children}
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="flex flex-wrap items-center gap-4 pt-2">
        <button type="submit" disabled={status === "sending"} className="btn btn-gold disabled:opacity-60">
          {status === "sending" ? "Sending…" : submitLabel}
        </button>
        {status === "error" && (
          <p role="alert" className="text-sm text-red-600">
            Something went wrong. Please try again, or email{" "}
            <a className="underline" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            .
          </p>
        )}
      </div>
    </form>
  );
}

export function Field({
  label,
  name,
  type = "text",
  required,
  placeholder,
  textarea,
  options,
  tone = "dark",
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  textarea?: boolean;
  options?: string[];
  tone?: "dark" | "light";
}) {
  const id = `f-${name}`;
  return (
    <div>
      <label htmlFor={id} className={`mb-2 block text-sm font-medium ${tone === "light" ? "text-paper/80" : "text-ink/80"}`}>
        {label} {required && <span className="text-gold">*</span>}
      </label>
      {textarea ? (
        <textarea id={id} name={name} required={required} placeholder={placeholder} rows={5} className="field resize-y" />
      ) : options ? (
        <select id={id} name={name} required={required} className="field" defaultValue="">
          <option value="" disabled>
            Select…
          </option>
          {options.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      ) : (
        <input id={id} name={name} type={type} required={required} placeholder={placeholder} className="field" />
      )}
    </div>
  );
}
