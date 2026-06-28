import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { JsonLd, faqSchema } from "@/components/seo/json-ld";
import type { Faq } from "@/lib/content";

export function FaqSection({
  faqs,
  eyebrow = "FAQ",
  title = "Questions, answered",
  description = "Everything you need to know before you travel. Still unsure? Our team is one message away.",
  includeSchema = true,
}: {
  faqs: Faq[];
  eyebrow?: string;
  title?: string;
  description?: string;
  includeSchema?: boolean;
}) {
  return (
    <section className="container-page py-16 sm:py-24">
      {includeSchema && <JsonLd data={faqSchema(faqs.map((f) => ({ q: f.q, a: f.a })))} />}
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <SectionHeading
          align="left"
          eyebrow={eyebrow}
          title={title}
          description={description}
          className="lg:sticky lg:top-28 lg:self-start"
        />
        <Reveal>
          <Accordion multiple={false} className="w-full">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="border-b border-border/70"
              >
                <AccordionTrigger className="cursor-pointer text-left font-heading text-lg font-semibold text-emerald-950 hover:no-underline">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-base leading-relaxed text-muted-foreground">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
