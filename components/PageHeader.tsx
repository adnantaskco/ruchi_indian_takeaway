import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumb: string;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  breadcrumb,
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-obsidian text-cream pt-34 pb-12 sm:pt-40 sm:pb-20 border-b border-saffron/20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 h-[380px] w-[380px] rounded-full bg-saffron/12 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-[280px] w-[280px] rounded-full bg-crimson/15 blur-[100px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs text-cream/60 mb-5"
        >
          <Link href="/" className="hover:text-saffron-light transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-cream/35" />
          <span className="text-saffron-light font-medium">{breadcrumb}</span>
        </nav>

        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-saffron-light">
            {eyebrow}
          </p>
          <h1 className="font-serif text-[36px] sm:text-5xl lg:text-6xl font-semibold leading-[1.06] text-cream">
            {title}
          </h1>
          <p className="text-base sm:text-lg text-cream/75 leading-relaxed max-w-2xl pt-1">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
