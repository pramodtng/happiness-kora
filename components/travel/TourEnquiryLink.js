"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export function TourEnquiryLink({ tourId }) {
  const mainLink = useRef(null);
  const [pastLink, setPastLink] = useState(false);
  const href = `/plan-your-kora?tour=${encodeURIComponent(tourId)}`;

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setPastLink(entry.boundingClientRect.bottom <= (entry.rootBounds?.top ?? 0));
    }, { rootMargin: "-80px 0px 0px" });
    observer.observe(mainLink.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Link ref={mainLink} className="button mt-5 w-full" href={href}>Enquire about this tour <span aria-hidden="true">→</span></Link>
      {pastLink && (
        <div className="tour-enquiry-bar fixed inset-x-0 bottom-0 z-20 border-t border-line bg-surface px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-lg lg:hidden">
          <Link className="button mx-auto flex w-full max-w-md" href={href}>Enquire about this tour <span aria-hidden="true">→</span></Link>
        </div>
      )}
    </>
  );
}
