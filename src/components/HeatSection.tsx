import Image from "next/image";
import Reveal from "./Reveal";
import { IconSun, IconRoad, IconTrafficLight, IconPin } from "./Icons";

const bullets = [
  { icon: IconSun, text: "Nagpur's intense summer heat and dry conditions through peak daytime hours" },
  { icon: IconRoad, text: "Long drives along Wardha Road & Amravati Road" },
  { icon: IconTrafficLight, text: "Traffic through Sitabuldi, Dharampeth and Sadar" },
  { icon: IconPin, text: "Daily commutes across Civil Lines, Congress Nagar & beyond" },
];

export default function HeatSection() {
  return (
    <section className="nagpur-heat-section relative w-full border-t border-white/10">
      <div className="container-lux relative py-16 sm:py-20 lg:py-28">
        <Reveal as="p" className="eyebrow text-center text-kool">
          Built for Nagpur Roads &amp; Weather
        </Reveal>
        <Reveal
          as="h2"
          className="headline text-gradient-silver text-balance mt-4 text-center text-[clamp(42px,4vw,64px)]"
        >
          <span className="block">
            <span className="text-heat">Nagpur</span> <span className="text-heat">Heat?</span>
          </span>
          <span className="mt-2 block">
            <span className="text-gradient-electric">Control It With</span>{" "}
            <Image
              src="/images/logo-mark.png"
              alt="Sunkool"
              width={613}
              height={123}
              loading="lazy"
              className="inline-block h-[0.85em] w-auto align-baseline"
            />
          </span>
        </Reveal>
        <p className="text-[16px] font-bold leading-relaxed text-silver-soft sm:text-[18px] lg:text-[19px] mt-6">
          Whether you&apos;re driving into the city, parking your car out in the open throughout the day or
          driving long distances on highways, too much sunlight will certainly create discomfort within the
          interior. SUNKOOL window film aims to solve the three issues most drivers want addressed in their
          car — heat, glare and everyday comfort. There are also high-VLT versions available which don&apos;t
          necessarily have to be too dark.
        </p>
        <div className="mt-10 grid gap-10 lg:grid-cols-[13fr_12fr] lg:gap-16">
          <div className="order-1 self-end">
            <Reveal className="grid grid-cols-2 gap-6" stagger>
              {bullets.map(({ icon: Icon, text }) => (
                <div key={text}>
                  <span className="text-kool">
                    <Icon />
                  </span>
                  <p className="mt-3 text-[15px] leading-relaxed text-silver-soft sm:text-base">{text}</p>
                </div>
              ))}
            </Reveal>
            <p className="mt-8 text-sm leading-relaxed text-silver-soft">
              SUNKOOL also serves drivers across Wardha, Kamptee, Hingna, Butibori and the wider Nagpur region.
            </p>
            <p className="mt-6 text-lg font-semibold text-white sm:text-xl">
              Heat Reduction. Glare Reduction. Comfort.
            </p>
          </div>
          <Reveal className="relative order-2 aspect-[3/2] w-full self-end overflow-hidden rounded-2xl border border-white/10">
            <Image
              src="/images/nagpur2.png"
              alt="Cars, an auto-rickshaw and a bus in daytime traffic near Nagpur's landmark arch under bright sun"
              loading="lazy"
              fill
              sizes="100vw"
              className="object-contain"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
