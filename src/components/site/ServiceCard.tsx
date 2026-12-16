import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { ItService } from "@/data/site";

const ServiceCard = ({ service }: { service: ItService }) => (
  <Link
    to={`/it-services#${service.id}`}
    className="group flex flex-col rounded-lg border bg-white p-7 transition-colors hover:border-primary/50"
  >
    <FontAwesomeIcon icon={service.icon} className="h-5 w-5 text-primary" />
    <h3 className="mt-5 text-lg text-navy">{service.name}</h3>
    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{service.summary}</p>
    <span className="mt-6 text-sm font-semibold text-primary group-hover:underline">Learn more</span>
  </Link>
);

export default ServiceCard;
