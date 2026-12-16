import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLocationDot } from "@fortawesome/free-solid-svg-icons";
import { Button } from "@/components/ui/button";
import PageHero from "@/components/site/PageHero";
import CtaBanner from "@/components/site/CtaBanner";
import { enquiryHref, heroImages, projects } from "@/data/site";
import { usePageMeta } from "@/hooks/use-page-meta";

const Projects = () => {
  usePageMeta("Projects & Case Studies", "Recent software deployments and IT installations by Debsploit Solutions.");

  return (
    <>
      <PageHero
        image={heroImages.projects}
        breadcrumbs={[{ label: "Home", to: "/" }, { label: "Projects" }]}
        eyebrow="Projects & case studies"
        title="Work we have delivered"
        description="Real installations, product deployments and the outcomes they produced for our clients."
      />

      <section className="section bg-muted">
        <div className="container">
          {projects.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2">
              {projects.map((p) => (
                <article key={p.title} className="flex flex-col overflow-hidden rounded-lg border bg-white">
                  {p.image && <img src={p.image} alt={p.title} loading="lazy" className="aspect-video w-full object-cover" />}
                  <div className="flex flex-1 flex-col p-7">
                    <div className="flex flex-wrap items-center gap-3 text-xs">
                      <span className="rounded-full bg-primary/10 px-3 py-1 font-semibold text-primary">{p.category}</span>
                      <span className="flex items-center gap-1.5 text-muted-foreground">
                        <FontAwesomeIcon icon={faLocationDot} />
                        {p.location}
                      </span>
                    </div>
                    <h2 className="mt-4 text-xl text-navy">{p.title}</h2>
                    <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{p.summary}</p>
                    <p className="mt-5 border-l-2 border-primary pl-3 text-sm">
                      <span className="font-semibold text-navy">Outcome: </span>
                      {p.outcome}
                    </p>
                    {p.testimonial && (
                      <figure className="mt-5 border-l-2 border-primary pl-4">
                        <blockquote className="text-sm italic text-foreground/80">&ldquo;{p.testimonial.quote}&rdquo;</blockquote>
                        <figcaption className="mt-2 text-xs text-muted-foreground">
                          {p.testimonial.name}, {p.testimonial.role}
                        </figcaption>
                      </figure>
                    )}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="mx-auto flex max-w-2xl flex-col items-center rounded-lg border bg-white px-6 py-14 text-center">
              <h2 className="text-2xl text-navy">Case studies are on the way</h2>
              <p className="mt-3 text-muted-foreground">
                We are documenting recent deployments and installations with our clients' permission. In the meantime,
                we are happy to talk you through similar work we have done.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Button asChild>
                  <Link to={enquiryHref("other")}>
                    Discuss a similar project
                  </Link>
                </Button>
                <Button asChild variant="outline">
                  <Link to="/software">View our software</Link>
                </Button>
              </div>
            </div>
          )}
        </div>
      </section>

      <CtaBanner
        title="Have a similar project in mind?"
        description="Tell us what you are trying to achieve and we will recommend the right approach."
        ctaLabel="Discuss a similar project"
        ctaTo={enquiryHref("other")}
        whatsappMessage="Hello Debsploit, I'd like to discuss a project."
      />
    </>
  );
};

export default Projects;
