import Image from "next/image";
import Link from "next/link";
import { aboutContent, siteContent } from "@/content/site";

export default function AboutPage() {
  const { brand } = siteContent;

  return (
    <main className="bg-[var(--color-page)] text-[var(--color-text)]">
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
                  className="h-28 w-auto sm:h-36"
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
              <Link className="nav-link" href="/">
                Home
              </Link>
              <Link className="nav-link nav-link-active" href="/about">
                About
              </Link>
              <a className="button-secondary" href={brand.phoneHref}>
                Call {brand.phoneDisplay}
              </a>
              <a className="button-primary" href={brand.bookingHref} target="_blank" rel="noreferrer">
                Book
              </a>
            </nav>
          </header>
        </div>
      </div>

      <section className="relative overflow-hidden border-b border-[var(--color-line)] bg-[linear-gradient(180deg,_#f6fbff_0%,_#edf6ff_48%,_#ffffff_100%)]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(24,181,232,0.14),_transparent_30%),radial-gradient(circle_at_85%_12%,_rgba(45,108,192,0.12),_transparent_26%)]" />
        <div className="relative mx-auto max-w-7xl px-6 py-10 sm:px-8 lg:px-12 lg:py-14">
          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
            <div>
              <p className="section-kicker">{aboutContent.hero.eyebrow}</p>
              <h1 className="section-title !max-w-none">{aboutContent.hero.title}</h1>
              <p className="section-copy">{aboutContent.hero.body}</p>
            </div>
            <div className="overflow-hidden rounded-[2rem] border border-[var(--color-line)] bg-white shadow-[0_26px_70px_rgba(45,108,192,0.12)]">
              <Image
                src="/photos/team-group.jpg"
                alt="Mocasa Wellness Center team inside the office"
                width={2200}
                height={1467}
                className="h-auto w-full"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="section-heading">
          <p className="section-kicker">Practice Overview</p>
          <h2 className="section-title">A clearer story for the wellness center.</h2>
          <p className="section-copy">{aboutContent.overview}</p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {aboutContent.pillars.map((pillar) => (
            <article
              key={pillar.title}
              className="rounded-[1.75rem] border border-[var(--color-line)] bg-white p-7 shadow-[0_16px_40px_rgba(45,108,192,0.08)]"
            >
              <h3 className="font-display text-3xl text-[var(--color-brand-dark)]">{pillar.title}</h3>
              <p className="mt-4 text-base leading-8 text-[var(--color-muted)]">{pillar.body}</p>
            </article>
          ))}
        </div>

        <div className="mt-10 grid gap-3 lg:grid-cols-3">
          {aboutContent.highlights.map((item) => (
            <div
              key={item}
              className="rounded-[1.35rem] border border-[var(--color-line)] bg-[var(--color-brand-soft)] px-5 py-4"
            >
              <p className="text-sm leading-7 text-[var(--color-text)]">{item}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-[var(--color-line)] bg-[var(--color-brand-soft)]/55">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-12 lg:py-24">
          <div className="section-heading">
            <p className="section-kicker">Providers And Team</p>
            <h2 className="section-title !max-w-none">The people currently represented on the live About page.</h2>
            <p className="section-copy">
              This is the first-pass structured version of the provider and leadership content from
              the current website. It should be edited for accuracy before launch.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {aboutContent.team.map((member) => (
              <article
                key={member.name}
                className="rounded-[1.75rem] border border-[var(--color-line)] bg-white p-7 shadow-[0_16px_40px_rgba(45,108,192,0.08)]"
              >
                <p className="text-sm uppercase tracking-[0.22em] text-[var(--color-accent-strong)]">
                  {member.role}
                </p>
                <h3 className="mt-3 font-display text-3xl text-[var(--color-brand-dark)]">
                  {member.name}
                </h3>
                <p className="mt-4 text-base leading-8 text-[var(--color-muted)]">
                  {member.summary}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            <div className="overflow-hidden rounded-[1.6rem] border border-[var(--color-line)] bg-white shadow-[0_18px_44px_rgba(45,108,192,0.08)]">
              <Image
                src="/photos/fillers-provider.jpg"
                alt="Provider presenting filler treatments in a treatment room"
                width={2200}
                height={1467}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="overflow-hidden rounded-[1.6rem] border border-[var(--color-line)] bg-white shadow-[0_18px_44px_rgba(45,108,192,0.08)]">
              <Image
                src="/photos/provider-skincare-1.jpg"
                alt="Provider with skincare treatment products at Mocasa"
                width={1467}
                height={2200}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="overflow-hidden rounded-[1.6rem] border border-[var(--color-line)] bg-white shadow-[0_18px_44px_rgba(45,108,192,0.08)]">
              <Image
                src="/photos/provider-skincare-2.jpg"
                alt="Provider presenting skincare treatment options at Mocasa"
                width={1467}
                height={2200}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="section-heading">
            <p className="section-kicker">Clinical Research</p>
            <h2 className="section-title !max-w-none">
              Research should be presented as a dedicated capability, not mixed into every bio.
            </h2>
            <p className="section-copy">{aboutContent.researchIntro}</p>
          </div>
          <div className="space-y-4">
            {aboutContent.researchPoints.map((point) => (
              <article
                key={point}
                className="rounded-[1.5rem] border border-[var(--color-line)] bg-white p-6 shadow-[0_14px_36px_rgba(24,181,232,0.08)]"
              >
                <p className="text-base leading-8 text-[var(--color-muted)]">{point}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-16 sm:px-8 lg:px-12 lg:pb-24">
        <div className="rounded-[2rem] border border-[var(--color-line-strong)] bg-[linear-gradient(135deg,_rgba(45,108,192,0.12),_rgba(24,181,232,0.08))] p-8 sm:p-10 lg:grid lg:grid-cols-[1fr_auto] lg:items-end lg:gap-10">
          <div>
            <p className="section-kicker">Visit Mocasa</p>
            <h2 className="section-title !max-w-none">Use this page as the base for the final About experience.</h2>
            <p className="mt-4 text-base leading-8 text-[var(--color-muted)]">
              Next iteration should add provider photos, final approved bios, business hours, and a
              separate clinical research page if you want that positioned as a distinct service line.
            </p>
            <p className="mt-5 text-sm text-[var(--color-brand)]">{brand.address}</p>
          </div>
          <div className="mt-8 flex flex-col gap-3 lg:mt-0">
            <a className="button-primary" href={brand.bookingHref} target="_blank" rel="noreferrer">
              Book consultation
            </a>
            <a className="button-secondary" href={brand.phoneHref}>
              Call {brand.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--color-line)] bg-white/95 p-3 shadow-[0_-12px_30px_rgba(45,108,192,0.08)] backdrop-blur md:hidden">
        <div className="mx-auto flex max-w-7xl gap-3">
          <a className="button-secondary flex-1" href={brand.phoneHref}>
            Call
          </a>
          <a className="button-primary flex-1" href={brand.bookingHref} target="_blank" rel="noreferrer">
            Book
          </a>
        </div>
      </div>
    </main>
  );
}
