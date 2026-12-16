import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faXmark, faChevronDown, faArrowRight, faPhone } from "@fortawesome/free-solid-svg-icons";
import { cn } from "@/lib/utils";
import { company, products, enquiryHref } from "@/data/site";
import { track } from "@/lib/analytics";
import Logo from "./Logo";

const links = [
  { to: "/it-services", label: "IT Services" },
  { to: "/projects", label: "Projects" },
  { to: "/contact", label: "About & Contact" },
];

const linkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    "rounded-md px-3 py-2 text-sm font-medium transition-colors",
    isActive ? "text-primary" : "text-foreground/80 hover:text-primary",
  );

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [softwareOpen, setSoftwareOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpen(false);
    setSoftwareOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) setSoftwareOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSoftwareOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const softwareActive = location.pathname.startsWith("/software");

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b bg-white/90 backdrop-blur-md transition-shadow",
        scrolled ? "border-border shadow-sm" : "border-transparent",
      )}
    >
      <nav className="container flex h-16 items-center justify-between gap-6 md:h-[72px]" aria-label="Main">
        <Link to="/" className="shrink-0" aria-label={`${company.legalName} home`}>
          <Logo />
        </Link>

        {/* Desktop */}
        <div className="hidden items-center gap-1 lg:flex">
          <NavLink to="/" end className={linkClass}>
            Home
          </NavLink>

          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              aria-expanded={softwareOpen}
              aria-haspopup="true"
              onClick={() => setSoftwareOpen((v) => !v)}
              className={cn(
                "flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                softwareActive ? "text-primary" : "text-foreground/80 hover:text-primary",
              )}
            >
              Software Solutions
              <FontAwesomeIcon
                icon={faChevronDown}
                className={cn("h-2.5 w-2.5 transition-transform", softwareOpen && "rotate-180")}
              />
            </button>
            {softwareOpen && (
              <div className="absolute left-1/2 top-full w-[380px] -translate-x-1/2 pt-3">
                <div className="rounded-lg border bg-white p-2 shadow-lg">
                  {products.map((p) => (
                    <Link
                      key={p.slug}
                      to={`/software/${p.slug}`}
                      className="flex gap-3 rounded-lg p-3 transition-colors hover:bg-muted"
                    >
                      <FontAwesomeIcon icon={p.icon} className="mt-1 h-4 w-4 shrink-0 text-primary" fixedWidth />
                      <span>
                        <span className="block text-sm font-semibold text-foreground">{p.name}</span>
                        <span className="line-clamp-2 text-xs text-muted-foreground">{p.summary}</span>
                      </span>
                    </Link>
                  ))}
                  <Link
                    to="/software"
                    className="mt-1 flex items-center justify-between rounded-lg border-t px-3 py-2.5 text-sm font-medium text-primary hover:bg-muted"
                  >
                    All software solutions
                    <FontAwesomeIcon icon={faArrowRight} className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            )}
          </div>

          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className={linkClass}>
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={company.phoneHref}
            onClick={() => track("call_click", { location: "navbar" })}
            className="flex items-center gap-2 text-sm font-medium text-foreground/80 hover:text-primary"
          >
            <FontAwesomeIcon icon={faPhone} className="h-3.5 w-3.5 text-primary" />
            {company.phone}
          </a>
          <Link
            to={enquiryHref("software-other")}
            onClick={() => track("demo_cta_click", { location: "navbar" })}
            className="inline-flex h-10 items-center rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary/90"
          >
            Book a Demo
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-lg text-foreground hover:bg-muted lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          <FontAwesomeIcon icon={open ? faXmark : faBars} className="h-5 w-5" />
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t bg-white lg:hidden">
          <div className="container space-y-1 py-4">
            <NavLink to="/" end className={({ isActive }) => cn(linkClass({ isActive }), "block py-3")}>
              Home
            </NavLink>
            <NavLink to="/software" end className={({ isActive }) => cn(linkClass({ isActive }), "block py-3")}>
              Software Solutions
            </NavLink>
            {products.map((p) => (
              <NavLink
                key={p.slug}
                to={`/software/${p.slug}`}
                className={({ isActive }) => cn(linkClass({ isActive }), "flex items-center gap-3 py-2.5 pl-6")}
              >
                <FontAwesomeIcon icon={p.icon} className="h-3.5 w-3.5 text-primary" />
                {p.name}
              </NavLink>
            ))}
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} className={({ isActive }) => cn(linkClass({ isActive }), "block py-3")}>
                {l.label}
              </NavLink>
            ))}
            <div className="grid gap-3 pt-4 sm:grid-cols-2">
              <Link
                to={enquiryHref("software-other")}
                className="inline-flex h-11 items-center justify-center rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground"
              >
                Book a Software Demo
              </Link>
              <a
                href={company.phoneHref}
                onClick={() => track("call_click", { location: "mobile_menu" })}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border px-4 text-sm font-semibold"
              >
                <FontAwesomeIcon icon={faPhone} className="h-3.5 w-3.5" />
                Call {company.phone}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
