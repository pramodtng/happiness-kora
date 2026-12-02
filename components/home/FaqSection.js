import { Reveal } from "@/components/ui/ScrollMotion";
import { getFaqs } from "@/lib/faqs";

export async function FaqSection() {
  const faqs = await getFaqs();
  if (!faqs.length) return null;

  return (
    <section className="section site-container" id="faq" aria-labelledby="faq-title">
      <Reveal as="h2" onScreen id="faq-title" className="mb-5 text-4xl sm:text-5xl">Frequently asked questions</Reveal>
      <Reveal onScreen className="faq-accordion divide-y divide-line border-y border-line">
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
