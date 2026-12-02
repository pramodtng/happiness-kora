import Link from "next/link";
import { PageIntro } from "@/components/layout/PageIntro";
import { Reveal } from "@/components/ui/ScrollMotion";
import guide from "@/data/travel-guide.json";
import { guideHref } from "@/utils/travel-guide.mjs";

function GuideResource({ resource }) {
  const href = guideHref(resource.href);
  const link = <>{resource.linkLabel} <span aria-hidden="true">→</span></>;

  return (
    <article className="panel">
      <h3>{resource.title}</h3>
      <p>{resource.description}</p>
      {href && resource.linkLabel && (
        href.startsWith("/") ? <Link href={href}>{link}</Link> : <a href={href} target="_blank" rel="noopener noreferrer">{link}</a>
      )}
    </article>
  );
}

export function TravelGuide({ standalone = false }) {
  return (
    <>
      {standalone && (
        <PageIntro
          title={guide.title}
          label="Travel Guide"
          description={guide.intro}
          image="phobjikha"
          imageAlt="Clouds gathering above Bhutan’s Phobjikha Valley"
        >
          {guide.tips.length > 0 && (
            <a className="guide-jump" href="#planning-tips">
              Before you travel <span aria-hidden="true">↓</span>
            </a>
          )}
        </PageIntro>
      )}
      <section className={standalone ? "section guide-main" : "section patterned"} id="guide" aria-labelledby="guide-title">
        <div className="site-container">
          <Reveal className={standalone ? "section-intro" : "section-intro centered"}>
            {!standalone && <p className="eyebrow">Traveler Resources</p>}
            <h2 id="guide-title">{standalone ? "Plan the essentials" : guide.title}</h2>
          </Reveal>
          {guide.resources.length > 0 && (
            <Reveal className="guide-grid">
              {guide.resources.map((resource) => <GuideResource key={resource.title} resource={resource} />)}
            </Reveal>
          )}
          {standalone && guide.tips.length > 0 && (
            <div className="guide-tips" aria-labelledby="planning-tips">
              <h2 id="planning-tips" tabIndex={-1}>Before you travel</h2>
              {guide.tips.map(({ title, description }) => (
                <details key={title}>
                  <summary>
                    {title}
                    <span className="guide-tip-indicator" aria-hidden="true">+</span>
                  </summary>
                  <p>{description}</p>
                </details>
              ))}
            </div>
          )}
          {!standalone && (
            <div className="mt-8 text-center">
              <Link className="button button-dark" href="/travel-guide">View the full travel guide <span aria-hidden="true">→</span></Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
