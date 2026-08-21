import Hero from "@/components/Hero";
import WhyUseSection from "@/components/WhyUseSection";
import HeatSection from "@/components/HeatSection";
import ComparisonSection from "@/components/ComparisonSection";
import NanoSection from "@/components/NanoSection";
import PerformanceSection from "@/components/PerformanceSection";
import FilmSelector from "@/components/FilmSelector";
import InstallationSection from "@/components/InstallationSection";
import InstallerSection from "@/components/InstallerSection";
import GetStartedSection from "@/components/GetStartedSection";
import FAQSection from "@/components/FAQSection";
import FinalCTASection from "@/components/FinalCTASection";
import { faqs } from "@/lib/faqs";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://sunkool.in/#organization",
      name: "SUNKOOL",
      url: "https://sunkool.in",
      logo: "https://sunkool.in/logo.png",
    },
    {
      "@type": "LocalBusiness",
      "@id": "https://sunkool.in/window-film/nagpur#business",
      name: "Sunkool Solution",
      image: "https://sunkool.in/images/nagpur-hero.png",
      telephone: "+91 7028146972",
      email: "info@sunkool.in",
      address: {
        "@type": "PostalAddress",
        streetAddress: "32/33, Mayfair, Near AIR, Congress Nagar",
        addressLocality: "Nagpur",
        addressRegion: "Maharashtra",
        postalCode: "440012",
        addressCountry: "IN",
      },
      areaServed: {
        "@type": "City",
        name: "Nagpur",
      },
      parentOrganization: { "@id": "https://sunkool.in/#organization" },
    },
    {
      "@type": "Service",
      name: "Car Window Film Installation in Nagpur",
      serviceType: "Nano-Ceramic Car Window Film",
      provider: { "@id": "https://sunkool.in/#organization" },
      areaServed: { "@type": "City", name: "Nagpur" },
      description:
        "SUNKOOL nano-ceramic car window film installation in Nagpur, helping reduce cabin heat, glare and UV exposure while maintaining optical clarity and signal safety.",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://sunkool.in/" },
        { "@type": "ListItem", position: 2, name: "Window Film", item: "https://sunkool.in/window-film" },
        { "@type": "ListItem", position: 3, name: "Nagpur", item: "https://sunkool.in/window-film/nagpur" },
      ],
    },
    {
      "@type": "ImageObject",
      contentUrl: "https://sunkool.in/images/nagpur-hero.png",
      description: "Family driving past Nagpur's Zero Mile Stone monument at golden hour with SUNKOOL heat-control window film",
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero />
      <WhyUseSection />
      <HeatSection />
      <ComparisonSection />
      <NanoSection />
      <PerformanceSection />
      <FilmSelector />
      <InstallationSection />
      <InstallerSection />
      <GetStartedSection />
      <FAQSection />
      <FinalCTASection />
    </>
  );
}
