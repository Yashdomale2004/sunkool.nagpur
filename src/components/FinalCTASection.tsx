import Link from "next/link";
import Reveal from "./Reveal";

const WHATSAPP_URL = "https://wa.me/917028146972";

export default function FinalCTASection() {
  return (
    <section className="relative w-full border-t border-white/10 bg-black">
      <div className="container-lux py-16 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-[760px] text-center">
          <Reveal as="p" className="eyebrow text-kool">
            Ready When You Are
          </Reveal>
          <Reveal
            as="h2"
            className="headline text-gradient-silver text-balance mt-4 text-[clamp(42px,4vw,64px)]"
          >
            <span className="text-gradient-sun">Get the Right Window</span>{" "}
            <span className="text-gradient-electric">Film for Your Nagpur Drive</span>
          </Reveal>
          <p className="text-[16px] leading-relaxed text-silver-soft sm:text-[18px] lg:text-[19px] mx-auto mt-6 max-w-[620px]">
            Don&apos;t choose a window film based on darkness alone. Choose it based on heat rejection, UV
            protection, visibility, VLT requirements and the way you actually drive. Tell SUNKOOL your car model
            and what you want from your film, and the team can help you select the right option.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-kool px-8 py-3.5 font-display text-base font-semibold text-black transition-[transform,box-shadow,background-color] duration-300 ease-[var(--ease-lux)] hover:-translate-y-0.5 hover:bg-glow hover:shadow-xl hover:shadow-kool/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-kool/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              Get Your Film Recommendation →
            </Link>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-sm text-base font-semibold text-kool transition-colors hover:text-glow focus:outline-none focus-visible:ring-2 focus-visible:ring-kool/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              WhatsApp SUNKOOL →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
