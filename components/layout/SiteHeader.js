"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Brand } from "./Brand";
import { navigation } from "@/data/travel";
import { useTravel } from "@/components/home/TravelProvider";
import { currencyRates } from "@/utils/travel.mjs";

export function SiteHeader() {
  const { currency, setCurrency } = useTravel();
  const pathname = usePathname();

  return (
    <header className="site-header" id="top">
      <div className="site-container header-row">
        <Brand />
        <nav aria-label="Main navigation">
          {navigation.map(([label, href]) => (
            <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <div className="currency-picker" role="group" aria-label="Display currency">
            {Object.keys(currencyRates).map((code) => (
              <button key={code} type="button" aria-pressed={currency === code} onClick={() => setCurrency(code)}>
                {code}
              </button>
            ))}
          </div>
          <Link className="button" href="/trip-estimator">Plan Your Kora <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
    </header>
  );
}
