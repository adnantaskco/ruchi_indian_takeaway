import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Flame, HeartHandshake, Sparkles } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { StorySection } from "@/components/StorySection";
import { HowItWorksSection } from "@/components/HowItWorksSection";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Discover the family-run story behind Ruchi Indian Takeaway in Belle Vue, Doncaster — led by Chef Akbar and inspired by British Bangladeshi and Indian culinary craft.",
};

const PILLARS = [
  {
    icon: Flame,
    title: "Traditional Tandoor Craft",
    description:
      "Every tikka, lamb chop and naan is prepared to order with classic charcoal heat and balanced spice blends.",
  },
  {
    icon: Sparkles,
    title: "Fresh Ingredients Daily",
    description:
      "Chef Akbar and his kitchen team source fresh herbs, vegetables, meats and whole spices for unmistakable depth.",
  },
  {
    icon: HeartHandshake,
    title: "Family-Run Hospitality",
    description:
      "Loved by Belle Vue and Doncaster locals for warm service, generous portions and reliable preparation times.",
  },
];

export default function StoryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Heritage & Craft"
        title="Our Story"
        description="Meet Chef Akbar and the family-run team behind one of Doncaster's best-loved British Bangladeshi & Indian takeaways."
        breadcrumb="Our Story"
      />
      <StorySection />

      {/* Culinary Pillars */}
      <section className="bg-parchment/60 border-y border-sand py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="relative aspect-[640/500] overflow-hidden rounded-2xl border border-sand">
                <Image
                  src="/images/ruchi/gallery/1.jpg"
                  alt="Clay tandoor oven inside Ruchi kitchen"
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[640/500] overflow-hidden rounded-2xl border border-sand mt-6">
                <Image
                  src="/images/ruchi/gallery/7.jpg"
                  alt="Sizzling tandoori platter"
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-saffron-dark mb-2">
                  What Guides Our Kitchen
                </p>
                <h2 className="font-serif text-4xl font-semibold text-ink">
                  Crafted With Imagination &amp; Care
                </h2>
              </div>

              <div className="space-y-4">
                {PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div
                      key={pillar.title}
                      className="flex items-start gap-4 rounded-2xl bg-ivory border border-sand p-5"
                    >
                      <span className="h-11 w-11 rounded-xl bg-obsidian text-saffron-light flex items-center justify-center shrink-0">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="font-serif text-xl font-semibold text-ink">
                          {pillar.title}
                        </h3>
                        <p className="text-sm text-muted mt-1 leading-relaxed">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <Link
                href="/menu"
                className="inline-flex items-center gap-2 rounded-full bg-obsidian text-cream px-7 py-3 text-sm font-semibold hover:bg-crimson transition-colors"
              >
                Taste Our Menu
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <HowItWorksSection />
    </>
  );
}
