import Image from "next/image";

export default function Header() {
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 bg-black" style={{ height: "var(--header-height)" }}>
        <nav className="container-lux flex h-full items-center">
          <a
            href="https://www.sunkool.in/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="SUNKOOL home"
            className="relative z-10 block"
          >
            <Image
              src="/logo.png"
              alt="SUNKOOL"
              width={220}
              height={55}
              priority
              className="h-auto w-[110px] object-contain brightness-110"
            />
          </a>
        </nav>
      </header>
      <div style={{ height: "var(--header-height)" }} aria-hidden="true" />
    </>
  );
}
