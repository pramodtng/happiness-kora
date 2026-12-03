"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useLayoutEffect, useRef, useState } from "react";
import { Brand } from "./Brand";
import { navigation } from "@/data/travel";

function Navigation({ pathname, onNavigate }) {
  return (
    <nav aria-label="Main navigation">
      {navigation.map(([label, href]) => (
        <Link
          key={href}
          href={href}
          scroll={pathname === undefined}
          onNavigate={() => onNavigate(href)}
          aria-current={
            pathname === href
              ? "page"
              : pathname?.startsWith(`${href}/`)
                ? "location"
                : undefined
          }
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}

function ActiveNavigation({ onNavigate }) {
  const pathname = usePathname();
  const pendingPath = useRef(null);

  useLayoutEffect(() => {
    if (pendingPath.current === pathname) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
    pendingPath.current = null;
  }, [pathname]);

  function navigate(href) {
    onNavigate();
    if (href === pathname) {
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }
    pendingPath.current = href;
  }

  return <Navigation pathname={pathname} onNavigate={navigate} />;
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef(null);
  const closeMenu = () => setMenuOpen(false);

  function handleKeyDown(event) {
    if (event.key !== "Escape" || !menuOpen) return;
    closeMenu();
    menuButton.current?.focus();
  }

  return (
    <header
      className="site-header"
      id="top"
      onKeyDown={handleKeyDown}
      onBlur={(event) => {
        if (menuOpen && !event.currentTarget.contains(event.relatedTarget))
          closeMenu();
      }}
    >
      <div className="site-container header-row">
        <Brand onNavigate={closeMenu} />
        <button
          ref={menuButton}
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="header-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <svg
            aria-hidden="true"
            className="size-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path
              d={menuOpen ? "M6 6l12 12M18 6L6 18" : "M4 6h16M4 12h16M4 18h16"}
            />
          </svg>
        </button>
        <div
          id="header-navigation"
          className="header-navigation"
          data-open={menuOpen}
        >
          <Suspense fallback={<Navigation onNavigate={closeMenu} />}>
            <ActiveNavigation onNavigate={closeMenu} />
          </Suspense>
          <Link
            className="button header-kora mt-3 w-full min-[540px]:hidden"
            href="/plan-your-kora"
            onNavigate={closeMenu}
          >
            Plan Your Kora <span className="header-kora-arrow" aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="header-actions">
          <Link
            className="button header-kora"
            href="/plan-your-kora"
            onNavigate={closeMenu}
          >
            Plan Your Kora <span className="header-kora-arrow" aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
