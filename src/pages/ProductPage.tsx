import { Link, Navigate, useParams } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faArrowUpRightFromSquare, faCheck } from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { Button } from "@/components/ui/button";
import PageHero from "@/components/site/PageHero";
import SectionHeading from "@/components/site/SectionHeading";
import ProductMockup from "@/components/site/ProductMockup";
import ScreenshotFrame from "@/components/site/ScreenshotFrame";
import Faq from "@/components/site/Faq";
import CtaBanner from "@/components/site/CtaBanner";
import { enquiryHref, getProduct, products, whatsappLink } from "@/data/site";
import { usePageMeta } from "@/hooks/use-page-meta";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";

const ProductPage = () => {
  const { slug = "" } = useParams();
  const product = getProduct(slug);
  usePageMeta(product?.name ?? "Software", product?.summary);

  if (!product) return <Navigate to="/software" replace />;

  const isGym = product.slug.startsWith("gym");
  const demoLabel = isGym ? "Book a gym demo" : "Book a tailoring demo";
  const other = products.find((p) => p.slug !== product.slug);

  return (
    <>
      <PageHero
        image={product.heroImage}
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Software", to: "/software" },
          { label: product.name },
        ]}
        eyebrow={product.brand ? `${product.brand} · Software solution` : "Software solution"}
        title={product.name}
        description={product.summary}
        actions={
          <>
            <Button asChild size="lg">
              <Link to={enquiryHref(product.enquiry)} onClick={() => track("demo_cta_click", { product: product.slug, location: "product_hero" })}>
                {demoLabel}
              </Link>
            </Button>
            {product.links?.trial ? (
              <Button asChild size="lg" variant="outlineLight">
                <a
                  href={product.links.trial}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => track("trial_click", { product: product.slug })}
                >
                  {product.links.trialLabel ?? "Start free trial"}
                  <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
                </a>
              </Button>
            ) : (
              <Button asChild size="lg" variant="outlineLight">
                <a
                  href={whatsappLink(`Hello Debsploit, I'm interested in the ${product.name}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => track("whatsapp_click", { product: product.slug })}
                >
                  <FontAwesomeIcon icon={faWhatsapp} />
                  Ask on WhatsApp
                </a>
              </Button>
            )}
            {(product.highlights || product.links) && (
              <div className="w-full space-y-2 pt-3 text-sm text-white/70">
                {product.highlights && <p>{product.highlights.join(" · ")}</p>}
                {product.links && (
                  <p>
                    <a
                      href={product.links.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => track("product_site_click", { product: product.slug })}
                      className="font-medium text-white underline underline-offset-4 hover:text-accent"
                    >
                      Visit {product.links.website.replace(/^https?:\/\//, "").replace(/\/.*$/, "")}
                    </a>
                    {product.links.login && (
                      <>
                        {" "}
                        · Already a customer?{" "}
                        <a href={product.links.login} target="_blank" rel="noopener noreferrer" className="text-white underline underline-offset-4 hover:text-accent">
                          Log in
                        </a>
                      </>
                    )}
                  </p>
                )}
              </div>
            )}
          </>
        }
        aside={
          product.screenshots[0] ? (
            <ScreenshotFrame src={product.screenshots[0].src} alt={product.screenshots[0].caption} />
          ) : (
          <ProductMockup
            icon={product.icon}
            title={product.shortName}
            stats={isGym ? ["Active members", "Due for renewal", "Payments today"] : ["Open orders", "Due this week", "Balances"]}
          />
          )
        }
      />

      {/* Problem + who it's for */}
      <section className="section">
        <div className="container grid gap-12 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="eyebrow mb-3">The problem</p>
            <h2 className="text-3xl text-navy md:text-4xl">{product.problem.title}</h2>
            <ul className="mt-8 divide-y border-y">
              {product.problem.points.map((p) => (
                <li key={p} className="py-3.5 text-muted-foreground">
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <aside className="h-fit rounded-lg border bg-muted p-7">
            <h3 className="text-lg text-navy">Who it's for</h3>
            <ul className="mt-5 space-y-3">
              {product.audience.map((a) => (
                <li key={a} className="flex items-center gap-3 text-sm font-medium">
                  <FontAwesomeIcon icon={faCheck} className="h-3 w-3 text-primary" />
                  {a}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      {/* Features */}
      <section className="section bg-muted" id="features">
        <div className="container">
          <SectionHeading
            eyebrow="Features"
            align="left"
            title="What the system does"
            description={`The ${product.name} covers the day-to-day tasks that take up most of your time.`}
          />
          <div className="mt-12 grid gap-px overflow-hidden rounded-lg border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {product.features.map((f) => (
              <div key={f.title} className="bg-white p-6">
                <h3 className="text-base text-navy">{f.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Screenshots & demo */}
      <section className="section" id="demo">
        <div className="container">
          <SectionHeading
            align="left"
            eyebrow="See it in action"
            title="Screenshots & demo"
            description="All screenshots and demos use fictional sample data."
          />
          <div className={cn("mt-12 grid gap-8", (product.screenshots.length > 0 || product.demoVideoUrl) && "lg:grid-cols-2")}>
            <div className="overflow-hidden rounded-lg border bg-navy">
              {product.demoVideoUrl ? (
                <iframe
                  src={product.demoVideoUrl}
                  title={`${product.name} demo video`}
                  className="aspect-video w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  loading="lazy"
                />
              ) : (
                <div className="flex flex-col items-center justify-center px-8 py-14 text-center text-white">
                  <p className="font-display text-lg font-semibold">Prefer a live walkthrough?</p>
                  <p className="mt-1 max-w-sm text-sm text-white/65">
                    We will show you the system on a short call or in person, using sample data.
                  </p>
                  <Button asChild variant="light" className="mt-5">
                    <Link to={enquiryHref(product.enquiry)}>{demoLabel}</Link>
                  </Button>
                </div>
              )}
            </div>
            {product.screenshots.length > 0 && (
              <div className={cn("grid gap-4", product.screenshots.length > 1 && "sm:grid-cols-2")}>
                {product.screenshots.map((sc) => (
                  <figure key={sc.src} className="overflow-hidden rounded-md border bg-white">
                    <img src={sc.src} alt={sc.caption} loading="lazy" className="block w-full" />
                    <figcaption className="border-t px-3 py-2 text-xs text-muted-foreground">{sc.caption}</figcaption>
                  </figure>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Requirements & support */}
      <section className="section bg-muted">
        <div className="container grid gap-6 md:grid-cols-2">
          {[
            { title: "What you need", items: product.requirements },
            { title: "Setup & support", items: product.support },
          ].map((block) => (
            <div key={block.title} className="rounded-lg border bg-white p-7 md:p-8">
              <h2 className="text-xl text-navy">{block.title}</h2>
              <ul className="mt-6 space-y-3">
                {block.items.map((i) => (
                  <li key={i} className="flex gap-3 text-[15px] text-muted-foreground">
                    <FontAwesomeIcon icon={faCheck} className="mt-1.5 h-3 w-3 shrink-0 text-primary" />
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* FAQs */}
      <section className="section">
        <div className="container grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <SectionHeading align="left" eyebrow="FAQs" title="Common questions" />
            <p className="mt-4 text-muted-foreground">
              Can't find your answer?{" "}
              <Link to={enquiryHref(product.enquiry)} className="font-medium text-primary hover:underline">
                Send us a question
              </Link>
              .
            </p>
            {other && (
              <Link
                to={`/software/${other.slug}`}
                className="mt-8 flex items-center gap-4 rounded-md border p-4 transition-colors hover:border-primary/40"
              >
                <span className="flex-1">
                  <span className="block text-xs text-muted-foreground">Also see</span>
                  <span className="block text-sm font-semibold text-navy">{other.name}</span>
                </span>
                <FontAwesomeIcon icon={faArrowRight} className="h-3.5 w-3.5 text-primary" />
              </Link>
            )}
          </div>
          <Faq items={product.faqs} />
        </div>
      </section>

      <CtaBanner
        title={`See the ${product.name} for yourself`}
        description="Book a free demo. We will walk you through it with sample data and answer all your questions."
        ctaLabel={demoLabel}
        ctaTo={enquiryHref(product.enquiry)}
        whatsappMessage={`Hello Debsploit, I'd like to book a demo of the ${product.name}.`}
      />
    </>
  );
};

export default ProductPage;
