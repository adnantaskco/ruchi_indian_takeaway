import { Sparkles } from "lucide-react";

const MARQUEE_ITEMS = [
  "Clay Tandoor Fired Daily",
  "Chef Akbar's Signature Specials",
  "10% Off Collection Over £20",
  "Free Onion Bhajis Over £35",
  "Family Run in Belle Vue, Doncaster",
  "115+ Fresh Regional Dishes",
  "Open 7 Days · 17:00 – 23:00",
];

export function SignatureMarquee() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      aria-label="Ruchi highlights"
      className="relative overflow-hidden bg-stage border-y border-saffron/25 py-3.5 text-cream select-none"
    >
      <div className="animate-ruchi-marquee items-center gap-8 pr-8">
        {repeated.map((label, idx) => (
          <span
            key={`${label}-${idx}`}
            className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-saffron-light/95 whitespace-nowrap"
          >
            <Sparkles className="h-3.5 w-3.5 text-saffron shrink-0" />
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}
