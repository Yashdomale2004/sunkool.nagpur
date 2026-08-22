import Image from "next/image";

export default function Hero() {
  return (
    <>
      <section className="city-hero bg-black">
        <div className="city-hero-media">
          <Image
            src="/images/nagpur.png"
            alt="Family driving past Nagpur's Zero Mile Stone monument at golden hour with SUNKOOL heat-control window film"
            fill
            priority
            quality={100}
            sizes="100vw"
            className="city-hero-image"
          />
        </div>
        <div className="city-hero-content">
          <div className="hero-reveal">
            <h1
              className="hero-headline headline flex flex-wrap md:flex-nowrap items-end justify-center gap-x-3 gap-y-1"
              style={{ filter: "drop-shadow(0 2px 24px rgba(0,0,0,0.85))" }}
            >
              <span className="text-gradient-electric">Car Window Film in</span>
              <Image
                src="/images/nagpur3.png"
                alt="Nagpur"
                width={628}
                height={109}
                className="h-[0.8em] w-auto shrink-0 -translate-y-1 object-contain"
              />
            </h1>
            <p className="hero-subtext font-bold text-white" style={{ filter: "drop-shadow(0 2px 12px rgba(0,0,0,0.75))" }}>
              Nagpur&apos;s scorching summers can overheat your cabin, create glare, and fade your interiors. SUNKOOL
              nano-ceramic window films block infrared heat and UV rays while keeping visibility clear.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
