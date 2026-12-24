"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { validateEnquiry, type EnquiryInput, type FieldErrors } from "@/lib/enquiry";
import { whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "@/components/site/WhatsAppButton";

type Props = {
  open: boolean;
  onClose: () => void;
  eventType: string;
  design: NonNullable<EnquiryInput["design"]>;
  /** Human-readable lines describing the chosen design. */
  summary: string[];
};

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "sent"; reference: string } | { kind: "error"; message: string };

const inputClass = "min-h-11 w-full border border-[#CFC4B6] bg-white px-3 text-sm aria-[invalid=true]:border-[#9E2B2B]";

export function EnquiryDialog({ open, onClose, eventType, design, summary }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [firstName, setFirstName] = useState("");

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const payload = { ...Object.fromEntries(form), eventType, design };
    const { errors: fieldErrors } = validateEnquiry(payload);
    setErrors(fieldErrors);
    if (Object.keys(fieldErrors).length > 0) return;

    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) {
        if (json.fields) setErrors(json.fields);
        setStatus({ kind: "error", message: json.error ?? "Something went wrong. Please try again." });
        return;
      }
      setFirstName(String(form.get("name") ?? "").trim().split(" ")[0]);
      setStatus({ kind: "sent", reference: json.reference });
    } catch {
      setStatus({ kind: "error", message: "We couldn't reach the server. Please check your connection and try again." });
    }
  }

  const wa =
    status.kind === "sent"
      ? whatsappLink(`Hi Eleven:11, my enquiry reference is ${status.reference}.\n${summary.join("\n")}`)
      : null;

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      aria-labelledby="enquiry-title"
      className="m-auto max-h-[calc(100svh-2rem)] w-[calc(100%-2rem)] max-w-[580px] overflow-y-auto bg-ivory p-6 text-charcoal sm:p-8"
    >
      {status.kind === "sent" ? (
        <div>
          <p className="eyebrow mb-2.5 text-gold-ink">Enquiry received</p>
          <h2 id="enquiry-title" className="font-serif text-4xl font-medium leading-tight">Thank you{firstName ? `, ${firstName}` : ""}.</h2>
          <p className="my-4 leading-relaxed text-ink-muted">
            Your reference number is <strong className="text-charcoal">{status.reference}</strong>. Our team will review your requirements and send a customised quotation.
          </p>
          <p className="mb-6 text-[13px] leading-relaxed text-ink-soft">
            Website enquiries are not confirmed bookings until our team approves the quote and confirms availability.
          </p>
          <div className="flex flex-wrap gap-2.5">
            {wa && (
              <a href={wa} className="btn gap-2 bg-whatsapp normal-case tracking-normal text-white">
                <WhatsAppIcon size={20} /> Continue on WhatsApp
              </a>
            )}
            <button type="button" onClick={onClose} className="btn border border-charcoal normal-case tracking-normal">Back to my design</button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate>
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="eyebrow mb-2.5 text-gold-ink">Enquiry</p>
              <h2 id="enquiry-title" className="font-serif text-4xl font-medium leading-tight">Get My Custom Quote</h2>
            </div>
            <button type="button" onClick={onClose} aria-label="Close" className="flex h-11 w-11 flex-none items-center justify-center">
              <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true"><path d="M2 2l16 16M18 2L2 18" stroke="currentColor" strokeWidth="1.5" /></svg>
            </button>
          </div>

          <div className="my-5 border border-beige bg-white p-4 text-[13px] leading-relaxed">
            <p className="mb-1.5 text-[11px] uppercase tracking-[0.15em] text-gold-ink">Your design — added automatically</p>
            {summary.map((line) => (
              <p key={line} className="text-ink-muted">{line}</p>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <label className="flex flex-col gap-1.5 text-[13px]">
              Full name *
              <input name="name" autoComplete="name" required aria-invalid={!!errors.name} className={inputClass} />
              {errors.name && <span className="text-xs text-[#9E2B2B]">{errors.name}</span>}
            </label>
            <label className="flex flex-col gap-1.5 text-[13px]">
              Phone / WhatsApp *
              <input name="phone" type="tel" autoComplete="tel" required aria-invalid={!!errors.phone} className={inputClass} />
              {errors.phone && <span className="text-xs text-[#9E2B2B]">{errors.phone}</span>}
            </label>
            <label className="flex flex-col gap-1.5 text-[13px]">
              Email
              <input name="email" type="email" autoComplete="email" aria-invalid={!!errors.email} className={inputClass} />
              {errors.email && <span className="text-xs text-[#9E2B2B]">{errors.email}</span>}
            </label>
            <label className="flex flex-col gap-1.5 text-[13px]">
              Event date
              <input name="eventDate" type="date" aria-invalid={!!errors.eventDate} className={inputClass} />
              {errors.eventDate && <span className="text-xs text-[#9E2B2B]">{errors.eventDate}</span>}
            </label>
            <label className="flex flex-col gap-1.5 text-[13px] sm:col-span-2">
              Venue &amp; city
              <input name="venue" className={inputClass} />
            </label>
            <label className="flex flex-col gap-1.5 text-[13px] sm:col-span-2">
              Anything else we should know?
              <textarea name="notes" rows={3} className={`${inputClass} py-2`} />
            </label>
            {/* Honeypot for spam bots — hidden from people and screen readers. */}
            <input name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
          </div>

          {status.kind === "error" && (
            <p role="alert" className="mt-3.5 text-[13px] text-[#9E2B2B]">{status.message}</p>
          )}

          <button type="submit" disabled={status.kind === "sending"} className="btn mt-6 w-full bg-charcoal font-semibold text-ivory">
            {status.kind === "sending" ? "Sending…" : "Submit Enquiry"}
          </button>
        </form>
      )}
    </dialog>
  );
}
