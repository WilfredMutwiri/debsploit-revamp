import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import type { Faq as FaqItem } from "@/data/site";

const Faq = ({ items }: { items: FaqItem[] }) => (
  <Accordion type="single" collapsible className="rounded-lg border bg-white px-6">
    {items.map((f, i) => (
      <AccordionItem key={f.q} value={`faq-${i}`} className={i === items.length - 1 ? "border-b-0" : ""}>
        <AccordionTrigger className="text-left font-display text-base font-semibold text-navy hover:no-underline">
          {f.q}
        </AccordionTrigger>
        <AccordionContent className="text-[15px] leading-relaxed text-muted-foreground">{f.a}</AccordionContent>
      </AccordionItem>
    ))}
  </Accordion>
);

export default Faq;
