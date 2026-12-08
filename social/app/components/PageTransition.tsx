"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, useRef, useCallback } from "react";

/**
 * Programmatic helper to navigate with a smooth blank screen fade
 */
export function navigateWithTransition(href: string) {
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent("souhardya-nav-start", { detail: { href } })
    );
  }
}

/**
 * Global Page Transition component
 * Provides a soft blank screen during page navigation for smooth cinematic transitions
 */
export default function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const [isFading, setIsFading] = useState(false);
  const isNavigatingRef = useRef(false);
  const targetHashRef = useRef<string | null>(null);

  // Configure browser scroll restoration to prevent competing native scroll jumps
  useEffect(() => {
    if (typeof window !== "undefined" && "scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);

  // When pathname changes (new route has mounted), anchor scroll position behind
  // the opaque black screen and ensure the layout is fully settled before dissolving overlay.
  useEffect(() => {
    if (!isNavigatingRef.current) {
      return;
    }

    // Instantly anchor the scroll position to the intended target behind the opaque black screen
    if (targetHashRef.current) {
      const el = document.getElementById(targetHashRef.current);
      if (el) {
        el.scrollIntoView({ behavior: "instant" });
      }
      targetHashRef.current = null;
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    }

    // Allow two animation frames for the browser to complete layout & paint behind the black screen,
    // plus the designed settle interval so the destination page is completely stable upon reveal.
    const rafId = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        // Double-check scroll position is still firmly at target
        if (!targetHashRef.current) {
          window.scrollTo({ top: 0, left: 0, behavior: "instant" });
        }

        const revealTimer = setTimeout(() => {
          // Softly dissolve the cinematic black screen (preserving existing duration & feel)
          setIsFading(false);

          // Once the 250ms fade-out transition has completely finished:
          const cleanupTimer = setTimeout(() => {
            document.documentElement.classList.remove("is-navigating");
            isNavigatingRef.current = false;
          }, 260);

          return () => clearTimeout(cleanupTimer);
        }, 80);

        return () => clearTimeout(revealTimer);
      });
    });

    return () => cancelAnimationFrame(rafId);
  }, [pathname]);

  const triggerNavigation = useCallback(
    (href: string) => {
      if (isNavigatingRef.current) return;
      isNavigatingRef.current = true;

      // Extract optional anchor target from href
      const hashIndex = href.indexOf("#");
      targetHashRef.current = hashIndex !== -1 ? href.substring(hashIndex + 1) : null;

      // Strictly disable smooth-scrolling animations during route transitions
      document.documentElement.classList.add("is-navigating");

      // Begin cinematic black-screen fade-in (250ms duration)
      setIsFading(true);

      // Once the black overlay is fully opaque, perform instant scroll anchoring and push route
      const transitionTimer = setTimeout(() => {
        // Reset scroll position instantly while completely hidden under opaque black
        if (!targetHashRef.current) {
          window.scrollTo({ top: 0, left: 0, behavior: "instant" });
          document.documentElement.scrollTop = 0;
          document.body.scrollTop = 0;
        }

        // Navigate without Next.js delayed scroll animation
        router.push(href, { scroll: false });
      }, 240);

      // Fallback safety timeout in case navigation is interrupted
      const safetyTimer = setTimeout(() => {
        if (isNavigatingRef.current) {
          document.documentElement.classList.remove("is-navigating");
          isNavigatingRef.current = false;
          setIsFading(false);
        }
      }, 3500);

      return () => {
        clearTimeout(transitionTimer);
        clearTimeout(safetyTimer);
      };
    },
    [router]
  );

  // Listen for programmatic navigation requests
  useEffect(() => {
    const handleNavEvent = (e: Event) => {
      const customEvent = e as CustomEvent<{ href: string }>;
      if (customEvent.detail?.href) {
        triggerNavigation(customEvent.detail.href);
      }
    };

    window.addEventListener("souhardya-nav-start", handleNavEvent);
    return () =>
      window.removeEventListener("souhardya-nav-start", handleNavEvent);
  }, [triggerNavigation]);

  // Intercept internal link clicks globally
  useEffect(() => {
    const handleGlobalClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement).closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href) return;

      // Ignore hash links, external URLs, mailto, tel, target="_blank", or modifier clicks
      if (
        href.startsWith("#") ||
        href.startsWith("http://") ||
        href.startsWith("https://") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:") ||
        anchor.target === "_blank" ||
        anchor.getAttribute("rel")?.includes("noopener") ||
        e.ctrlKey ||
        e.metaKey ||
        e.shiftKey ||
        e.altKey ||
        e.button !== 0
      ) {
        return;
      }

      // Check if it's an internal route navigation
      if (href.startsWith("/")) {
        const cleanHref = href.split("?")[0].split("#")[0];
        const currentPath = window.location.pathname;

        // If clicking a link to the current route, ignore
        if (cleanHref === currentPath) return;

        e.preventDefault();
        triggerNavigation(href);
      }
    };

    document.addEventListener("click", handleGlobalClick, { capture: true });
    return () => {
      document.removeEventListener("click", handleGlobalClick, {
        capture: true,
      });
    };
  }, [triggerNavigation]);

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[99999] bg-[#0b0c16] pointer-events-none transition-opacity duration-250 ease-in-out ${
        isFading ? "opacity-100 pointer-events-auto" : "opacity-0"
      }`}
    />
  );
}
