import Image from "next/image";
import Link from "next/link";

export default function Header() {
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 bg-black" style={{ height: "var(--header-height)" }}>
        <nav className="container-lux flex h-full items-center">
          <Link href="/" aria-label="SUNKOOL home" className="relative z-10 block">
            <Image
              src="/logo.png"
              alt="SUNKOOL"
              width={220}
              height={55}
              priority
              className="h-10 w-auto object-contain brightness-110 sm:h-11"
            />
          </Link>
        </nav>
      </header>
      <div style={{ height: "var(--header-height)" }} aria-hidden="true" />
    </>
  );
}
