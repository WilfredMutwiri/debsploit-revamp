import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronRight } from "@fortawesome/free-solid-svg-icons";
import { cn } from "@/lib/utils";
import type { HeroImage } from "@/data/site";
import HeroBackdrop from "./HeroBackdrop";

type Crumb = { label: string; to?: string };

type Props = {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  breadcrumbs?: Crumb[];
  actions?: React.ReactNode;
  aside?: React.ReactNode;
  image?: HeroImage;
  className?: string;
};

/** Dark page header used at the top of every inner page. */
const PageHero = ({ eyebrow, title, description, breadcrumbs, actions, aside, image, className }: Props) => (
  <section className={cn("relative overflow-hidden bg-navy text-white", className)}>
    <HeroBackdrop image={image} />
    <div className="container relative py-16 md:py-24">
      <div className={cn("grid items-center gap-12", aside && "lg:grid-cols-2")}>
        <div>
          {breadcrumbs && (
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex flex-wrap items-center gap-2 text-xs text-white/60">
                {breadcrumbs.map((c, i) => (
                  <li key={c.label} className="flex items-center gap-2">
                    {i > 0 && <FontAwesomeIcon icon={faChevronRight} className="h-2 w-2" />}
                    {c.to ? (
                      <Link to={c.to} className="hover:text-white">
                        {c.label}
                      </Link>
                    ) : (
                      <span className="text-white/90">{c.label}</span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
          )}
          {eyebrow && <p className="eyebrow mb-3 text-accent">{eyebrow}</p>}
          <h1 className="max-w-3xl text-4xl leading-tight md:text-[2.75rem]">{title}</h1>
          {description && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/75">{description}</p>}
          {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
        </div>
        {aside && <div className="relative">{aside}</div>}
      </div>
    </div>
  </section>
);

export default PageHero;
