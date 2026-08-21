import type { Metadata } from "next";
import Link from "next/link";
import GlowCard from "@/components/GlowCard";
import { IconGoogleMapsPin, IconPhone } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Contact SUNKOOL | Car Window Film in Nagpur",
  description:
    "Get in touch with SUNKOOL for car window film recommendations and installation in Nagpur. Call, WhatsApp or visit the Congress Nagar office.",
  alternates: { canonical: "/contact" },
};

const PHONE = "+91 7028146972";
const PHONE_TEL = "+917028146972";
const EMAIL = "info@sunkool.in";
const WHATSAPP_URL = "https://wa.me/917028146972";
const ADDRESS = "Sunkool Solution, 32/33, Mayfair, Near AIR, Congress Nagar, Nagpur – 440012, Maharashtra";

export default function ContactPage() {
  return (
    <section className="relative w-full bg-black">
      <div className="container-lux py-16 sm:py-20 lg:py-28">
        <p className="eyebrow text-gradient-sun">Get In Touch</p>
        <h1 className="text-gradient-sun headline text-balance mt-4 text-[clamp(36px,5vw,64px)]">
          Contact <span className="text-gradient-electric">SUNKOOL Nagpur</span>
        </h1>
        <p className="text-[16px] leading-relaxed text-silver-soft sm:text-[18px] lg:text-[19px] mt-6 max-w-[680px]">
          Tell SUNKOOL your car model and what you want from your film, and the team will help you select the
          right window film and book a professional installation in Nagpur.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <GlowCard className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <p className="text-gradient-silver font-display text-xl font-bold">Call</p>
            <p className="mt-2 text-[15px] text-silver-soft">Speak directly with the SUNKOOL Nagpur team.</p>
            <a
              href={`tel:${PHONE_TEL}`}
              className="mt-6 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-kool px-4 py-2.5 font-display text-sm font-semibold text-black transition-[transform,box-shadow,background-color] duration-300 ease-[var(--ease-lux)] hover:-translate-y-0.5 hover:bg-glow hover:shadow-lg hover:shadow-kool/30"
            >
              <IconPhone />
              {PHONE}
            </a>
          </GlowCard>

          <GlowCard className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <p className="text-gradient-silver font-display text-xl font-bold">WhatsApp</p>
            <p className="mt-2 text-[15px] text-silver-soft">Message SUNKOOL for a quick film recommendation.</p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-kool bg-black/40 px-4 py-2.5 font-display text-sm font-semibold text-kool transition-colors duration-300 ease-[var(--ease-lux)] hover:bg-kool/10"
            >
              WhatsApp SUNKOOL →
            </a>
          </GlowCard>

          <GlowCard className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <p className="text-gradient-silver font-display text-xl font-bold">Email</p>
            <p className="mt-2 text-[15px] text-silver-soft">Send your car details and requirements.</p>
            <a
              href={`mailto:${EMAIL}`}
              className="mt-6 inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-kool bg-black/40 px-4 py-2.5 font-display text-sm font-semibold text-kool transition-colors duration-300 ease-[var(--ease-lux)] hover:bg-kool/10"
            >
              {EMAIL}
            </a>
          </GlowCard>
        </div>

        <GlowCard className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-7">
          <span className="inline-flex items-center rounded-full border border-kool/30 bg-kool/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-kool">
            SUNKOOL Authorised Installer
          </span>
          <p className="text-gradient-silver mt-4 font-display text-2xl font-bold">Congress Nagar, Nagpur</p>
          <p className="mt-2 text-[15px] leading-relaxed text-silver-soft">{ADDRESS}</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-kool bg-black/40 px-5 py-2.5 font-display text-sm font-semibold text-kool transition-colors duration-300 ease-[var(--ease-lux)] hover:bg-kool/10"
            >
              <IconGoogleMapsPin />
              Get Directions
            </a>
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-1.5 rounded-full px-5 py-2.5 font-display text-sm font-semibold text-kool transition-colors hover:text-glow"
            >
              ← Back to Nagpur page
            </Link>
          </div>
        </GlowCard>
      </div>
    </section>
  );
}
