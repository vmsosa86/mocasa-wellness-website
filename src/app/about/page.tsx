import Image from "next/image";
import Link from "next/link";
import { aboutContent, siteContent } from "@/content/site";

export default function AboutPage() {
  const { brand } = siteContent;

  return (
    <main className="bg-[var(--color-page)] text-[var(--color-text)]">
      <section className="relative overflow-hidden border-b border-[var(--color-line)] bg-[linear-gradient(180deg,_#f6fbff_0%,_#edf6ff_48%,_#ffffff_100%)]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(24,181,232,0.14),_transparent_30%),radial-gradient(circle_at_85%_12%,_rgba(45,108,192,0.12),_transparent_26%)]" />
        <div className="relative mx-auto max-w-7xl px-6 py-8 sm:px-8 lg:px-12 lg:py-14">
          <header className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <Link href="/" className="flex items-center gap-4">
              <Image
                src={brand.logoUrl}
                alt={`${brand.name} logo`}
                width={329}
                height={85}
                priority
                className="h-16 w-auto sm:h-20"
              />
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-[var(--color-brand)]">
                  {brand.name}
                </p>
                <p className="mt-2 text-sm text-[var(--color-muted)]">{brand.tagline}</p>
              </div>
            </Link>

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
                Book on Booksy
              </a>
            </nav>
          </header>

          <div className="mt-12 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
            <div>
              <p className="section-kicker">{aboutContent.hero.eyebrow}</p>
              <h1 className="section-title !max-w-none">{aboutContent.hero.title}</h1>
              <p className="section-copy">{aboutContent.hero.body}</p>
            </div>
            <div className="panel">
              <p className="text-sm uppercase tracking-[0.3em] text-[var(--color-brand)]">
                What this page fixes
              </p>
              <div className="mt-6 grid gap-3">
                {aboutContent.highlights.map((item) => (
                  <div
                    key={item}
                    className="rounded-[1.35rem] border border-[var(--color-line)] bg-[var(--color-brand-soft)] px-5 py-4"
                  >
                    <p className="text-sm leading-7 text-[var(--color-text)]">{item}</p>
                  </div>
                ))}
              </div>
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
    </main>
  );
}
