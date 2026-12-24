/** Enquiry shape and validation, shared by the browser form and the API route. */

export type EnquiryInput = {
  name: string;
  phone: string;
  email?: string;
  eventType: string;
  eventDate?: string;
  venue?: string;
  notes?: string;
  /** Snapshot of the customiser selections, sent with the enquiry. */
  design?: {
    baseId: string;
    baseName: string;
    selection: Record<string, string | string[]>;
    estimate: number;
  };
  /** Honeypot: real visitors never fill this hidden field. */
  company?: string;
};

export type FieldErrors = Partial<Record<"name" | "phone" | "email" | "eventDate", string>>;

const clean = (value: unknown, max = 500) => (typeof value === "string" ? value.trim().slice(0, max) : "");

export function validateEnquiry(raw: unknown): { data: EnquiryInput; errors: FieldErrors } {
  const body = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const data: EnquiryInput = {
    name: clean(body.name, 100),
    phone: clean(body.phone, 20),
    email: clean(body.email, 200) || undefined,
    eventType: clean(body.eventType, 50) || "Other",
    eventDate: clean(body.eventDate, 10) || undefined,
    venue: clean(body.venue, 200) || undefined,
    notes: clean(body.notes, 2000) || undefined,
    design: body.design as EnquiryInput["design"],
    company: clean(body.company, 100) || undefined,
  };

  const errors: FieldErrors = {};
  if (data.name.length < 2) errors.name = "Please enter your full name.";
  const digits = data.phone.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 13) errors.phone = "Please enter a valid phone number.";
  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = "Please enter a valid email address.";
  if (data.eventDate && !/^\d{4}-\d{2}-\d{2}$/.test(data.eventDate)) errors.eventDate = "Please choose a valid date.";

  return { data, errors };
}
