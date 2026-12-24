"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import {
  baseDesigns,
  calculateEstimate,
  events,
  extras,
  formatINR,
  getBase,
  getExtra,
  getOption,
  getPalette,
  groupTitles,
  options,
  palettes,
  suggestedBase,
  type EventType,
  type Estimate,
  type OptionGroup,
  type Selection,
} from "@/lib/pricing";
import { cn } from "@/lib/cn";
import { StagePreview } from "@/components/customiser/StagePreview";
import { EnquiryDialog } from "@/components/customiser/EnquiryDialog";

const STORAGE_KEY = "eleven11-design";

const copyDefaults = (baseId: string): Selection => {
  const d = getBase(baseId).defaults;
  return { ...d, extras: [...d.extras] };
};

function Chevron() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" className="flex-none transition-transform group-open:rotate-180">
      <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

function Panel({ step, title, value, children }: { step?: string; title: string; value: string; children: ReactNode }) {
  return (
    <details open className="group border border-beige bg-white">
      <summary className="flex cursor-pointer items-center justify-between gap-3 px-5 py-[18px]">
        <span>
          <span className="block text-[11px] uppercase tracking-[0.15em] text-gold-ink">
            {step ? `${step} · ` : ""}
            {title}
          </span>
          <span className="text-[15px] font-medium">{value}</span>
        </span>
        <Chevron />
      </summary>
      <div className="px-5 pb-5">{children}</div>
    </details>
  );
}

function Chip({
  selected,
  onClick,
  label,
  price,
  checkbox,
}: {
  selected: boolean;
  onClick: () => void;
  label: string;
  price?: number;
  checkbox?: boolean;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={cn(
        "flex min-h-11 items-center gap-2.5 border px-3.5 py-2 text-left text-sm transition-colors",
        selected ? "border-charcoal bg-charcoal text-ivory" : "border-sand bg-white hover:border-charcoal",
      )}
    >
      {checkbox && (
        <span className={cn("flex h-4 w-4 flex-none items-center justify-center border", selected ? "border-[#D9C7A5]" : "border-[#8A847C]")}>
          {selected && (
            <svg width="10" height="8" viewBox="0 0 10 8" aria-hidden="true">
              <path d="M1 4l3 3 5-6" fill="none" stroke="#D9C7A5" strokeWidth="1.6" />
            </svg>
          )}
        </span>
      )}
      <span className="flex flex-col gap-0.5">
        <span>{label}</span>
        {price !== undefined && (
          <span className={cn("text-[11px]", selected ? "text-[#D9C7A5]" : "text-ink-soft")}>
            {price > 0 ? `+${formatINR(price)}` : "Included"}
          </span>
        )}
      </span>
    </button>
  );
}

function EstimateCard({ estimate, className }: { estimate: Estimate; className?: string }) {
  return (
    <div className={cn("border border-beige bg-white p-6", className)}>
      <div className="mb-3.5 flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="font-serif text-[28px] font-medium">Your estimate</h2>
        <span className="text-[11px] text-ink-soft">Sample prices · set by admin</span>
      </div>
      <dl className="text-sm">
        {estimate.lines.map((line) => (
          <div key={line.label} className="flex justify-between gap-4 border-b border-[#F0EAE1] py-2.5">
            <dt className="text-ink-muted">{line.label}</dt>
            <dd>{line === estimate.lines[0] ? formatINR(line.amount) : `+${formatINR(line.amount)}`}</dd>
          </div>
        ))}
        <div className="flex items-baseline justify-between pt-3.5">
          <dt className="font-semibold">Estimated total</dt>
          <dd className="font-serif text-[34px] font-semibold">{formatINR(estimate.total)}</dd>
        </div>
      </dl>
      <p className="mt-3.5 text-xs leading-relaxed text-ink-soft">
        This estimate is indicative. Final pricing depends on venue, measurements, flower availability and execution requirements.
      </p>
    </div>
  );
}

export function Customiser() {
  const [event, setEvent] = useState<EventType>("Engagement");
  const [baseId, setBaseId] = useState(baseDesigns[0].id);
  const [selection, setSelection] = useState<Selection>(() => copyDefaults(baseDesigns[0].id));
  const [saved, setSaved] = useState(false);
  const [quoteOpen, setQuoteOpen] = useState(false);

  // Restore a design saved earlier in this browser session (after first paint,
  // so the server-rendered default and the browser agree during hydration).
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      try {
        const raw = sessionStorage.getItem(STORAGE_KEY);
        if (!raw) return;
        const stored = JSON.parse(raw) as { event: EventType; baseId: string; selection: Selection };
        calculateEstimate(stored.baseId, stored.selection); // throws if a design or option no longer exists
        setEvent(stored.event);
        setBaseId(stored.baseId);
        setSelection(stored.selection);
        setSaved(true);
      } catch {
        // Storage blocked or saved data out of date — start from the defaults.
      }
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  const resetDesign = () => {
    setSelection(copyDefaults(baseId));
    setSaved(false);
  };
  const saveDesign = () => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ event, baseId, selection }));
      setSaved(true);
    } catch {
      setSaved(false); // Storage blocked — nothing saved.
    }
  };

  const base = getBase(baseId);
  const palette = getPalette(selection.palette);
  const estimate = useMemo(() => calculateEstimate(baseId, selection), [baseId, selection]);

  const update = (patch: Partial<Selection>) => {
    setSelection((s) => ({ ...s, ...patch }));
    setSaved(false);
  };
  const toggleExtra = (id: string) =>
    update({ extras: selection.extras.includes(id) ? selection.extras.filter((x) => x !== id) : [...selection.extras, id] });
  const chooseBase = (id: string) => {
    setBaseId(id);
    setSelection(copyDefaults(id));
    setSaved(false);
  };

  const extraNames = selection.extras.map((id) => getExtra(id).label);
  const optionLabel = (group: OptionGroup) => getOption(group, selection[group]).label;

  const summary = [
    `${base.name} · ${event}`,
    `Backdrop: ${optionLabel("backdrop")} · Flowers: ${optionLabel("flower")} · Palette: ${palette.label}`,
    `Seating: ${optionLabel("seating")} · Lighting: ${optionLabel("lighting")}`,
    `Extras: ${extraNames.join(", ") || "None"}`,
    `Indicative estimate: ${formatINR(estimate.total)}`,
  ];

  const previewLabel = `Illustrative preview of ${base.name}: ${optionLabel("backdrop")} backdrop, ${optionLabel("flower")}, ${palette.label} palette, ${optionLabel("seating")}, ${optionLabel("lighting")}, extras: ${extraNames.join(", ") || "none"}.`;

  return (
    <>
      <div className="mx-auto max-w-[1360px] px-4 pb-14 pt-10 sm:px-10">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="eyebrow mb-3.5 text-gold-ink">Design Customiser</p>
            <h1 className="font-serif text-[40px] font-medium leading-[1.05] sm:text-[56px]">Design Your Celebration.</h1>
          </div>
          <ol className="hidden gap-5 text-xs text-ink-soft lg:flex">
            {["Event", "Base design", "Customise", "Preview & estimate", "Enquire"].map((label, i) => (
              <li key={label}>
                <span className="text-gold-ink">0{i + 1}</span> {label}
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-8 flex flex-col gap-10 lg:flex-row lg:items-start">
          {/* Preview + estimate */}
          <section aria-label="Live preview and estimate" className="flex min-w-0 flex-col gap-5 lg:sticky lg:top-24 lg:flex-1">
            <div className="border border-beige bg-white">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F0EAE1] px-5 py-4">
                <p className="text-[13px]">
                  <span className="text-[11px] uppercase tracking-[0.15em] text-gold-ink">Live preview</span>
                  <span className="mx-2">·</span>
                  {base.name}
                  <span className="mx-2">·</span>
                  {event}
                </p>
                <span className="bg-[#F3ECE0] px-2.5 py-1 text-[11px] text-ink-soft">Illustrative — final visuals use pre-rendered photos</span>
              </div>
              <StagePreview selection={selection} label={previewLabel} />
            </div>

            <EstimateCard estimate={estimate} className="hidden lg:block" />
          </section>

          {/* Controls */}
          <section aria-label="Customise your design" className="flex min-w-0 flex-col gap-2.5 lg:w-[440px] lg:flex-none xl:w-[480px]">
            <Panel step="01" title="Event" value={event}>
              <div className="flex flex-wrap gap-2">
                {events.map((ev) => (
                  <Chip key={ev} label={ev} selected={event === ev} onClick={() => setEvent(ev)} />
                ))}
              </div>
            </Panel>

            <Panel step="02" title="Base design" value={base.name}>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {baseDesigns.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    aria-pressed={b.id === baseId}
                    onClick={() => chooseBase(b.id)}
                    className={cn("flex flex-col border-2 bg-white text-left", b.id === baseId ? "border-charcoal" : "border-beige hover:border-sand")}
                  >
                    <span className="flex h-16 w-full" aria-hidden="true">
                      <span className="flex-[2]" style={{ background: b.swatch[0] }} />
                      <span className="flex-1" style={{ background: b.swatch[1] }} />
                    </span>
                    <span className="flex flex-col gap-0.5 p-2.5">
                      <span className="font-serif text-[17px] leading-tight">{b.name}</span>
                      <span className="text-[11px] text-ink-soft">{b.category}</span>
                      <span className="text-xs font-medium">From {formatINR(b.price)}</span>
                      {suggestedBase[event] === b.id && b.id !== baseId && (
                        <span className="text-[10px] uppercase tracking-[0.15em] text-gold-ink-deep">Suggested for {event}</span>
                      )}
                    </span>
                  </button>
                ))}
              </div>
            </Panel>

            {(Object.keys(options) as OptionGroup[]).slice(0, 2).map((group, i) => (
              <Panel key={group} step={i === 0 ? "03" : undefined} title={groupTitles[group]} value={optionLabel(group)}>
                <div className="flex flex-wrap gap-2">
                  {options[group].map((o) => (
                    <Chip key={o.id} label={o.label} price={o.price} selected={selection[group] === o.id} onClick={() => update({ [group]: o.id })} />
                  ))}
                </div>
              </Panel>
            ))}

            <Panel title="Colour palette" value={palette.label}>
              <div className="flex flex-wrap gap-1.5">
                {palettes.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    aria-pressed={selection.palette === p.id}
                    aria-label={`${p.label} palette${p.price ? `, +${formatINR(p.price)}` : ""}`}
                    onClick={() => update({ palette: p.id })}
                    className="flex w-[66px] flex-col items-center gap-1.5 py-1"
                  >
                    <span className={cn("block h-[42px] w-[42px] rounded-full border-2 p-[3px]", selection.palette === p.id ? "border-charcoal" : "border-transparent")}>
                      <span
                        className="block h-full w-full rounded-full shadow-[inset_0_0_0_1px_rgba(36,35,33,0.12)]"
                        style={{ background: `linear-gradient(135deg, ${p.main} 50%, ${p.flower} 50%)` }}
                      />
                    </span>
                    <span className="text-[11px]">{p.label}</span>
                  </button>
                ))}
              </div>
            </Panel>

            {(Object.keys(options) as OptionGroup[]).slice(2).map((group) => (
              <Panel key={group} title={groupTitles[group]} value={optionLabel(group)}>
                <div className="flex flex-wrap gap-2">
                  {options[group].map((o) => (
                    <Chip key={o.id} label={o.label} price={o.price} selected={selection[group] === o.id} onClick={() => update({ [group]: o.id })} />
                  ))}
                </div>
              </Panel>
            ))}

            <Panel title="Additional elements" value={selection.extras.length ? `${selection.extras.length} selected` : "None selected"}>
              <div className="flex flex-wrap gap-2">
                {extras.map((o) => (
                  <Chip key={o.id} checkbox label={o.label} price={o.price} selected={selection.extras.includes(o.id)} onClick={() => toggleExtra(o.id)} />
                ))}
              </div>
            </Panel>

            <EstimateCard estimate={estimate} className="mt-2 lg:hidden" />

            {/* On phones the bar only has room for the quote button. */}
            <div className="mt-2 flex gap-2.5 sm:hidden">
              <button type="button" onClick={resetDesign} className="min-h-12 flex-1 border border-charcoal text-[13px]">Reset design</button>
              <button type="button" onClick={saveDesign} className="min-h-12 flex-1 border border-charcoal text-[13px]">
                {saved ? "Saved for this session" : "Save configuration"}
              </button>
            </div>
          </section>
        </div>
      </div>

      {/* Sticky estimate bar */}
      <div className="sticky bottom-0 z-30 bg-charcoal text-ivory">
        <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-10 sm:py-4">
          <div className="flex flex-wrap items-baseline gap-x-[18px] gap-y-1">
            <span className="text-[11px] uppercase tracking-[0.22em] text-gold">Estimated total</span>
            <span aria-live="polite" className="font-serif text-[32px] font-semibold leading-none sm:text-4xl">{formatINR(estimate.total)}</span>
            <span className="hidden text-[13px] text-[#CFC7BB] sm:inline">
              Base {formatINR(estimate.base)} + {estimate.upgrades} {estimate.upgrades === 1 ? "upgrade" : "upgrades"}
            </span>
          </div>
          <div className="flex w-full flex-wrap items-center gap-2.5 sm:w-auto">
            <button type="button" onClick={resetDesign} className="hidden min-h-12 border border-warm-grey px-[18px] text-[13px] sm:block">
              Reset design
            </button>
            <button type="button" onClick={saveDesign} className="hidden min-h-12 border border-warm-grey px-[18px] text-[13px] sm:block">
              {saved ? "Saved for this session" : "Save configuration"}
            </button>
            <button type="button" onClick={() => setQuoteOpen(true)} className="btn flex-1 bg-gold font-semibold text-charcoal hover:bg-[#C6AC7E] sm:flex-none">
              Get My Custom Quote
            </button>
          </div>
        </div>
      </div>

      {quoteOpen && (
        <EnquiryDialog
          open={quoteOpen}
          onClose={() => setQuoteOpen(false)}
          eventType={event}
          summary={summary}
          design={{ baseId, baseName: base.name, selection: { ...selection }, estimate: estimate.total }}
        />
      )}
    </>
  );
}
