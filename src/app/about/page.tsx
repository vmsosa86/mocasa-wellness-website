import Image from "next/image";
import { aboutContent, siteContent } from "@/content/site";
import { Header } from "@/components/Header";
import { MobileFooterCTA } from "@/components/MobileFooterCTA";

export const metadata = {
  title: "About",
  description:
    "Meet the board-certified physicians and nurse practitioners behind Mocasa Wellness Center in Miami. Learn about our team, our approach to aesthetic care, and our clinical research capabilities.",
};

export default function AboutPage() {
  const { brand } = siteContent;

  return (
    <main className="bg-[var(--color-page)] text-[var(--color-text)]">
      <Header activePage="about" brand={brand} />

      <section className="relative overflow-hidden border-b border-[var(--color-line)] bg-[linear-gradient(180deg,_#f6fbff_0%,_#edf6ff_48%,_#ffffff_100%)]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(24,181,232,0.14),_transparent_30%),radial-gradient(circle_at_85%_12%,_rgba(45,108,192,0.12),_transparent_26%)]" />
        <div className="relative mx-auto max-w-7xl px-6 py-10 sm:px-8 lg:px-12 lg:py-14">
          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
            <div>
              <p className="section-kicker">{aboutContent.hero.eyebrow}</p>
              <h1 className="section-title !max-w-none">{aboutContent.hero.title}</h1>
              <p className="section-copy">{aboutContent.hero.body}</p>
            </div>
            <div className="relative aspect-[3/2] overflow-hidden rounded-[2rem] border border-[var(--color-line)] bg-white shadow-[0_26px_70px_rgba(45,108,192,0.12)]">
              <Image
                src="/photos/team-logo-wall.jpg"
                alt="Mocasa Wellness Center team in front of clinic logo wall"
                fill
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="section-heading">
          <p className="section-kicker">Practice Overview</p>
          <h2 className="section-title">Aesthetic care, wellness, and medical expertise — all in one place.</h2>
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
            <p className="section-kicker">Providers & Team</p>
            <h2 className="section-title !max-w-none">Meet Our Team</h2>
            <p className="section-copy">
              Our physicians, nurse practitioners, and licensed specialists bring decades of combined experience and a shared commitment to safe, results-driven care.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {aboutContent.team.map((member) => (
              <article
                key={member.name}
                className="rounded-[1.75rem] border border-[var(--color-line)] bg-white p-7 shadow-[0_16px_40px_rgba(45,108,192,0.08)]"
              >
                <p className="text-sm uppercase tracking-[0.12em] text-[var(--color-accent-strong)]">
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
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.6rem] border border-[var(--color-line)] bg-white shadow-[0_18px_44px_rgba(45,108,192,0.08)]">
              <Image
                src="/photos/provider-neuromodulators.jpg"
                alt="Mocasa provider holding neuromodulator treatment products"
                fill
                className="object-cover object-top"
              />
            </div>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.6rem] border border-[var(--color-line)] bg-white shadow-[0_18px_44px_rgba(45,108,192,0.08)]">
              <Image
                src="/photos/provider-skincare-1.jpg"
                alt="Provider with SkinCeuticals skincare products at Mocasa"
                fill
                className="object-cover object-top"
              />
            </div>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.6rem] border border-[var(--color-line)] bg-white shadow-[0_18px_44px_rgba(45,108,192,0.08)]">
              <Image
                src="/photos/provider-skincare-2.jpg"
                alt="Provider presenting skincare treatment options at Mocasa"
                fill
                className="object-cover object-top"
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
              A recognized clinical research facility.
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
            <h2 className="section-title !max-w-none">Come experience Mocasa for yourself.</h2>
            <p className="mt-4 text-base leading-8 text-[var(--color-muted)]">
              Whether you're ready to book a treatment or just exploring your options, our bilingual team is here to help. Walk-in consultations welcome — or schedule your appointment through Booksy.
            </p>
            <p className="mt-5 text-sm text-[var(--color-brand)]">{brand.address}</p>
            <p className="mt-1 text-sm text-[var(--color-muted)]">{brand.hours}</p>
            <a
              href={brand.mapsHref}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-block text-xs text-[var(--color-brand)] underline underline-offset-2"
            >
              Get directions →
            </a>
          </div>
          <div className="mt-8 flex flex-col gap-3 lg:mt-0">
            <a className="button-primary" href={brand.bookingHref} target="_blank" rel="noreferrer">
              Book a Consultation
            </a>
            <a className="button-secondary" href={brand.phoneHref}>
              Call {brand.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      <MobileFooterCTA brand={brand} />
    </main>
  );
}
