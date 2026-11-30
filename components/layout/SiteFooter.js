import Link from "next/link";
import { Brand } from "./Brand";

const photoCredits = [
  ["Jhomolhari", "Jhomolhari.jpg", "L Shyamal", "BY-SA 3.0"],
  ["Paro Taktsang", "Paro_Taktsang,_Bhutan_(edited).jpg", "Nina R and UnpetitproleX", "BY 2.0"],
  ["Punakha Dzong", "Punakha_Dzong.jpg", "Steve Evans", "BY 2.0"],
  ["Phobjikha Valley", "Phobjikha_valley.jpg", "Kheng Singye Dorji (KSD)", "BY-SA 4.0"],
  ["National Memorial Chorten", "National_Memorial_Chorten,_Thimphu_01.jpg", "Bernard Gagnon", "BY-SA 4.0"],
  ["Druk Path", "Chorten_and_prayer_flags_(Druk_Path_Trek,_Bhutan).jpg", "Jean-Marie Hullot", "BY-SA 2.0"],
  ["Jambay Lhakhang", "Jambay_lakhang_Bhutan.jpg", "Prof Ranga Sai", "BY-SA 4.0"],
];

export function SiteFooter() {
  return (
    <footer className="site-footer border-t-4 border-gold bg-ink text-white">
      <div className="site-container py-14 lg:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Brand footer />
            <p className="mt-5">Cultural pilgrimages, sacred monastery koras, and Himalayan treks from Thimphu, Bhutan.</p>
          </div>
          <div>
            <h2>Sacred Journeys</h2>
            <ul>
              <li><Link href="/destinations">Bhutan’s Sacred Valleys</Link></li>
              <li><Link href="/tours">Curated Tours &amp; Treks</Link></li>
              <li><Link href="/spirit-of-kora">Spirit of Kora</Link></li>
            </ul>
          </div>
          <div>
            <h2>Traveler Resources</h2>
            <ul>
              <li><Link href="/trip-estimator">Bhutan SDF &amp; Trip Calculator</Link></li>
              <li><a href="https://bhutan.travel/visa">Visa &amp; Entry Requirements</a></li>
              <li><Link href="/travel-guide">Bhutan Travel Guide</Link></li>
            </ul>
          </div>
          <div>
            <h2>Himalayan Dispatch</h2>
            <p>Seasonal festival dates and pilgrimage updates. Email subscriptions are coming soon.</p>
            <fieldset className="mt-4 grid gap-2" disabled>
              <input type="email" aria-label="Email address" placeholder="Enter your email" />
              <button className="button button-gold" type="button">Subscribe to Dispatch</button>
            </fieldset>
          </div>
        </div>
        <div className="footer-bottom mt-10 flex flex-wrap justify-between gap-4 border-t border-white/15 pt-6 text-sm">
          <p>© 2026 Happiness Kora. Thimphu, Bhutan.</p>
          <details>
            <summary>Photo credits</summary>
            <p className="my-2">Photos resized and converted to WebP.</p>
            <ul>
              {photoCredits.map(([label, file, author, license]) => (
                <li key={file}>
                  <a href={`https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file)}`}>{label}</a> by {author} ·{" "}
                  <a href={`https://creativecommons.org/licenses/${license.toLowerCase().replace(" ", "/")}/`}>CC {license}</a>
                </li>
              ))}
            </ul>
          </details>
          <p>Tashi Delek • May All Beings Be Happy</p>
        </div>
      </div>
    </footer>
  );
}
