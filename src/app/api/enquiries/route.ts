import { validateEnquiry } from "@/lib/enquiry";

/**
 * POST /api/enquiries — validates an enquiry and saves it to Supabase.
 *
 * Needs SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY (server-only, never
 * exposed to the browser) and the `enquiries` table from supabase/schema.sql.
 * Without them, development still works (the enquiry is logged), but
 * production refuses rather than pretending an enquiry was received.
 */

function makeReference() {
  const now = new Date();
  const ymd = now.toISOString().slice(2, 10).replace(/-/g, "");
  const suffix = Math.floor(1000 + Math.random() * 9000);
  return `EL11-${ymd}-${suffix}`;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const { data, errors } = validateEnquiry(body);
  if (Object.keys(errors).length > 0) {
    return Response.json({ error: "Please check the highlighted fields.", fields: errors }, { status: 422 });
  }

  const reference = makeReference();

  // Spam bots fill the hidden honeypot field: accept quietly, store nothing.
  if (data.company) return Response.json({ reference });

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !key) {
    if (process.env.NODE_ENV !== "production") {
      console.warn("[enquiries] Supabase is not configured — enquiry not stored:", { reference, ...data });
      return Response.json({ reference, stored: false });
    }
    return Response.json(
      { error: "We couldn't send your enquiry right now. Please contact us on WhatsApp." },
      { status: 503 },
    );
  }

  const res = await fetch(`${url}/rest/v1/enquiries`, {
    method: "POST",
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify({
      reference,
      full_name: data.name,
      phone: data.phone,
      email: data.email ?? null,
      event_category: data.eventType,
      event_date: data.eventDate ?? null,
      venue: data.venue ?? null,
      notes: data.notes ?? null,
      design: data.design ?? null,
      estimate: data.design?.estimate ?? null,
      status: "new",
    }),
  });

  if (!res.ok) {
    console.error("[enquiries] Supabase insert failed:", res.status, await res.text());
    return Response.json(
      { error: "We couldn't send your enquiry right now. Please try again or contact us on WhatsApp." },
      { status: 502 },
    );
  }

  return Response.json({ reference, stored: true });
}
