import { Bike, CreditCard, UtensilsCrossed } from "lucide-react";
import { SITE } from "@/lib/site-data";

const ICONS = [UtensilsCrossed, CreditCard, Bike];

export function HowItWorksSection() {
  return (
    <section className="bg-ivory py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-saffron-dark mb-2">
            Simple &amp; Seamless
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-ink">
            From Our Kitchen to Your Table
          </h2>
          <div
            aria-hidden="true"
            className="mx-auto mt-4 h-px w-20 bg-gradient-to-r from-transparent via-saffron to-transparent"
          />
        </div>

        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {/* Subtle connecting hairline on desktop */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-14 left-1/6 right-1/6 h-px border-t border-dashed border-saffron/40 pointer-events-none"
          />

          {SITE.howItWorks.map((item, idx) => {
            const Icon = ICONS[idx] ?? UtensilsCrossed;
            return (
              <div
                key={item.step}
                className="group relative rounded-3xl bg-card border border-sand p-8 shadow-[0_10px_30px_rgba(30,25,21,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-saffron/60 hover:shadow-[0_18px_40px_rgba(30,25,21,0.09)]"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="relative z-10 h-13 w-13 rounded-2xl bg-obsidian text-saffron-light flex items-center justify-center shadow-md ring-1 ring-saffron/30 transition-transform group-hover:scale-105">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-serif text-5xl font-medium text-sand select-none">
                    {item.step}
                  </span>
                </div>
                <h3 className="font-serif text-2xl font-semibold text-ink mb-2.5">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
