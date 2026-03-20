import Image from "next/image";
import Link from "next/link";
import { siteContent } from "@/content/site";

export default function Home() {
  const { brand, experience, faqs, featuredPrograms, hero, highlights, process, services } =
    siteContent;

  return (
    <main className="bg-[var(--color-page)] text-[var(--color-text)]">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(24,181,232,0.18),_transparent_32%),radial-gradient(circle_at_85%_15%,_rgba(45,108,192,0.16),_transparent_28%),linear-gradient(180deg,_#f6fbff_0%,_#edf6ff_48%,_#ffffff_100%)]" />
        <div className="relative mx-auto max-w-7xl px-6 py-8 sm:px-8 lg:px-12">
          <header className="flex flex-col gap-6 border-b border-[var(--color-line)] pb-8 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-4">
              <Link href="/" aria-label={brand.name}>
                <Image
                  src={brand.logoUrl}
                  alt={`${brand.name} logo`}
                  width={329}
                  height={85}
                  priority
                  className="h-16 w-auto sm:h-20"
                />
              </Link>
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-[var(--color-brand)]">
                  {brand.name}
                </p>
                <p className="mt-2 max-w-xl text-sm text-[var(--color-muted)]">
                  {brand.tagline}
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-3 text-sm sm:flex-row sm:items-center">
              <Link className="nav-link" href="/about">
                About
              </Link>
              <a className="button-secondary" href={brand.phoneHref}>
                Call {brand.phoneDisplay}
              </a>
              <a className="button-primary" href={brand.bookingHref} target="_blank" rel="noreferrer">
                Book consultation
              </a>
            </div>
          </header>

          <div className="grid gap-14 py-14 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:py-20">
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-[var(--color-accent-strong)]">
                {hero.eyebrow}
              </p>
              <h1 className="mt-5 max-w-4xl text-5xl leading-[0.96] tracking-[-0.03em] text-[var(--color-brand-dark)] sm:text-6xl lg:text-7xl">
                {hero.title}
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--color-muted)] sm:text-xl">
                {hero.body}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a className="button-primary" href={brand.bookingHref} target="_blank" rel="noreferrer">
                  Start with booking
                </a>
                <a className="button-secondary" href="#services">
                  Explore services
                </a>
              </div>

              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                {hero.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-[1.75rem] border border-[var(--color-line)] bg-white/85 p-5 shadow-[0_20px_45px_rgba(45,108,192,0.08)] backdrop-blur"
                  >
                    <p className="font-display text-3xl text-[var(--color-brand-dark)]">{stat.value}</p>
                    <p className="mt-2 text-sm text-[var(--color-muted)]">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute -left-8 top-10 hidden h-28 w-28 rounded-full border border-[var(--color-accent)]/45 lg:block" />
              <div className="panel">
                <p className="text-sm uppercase tracking-[0.3em] text-[var(--color-brand)]">
                  Rebuild direction
                </p>
                <div className="mt-6 space-y-4">
                  {highlights.map((highlight) => (
                    <div
                      key={highlight}
                      className="rounded-[1.4rem] border border-[var(--color-line)] bg-[var(--color-brand-soft)] px-5 py-4"
                    >
                      <p className="text-base text-[var(--color-text)]">{highlight}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-8 rounded-[1.6rem] bg-[linear-gradient(135deg,_rgba(24,181,232,0.16),_rgba(45,108,192,0.08))] p-6">
                  <p className="font-display text-3xl text-[var(--color-brand-dark)]">
                    Mocasa, refreshed.
                  </p>
                  <p className="mt-3 text-sm leading-7 text-[var(--color-muted)]">
                    The brand stays recognizable. The layout, hierarchy, and patient journey get
                    significantly better.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="section-heading">
          <p className="section-kicker">Services</p>
          <h2 className="section-title">
            A more understandable service architecture for the wellness center.
          </h2>
          <p className="section-copy">
            The current site mixes devices, treatments, and repeated blocks. This version groups
            services by how patients actually shop for care.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {services.map((service) => (
            <article key={service.name} className="service-card">
              <p className="service-index">{service.name}</p>
              <p className="mt-5 text-lg leading-8 text-[var(--color-muted)]">
                {service.description}
              </p>
              <ul className="mt-8 flex flex-wrap gap-2 text-sm text-[var(--color-brand)]">
                {service.items.map((item) => (
                  <li key={item} className="rounded-full border border-[var(--color-line)] bg-white px-3 py-2">
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-[var(--color-line)] bg-[var(--color-brand-soft)]/55">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-16 sm:px-8 lg:grid-cols-3 lg:px-12 lg:py-20">
          {experience.map((item) => (
            <article
              key={item.title}
              className="rounded-[1.75rem] border border-[var(--color-line)] bg-white p-7 shadow-[0_16px_40px_rgba(45,108,192,0.08)]"
            >
              <h3 className="font-display text-3xl text-[var(--color-brand-dark)]">{item.title}</h3>
              <p className="mt-4 text-base leading-8 text-[var(--color-muted)]">{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="section-heading">
            <p className="section-kicker">Patient flow</p>
            <h2 className="section-title">
              The new site should guide patients instead of overwhelming them.
            </h2>
            <p className="section-copy">
              Better structure means stronger trust, stronger intent, and fewer drop-offs before
              someone calls or books.
            </p>
          </div>
          <div className="space-y-5">
            {process.map((item) => (
              <div
                key={item.step}
                className="rounded-[1.85rem] border border-[var(--color-line)] bg-white p-6 shadow-[0_18px_45px_rgba(45,108,192,0.06)]"
              >
                <div className="flex items-start gap-4">
                  <span className="font-display text-4xl text-[var(--color-accent-strong)]">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="text-xl text-[var(--color-brand-dark)]">{item.title}</h3>
                    <p className="mt-3 text-base leading-8 text-[var(--color-muted)]">
                      {item.body}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-16 sm:px-8 lg:px-12 lg:pb-24">
        <div className="section-heading">
          <p className="section-kicker">Programs</p>
          <h2 className="section-title">Featured service families for the first launch.</h2>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {featuredPrograms.map((program) => (
            <article
              key={program.title}
              className="rounded-[1.6rem] border border-[var(--color-line)] bg-[linear-gradient(180deg,_#ffffff,_#f4fbff)] p-6 shadow-[0_14px_36px_rgba(24,181,232,0.08)]"
            >
              <h3 className="font-display text-3xl text-[var(--color-brand-dark)]">
                {program.title}
              </h3>
              <p className="mt-4 text-sm leading-7 text-[var(--color-muted)]">{program.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[linear-gradient(180deg,_rgba(24,181,232,0.08),_rgba(255,255,255,0))]">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-12 lg:py-24">
          <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
            <div className="section-heading">
              <p className="section-kicker">FAQ</p>
              <h2 className="section-title">
                Built for the site you need now and the editing workflow you need later.
              </h2>
              <p className="section-copy">
                This implementation starts with structured local content and already mirrors the
                collections you would move into Sanity next.
              </p>
            </div>
            <div className="space-y-4">
              {faqs.map((faq) => (
                <article
                  key={faq.question}
                  className="rounded-[1.5rem] border border-[var(--color-line)] bg-white p-6"
                >
                  <h3 className="text-lg text-[var(--color-brand-dark)]">{faq.question}</h3>
                  <p className="mt-3 text-base leading-8 text-[var(--color-muted)]">
                    {faq.answer}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-6 pb-16 sm:px-8 lg:px-12 lg:pb-24">
        <div className="rounded-[2rem] border border-[var(--color-line-strong)] bg-[linear-gradient(135deg,_rgba(45,108,192,0.12),_rgba(24,181,232,0.08))] p-8 sm:p-10 lg:flex lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="section-kicker">Next step</p>
            <h2 className="section-title !max-w-none">
              The new folder is ready to become the main Mocasa Wellness Center site.
            </h2>
            <p className="mt-4 text-base leading-8 text-[var(--color-muted)]">
              Next I would wire this to Sanity, create dedicated service pages, and replace
              placeholder content with final approved copy, imagery, and booking flows.
            </p>
            <p className="mt-5 text-sm text-[var(--color-brand)]">{brand.address}</p>
          </div>
          <div className="mt-8 flex flex-col gap-3 lg:mt-0">
            <a className="button-primary" href={brand.bookingHref} target="_blank" rel="noreferrer">
              Book with Mocasa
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
