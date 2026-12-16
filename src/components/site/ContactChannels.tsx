import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPhone, faEnvelope, faLocationDot, faClock } from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { company, whatsappLink } from "@/data/site";
import { track, type ConversionEvent } from "@/lib/analytics";

type Channel = {
  icon: typeof faPhone;
  label: string;
  value: React.ReactNode;
  href?: string;
  external?: boolean;
  event?: ConversionEvent;
};

const channels: Channel[] = [
  { icon: faPhone, label: "Call us", value: company.phone, href: company.phoneHref, event: "call_click" },
  { icon: faWhatsapp, label: "WhatsApp", value: "Chat with our team", href: whatsappLink(), external: true, event: "whatsapp_click" },
  { icon: faEnvelope, label: "Email", value: company.email, href: `mailto:${company.email}`, event: "email_click" },
  { icon: faLocationDot, label: "Based in", value: company.location },
  {
    icon: faClock,
    label: "Business hours",
    value: company.hours.map((h) => (
      <span key={h.days} className="block">
        {h.days}: {h.time}
      </span>
    )),
  },
];

const ContactChannels = ({ location = "contact" }: { location?: string }) => (
  <ul className="space-y-3">
    {channels.map((c) => {
      const inner = (
        <>
          <FontAwesomeIcon icon={c.icon} className="h-4 w-4 shrink-0 text-primary" fixedWidth />
          <span>
            <span className="block text-xs text-muted-foreground">{c.label}</span>
            <span className="mt-0.5 block text-sm font-medium text-navy">{c.value}</span>
          </span>
        </>
      );
      return (
        <li key={c.label}>
          {c.href ? (
            <a
              href={c.href}
              target={c.external ? "_blank" : undefined}
              rel={c.external ? "noopener noreferrer" : undefined}
              onClick={() => c.event && track(c.event, { location })}
              className="flex items-center gap-4 rounded-md border bg-white p-4 transition-colors hover:border-primary/40"
            >
              {inner}
            </a>
          ) : (
            <div className="flex items-center gap-4 rounded-md border bg-white p-4">{inner}</div>
          )}
        </li>
      );
    })}
  </ul>
);

export default ContactChannels;
