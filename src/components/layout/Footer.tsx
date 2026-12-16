import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPhone, faEnvelope, faLocationDot, faUserShield } from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp, faFacebookF, faXTwitter, faLinkedinIn, faInstagram } from "@fortawesome/free-brands-svg-icons";
import { company, products, itServices, whatsappLink } from "@/data/site";
import { track } from "@/lib/analytics";
import Logo from "./Logo";

const socials = [
  { href: company.socials.facebook, icon: faFacebookF, label: "Facebook" },
  { href: company.socials.x, icon: faXTwitter, label: "X (Twitter)" },
  { href: company.socials.linkedin, icon: faLinkedinIn, label: "LinkedIn" },
  { href: company.socials.instagram, icon: faInstagram, label: "Instagram" },
];

const FooterHeading = ({ children }: { children: React.ReactNode }) => (
  <h3 className="mb-4 font-display text-sm font-semibold text-white">{children}</h3>
);

const linkCls = "text-sm text-white/65 transition-colors hover:text-white";

const Footer = () => (
  <footer className="bg-navy text-navy-foreground">
    <div className="container grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <Logo inverted />
        <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/65">{company.description}</p>
        <div className="mt-6 flex gap-2">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="flex h-9 w-9 items-center justify-center rounded-md border border-white/15 text-white/70 transition-colors hover:border-white/40 hover:text-white"
            >
              <FontAwesomeIcon icon={s.icon} className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>

      <div className="lg:col-span-2">
        <FooterHeading>Software</FooterHeading>
        <ul className="space-y-2.5">
          {products.map((p) => (
            <li key={p.slug}>
              <Link to={`/software/${p.slug}`} className={linkCls}>
                {p.name}
              </Link>
            </li>
          ))}
          <li>
            <Link to="/software" className={linkCls}>
              All software
            </Link>
          </li>
        </ul>
      </div>

      <div className="lg:col-span-2">
        <FooterHeading>IT Services</FooterHeading>
        <ul className="space-y-2.5">
          {itServices.map((s) => (
            <li key={s.id}>
              <Link to={`/it-services#${s.id}`} className={linkCls}>
                {s.name}
              </Link>
            </li>
          ))}
          <li>
            <Link to="/projects" className={linkCls}>
              Projects
            </Link>
          </li>
        </ul>
      </div>

      <div className="lg:col-span-4">
        <FooterHeading>Contact</FooterHeading>
        <ul className="space-y-3 text-sm text-white/65">
          <li>
            <a href={company.phoneHref} onClick={() => track("call_click", { location: "footer" })} className="flex items-center gap-3 hover:text-white">
              <FontAwesomeIcon icon={faPhone} className="h-3.5 w-3.5 text-accent" fixedWidth />
              {company.phone}
            </a>
          </li>
          <li>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("whatsapp_click", { location: "footer" })}
              className="flex items-center gap-3 hover:text-white"
            >
              <FontAwesomeIcon icon={faWhatsapp} className="h-4 w-4 text-accent" fixedWidth />
              Chat on WhatsApp
            </a>
          </li>
          <li>
            <a href={`mailto:${company.email}`} onClick={() => track("email_click", { location: "footer" })} className="flex items-center gap-3 hover:text-white">
              <FontAwesomeIcon icon={faEnvelope} className="h-3.5 w-3.5 text-accent" fixedWidth />
              {company.email}
            </a>
          </li>
          <li className="flex items-center gap-3">
            <FontAwesomeIcon icon={faLocationDot} className="h-3.5 w-3.5 text-accent" fixedWidth />
            {company.location}
          </li>
          <li>
            <a href={`mailto:${company.privacyEmail}?subject=Data%20protection%20request`} className="flex items-center gap-3 hover:text-white">
              <FontAwesomeIcon icon={faUserShield} className="h-3.5 w-3.5 text-accent" fixedWidth />
              Data-protection enquiries
            </a>
          </li>
        </ul>
      </div>
    </div>

    <div className="border-t border-white/10">
      <div className="container flex flex-col items-center justify-between gap-3 py-6 text-xs text-white/50 sm:flex-row">
        <p>
          &copy; {new Date().getFullYear()} {company.legalName}. All rights reserved.
        </p>
        <div className="flex gap-6">
          <Link to="/privacy-policy" className="hover:text-white">
            Privacy Policy
          </Link>
          <Link to="/terms-of-service" className="hover:text-white">
            Terms of Service
          </Link>
          <Link to="/contact" className="hover:text-white">
            Contact
          </Link>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
