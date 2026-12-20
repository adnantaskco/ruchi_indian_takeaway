"use client";

import { useState, type FormEvent } from "react";
import {
  CheckCircle2,
  Clock,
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

  const handleSubmit = (e: FormEvent) => {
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
    setErrorText("");
    setFormStatus("sent");
    setFormState({ name: "", email: "", phone: "", message: "" });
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
            order enquiry, our Belle Vue team is happy to help.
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
                  <a
                    href={SITE.phoneHref}
                    className="font-serif text-2xl font-semibold text-ink hover:text-crimson transition-colors"
                  >
                    {SITE.phone}
                  </a>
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
                    {SITE.address.line1}, {SITE.address.line2}
                    <br />
                    {SITE.address.city}, {SITE.address.postcode}
                  </p>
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
                placeholder="Type your postcode (e.g. DN4 5EQ)"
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
                    : "Outside listed delivery postcodes (DN1–DN6 & DN11). Collection is always welcome with 10% off over £20!"}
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
                      Message ready to send
                    </p>
                    <p className="text-sm text-muted mt-1">
                      This frontend preview does not transmit emails yet. For
                      immediate assistance, please call{" "}
                      <a href={SITE.phoneHref} className="underline font-semibold">
                        {SITE.phone}
                      </a>{" "}
                      or email{" "}
                      <a href={SITE.emailHref} className="underline font-semibold">
                        {SITE.email}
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

            {/* Clean Embedded OpenStreetMap */}
            <div className="overflow-hidden rounded-3xl border border-sand shadow-sm h-[280px] bg-parchment">
              <iframe
                title="Ruchi Indian Takeaway Doncaster Location Map"
                src="https://www.openstreetmap.org/export/embed.html?bbox=-1.134608%2C53.504129%2C-1.084608%2C53.530129&layer=mapnik&marker=53.517129%2C-1.109608"
                className="w-full h-full border-0"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
