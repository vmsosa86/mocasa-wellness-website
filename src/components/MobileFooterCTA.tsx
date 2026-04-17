interface MobileFooterCTAProps {
  brand: {
    phoneHref: string;
    bookingHref: string;
  };
}

export function MobileFooterCTA({ brand }: MobileFooterCTAProps) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--color-line)] bg-white/95 p-3 shadow-[0_-12px_30px_rgba(45,108,192,0.08)] backdrop-blur md:hidden">
      <div className="mx-auto flex max-w-7xl gap-3">
        <a className="button-secondary flex-1" href={brand.phoneHref}>
          Call
        </a>
        <a
          className="button-primary flex-1"
          href={brand.bookingHref}
          target="_blank"
          rel="noreferrer"
        >
          Book
        </a>
      </div>
    </div>
  );
}
