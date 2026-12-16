import { howItWorks } from "@/data/site";
import SectionHeading from "./SectionHeading";

const HowItWorks = () => (
  <section className="section bg-muted">
    <div className="container">
      <SectionHeading
        align="left"
        eyebrow="How it works"
        title="From first conversation to ongoing support"
        description="The same straightforward process whether you need software for your business or an IT installation."
      />
      <ol className="mt-12 grid gap-px overflow-hidden rounded-lg border bg-border sm:grid-cols-2 lg:grid-cols-5">
        {howItWorks.map((step, i) => (
          <li key={step.title} className="bg-white p-6">
            <span className="font-display text-sm font-semibold text-primary">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="mt-3 text-base text-navy">{step.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default HowItWorks;
