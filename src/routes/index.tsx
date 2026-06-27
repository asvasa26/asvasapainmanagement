import { createFileRoute } from "@tanstack/react-router";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import heroBanner from "@/assets/hero-banner.jpg.asset.json";
import { FloatingActions } from "@/components/landing/FloatingActions";
import { Reveal } from "@/components/landing/Reveal";
import {
  ADDRESS,
  conditions,
  DOCTOR_URL,
  EMAIL,
  faqs,
  LOGO_URL,
  MAPS_EMBED,
  PHONE,
  PHONE_TEL,
  qualifications,
  services,
  testimonials,
  training,
  WHATSAPP_URL,
  whyChoose,
} from "@/components/landing/site-data";
import {
  Activity,
  Award,
  CalendarDays,
  CheckCircle2,
  Clock,
  GraduationCap,
  HeartPulse,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Stethoscope,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title:
          "ASVASA Pain Management Center | Dr. Jayashree Venkatesan | Vashi Navi Mumbai",
      },
      {
        name: "description",
        content:
          "Expert chronic pain, sciatica, nerve pain and cancer pain treatment in Vashi Navi Mumbai. Book consultation with Dr. Jayashree Venkatesan.",
      },
      {
        property: "og:title",
        content:
          "ASVASA Pain Management Center | Dr. Jayashree Venkatesan | Vashi Navi Mumbai",
      },
      {
        property: "og:description",
        content:
          "Expert chronic pain, sciatica, nerve pain and cancer pain treatment in Vashi Navi Mumbai. Book consultation with Dr. Jayashree Venkatesan.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: heroBanner.url },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: heroBanner.url },
    ],
  }),
  component: Index,
});

function WhatsAppBtn({ className = "" }: { className?: string }) {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-whatsapp px-6 py-3.5 text-sm font-semibold text-white shadow-soft transition-transform hover:scale-[1.03] sm:text-base ${className}`}
    >
      <MessageCircle className="h-5 w-5" /> WhatsApp Now
    </a>
  );
}

function BookBtn({ className = "" }: { className?: string }) {
  return (
    <a
      href="#contact"
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-teal px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-soft transition-transform hover:scale-[1.03] sm:text-base ${className}`}
    >
      <CalendarDays className="h-5 w-5" /> Book Appointment
    </a>
  );
}

const conditionIcons = [
  Activity,
  HeartPulse,
  Stethoscope,
  ShieldCheck,
  Sparkles,
  Award,
  CheckCircle2,
  HeartPulse,
  Stethoscope,
];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <FloatingActions />

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <a href="#top" className="flex min-w-0 items-center gap-2">
            <img src={LOGO_URL} alt="ASVASA logo" className="h-10 w-auto sm:h-12" />
            <span className="hidden flex-col leading-tight sm:flex">
              <span className="font-display text-lg font-semibold text-teal-deep">ASVASA</span>
              <span className="text-[11px] text-muted-foreground">Pain Management Center</span>
            </span>
          </a>
          <nav className="hidden items-center gap-1 md:flex">
            {[
              { label: "About", href: "#doctor" },
              { label: "Services", href: "#services" },
              { label: "FAQ", href: "#faq" },
              { label: "Contact", href: "#contact" },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full px-3 py-1.5 text-sm font-medium text-teal-deep transition-colors hover:bg-secondary"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a
              href={PHONE_TEL}
              className="hidden items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium text-teal-deep transition-colors hover:bg-secondary sm:inline-flex"
            >
              <Phone className="h-4 w-4" /> Call
            </a>
            <BookBtn className="px-4 py-2.5 text-sm" />
          </div>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
          <img
            src={heroBanner.url}
            alt="Happy pain-free patients at ASVASA"
            className="absolute inset-0 h-full w-full object-cover opacity-20"
          />
          <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:py-28">
            <Reveal>
              <div className="flex flex-col items-center gap-6 text-center">
                <span className="inline-flex items-center gap-2 rounded-full bg-secondary/80 px-4 py-1.5 text-xs font-semibold text-secondary-foreground backdrop-blur-sm">
                  <Sparkles className="h-4 w-4" /> Relieving Pain. Restoring Life.
                </span>
                <h1 className="text-balance text-4xl font-semibold leading-[1.08] text-teal-deep sm:text-5xl lg:text-6xl">
                  Freedom From Chronic Pain Starts Here
                </h1>
                <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                  Expert treatment for Chronic Pain, Back Pain, Sciatica, Nerve Pain,
                  Cancer Pain, Neck Pain and Joint Pain.
                </p>
                <div className="flex flex-wrap justify-center gap-3 pt-1">
                  <WhatsAppBtn />
                  <BookBtn />
                </div>
                <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-3 text-sm text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-teal" /> Evidence-Based</span>
                  <span className="inline-flex items-center gap-1.5"><HeartPulse className="h-4 w-4 text-teal" /> Minimally Invasive</span>
                  <span className="inline-flex items-center gap-1.5"><Award className="h-4 w-4 text-teal" /> Specialist Care</span>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Doctor Section */}
        <section id="doctor" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <div className="mx-auto max-w-3xl">
            <Reveal>
              <div className="flex flex-col items-center text-center sm:flex-row sm:items-start sm:text-left">
                <div className="shrink-0">
                  <div className="h-28 w-28 overflow-hidden rounded-full ring-[3px] ring-teal/30 sm:h-36 sm:w-36">
                    <img
                      src={DOCTOR_URL}
                      alt="Dr. Jayashree Venkatesan"
                      className="h-full w-full object-cover object-[center_18%]"
                    />
                  </div>
                </div>
                <div className="mt-4 sm:ml-5 sm:mt-0">
                  <p className="text-sm font-semibold uppercase tracking-wider text-teal">Meet Your Specialist</p>
                  <h2 className="mt-2 text-3xl font-semibold text-teal-deep sm:text-4xl">Dr. Jayashree Venkatesan</h2>
                </div>
              </div>
              <div className="mt-6 sm:mt-4">
                <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                  Dedicated to helping patients achieve long-term pain relief through
                  evidence-based, minimally invasive pain management techniques and
                  compassionate patient care.
                </p>


                <div className="mt-7 grid gap-6 sm:grid-cols-2">
                  <div className="rounded-2xl bg-card p-5 shadow-card ring-1 ring-border">
                    <div className="mb-3 inline-flex items-center gap-2 font-semibold text-teal-deep">
                      <GraduationCap className="h-5 w-5 text-teal" /> Qualifications
                    </div>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      {qualifications.map((q) => (
                        <li key={q} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal" /> {q}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-2xl bg-card p-5 shadow-card ring-1 ring-border">
                    <div className="mb-3 inline-flex items-center gap-2 font-semibold text-teal-deep">
                      <Award className="h-5 w-5 text-teal" /> Training
                    </div>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      {training.map((t) => (
                        <li key={t} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal" /> {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Conditions */}
        <section id="conditions" className="bg-secondary/30 py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal>
              <div className="mx-auto max-w-2xl text-center">
                <p className="text-sm font-semibold uppercase tracking-wider text-teal">What We Treat</p>
                <h2 className="mt-2 text-3xl font-semibold text-teal-deep sm:text-4xl">Conditions We Treat</h2>
              </div>
            </Reveal>
            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3">
              {conditions.map((c, i) => {
                const Icon = conditionIcons[i % conditionIcons.length];
                return (
                  <Reveal key={c} delay={(i % 3) * 0.08}>
                    <div className="group flex h-full items-center gap-3 rounded-2xl bg-card p-4 shadow-card ring-1 ring-border transition-all hover:-translate-y-1 hover:shadow-soft sm:p-5">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-secondary text-teal transition-colors group-hover:bg-teal group-hover:text-primary-foreground">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="text-sm font-medium text-teal-deep sm:text-base">{c}</span>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-semibold uppercase tracking-wider text-teal">Our Care</p>
              <h2 className="mt-2 text-3xl font-semibold text-teal-deep sm:text-4xl">Treatment Services</h2>
            </div>
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={(i % 4) * 0.07}>
                <div className="flex h-full flex-col rounded-2xl bg-card p-6 shadow-card ring-1 ring-border transition-all hover:-translate-y-1 hover:shadow-soft">
                  <span className="mb-4 grid h-12 w-12 place-items-center rounded-xl text-primary-foreground" style={{ background: "var(--gradient-teal)" }}>
                    <Stethoscope className="h-6 w-6" />
                  </span>
                  <h3 className="text-lg font-semibold text-teal-deep">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Why Choose */}
        <section className="relative overflow-hidden py-16 text-primary-foreground sm:py-24" style={{ background: "var(--gradient-teal)" }}>
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal>
              <div className="mx-auto max-w-2xl text-center">
                <p className="text-sm font-semibold uppercase tracking-wider text-primary-foreground/80">The ASVASA Difference</p>
                <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">Why Choose ASVASA</h2>
              </div>
            </Reveal>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {whyChoose.map((w, i) => (
                <Reveal key={w.title} delay={(i % 3) * 0.08}>
                  <div className="flex h-full flex-col rounded-2xl bg-white/10 p-6 ring-1 ring-white/20 backdrop-blur-sm">
                    <CheckCircle2 className="mb-3 h-7 w-7" />
                    <h3 className="text-lg font-semibold">{w.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-primary-foreground/85">{w.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-semibold uppercase tracking-wider text-teal">Patient Stories</p>
              <h2 className="mt-2 text-3xl font-semibold text-teal-deep sm:text-4xl">What Our Patients Say</h2>
            </div>
          </Reveal>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.1}>
                <figure className="flex h-full flex-col rounded-2xl bg-card p-7 shadow-card ring-1 ring-border">
                  <div className="mb-4 flex gap-1 text-teal-soft">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star key={s} className="h-5 w-5 fill-current" />
                    ))}
                  </div>
                  <blockquote className="flex-1 text-sm leading-relaxed text-muted-foreground">“{t.text}”</blockquote>
                  <figcaption className="mt-5 flex items-center gap-3">
                    <span className="grid h-11 w-11 place-items-center rounded-full bg-secondary font-semibold text-teal-deep">
                      {t.name.charAt(0)}
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-teal-deep">{t.name}</span>
                      <span className="block text-xs text-muted-foreground">{t.location}</span>
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="bg-secondary/30 py-16 sm:py-24">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <Reveal>
              <div className="text-center">
                <p className="text-sm font-semibold uppercase tracking-wider text-teal">Questions</p>
                <h2 className="mt-2 text-3xl font-semibold text-teal-deep sm:text-4xl">Frequently Asked Questions</h2>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <Accordion type="single" collapsible className="mt-8 space-y-3">
                {faqs.map((f, i) => (
                  <AccordionItem key={i} value={`item-${i}`} className="rounded-2xl border-0 bg-card px-5 shadow-card ring-1 ring-border">
                    <AccordionTrigger className="text-left text-base font-semibold text-teal-deep hover:no-underline">
                      {f.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                      {f.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </Reveal>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-semibold uppercase tracking-wider text-teal">Get In Touch</p>
              <h2 className="mt-2 text-3xl font-semibold text-teal-deep sm:text-4xl">Book Your Consultation</h2>
            </div>
          </Reveal>
          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            <Reveal>
              <div className="rounded-2xl bg-card p-7 shadow-card ring-1 ring-border">
                <h3 className="text-xl font-semibold text-teal-deep">ASVASA – Dr. Jayashree's Pain Management Center</h3>
                <ul className="mt-6 space-y-5 text-sm text-muted-foreground">
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-teal" />
                    <span>{ADDRESS}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-teal" />
                    <span>Monday to Saturday<br />5:00 PM – 8:00 PM</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-teal" />
                    <a href={PHONE_TEL} className="hover:text-teal-deep">{PHONE}</a>
                  </li>
                  <li className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-teal" />
                    <a href={`mailto:${EMAIL}`} className="break-all hover:text-teal-deep">{EMAIL}</a>
                  </li>
                </ul>
                <div className="mt-7 flex flex-wrap gap-3">
                  <WhatsAppBtn />
                  <a
                    href={PHONE_TEL}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-teal px-6 py-3.5 text-sm font-semibold text-teal-deep transition-colors hover:bg-secondary sm:text-base"
                  >
                    <Phone className="h-5 w-5" /> Call Now
                  </a>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="h-full min-h-[320px] overflow-hidden rounded-2xl shadow-card ring-1 ring-border">
                <iframe
                  title="ASVASA clinic location"
                  src={MAPS_EMBED}
                  className="h-full min-h-[320px] w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-secondary/30">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <div className="flex flex-col items-center gap-4 text-center">
            <img src={LOGO_URL} alt="ASVASA logo" className="h-14 w-auto" />
            <p className="max-w-md text-sm text-muted-foreground">
              ASVASA – Dr. Jayashree's Pain Management Center. Relieving Pain. Restoring Life.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
              <a href="#doctor" className="hover:text-teal-deep">About</a>
              <a href="#services" className="hover:text-teal-deep">Services</a>
              <a href="#faq" className="hover:text-teal-deep">FAQ</a>
              <a href="#contact" className="hover:text-teal-deep">Contact</a>
            </div>
          </div>
          <div className="mt-8 border-t border-border pt-6 text-center text-xs text-muted-foreground">
            © {new Date().getFullYear()} ASVASA – Dr. Jayashree's Pain Management Center. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
