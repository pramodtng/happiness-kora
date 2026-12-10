import Link from "next/link";
import { FiMail, FiPhone } from "react-icons/fi";
import { Brand } from "./Brand";

export function SiteFooter() {
  return (
    <footer className="site-footer border-t border-gold bg-ink text-white">
      <div className="site-container py-8 sm:py-10 lg:pt-12">
        <section className="footer-cta" aria-labelledby="footer-enquiry-title">
          <div>
            <h2 id="footer-enquiry-title">Ready to plan your trip?</h2>
            <p>
              Tell us where you’d like to go and what you want to experience in
              Bhutan.
            </p>
          </div>
          <Link
            className="button button-gold shrink-0 justify-self-start sm:justify-self-end"
            href="/plan-your-kora"
          >
            Start an enquiry <span aria-hidden="true">↗</span>
          </Link>
        </section>
        <div className="footer-grid">
          <div className="footer-brand">
            <Brand footer />
            <p className="mt-5">
              Cultural pilgrimages, sacred monastery koras, and Himalayan treks
              from Thimphu, Bhutan.
            </p>
          </div>
          <nav aria-labelledby="footer-journeys-title">
            <h2 id="footer-journeys-title">Sacred Journeys</h2>
            <ul>
              <li>
                <Link href="/destinations">Bhutan’s Sacred Valleys</Link>
              </li>
              <li>
                <Link href="/tours">Curated Tours &amp; Treks</Link>
              </li>
              <li>
                <Link href="/spirit-of-kora">Spirit of Kora</Link>
              </li>
            </ul>
          </nav>
          <nav aria-labelledby="footer-resources-title">
            <h2 id="footer-resources-title">Traveler Resources</h2>
            <ul>
              <li>
                <a
                  href="https://bhutan.travel/visa"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visa &amp; Entry Requirements
                </a>
              </li>
              <li>
                <Link href="/travel-guide">Bhutan Travel Guide</Link>
              </li>
            </ul>
          </nav>
          <section aria-labelledby="footer-contact-title">
            <h2 id="footer-contact-title">Contact Us</h2>
            <address className="mt-3 grid gap-3 text-sm not-italic">
              <div className="flex items-start gap-2.5">
                <FiMail
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-amber-light"
                />
                <div className="grid min-w-0 gap-0.5">
                  <span className="font-semibold">Email</span>
                  <a className="w-fit wrap-anywhere text-white/75 underline underline-offset-4" href="mailto:happinesskora@gmail.com">
                    happinesskoratours@gmail.com
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <FiPhone
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-amber-light"
                />
                <div className="grid min-w-0 gap-0.5">
                  <span className="font-semibold">Phone</span>
                  <a className="w-fit text-white/75 underline underline-offset-4" href="tel:+97577555577">
                    +975 77555577
                  </a>
                  <a className="w-fit text-white/75 underline underline-offset-4" href="tel:+97577991122">
                    +975 77119922
                  </a>
                </div>
              </div>
            </address>
          </section>
        </div>
        <div className="mt-8 flex flex-wrap justify-between gap-x-6 gap-y-3 border-t border-white/15 pt-5 text-sm sm:mt-10 lg:mt-12">
          <p>© 2026 Happiness Kora. Thimphu, Bhutan.</p>
          <p>Tashi Delek • May All Beings Be Happy</p>
        </div>
      </div>
    </footer>
  );
}
