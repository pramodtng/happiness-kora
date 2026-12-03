import { Reveal } from "@/components/ui/ScrollMotion";
import { getFaqs } from "@/lib/faqs";

export async function FaqSection() {
  const faqs = await getFaqs();
  if (!faqs.length) return null;

  return (
    <section className="section site-container" id="faq" aria-labelledby="faq-title">
      <Reveal as="h2" id="faq-title" className="section-heading mb-7 sm:mb-9">Frequently asked questions</Reveal>
      <Reveal className="faq-accordion divide-y divide-line/70 border-y border-line/70">
        {faqs.map(({ id, question, answer }) => (
          <details key={id}>
            <summary>
              {question}
              <span className="guide-tip-indicator" aria-hidden="true">+</span>
            </summary>
            <p className="whitespace-pre-line">{answer}</p>
          </details>
        ))}
      </Reveal>
    </section>
  );
}
