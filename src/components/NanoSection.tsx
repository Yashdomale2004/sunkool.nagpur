import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";
import GlowCard from "./GlowCard";
import {
  IconHeatThermo,
  IconUVShield,
  IconEye,
  IconSignalBars,
  IconHexagon,
  IconShield,
} from "./Icons";

const cards = [
  {
    icon: IconHeatThermo,
    title: "Engineered for Heat Rejection",
    body: "The nano-ceramic films of SUNKOOL are manufactured for heat rejection without using metal technology.",
  },
  {
    icon: IconUVShield,
    title: "High UV Rejection",
    body: "Based on the quality of the film, the company claims 99-100% UV rejection in their films.",
  },
  {
    icon: IconEye,
    title: "Excellent Optical Clarity",
    body: "There are high-VLT films in the range of the company that are meant for customers seeking heat protection without a highly tinted appearance.",
  },
  {
    icon: IconSignalBars,
    title: "Signal Safe Technology",
    body: "This is because of the non-metallic construction of the films which helps allow vehicle signals to connect.",
  },
  {
    icon: IconHexagon,
    title: "Multiple Film Qualities",
    body: "There are multiple qualities in the range of SUNKOOL films to choose from.",
  },
];

const bottomStats: { icon: typeof IconHexagon; label: string; sub: string }[] = [
  { icon: IconHexagon, sub: "Advanced", label: "Nano-Ceramic" },
  { icon: IconHeatThermo, sub: "Upto 95%*", label: "Heat Rejection" },
  { icon: IconUVShield, sub: "Upto 99%*", label: "UV Protection" },
  { icon: IconEye, sub: "Crystal Clear", label: "Visibility" },
  { icon: IconSignalBars, sub: "Signal-safe", label: "Technology" },
  { icon: IconShield, sub: "Long Lasting", label: "Durability" },
];

export default function NanoSection() {
  return (
    <section className="section-glow-bg relative w-full overflow-hidden border-t border-white/10 bg-black">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(120% 70% at 50% -10%, rgba(58,130,195,0.55) 0%, rgba(40,100,160,0.28) 35%, rgba(0,0,0,0) 75%)",
        }}
      />
      <div className="mx-auto w-full max-w-[1400px] px-6 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[43fr_57fr] lg:gap-16">
          <div>
            <Reveal as="p" className="eyebrow text-white">
              Why SUNKOOL for Car Window Film in Nagpur?
            </Reveal>
            <Reveal
              as="h2"
              className="headline text-gradient-silver text-balance mt-4 text-[clamp(42px,4vw,64px)]"
            >
              <span className="text-sun">More Than Just</span>
              <br />
              <span className="text-gradient-electric">Dark Glass.</span>
            </Reveal>
            <p className="text-[16px] leading-relaxed text-silver-soft sm:text-[18px] lg:text-[19px] mt-6">
              SUNKOOL does not only focus on Nagpur; the India office of the company is based in Congress Nagar,
              Nagpur, Maharashtra. This makes it possible for customers in Nagpur to get immediate assistance from
              the SUNKOOL team in selecting their preferred films and installing them.
            </p>
            <p className="text-[16px] leading-relaxed text-silver-soft sm:text-[18px] lg:text-[19px] mt-4">
              Dark glass tint is not the same as the new age nano-ceramic window film. Nano-ceramic films
              incorporate ceramic nanoparticles into the film itself in order to block IR rays. SUNKOOL refers to
              their window films as a multi-layer film, consisting of an anti-scratch coating, UV absorber
              coating, nano-ceramic IR coating and optical adhesive coating.
            </p>
            <Reveal className="mt-10 grid gap-5 sm:grid-cols-2" stagger>
              {cards.map(({ icon: Icon, title, body }) => (
                <GlowCard key={title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-7">
                  <span className="glow-card-icon text-kool">
                    <Icon />
                  </span>
                  <p className="text-gradient-silver mt-4 font-display text-lg font-semibold sm:text-xl">{title}</p>
                  <p className="mt-2 text-[15px] leading-relaxed text-silver-soft sm:text-base sm:line-clamp-2 lg:line-clamp-1">
                    {body}
                  </p>
                </GlowCard>
              ))}
            </Reveal>
          </div>
          <div className="nano-image-frame relative flex min-h-[300px] w-full items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-black p-4 sm:min-h-[560px] sm:p-8 lg:h-full lg:min-h-[640px] lg:p-10">
            <div className="nano-image-inner relative h-full max-h-[760px] w-full max-w-[820px]">
              <Image
                src="/images/layer.png"
                alt="Exploded view of the SUNKOOL nano-ceramic film's layers: anti-scratch coating, UV absorber coating, nano-ceramic IR coating and optical adhesive coating"
                loading="lazy"
                fill
                sizes="(min-width: 1024px) 57vw, 95vw"
                className="object-contain"
              />
            </div>
          </div>
        </div>

        <Reveal className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-white/10 pt-12 sm:grid-cols-3 lg:grid-cols-6" stagger>
          {bottomStats.map((stat) => (
            <div key={stat.label} className="flex items-center gap-4">
              <span className="text-kool">
                <stat.icon />
              </span>
              <div>
                <p className="text-gradient-silver font-display text-base font-semibold sm:text-lg">{stat.sub}</p>
                <p className="text-sm text-silver-soft">{stat.label}</p>
              </div>
            </div>
          ))}
        </Reveal>
        <p className="mt-4 text-sm leading-relaxed text-fog">
          *SUNKOOL states that these values are based on routinely accumulated quality-control data and may vary
          between batches.
        </p>
        <Link href="/contact" className="mt-6 inline-flex items-center text-base font-semibold text-kool transition-colors hover:text-glow">
          Explore SUNKOOL Window Films →
        </Link>
      </div>
    </section>
  );
}
