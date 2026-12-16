import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import PageHero from "@/components/site/PageHero";
import ProductCard from "@/components/site/ProductCard";
import HowItWorks from "@/components/site/HowItWorks";
import CtaBanner from "@/components/site/CtaBanner";
import { enquiryHref, heroImages, products } from "@/data/site";
import { usePageMeta } from "@/hooks/use-page-meta";

const Software = () => {
  usePageMeta(
    "Software Solutions",
    "Gym and tailoring management software from Debsploit Solutions, with setup, training and local support included.",
  );

  return (
    <>
      <PageHero
        image={heroImages.software}
        breadcrumbs={[{ label: "Home", to: "/" }, { label: "Software Solutions" }]}
        eyebrow="Software solutions"
        title="Software that keeps your business organised"
        description="Ready-to-use management systems for specific industries. We set them up for you, train your team and support you after launch."
        actions={
          <Button asChild size="lg">
            <Link to={enquiryHref("software-other")}>
              Book a product demo
            </Link>
          </Button>
        }
      />

      <section className="section bg-muted">
        <div className="container">
          <div className="grid gap-6 lg:grid-cols-2">
            {products.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>

          <div className="mt-6 flex flex-col items-start justify-between gap-6 rounded-lg border border-border bg-white p-7 md:flex-row md:items-center">
            <div className="flex gap-4">
              <div>
                <h3 className="text-lg text-navy">Need something different?</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Tell us about your workflow and we will advise whether an existing system fits or what a custom solution would involve.
                </p>
              </div>
            </div>
            <Button asChild variant="outline">
              <Link to={enquiryHref("software-other")}>Talk to us</Link>
            </Button>
          </div>
        </div>
      </section>

      <HowItWorks />

      <CtaBanner
        title="Not sure which system fits?"
        description="Book a free demo and we will walk you through the software using sample data from a business like yours."
        ctaLabel="Book a product demo"
        ctaTo={enquiryHref("software-other")}
        whatsappMessage="Hello Debsploit, I'd like to book a software demo."
      />
    </>
  );
};

export default Software;
