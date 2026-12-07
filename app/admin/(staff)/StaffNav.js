"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FiCompass,
  FiExternalLink,
  FiGrid,
  FiHelpCircle,
  FiImage,
  FiInbox,
  FiMapPin,
  FiUsers,
} from "react-icons/fi";

const links = [
  ["/admin", "Dashboard", FiGrid],
  ["/admin/slides", "Landing slider", FiImage],
  ["/admin/faqs", "FAQs", FiHelpCircle],
  ["/admin/destinations", "Destinations", FiMapPin],
  ["/admin/itineraries", "Itineraries", FiCompass],
  ["/admin/enquiries", "Travel enquiries", FiInbox],
];

export function StaffNav({ showUserSettings }) {
  const pathname = usePathname();
  const visibleLinks = [...links];
  if (showUserSettings) visibleLinks.push(["/admin/users", "User settings", FiUsers]);
  visibleLinks.push(["/", "View website", FiExternalLink]);

  return (
    <nav
      aria-label="Staff navigation"
      className="mt-4 flex flex-wrap gap-2 text-sm font-semibold lg:mt-8 lg:flex-col"
    >
      {visibleLinks.map(([href, label, Icon]) => {
        const isPage = pathname === href;
        const isSection =
          href.startsWith("/admin/") && pathname.startsWith(`${href}/`);
        return (
          <Link
            key={href}
            href={href}
            aria-current={isPage ? "page" : isSection ? "location" : undefined}
            target={href === "/" ? "_blank" : undefined}
            rel={href === "/" ? "noopener noreferrer" : undefined}
            aria-label={
              href === "/" ? "View website (opens in a new tab)" : undefined
            }
            data-active={isPage || isSection}
            className="inline-flex items-center gap-2.5 rounded-lg px-3 py-3 text-muted hover:bg-paper hover:text-ink data-[active=true]:bg-maroon/10 data-[active=true]:text-maroon"
          >
            <Icon aria-hidden="true" size={17} className="shrink-0" />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
