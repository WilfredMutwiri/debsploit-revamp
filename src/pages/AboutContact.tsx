import PageHero from "@/components/site/PageHero";
import SectionHeading from "@/components/site/SectionHeading";
import EnquiryForm from "@/components/site/EnquiryForm";
import ContactChannels from "@/components/site/ContactChannels";
import { company, heroImages, partnerTypes, products, itServices } from "@/data/site";
import { usePageMeta } from "@/hooks/use-page-meta";

const values = [
  { title: "Practical first", text: "We recommend what solves your problem, not the most expensive option." },
  { title: "Honest and transparent", text: "Clear quotes, realistic timelines and no hidden costs." },
  { title: "In it for the long run", text: "Training and support continue well after installation day." },
];

const AboutContact = () => {
  usePageMeta("About & Contact", `About ${company.legalName}: who we are, where we work and how to reach us.`);

  return (
    <>
      <PageHero
        image={heroImages.about}
        breadcrumbs={[{ label: "Home", to: "/" }, { label: "About & Contact" }]}
        eyebrow="About & contact"
        title="A practical technology partner for growing businesses"
        description={company.description}
      />

      {/* About */}
      <section className="section">
        <div className="container grid gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow mb-3">Who we are</p>
            <h2 className="text-3xl text-navy md:text-4xl">Software and IT, handled by one team</h2>
            <div className="mt-6 space-y-4 leading-relaxed text-muted-foreground">
              <p>
                {company.legalName} is a Kenyan technology company. We build industry-specific management software and
                provide hands-on IT services, so business owners can deal with one accountable team instead of several
                suppliers.
              </p>
              <p>
                Our focus is on small and growing businesses: gyms, tailoring and fashion businesses, shops, offices
                and institutions that need technology that simply works and a team that picks up the phone.
              </p>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg border bg-muted p-6">
              <h3 className="text-base text-navy">Company</h3>
              <p className="mt-1 text-sm text-muted-foreground">{company.legalName}</p>
            </div>
            <div className="rounded-lg border bg-muted p-6">
              <h3 className="text-base text-navy">Service area</h3>
              <p className="mt-1 text-sm text-muted-foreground">{company.serviceAreas.join(", ")}</p>
            </div>
            <div className="rounded-lg border bg-muted p-6 sm:col-span-2">
              <h3 className="text-base text-navy">What we do</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {[...products, ...itServices].map((x) => (
                  <span key={x.name} className="rounded-md border bg-white px-3 py-1.5 text-sm">
                    {x.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="container mt-16 grid gap-6 md:grid-cols-3">
          {values.map((v) => (
            <div key={v.title} className="border-t-2 border-primary pt-5">
              <div>
                <h3 className="text-base text-navy">{v.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{v.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section className="section bg-muted" id="enquiry">
        <div className="container grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Contact us"
              title="Make an enquiry"
              description="Book a demo, request a quote or ask a question. We respond within one business day."
            />
            <div className="mt-8">
              <ContactChannels location="contact_page" />
            </div>
          </div>
          <EnquiryForm />
        </div>
      </section>

      {/* Partners */}
      <section className="section" id="partners">
        <div className="container">
          <SectionHeading
            align="left"
            eyebrow="Partner with us"
            title="Grow with us"
            description="We work with partners who serve the same businesses we do. If that sounds like you, let's talk."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {partnerTypes.map((p) => (
              <div key={p.title} className="rounded-lg border bg-white p-7">
                <h3 className="text-lg text-navy">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.description}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-sm text-muted-foreground">
            Choose <span className="font-medium text-navy">"Partnership"</span> in the enquiry form above, or email{" "}
            <a href={`mailto:${company.email}?subject=Partnership`} className="font-medium text-primary hover:underline">
              {company.email}
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
};

export default AboutContact;
