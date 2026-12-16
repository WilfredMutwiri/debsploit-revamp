import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { whatsappLink } from "@/data/site";
import { track, trackPageView } from "@/lib/analytics";
import Navbar from "./Navbar";
import Footer from "./Footer";

/** Scrolls to the top on navigation, or to the #hash target when one is present. */
const ScrollManager = () => {
  const { pathname, hash, search } = useLocation();

  useEffect(() => {
    if (hash) {
      // Wait a frame so the new page has rendered its anchors.
      requestAnimationFrame(() => {
        document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    }
  }, [pathname, hash, search]);

  useEffect(() => {
    // Defer so usePageMeta has set the title first.
    const t = setTimeout(() => trackPageView(pathname, document.title), 0);
    return () => clearTimeout(t);
  }, [pathname]);

  return null;
};

const SiteLayout = () => (
  <div className="flex min-h-screen flex-col">
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-white"
    >
      Skip to content
    </a>
    <ScrollManager />
    <Navbar />
    <main id="main" className="flex-1 pt-16 md:pt-[72px]">
      <Outlet />
    </main>
    <Footer />

    {/* Bottom-left so it does not overlap the chat widget on the right. */}
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track("whatsapp_click", { location: "floating_button" })}
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 left-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg ring-4 ring-white transition-transform hover:scale-105"
    >
      <FontAwesomeIcon icon={faWhatsapp} className="h-7 w-7" />
    </a>
  </div>
);

export default SiteLayout;
