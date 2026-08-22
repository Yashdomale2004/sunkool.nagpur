import Reveal from "./Reveal";
import GlowCard from "./GlowCard";
import { IconHeatThermo, IconGlare, IconUVShield, IconSeat, IconSignalBars, IconBaby } from "./Icons";

const cards = [
  {
    icon: IconHeatThermo,
    title: "Heat Reduction in the Car",
    body: "Ceramic film can prevent heat from the infrared radiation getting into the car and helps create a cooler interior environment.",
  },
  {
    icon: IconGlare,
    title: "Glare Reduction",
    body: "The film can be used in reducing the uncomfortable sun and reflection while driving in bright environments.",
  },
  {
    icon: IconUVShield,
    title: "UV Protection",
    body: "The SUNKOOL window film offers 99% UV reduction in its films.",
  },
  {
    icon: IconSeat,
    title: "Interior Protection",
    body: "Continuous exposure to the sun can lead to fading and deterioration of materials like the dashboard, seats and upholstery of your car. A window film can be of great help in providing extra protection.",
  },
  {
    icon: IconSignalBars,
    title: "Signal Safe",
    body: "The nano-ceramic technology of SUNKOOL window films provides signal safety for maintaining GPS and mobile connections.",
  },
  {
    icon: IconBaby,
    title: "Accident Safety Protection",
    body: "SUNKOOL window films help hold shattered glass together, reducing the risk of glass fragments flying into the cabin and potentially injuring children during an accident.",
  },
];

export default function WhyUseSection() {
  return (
    <section className="relative w-full bg-black">
      <div className="container-lux py-16 sm:py-20 lg:py-28">
        <Reveal as="p" className="eyebrow text-center text-gradient-sun">
          Nagpur Heat Protection
        </Reveal>
        <Reveal as="h2" className="text-gradient-sun headline text-balance mt-4 text-center text-[clamp(42px,4vw,64px)]">
          Why Use Car <span className="text-gradient-electric">Window Film in Nagpur?</span>
        </Reveal>
        <p className="text-[16px] font-bold leading-relaxed text-silver-soft sm:text-[18px] lg:text-[19px] mt-6">
          The warm climate of Nagpur can cause your car cabin to become too hot, particularly if you park your car
          outside or drive during the hottest part of the day. Sunlight can make the interior warmer, produce glare
          while driving, and contribute to fading of your car&apos;s interior over time. SUNKOOL nano-ceramic
          window films are designed to block solar heat and infrared energy without compromising visibility and
          signals.
        </p>
        <p className="text-[16px] font-bold leading-relaxed text-silver-soft sm:text-[18px] lg:text-[19px] mt-4">
          For those searching for car window film Nagpur, ceramic window film, or heat rejection car film, SUNKOOL
          provides film options according to your specific needs.
        </p>
        <p className="text-[16px] font-bold leading-relaxed text-silver-soft sm:text-[18px] lg:text-[19px] mt-4">
          Nagpur&apos;s intense sunlight makes heat management a critical factor to consider when driving on a daily
          basis. A good window film can come in handy in solving some of the following challenges:
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {cards.map(({ icon: Icon, title, body }) => (
            <GlowCard key={title} variant="reveal-card" kool className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 hover:bg-white/[0.06] sm:p-6">
              <span className="reveal-card-icon text-kool">
                <Icon />
              </span>
              <p className="text-gradient-silver mt-4 font-display text-lg font-semibold sm:text-xl">{title}</p>
              <p className="mt-2 text-[15px] font-bold leading-relaxed text-white/85 sm:text-base">{body}</p>
            </GlowCard>
          ))}
        </div>
      </div>
    </section>
  );
}
