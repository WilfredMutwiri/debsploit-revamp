import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import { Button } from "@/components/ui/button";
import { usePageMeta } from "@/hooks/use-page-meta";

const NotFound = () => {
  usePageMeta("Page not found");
  return (
    <section className="section">
      <div className="container flex flex-col items-center py-10 text-center">
        <p className="eyebrow">Error 404</p>
        <h1 className="mt-2 text-4xl text-navy">We couldn't find that page</h1>
        <p className="mt-3 max-w-md text-muted-foreground">The page may have moved. Try one of the links below.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild>
            <Link to="/">
              <FontAwesomeIcon icon={faArrowLeft} />
              Back to home
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/contact">Contact us</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default NotFound;
