import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";
import GlowCard from "./GlowCard";
import { IconGoogleMapsPin } from "./Icons";

const PHONE = "+91 7028146972";
const EMAIL = "info@sunkool.in";
const ADDRESS = "32/33, Mayfair, Near AIR, Congress Nagar, Nagpur – 440012, Maharashtra";

export default function InstallerSection() {
  return (
    <section className="relative w-full border-t border-white/10 bg-black">
      <div className="container-lux py-16 sm:py-20 lg:py-28">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Reveal as="p" className="eyebrow text-kool">
              SUNKOOL Window Film in Nagpur
            </Reveal>
            <Reveal
              as="h2"
              className="headline text-gradient-silver text-balance mt-4 text-[clamp(42px,4vw,64px)]"
            >
              <span className="text-sun">Authorised</span>{" "}
              <Image
                src="/images/logo-mark.png"
                alt="Sunkool"
                width={613}
                height={123}
                loading="lazy"
                className="inline-block h-[0.85em] w-auto align-baseline"
              />{" "}
              <span className="text-gradient-electric">Installer</span>
            </Reveal>
            <p className="text-[16px] leading-relaxed text-silver-soft sm:text-[18px] lg:text-[19px] mt-6 max-w-[680px]">
              Looking for car window film near you in Nagpur? You can contact the SUNKOOL team for film
              selection, installation queries and vehicle-specific recommendations.
            </p>
          </div>
          <Link href="/contact" className="mt-6 inline-flex items-center text-base font-semibold text-kool transition-colors hover:text-glow">
            Get a Quote for Your Car →
          </Link>
        </div>

        <Reveal className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" stagger>
          <GlowCard className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <span className="inline-flex items-center rounded-full border border-kool/30 bg-kool/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-kool">
              SUNKOOL Authorised Installer
            </span>
            <p className="text-gradient-silver mt-4 font-display text-2xl font-bold">Congress Nagar</p>
            <p className="text-sm text-fog">Nagpur, Maharashtra</p>
            <p className="mt-3 text-[15px] font-medium text-silver-soft">Sunkool Solution — {ADDRESS}</p>
            <p className="mt-3 text-[15px] font-medium text-silver-soft">Car Window Film Installation</p>
            <p className="mt-3 text-sm text-fog">
              Phone: {PHONE} &middot; Email: {EMAIL}
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Sunkool Solution, 32/33 Mayfair, Near AIR, Congress Nagar, Nagpur")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-kool bg-black/40 px-4 py-2.5 font-display text-sm font-semibold text-kool transition-colors duration-300 ease-[var(--ease-lux)] hover:bg-kool/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-kool/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              >
                <IconGoogleMapsPin />
                Directions
              </a>
            </div>
          </GlowCard>
        </Reveal>
      </div>
    </section>
  );
}
