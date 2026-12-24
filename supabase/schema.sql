-- Eleven:11 Adorn Decors — Supabase schema (Phase 4 starting point)
-- Run in the Supabase SQL editor. Creates the enquiries table the website
-- writes to via /api/enquiries. Further tables from the brief (designs,
-- component prices, packages, portfolio, testimonials, bookings, website
-- content) come next with the admin dashboard.

create type enquiry_status as enum (
  'new',
  'contacted',
  'requirement_collected',
  'quotation_sent',
  'negotiation',
  'confirmed',
  'completed',
  'cancelled'
);

create table public.enquiries (
  id              uuid primary key default gen_random_uuid(),
  reference       text not null unique,
  created_at      timestamptz not null default now(),
  full_name       text not null check (char_length(full_name) between 2 and 100),
  phone           text not null,
  email           text,
  event_category  text not null,
  event_date      date,
  venue           text,
  notes           text,
  design          jsonb,            -- customiser snapshot: base design + selections
  estimate        integer,          -- indicative estimate in rupees at submission time
  status          enquiry_status not null default 'new',
  assigned_to     text,
  quote_amount    integer,
  internal_notes  text
);

create index enquiries_created_at_idx on public.enquiries (created_at desc);
create index enquiries_status_idx on public.enquiries (status);

-- Row-level security: no public access at all. The website inserts with the
-- service role key from the server; the admin dashboard will read through
-- authenticated admin policies added in the admin phase.
alter table public.enquiries enable row level security;
