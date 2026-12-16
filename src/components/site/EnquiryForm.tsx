import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPaperPlane, faCircleCheck, faSpinner, faPhone, faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { company, enquiryOptions } from "@/data/site";
import { track } from "@/lib/analytics";

/**
 * Submissions are POSTed as JSON to VITE_ENQUIRY_ENDPOINT (e.g. a Formspree / Web3Forms / own API
 * endpoint that forwards to the monitored company inbox). Without an endpoint the form falls back
 * to opening the visitor's email client addressed to the company inbox.
 * Record every enquiry in the lead tracker.
 */
const ENDPOINT = import.meta.env.VITE_ENQUIRY_ENDPOINT as string | undefined;

const contactMethods = [
  { value: "phone", label: "Phone call", icon: faPhone },
  { value: "whatsapp", label: "WhatsApp", icon: faWhatsapp },
  { value: "email", label: "Email", icon: faEnvelope },
] as const;

const schema = z
  .object({
    name: z.string().trim().min(2, "Please enter your name").max(100),
    organization: z.string().trim().max(120).optional(),
    phone: z
      .string()
      .trim()
      .max(20)
      .refine((v) => v === "" || /^\+?[\d\s-]{9,20}$/.test(v), "Enter a valid phone number"),
    email: z.string().trim().max(150).refine((v) => v === "" || z.string().email().safeParse(v).success, "Enter a valid email"),
    solution: z.string().min(1, "Please choose what you need"),
    town: z.string().trim().min(2, "Please enter your town").max(80),
    message: z.string().trim().min(10, "Please add a short description (at least 10 characters)").max(1000),
    contactMethod: z.enum(["phone", "whatsapp", "email"]),
    website: z.string().max(0).optional(), // honeypot
  })
  .refine((d) => d.phone !== "" || d.email !== "", {
    message: "Please give a phone number or email so we can reach you",
    path: ["phone"],
  });

type FormValues = z.infer<typeof schema>;

const Field = ({
  label,
  htmlFor,
  error,
  optional,
  children,
  className,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  optional?: boolean;
  children: React.ReactNode;
  className?: string;
}) => (
  <div className={className}>
    <label htmlFor={htmlFor} className="mb-1.5 flex items-baseline justify-between text-sm font-medium text-navy">
      {label}
      {optional && <span className="text-xs font-normal text-muted-foreground">Optional</span>}
    </label>
    {children}
    {error && (
      <p role="alert" className="mt-1.5 text-xs text-destructive">
        {error}
      </p>
    )}
  </div>
);

const inputCls = "h-11 rounded-lg bg-white";

const EnquiryForm = ({ compact = false }: { compact?: boolean }) => {
  const [params] = useSearchParams();
  const [sent, setSent] = useState(false);
  const interest = params.get("interest") ?? "";

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      organization: "",
      phone: "",
      email: "",
      solution: enquiryOptions.some((o) => o.value === interest) ? interest : "",
      town: "",
      message: "",
      contactMethod: "whatsapp",
      website: "",
    },
  });

  useEffect(() => {
    if (enquiryOptions.some((o) => o.value === interest)) setValue("solution", interest);
  }, [interest, setValue]);

  const method = watch("contactMethod");

  const onSubmit = async (values: FormValues) => {
    if (values.website) return; // bot
    const solutionLabel = enquiryOptions.find((o) => o.value === values.solution)?.label ?? values.solution;
    const payload = {
      name: values.name,
      organization: values.organization,
      phone: values.phone,
      email: values.email,
      solution: solutionLabel,
      town: values.town,
      message: values.message,
      preferred_contact: values.contactMethod,
      page: window.location.pathname,
      _subject: `New enquiry: ${solutionLabel} – ${values.name}`,
    };

    try {
      if (ENDPOINT) {
        const res = await fetch(ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error(`Request failed (${res.status})`);
      } else {
        const body = Object.entries(payload)
          .filter(([k, v]) => k !== "_subject" && v)
          .map(([k, v]) => `${k.replace("_", " ")}: ${v}`)
          .join("\n");
        window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(payload._subject)}&body=${encodeURIComponent(body)}`;
      }
      track("enquiry_submit", { solution: values.solution });
      setSent(true);
      reset();
    } catch {
      toast.error("We couldn't send your enquiry. Please call or WhatsApp us instead.");
    }
  };

  if (sent) {
    return (
      <div className="flex flex-col items-center rounded-lg border bg-white p-10 text-center">
        <FontAwesomeIcon icon={faCircleCheck} className="h-8 w-8 text-success" />
        <h3 className="mt-5 text-2xl text-navy">Thank you, we've received your enquiry</h3>
        <p className="mt-2 max-w-md text-muted-foreground">
          A member of our team will contact you within one business day using your preferred contact method.
        </p>
        <Button variant="outline" className="mt-6" onClick={() => setSent(false)}>
          Send another enquiry
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className={cn("rounded-lg border bg-white p-6 md:p-8", compact && "md:p-7")}
      aria-label="Enquiry form"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name" htmlFor="name" error={errors.name?.message}>
          <Input id="name" autoComplete="name" className={inputCls} {...register("name")} />
        </Field>
        <Field label="Organization" htmlFor="organization" optional error={errors.organization?.message}>
          <Input id="organization" autoComplete="organization" className={inputCls} {...register("organization")} />
        </Field>
        <Field label="Phone" htmlFor="phone" error={errors.phone?.message}>
          <Input id="phone" type="tel" autoComplete="tel" placeholder="07XX XXX XXX" className={inputCls} {...register("phone")} />
        </Field>
        <Field label="Email" htmlFor="email" optional error={errors.email?.message}>
          <Input id="email" type="email" autoComplete="email" className={inputCls} {...register("email")} />
        </Field>
        <Field label="Solution needed" htmlFor="solution" error={errors.solution?.message}>
          <select
            id="solution"
            className="flex h-11 w-full rounded-lg border border-input bg-white px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            {...register("solution")}
          >
            <option value="" disabled>
              Select an option
            </option>
            {enquiryOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Town" htmlFor="town" error={errors.town?.message}>
          <Input id="town" autoComplete="address-level2" placeholder="e.g. Nairobi" className={inputCls} {...register("town")} />
        </Field>
        <Field label="Short description" htmlFor="message" error={errors.message?.message} className="sm:col-span-2">
          <Textarea
            id="message"
            rows={compact ? 3 : 4}
            placeholder="Tell us briefly what you need, e.g. number of members, cameras or locations."
            className="rounded-lg bg-white"
            {...register("message")}
          />
        </Field>

        <fieldset className="sm:col-span-2">
          <legend className="mb-2 text-sm font-medium text-navy">Preferred contact method</legend>
          <div className="grid grid-cols-3 gap-2">
            {contactMethods.map((m) => (
              <label
                key={m.value}
                className={cn(
                  "flex cursor-pointer items-center justify-center gap-2 rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors",
                  method === m.value ? "border-primary bg-primary/5 text-primary" : "text-muted-foreground hover:border-primary/40",
                )}
              >
                <input type="radio" value={m.value} className="sr-only" {...register("contactMethod")} />
                <FontAwesomeIcon icon={m.icon} className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{m.label}</span>
                <span className="sm:hidden">{m.label.split(" ")[0]}</span>
              </label>
            ))}
          </div>
        </fieldset>

        {/* Honeypot: hidden from people, attractive to bots */}
        <input type="text" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden {...register("website")} />
      </div>

      <Button type="submit" size="lg" className="mt-6 w-full" disabled={isSubmitting}>
        <FontAwesomeIcon icon={isSubmitting ? faSpinner : faPaperPlane} spin={isSubmitting} />
        {isSubmitting ? "Sending..." : "Send enquiry"}
      </Button>
      <p className="mt-3 text-center text-xs text-muted-foreground">
        We only use your details to respond to this enquiry. See our{" "}
        <a href="/privacy-policy" className="underline hover:text-primary">
          Privacy Policy
        </a>
        .
      </p>
    </form>
  );
};

export default EnquiryForm;
