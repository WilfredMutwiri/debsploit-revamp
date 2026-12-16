import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { Button } from "@/components/ui/button";
import { whatsappLink } from "@/data/site";
import { track } from "@/lib/analytics";

type Props = {
  title: string;
  description: string;
  ctaLabel: string;
  ctaTo: string;
  whatsappMessage?: string;
};

const CtaBanner = ({ title, description, ctaLabel, ctaTo, whatsappMessage }: Props) => (
  <section className="section pt-0">
    <div className="container">
      <div className="flex flex-col items-start justify-between gap-8 rounded-lg bg-primary px-6 py-10 text-white md:px-12 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <h2 className="text-2xl md:text-3xl">{title}</h2>
          <p className="mt-3 text-white/80">{description}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button asChild variant="light" size="lg">
            <Link to={ctaTo} onClick={() => track("demo_cta_click", { location: "cta_banner", label: ctaLabel })}>
              {ctaLabel}
            </Link>
          </Button>
          <Button asChild variant="outlineLight" size="lg">
            <a
              href={whatsappLink(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("whatsapp_click", { location: "cta_banner" })}
            >
              <FontAwesomeIcon icon={faWhatsapp} />
              WhatsApp us
            </a>
          </Button>
        </div>
      </div>
    </div>
  </section>
);

export default CtaBanner;
