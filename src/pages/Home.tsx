import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { Button } from "@/components/ui/button";
import SectionHeading from "@/components/site/SectionHeading";
import ProductCard from "@/components/site/ProductCard";
import ServiceCard from "@/components/site/ServiceCard";
import HowItWorks from "@/components/site/HowItWorks";
import ProductMockup from "@/components/site/ProductMockup";
import ScreenshotFrame from "@/components/site/ScreenshotFrame";
import EnquiryForm from "@/components/site/EnquiryForm";
import ContactChannels from "@/components/site/ContactChannels";
import HeroBackdrop from "@/components/site/HeroBackdrop";
import { heroImages, audiences, credentials, enquiryHref, itServices, products, testimonials, company } from "@/data/site";
import { usePageMeta } from "@/hooks/use-page-meta";
import { track } from "@/lib/analytics";

const commitments = [
  { title: "See it before you commit", text: "Every software solution starts with a live demo using sample data." },
  { title: "Training included", text: "We set up the system and train your team until they are confident." },
  { title: "Clear, itemised quotes", text: "You know exactly what you are paying for before any work starts." },
  { title: "Local, reachable support", text: "Talk to a real person by phone or WhatsApp during business hours." },
];

const Home = () => {
  usePageMeta("", company.description);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy text-white">
        <HeroBackdrop image={heroImages.home} />
        <div className="container relative grid items-center gap-14 py-16 md:py-24 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="eyebrow mb-4 text-accent">Software &amp; IT solutions in Kenya</p>
            <h1 className="text-4xl leading-tight sm:text-5xl">Practical Software &amp; IT Solutions for Growing Businesses.</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">
              We help gyms, tailoring businesses, shops and offices work smarter, with management software that saves
              time and CCTV, networking and IT support that keep them secure and connected.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link to={enquiryHref("software-other")} onClick={() => track("demo_cta_click", { location: "hero" })}>
                  Book a Software Demo
                </Link>
              </Button>
              <Button asChild size="lg" variant="outlineLight">
                <Link to={enquiryHref("site-survey")} onClick={() => track("quote_cta_click", { location: "hero" })}>
                  Request IT Service / Quote
                </Link>
              </Button>
            </div>
          </div>

          <div className="mx-auto w-full max-w-xl lg:max-w-none">
            {products[0].screenshots[0] ? (
              <ScreenshotFrame src={products[0].screenshots[0].src} alt={products[0].screenshots[0].caption} />
            ) : (
              <ProductMockup
                icon={products[0].icon}
                title={products[0].name}
                stats={["Active members", "Due for renewal", "Payments today"]}
              />
            )}
          </div>
        </div>
      </section>

      {/* Who we help */}
      <section className="border-b bg-white">
        <div className="container flex flex-col gap-4 py-7 md:flex-row md:items-center md:gap-10">
          <p className="shrink-0 text-sm font-semibold text-navy">Who we work with</p>
          <ul className="flex flex-wrap gap-x-2 gap-y-2 text-sm text-muted-foreground">
            {audiences.map((a, i) => (
              <li key={a.label} className="flex items-center gap-2">
                {i > 0 && <span aria-hidden className="text-border">|</span>}
                {a.label}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Software */}
      <section className="section bg-muted" id="software">
        <div className="container">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              align="left"
              eyebrow="Software solutions"
              title="Management software that runs your business, not the other way round"
              description="Ready-to-use systems for gyms and tailoring businesses, set up for you and backed by local support."
            />
            <Button asChild variant="outline">
              <Link to="/software">
                All software
                <FontAwesomeIcon icon={faArrowRight} />
              </Link>
            </Button>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {products.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* IT services */}
      <section className="section">
        <div className="container">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              align="left"
              eyebrow="IT services"
              title="Secure, connected premises"
              description="Professional installation and support for the systems your business depends on every day."
            />
            <Button asChild variant="outline">
              <Link to={enquiryHref("site-survey")} onClick={() => track("quote_cta_click", { location: "home_services" })}>
                Request a site survey
                <FontAwesomeIcon icon={faArrowRight} />
              </Link>
            </Button>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {itServices.map((s) => (
              <ServiceCard key={s.id} service={s} />
            ))}
          </div>
        </div>
      </section>

      {/* Proof */}
      <section className="section border-t">
        <div className="container grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Why Debsploit"
              title="See exactly what you get, before you pay for it"
              description="Book a demo of the actual software, or have us survey your premises before we quote."
            />
            <Button asChild variant="outline" className="mt-8">
              <Link to="/projects">
                View projects
                <FontAwesomeIcon icon={faArrowRight} />
              </Link>
            </Button>
          </div>
          <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {commitments.map((c) => (
              <div key={c.title} className="border-t-2 border-primary pt-5">
                <dt className="font-display text-base font-semibold text-navy">{c.title}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.text}</dd>
              </div>
            ))}
          </dl>
        </div>

        {testimonials.length > 0 && (
          <div className="container mt-20 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t) => (
              <figure key={t.name} className="rounded-lg border bg-muted p-7">
                <blockquote className="leading-relaxed text-foreground">&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption className="mt-5 text-sm">
                  <span className="font-semibold text-navy">{t.name}</span>
                  <span className="block text-muted-foreground">
                    {t.role}, {t.organisation}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        )}

        {credentials.length > 0 && (
          <div className="container mt-16">
            <p className="text-sm font-semibold text-navy">Partners &amp; credentials</p>
            <ul className="mt-6 flex flex-wrap items-center gap-10">
              {credentials.map((c) => (
                <li key={c.name}>
                  {c.logo ? <img src={c.logo} alt={c.name} className="h-10 grayscale" /> : <span className="text-muted-foreground">{c.name}</span>}
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      <HowItWorks />

      {/* Contact */}
      <section className="section" id="contact">
        <div className="container grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Get in touch"
              title="Tell us what you need"
              description="Send a short enquiry and we will get back to you within one business day, or reach us directly."
            />
            <div className="mt-8">
              <ContactChannels location="home" />
            </div>
          </div>
          <EnquiryForm compact />
        </div>
      </section>
    </>
  );
};

export default Home;
