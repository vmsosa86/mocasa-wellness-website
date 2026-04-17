import Image from "next/image";
import Link from "next/link";

interface HeaderProps {
  activePage?: "home" | "about";
  brand: {
    name: string;
    logoUrl: string;
    tagline: string;
    phoneHref: string;
    phoneDisplay: string;
    bookingHref: string;
  };
}

export function Header({ activePage, brand }: HeaderProps) {
  return (
    <div className="sticky top-0 z-50 border-b border-[var(--color-line)] bg-white/90 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-6 py-4 sm:px-8 lg:px-12">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <Link href="/" aria-label={brand.name}>
              <Image
                src={brand.logoUrl}
                alt={`${brand.name} logo`}
                width={1024}
                height={1024}
                priority
                className="h-14 w-auto sm:h-20"
              />
            </Link>
            <div className="hidden md:block">
              <p className="sr-only">{brand.name}</p>
              <p className="max-w-xs text-sm leading-6 text-[var(--color-muted)]">
                {brand.tagline}
              </p>
            </div>
          </div>
          <nav className="flex flex-wrap items-center gap-3 text-sm">
            <Link
              className={`nav-link${activePage === "home" ? " nav-link-active" : ""}`}
              href="/"
            >
              Home
            </Link>
            <Link
              className={`nav-link${activePage === "about" ? " nav-link-active" : ""}`}
              href="/about"
            >
              About
            </Link>
            <a className="nav-link" href="/#services">
              Services
            </a>
            <a className="button-secondary" href={brand.phoneHref}>
              Call {brand.phoneDisplay}
            </a>
            <a
              className="button-primary"
              href={brand.bookingHref}
              target="_blank"
              rel="noreferrer"
            >
              Book
            </a>
          </nav>
        </header>
      </div>
    </div>
  );
}
