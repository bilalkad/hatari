"use client";

import * as React from "react";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { Eyebrow } from "@/components/brand/Eyebrow";
import { Button } from "@/components/ui/button";

export default function ContactPage() {
  const [messageForm, setMessageForm] = React.useState({ name: "", email: "", phone: "", message: "" });
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setMessageForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // TODO: POST to email or CRM
    console.log("Message:", messageForm);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setMessageForm({ name: "", email: "", phone: "", message: "" });
    setIsSubmitting(false);
  };

  return (
    <main className="bg-ink">
      {/* hero */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
          <Reveal>
            <Eyebrow arm="security">Contact</Eyebrow>
          </Reveal>
          <Reveal delay={0.06}>
            <h1 className="mt-5 text-h1 uppercase leading-[0.95] tracking-tight text-paper">
              Get in touch
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-6 max-w-2xl text-body text-mist">
              Call, email, or message us on WhatsApp. Our operations desk is on watch
              24/7 to answer questions and schedule assessments.
            </p>
          </Reveal>
        </div>
      </section>

      {/* contact info + map + message form */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24">
        <div className="grid gap-12 lg:grid-cols-2">
          {/* contact details */}
          <Reveal>
            <div className="space-y-8">
              {/* address */}
              <div>
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-hatari-blue" />
                  <p className="font-display text-lg uppercase tracking-wide text-paper">
                    Address
                  </p>
                </div>
                <p className="mt-3 text-body text-mist">
                  P.O. Box 145327
                  <br />
                  Kampala, Uganda
                </p>
              </div>

              {/* phone */}
              <div>
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-hatari-blue" />
                  <p className="font-display text-lg uppercase tracking-wide text-paper">
                    Phone
                  </p>
                </div>
                <a
                  href="tel:+256787287798"
                  className="mt-3 tabular text-body text-hatari-blue transition-colors hover:text-gold"
                >
                  +256-787-287798
                </a>
              </div>

              {/* email */}
              <div>
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-hatari-blue" />
                  <p className="font-display text-lg uppercase tracking-wide text-paper">
                    Email
                  </p>
                </div>
                <a
                  href="mailto:kwiringirajb@yahoo.com"
                  className="mt-3 text-body text-hatari-blue transition-colors hover:text-gold"
                >
                  kwiringirajb@yahoo.com
                </a>
              </div>

              {/* hours */}
              <div>
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-hatari-blue" />
                  <p className="font-display text-lg uppercase tracking-wide text-paper">
                    Operating hours
                  </p>
                </div>
                <div className="mt-3 space-y-2 text-body text-mist">
                  <p>24/7 operations desk (calls, emergencies)</p>
                  <p>Office: Mon–Fri 08:00–17:00 EAT</p>
                </div>
              </div>

              {/* social */}
              <div>
                <p className="font-display text-lg uppercase tracking-wide text-paper">
                  Direct message
                </p>
                <div className="mt-3 flex gap-3">
                  <a
                    href="tel:+256787287798"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-hatari-blue px-4 py-2 font-display text-sm uppercase tracking-wide text-paper transition-colors hover:bg-blue-deep"
                  >
                    Call now
                  </a>
                  <a
                    href="https://wa.me/256702646621"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-hatari-blue/30 px-4 py-2 font-display text-sm uppercase tracking-wide text-hatari-blue transition-colors hover:border-hatari-blue hover:bg-hatari-blue/5"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* map + form */}
          <Reveal delay={0.1}>
            <div className="flex flex-col gap-8">
              {/* map embed */}
              <div className="overflow-hidden rounded-xl border border-line">
                <iframe
                  title="Hatari Security Services, Kampala, Uganda"
                  src="https://www.google.com/maps?q=Kampala,+Uganda&z=11&output=embed"
                  width="100%"
                  height="280"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              {/* message form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block font-display text-sm uppercase tracking-wide text-paper">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={messageForm.name}
                    onChange={handleChange}
                    className="mt-2 w-full rounded-lg border border-line bg-char px-4 py-2.5 text-paper outline-none transition-colors focus:border-hatari-blue"
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-display text-sm uppercase tracking-wide text-paper">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={messageForm.email}
                      onChange={handleChange}
                      className="mt-2 w-full rounded-lg border border-line bg-char px-4 py-2.5 text-paper outline-none transition-colors focus:border-hatari-blue"
                      required
                    />
                  </div>
                  <div>
                    <label className="block font-display text-sm uppercase tracking-wide text-paper">
                      Phone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={messageForm.phone}
                      onChange={handleChange}
                      className="mt-2 w-full rounded-lg border border-line bg-char px-4 py-2.5 text-paper outline-none transition-colors focus:border-hatari-blue"
                    />
                  </div>
                </div>
                <div>
                  <label className="block font-display text-sm uppercase tracking-wide text-paper">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={messageForm.message}
                    onChange={handleChange}
                    className="mt-2 w-full rounded-lg border border-line bg-char px-4 py-2.5 text-paper outline-none transition-colors focus:border-hatari-blue"
                    rows={4}
                    required
                  />
                </div>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  variant="gold"
                  size="lg"
                  className="w-full"
                >
                  {submitted ? "Message sent" : isSubmitting ? "Sending…" : "Send message"}
                </Button>
              </form>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
