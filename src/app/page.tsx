import Image from "next/image";
import Link from "next/link";
import { siteContent, fullMenu } from "@/content/site";
import { BeforeAndAfterSlider } from "@/components/BeforeAndAfterSlider";

export default function Home() {
  const {
    brand,
    experience,
    faqs,
    featuredPrograms,
    hero,
    highlights,
    process,
    services,
    testimonials,
    trustBar,
    visualShowcase,
  } = siteContent;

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
            <div className="flex flex-wrap gap-3 text-sm sm:items-center">
              <Link className="nav-link" href="/about">
                About
              </Link>
              <a className="button-secondary" href={brand.phoneHref}>
                Call {brand.phoneDisplay}
              </a>
              <a className="button-primary" href={brand.bookingHref} target="_blank" rel="noreferrer">
                Book
              </a>
            </div>
          </header>
        </div>
      </div>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(24,181,232,0.18),_transparent_32%),radial-gradient(circle_at_85%_15%,_rgba(45,108,192,0.16),_transparent_28%),linear-gradient(180deg,_#f6fbff_0%,_#edf6ff_48%,_#ffffff_100%)]" />
        <div className="relative mx-auto max-w-7xl px-6 py-10 sm:px-8 lg:px-12">
          <div className="grid gap-14 lg:grid-cols-[1.02fr_0.98fr] lg:items-center">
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
              <div className="relative flex flex-col pb-4">
                <div className="relative overflow-hidden rounded-[2rem] border border-[var(--color-line)] bg-white shadow-[0_30px_90px_rgba(45,108,192,0.16)]">
                  <Image
                    src="/photos/team-group.jpg"
                    alt="Mocasa Wellness Center team photo inside the office"
                    width={2200}
                    height={1467}
                    className="h-auto w-full object-cover"
                  />
                </div>
                <div className="relative -mt-12 mx-4 sm:-mt-16 sm:mx-10 rounded-[1.7rem] border border-[var(--color-line)] bg-white/95 p-5 shadow-[0_24px_60px_rgba(45,108,192,0.18)] backdrop-blur z-10">
                  <p className="text-sm uppercase tracking-[0.3em] text-[var(--color-brand)]">
                    Our Commitment
                  </p>
                  <div className="mt-4 grid gap-3 sm:grid-cols-3">
                    {highlights.map((highlight) => (
                      <div key={highlight} className="rounded-[1.1rem] bg-[var(--color-brand-soft)] px-4 py-3">
                        <p className="text-sm leading-6 text-[var(--color-text)]">{highlight}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[var(--color-line)] bg-white">
        <div className="mx-auto grid max-w-7xl gap-4 px-6 py-5 sm:px-8 md:grid-cols-2 lg:grid-cols-4 lg:px-12">
          {trustBar.map((item) => (
            <div key={item} className="flex items-center gap-3 rounded-full bg-[var(--color-surface)] px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-accent-strong)]" />
              <p className="text-sm font-medium text-[var(--color-brand-dark)]">{item}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="services" className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="section-heading">
          <p className="section-kicker">Our Services</p>
          <h2 className="section-title">
            Comprehensive Aesthetic & Wellness Care
          </h2>
          <p className="section-copy">
            We offer a curated selection of advanced treatments tailored to your unique goals, combining medical expertise with top-tier technology.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {services.map((service) => (
            <article key={service.name} className="service-card group cursor-pointer transition-all duration-500 hover:-translate-y-2 hover:border-[var(--color-brand)]/30 hover:shadow-[0_24px_50px_rgba(45,108,192,0.12)]">
              <div className="mb-8 flex justify-center">
                <div className="relative flex h-40 w-40 items-center justify-center rounded-3xl bg-[var(--color-brand-soft)]/50 transition-colors duration-500 group-hover:bg-[#eaf6ff]">
                  <Image
                    src={service.icon}
                    alt={`${service.name} icon`}
                    width={400}
                    height={400}
                    className="h-32 w-32 object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
              </div>
              <p className="service-index">{service.name}</p>
              <p className="mt-5 text-lg leading-8 text-[var(--color-muted)]">
                {service.description}
              </p>
              <ul className="mt-8 flex flex-wrap gap-2 text-sm text-[var(--color-brand)]">
                {service.items.map((item) => (
                  <li key={item} className="rounded-full border border-[var(--color-line)] bg-white px-3 py-2 transition-colors duration-300 group-hover:border-[var(--color-brand)]/40 group-hover:bg-[calc(var(--color-brand-soft)*0.5)]">
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>



      <section className="mx-auto max-w-7xl px-6 pb-16 sm:px-8 lg:px-12 lg:pb-24">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="section-heading">
            <p className="section-kicker">Visual Trust</p>
            <h2 className="section-title !max-w-none">{visualShowcase.title}</h2>
            <p className="section-copy">{visualShowcase.body}</p>
            <div className="mt-8 grid gap-4">
              {testimonials.map((item) => (
                <article
                  key={item.quote}
                  className="rounded-[1.5rem] border border-[var(--color-line)] bg-white p-5 shadow-[0_16px_40px_rgba(45,108,192,0.06)]"
                >
                  <p className="text-base leading-8 text-[var(--color-text)]">“{item.quote}”</p>
                  <p className="mt-3 text-sm uppercase tracking-[0.18em] text-[var(--color-brand)]">
                    {item.author}
                  </p>
                </article>
              ))}
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-[1.05fr_0.95fr]">
            <div className="overflow-hidden rounded-[2rem] border border-[var(--color-line)] bg-white shadow-[0_24px_60px_rgba(24,181,232,0.12)]">
              <Image
                src="/photos/fillers-provider.jpg"
                alt="Mocasa provider presenting dermal filler treatments inside the clinic"
                width={2200}
                height={1467}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="grid gap-4">
              <div className="overflow-hidden rounded-[1.6rem] border border-[var(--color-line)] bg-white shadow-[0_20px_50px_rgba(45,108,192,0.1)]">
                <Image
                  src="/photos/neuromodulators-provider.jpg"
                  alt="Provider showing neuromodulator treatment products"
                  width={2200}
                  height={1467}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="overflow-hidden rounded-[1.6rem] border border-[var(--color-line)] bg-white shadow-[0_20px_50px_rgba(45,108,192,0.1)]">
                <Image
                  src="/photos/iv-therapy.jpg"
                  alt="IV therapy setup and provider at Mocasa Wellness Center"
                  width={2200}
                  height={1467}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-16 sm:px-8 lg:px-12 lg:pb-24">
        <div className="section-heading text-center mb-10 lg:mb-14">
            <p className="section-kicker">Real Results</p>
            <h2 className="section-title mx-auto">Happy Patients</h2>
            <p className="section-copy mx-auto">
              See the transformative results from our customized aesthetic treatments.
            </p>
        </div>
        <BeforeAndAfterSlider 
          photos={[
            { src: "cheek-fillers.jpg", label: "Cheek Fillers" },
            { src: "cheek-fillers2.jpg", label: "Cheek Fillers" },
            { src: "chin-filler2.jpg", label: "Chin Filler" },
            { src: "jawline-contour.jpg", label: "Jawline Contour" },
            { src: "lip-filler.jpg", label: "Lip Filler" },
            { src: "nasolabial-folds.jpg", label: "Nasolabial Folds" },
            { src: "nasolabial-folds2.jpg", label: "Nasolabial Folds" },
            { src: "nasolabial-folds3.jpg", label: "Nasolabial Folds" },
            { src: "tear-through-filler.jpg", label: "Tear Trough Filler" },
            { src: "whatsapp-image-2024-05-30-at-1.15.36-pm-1.jpeg", label: "Aesthetic Treatment" }
          ]}
        />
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
            <p className="section-kicker">Your Journey</p>
            <h2 className="section-title">
              A seamless experience from consultation to results.
            </h2>
            <p className="section-copy">
              We prioritize your comfort, ensuring you understand every step of your tailored aesthetic or wellness treatment plan.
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
          <p className="section-kicker">Our Focus</p>
          <h2 className="section-title">Signature Treatments Designed For You</h2>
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
              <p className="section-kicker">Patient FAQ</p>
              <h2 className="section-title">
                Common questions about our medical spa treatments.
              </h2>
              <p className="section-copy">
                Find answers to frequently asked questions regarding our services, the booking process, and what you can expect during your visit.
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

      {/* Full Menu Section */}
      <section id="full-menu" className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="section-heading mb-12">
          <p className="section-kicker">Full Menu</p>
          <h2 className="section-title">All Services & Pricing</h2>
        </div>
        <div className="grid gap-10 md:grid-cols-2">
          {fullMenu.map((category) => (
            <div key={category.category} className="rounded-3xl border border-[var(--color-line)] bg-white/50 p-6 shadow-sm backdrop-blur transition-all duration-300 hover:shadow-lg hover:bg-white sm:p-8">
              <h3 className="mb-6 text-xl font-semibold text-[var(--color-brand)]">
                {category.category}
              </h3>
              <ul className="divide-y divide-[var(--color-line)]">
                {category.items.map((item, idx) => (
                  <li key={`${item.name}-${idx}`} className="flex items-center justify-between py-4 group/item">
                    <div className="pr-4 max-w-[65%]">
                      <p className="font-medium text-[var(--color-text)] transition-colors group-hover/item:text-[var(--color-brand)]">{item.name}</p>
                      <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-[var(--color-muted)]">
                        <svg className="h-4 w-4 opacity-70" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                        {item.duration}
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-3 sm:flex-row sm:items-center sm:gap-4">
                      <p className="font-semibold tracking-tight text-[var(--color-text)]">{item.price}</p>
                      <a
                        href={brand.bookingHref}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-full bg-[var(--color-brand)] px-5 py-2 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--color-brand)]/90 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-brand)] focus:ring-offset-2"
                      >
                        Book
                      </a>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-6 pb-16 sm:px-8 lg:px-12 lg:pb-24">
        <div className="rounded-[2rem] border border-[var(--color-line-strong)] bg-[linear-gradient(135deg,_rgba(45,108,192,0.12),_rgba(24,181,232,0.08))] p-8 sm:p-10 lg:flex lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="section-kicker">Ready to Glow?</p>
            <h2 className="section-title !max-w-none">
              Start your journey to enhanced confidence today.
            </h2>
            <p className="mt-4 text-base leading-8 text-[var(--color-muted)]">
              Whether you're looking for subtle rejuvenation or comprehensive wellness support, our certified team is ready to welcome you. Discover why we say "Mocasa, Tu Casa!".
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

      <footer className="border-t border-[var(--color-line)] bg-[var(--color-surface)]">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-8 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-12">
          <div className="flex items-center gap-4">
            <Image src={brand.logoUrl} alt={`${brand.name} logo`} width={1024} height={1024} className="h-20 w-auto" />
            <div>
              <p className="text-sm font-semibold text-[var(--color-brand-dark)]">{brand.name}</p>
              <p className="text-sm text-[var(--color-muted)]">{brand.address}</p>
            </div>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a className="button-secondary" href={brand.phoneHref}>
              Call {brand.phoneDisplay}
            </a>
            <a className="button-primary" href={brand.bookingHref} target="_blank" rel="noreferrer">
              Book on Booksy
            </a>
          </div>
        </div>
      </footer>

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
