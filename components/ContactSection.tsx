"use client";

import { useState, type FormEvent } from "react";
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
  Truck,
} from "lucide-react";
import { isPostcodeEligible } from "@/lib/menu";
import { SITE } from "@/lib/site-data";

export function ContactSection() {
  const [checkPostcode, setCheckPostcode] = useState("");
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [formStatus, setFormStatus] = useState<"idle" | "error" | "sent">(
    "idle"
  );
  const [errorText, setErrorText] = useState("");

  const postcodeResult = checkPostcode.trim()
    ? isPostcodeEligible(checkPostcode, SITE.ordering.deliveryPostcodes)
    : null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!formState.name.trim()) {
      setErrorText("Please enter your name.");
      setFormStatus("error");
      return;
    }
    if (
      !formState.email.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email.trim())
    ) {
      setErrorText("Please enter a valid email address.");
      setFormStatus("error");
      return;
    }
    if (!formState.message.trim()) {
      setErrorText("Please enter your message.");
      setFormStatus("error");
      return;
    }
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formState),
      });
      if (!res.ok) {
        const d = (await res.json()) as { error?: string };
        setErrorText(d.error ?? "Unable to send message.");
        setFormStatus("error");
        return;
      }
      setErrorText("");
      setFormStatus("sent");
      setFormState({ name: "", email: "", phone: "", message: "" });
    } catch {
      setErrorText("Network error. Please call us instead.");
      setFormStatus("error");
    }
  };

  return (
    <section id="contact" className="bg-ivory py-20 sm:py-24 scroll-mt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-saffron-dark mb-2">
            Find Us &amp; Delivery Areas
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-ink">
            Visit or Contact Ruchi
          </h2>
          <p className="text-sm text-muted mt-3">
            Whether you&apos;re calling with good news, dietary questions or an
            order enquiry, our Squires Gate Lane team is happy to help.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Contact Details + Postcode Checker */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-parchment/75 border border-sand p-7 space-y-5">
              <div className="flex items-start gap-4">
                <span className="h-11 w-11 rounded-2xl bg-obsidian text-saffron-light flex items-center justify-center shrink-0">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-wider text-muted font-semibold">
                    Phone Orders
                  </p>
                  <div className="flex flex-col">
                    <a
                      href={SITE.phoneHref}
                      className="font-serif text-2xl font-semibold text-ink hover:text-crimson transition-colors"
                    >
                      {SITE.phone}
                    </a>
                    <a
                      href={SITE.phoneSecondaryHref}
                      className="font-serif text-xl font-semibold text-ink/85 hover:text-crimson transition-colors"
                    >
                      {SITE.phoneSecondary}
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="h-11 w-11 rounded-2xl bg-obsidian text-saffron-light flex items-center justify-center shrink-0">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-wider text-muted font-semibold">
                    Email
                  </p>
                  <a
                    href={SITE.emailHref}
                    className="text-sm font-semibold text-ink hover:text-crimson transition-colors break-all"
                  >
                    {SITE.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="h-11 w-11 rounded-2xl bg-obsidian text-saffron-light flex items-center justify-center shrink-0">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-wider text-muted font-semibold">
                    Address
                  </p>
                  <p className="text-sm text-ink font-medium leading-relaxed">
                    {SITE.address.line1}
                    <br />
                    {SITE.address.city}, {SITE.address.postcode}
                  </p>
                  <a
                    href={SITE.maps.shareUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-saffron-dark hover:text-crimson transition-colors mt-1.5"
                  >
                    Get Directions on Google Maps
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="h-11 w-11 rounded-2xl bg-obsidian text-saffron-light flex items-center justify-center shrink-0">
                  <Clock className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-wider text-muted font-semibold">
                    Opening Hours &amp; Ready Times
                  </p>
                  <p className="text-sm font-medium text-ink">
                    {SITE.hours.label}
                  </p>
                  <p className="text-xs text-muted mt-1">
                    Delivery ~{SITE.prepTimes.deliveryMinutes} mins · Collection
                    ~{SITE.prepTimes.collectionMinutes} mins
                  </p>
                </div>
              </div>
            </div>

            {/* Delivery Areas Checker */}
            <div className="rounded-3xl bg-obsidian text-cream border border-saffron/25 p-7 space-y-4">
              <div className="flex items-center gap-2.5 text-saffron-light">
                <Truck className="h-5 w-5" />
                <h3 className="font-serif text-2xl font-semibold text-cream">
                  Delivery Postcodes
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {SITE.ordering.deliveryPostcodes.map((code) => (
                  <span
                    key={code}
                    className="rounded-full border border-saffron/35 bg-saffron/12 px-3 py-1 text-xs font-semibold text-saffron-light"
                  >
                    {code}
                  </span>
                ))}
              </div>
              <input
                type="text"
                value={checkPostcode}
                onChange={(e) => setCheckPostcode(e.target.value)}
                placeholder="Type your postcode (e.g. FY4 3RG)"
                className="w-full rounded-xl bg-white/10 border border-white/20 px-4 py-2.5 text-base sm:text-sm text-cream placeholder:text-cream/50 uppercase focus:outline-none focus:ring-2 focus:ring-saffron"
              />
              {postcodeResult && (
                <p
                  className={`text-xs font-medium ${
                    postcodeResult.valid
                      ? "text-emerald-400"
                      : "text-crimson-bright"
                  }`}
                >
                  {postcodeResult.valid
                    ? `Great news — we deliver to ${postcodeResult.prefix}. Minimum spend £${SITE.ordering.minDeliveryOrder} (£${SITE.ordering.deliveryChargePerMile}/mile).`
                    : "Outside listed delivery postcode (FY4). Collection is always welcome with 10% off over £20!"}
                </p>
              )}
            </div>
          </div>

          {/* Contact Form + Map */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="rounded-3xl bg-parchment/60 border border-sand p-7 sm:p-8">
              <h3 className="font-serif text-3xl font-semibold text-ink mb-2">
                Write Your Message
              </h3>
              <p className="text-sm text-muted mb-6">
                Fill in the form below and our team will reply as soon as
                possible.
              </p>

              {formStatus === "sent" ? (
                <div className="rounded-2xl bg-emerald-500/10 border border-emerald-500/35 p-6 flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-ink">
                      Message received!
                    </p>
                    <p className="text-sm text-muted mt-1">
                      Thank you — your message has been saved in our inbox and
                      our team will get back to you shortly. For urgent orders,
                      call{" "}
                      <a href={SITE.phoneHref} className="underline font-semibold">
                        {SITE.phone}
                      </a>
                      .
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      value={formState.name}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, name: e.target.value }))
                      }
                      placeholder="Full Name *"
                      className="rounded-xl border border-sand bg-ivory px-4 py-3 text-base sm:text-sm text-ink placeholder:text-muted/70 focus:outline-none focus:ring-2 focus:ring-saffron"
                    />
                    <input
                      type="email"
                      value={formState.email}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, email: e.target.value }))
                      }
                      placeholder="Email Address *"
                      className="rounded-xl border border-sand bg-ivory px-4 py-3 text-base sm:text-sm text-ink placeholder:text-muted/70 focus:outline-none focus:ring-2 focus:ring-saffron"
                    />
                  </div>
                  <input
                    type="tel"
                    value={formState.phone}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, phone: e.target.value }))
                    }
                    placeholder="Phone Number (optional)"
                    className="w-full rounded-xl border border-sand bg-ivory px-4 py-3 text-base sm:text-sm text-ink placeholder:text-muted/70 focus:outline-none focus:ring-2 focus:ring-saffron"
                  />
                  <textarea
                    rows={4}
                    value={formState.message}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, message: e.target.value }))
                    }
                    placeholder="Your message *"
                    className="w-full rounded-xl border border-sand bg-ivory px-4 py-3 text-base sm:text-sm text-ink placeholder:text-muted/70 focus:outline-none focus:ring-2 focus:ring-saffron resize-none"
                  />
                  {formStatus === "error" && (
                    <p className="text-xs font-medium text-crimson">
                      {errorText}
                    </p>
                  )}
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-obsidian text-cream px-8 py-3 text-sm font-semibold hover:bg-crimson transition-colors cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                    Submit Message
                  </button>
                </form>
              )}
            </div>

            {/* Clean Embedded Google Map */}
            <div className="space-y-3">
              <div className="overflow-hidden rounded-3xl border border-sand shadow-sm h-[300px] bg-parchment">
                <iframe
                  title="Ruchi Indian Takeaway Blackpool Google Map"
                  src={SITE.maps.embedUrl}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-muted">
                <span>
                  Coordinates: {SITE.coordinates.lat}, {SITE.coordinates.lng}
                </span>
                <a
                  href={SITE.maps.shareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-crimson hover:text-saffron-dark transition-colors"
                >
                  Open in Google Maps
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
