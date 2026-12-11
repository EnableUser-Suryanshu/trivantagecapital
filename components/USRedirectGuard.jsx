"use client";
import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useResidency } from "@/hooks/useResidency";

const ALLOWED_FOR_US = ["/", "/about/our-team", "/about/our-advisors", "/login"];

function isAllowedForUS(pathname) {
  if (ALLOWED_FOR_US.includes(pathname)) return true;
  if (pathname.startsWith("/about/") && pathname !== "/about") return true;
  return false;
}

export default function USRedirectGuard({ children }) {
  const { isUS, isLoaded } = useResidency();
  const pathname = usePathname();
  const router = useRouter();
  const allowed = isAllowedForUS(pathname);

  useEffect(() => {
    if (isLoaded && isUS && !allowed) {
      router.replace("/");
    }
  }, [isUS, isLoaded, allowed]);

  if (allowed) return children;
  if (isLoaded && isUS) return null;

  // Rendered on the server so crawlers get the full page. US visitors are
  // hidden from it before paint by the data-us-hidden rule in globals.css.
  return (
    <div data-us-hidden="" className="contents">
      {children}
    </div>
  );
}
