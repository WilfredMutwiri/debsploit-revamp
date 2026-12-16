import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck } from "@fortawesome/free-solid-svg-icons";
import { Button } from "@/components/ui/button";
import PageHero from "@/components/site/PageHero";
import SectionHeading from "@/components/site/SectionHeading";
import CtaBanner from "@/components/site/CtaBanner";
import { company, enquiryHref, heroImages, itServices, surveyProcess } from "@/data/site";
import { usePageMeta } from "@/hooks/use-page-meta";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";

const ITServices = () => {
  usePageMeta(
    "IT Services: CCTV, Networking & IT Support",
    "CCTV installation, networking/Wi-Fi and IT support for businesses and institutions. Request a site survey from Debsploit Solutions.",
  );

  return (
    <>
      <PageHero
        image={heroImages.itServices}
        breadcrumbs={[{ label: "Home", to: "/" }, { label: "IT Services" }]}
        eyebrow="IT services"
        title="CCTV, networking and IT support you can rely on"
        description="We plan, install and support the systems that keep your premises secure and your team connected, starting with a site survey."
        actions={
          <>
            <Button asChild size="lg">
              <Link to={enquiryHref("site-survey")} onClick={() => track("quote_cta_click", { location: "it_hero" })}>
                Request a site survey
              </Link>
            </Button>
            <div className="flex flex-wrap gap-2">
              {itServices.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className="inline-flex h-12 items-center rounded-lg px-3 text-sm font-medium text-white/80 underline-offset-4 hover:text-white hover:underline"
                >
                  {s.name}
                </a>
              ))}
            </div>
          </>
        }
      />

      {itServices.map((s, i) => (
        <section key={s.id} id={s.id} className={cn("section", i % 2 === 1 && "bg-muted")}>
          <div className="container grid items-start gap-12 lg:grid-cols-2">
            <div className={cn(i % 2 === 1 && "lg:order-2")}>
              <FontAwesomeIcon icon={s.icon} className="h-6 w-6 text-primary" />
              <h2 className="mt-4 text-3xl text-navy md:text-4xl">{s.name}</h2>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{s.summary}</p>
              <p className="mt-8 text-sm font-semibold text-navy">Ideal for</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {s.idealFor.map((x) => (
                  <span key={x} className="rounded-md border bg-white px-3 py-1 text-sm">
                    {x}
                  </span>
                ))}
              </div>
              <Button asChild className="mt-8">
                <Link to={enquiryHref(s.enquiry)} onClick={() => track("quote_cta_click", { service: s.id })}>
                  Request a quote
                </Link>
              </Button>
            </div>
            <div className="rounded-lg border bg-white p-7 md:p-8">
              <h3 className="text-lg text-navy">What's included</h3>
              <ul className="mt-4 divide-y">
                {s.includes.map((inc) => (
                  <li key={inc.text} className="flex items-center gap-3 py-3.5">
                    <FontAwesomeIcon icon={faCheck} className="h-3 w-3 shrink-0 text-primary" />
                    <span className="text-[15px]">{inc.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ))}

      {/* Survey process + locations */}
      <section className="section bg-navy text-white" id="survey">
        <div className="container grid gap-14 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <p className="eyebrow mb-3 text-accent">Our process</p>
            <h2 className="text-3xl md:text-4xl">How a site survey works</h2>
            <ol className="mt-10 space-y-0">
              {surveyProcess.map((step, i) => (
                <li key={step.title} className="relative flex gap-5 pb-8 last:pb-0">
                  {i < surveyProcess.length - 1 && <span aria-hidden className="absolute left-5 top-11 h-[calc(100%-2.75rem)] w-px bg-white/15" />}
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/25 font-display text-sm font-semibold text-white">
                    {i + 1}
                  </span>
                  <div className="pt-1.5">
                    <h3 className="text-base">{step.title}</h3>
                    <p className="mt-1 text-sm text-white/65">{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="h-fit rounded-lg border border-white/10 bg-white/5 p-7">
            <h3 className="text-xl">Locations served</h3>
            <ul className="mt-5 space-y-2.5">
              {company.serviceAreas.map((a) => (
                <li key={a} className="flex items-center gap-3 text-sm text-white/80">
                  <FontAwesomeIcon icon={faCheck} className="h-3 w-3 text-accent" />
                  {a}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-white/60">Outside these areas? Get in touch and we will let you know if we can help.</p>
            <Button asChild variant="light" className="mt-6 w-full">
              <Link to={enquiryHref("site-survey")} onClick={() => track("quote_cta_click", { location: "it_locations" })}>
                Request a site survey
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <div className="pt-16 md:pt-24" />
      <CtaBanner
        title="Planning a new installation or upgrade?"
        description="Tell us about your premises and we will arrange a site survey and send a clear, itemised quote."
        ctaLabel="Request site survey"
        ctaTo={enquiryHref("site-survey")}
        whatsappMessage="Hello Debsploit, I'd like to request a site survey."
      />
    </>
  );
};

export default ITServices;
