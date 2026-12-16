import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck } from "@fortawesome/free-solid-svg-icons";
import { Button } from "@/components/ui/button";
import { enquiryHref, type Product } from "@/data/site";
import { track } from "@/lib/analytics";

const ProductCard = ({ product }: { product: Product }) => (
  <article className="flex flex-col rounded-lg border bg-white p-7 md:p-8">
    <div className="flex items-center gap-3">
      <FontAwesomeIcon icon={product.icon} className="h-5 w-5 text-primary" />
      <h3 className="text-xl text-navy">{product.name}</h3>
      {product.brand && (
        <span className="ml-auto rounded-md border px-2 py-0.5 text-xs font-medium text-muted-foreground">{product.brand}</span>
      )}
    </div>
    <p className="mt-4 leading-relaxed text-muted-foreground">{product.summary}</p>
    <ul className="mt-6 grid gap-2 border-t pt-6 sm:grid-cols-2">
      {product.features.slice(0, 4).map((f) => (
        <li key={f.title} className="flex items-center gap-2.5 text-sm text-foreground">
          <FontAwesomeIcon icon={faCheck} className="h-3 w-3 text-primary" />
          {f.title}
        </li>
      ))}
    </ul>
    <div className="mt-auto flex flex-wrap gap-3 pt-8">
      <Button asChild>
        <Link to={enquiryHref(product.enquiry)} onClick={() => track("demo_cta_click", { product: product.slug })}>
          Book a demo
        </Link>
      </Button>
      <Button asChild variant="outline">
        <Link to={`/software/${product.slug}`}>View features</Link>
      </Button>
    </div>
  </article>
);

export default ProductCard;
