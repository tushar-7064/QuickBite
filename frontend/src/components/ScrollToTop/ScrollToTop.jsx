import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * ScrollToTop Component
 * Ensures every page navigation starts from the top (0, 0).
 * Prevents the page from remaining scrolled halfway down when switching routes.
 */
const ScrollToTop = () => {
  const { pathname, search, hash } = useLocation();

  useEffect(() => {
    // Prevent browser from automatically restoring previous scroll position
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    // If navigating to a specific hash anchor (e.g. #section-id), smoothly scroll to that element
    if (hash) {
      const element = document.getElementById(hash.replace("#", ""));
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }

    // Temporarily disable CSS smooth scrolling so the jump to top is instant and doesn't get stuck halfway
    const root = document.documentElement;
    const originalScrollBehavior = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";

    window.scrollTo(0, 0);
    root.scrollTop = 0;
    document.body.scrollTop = 0;

    // Restore smooth scroll behavior for in-page user interactions
    const timer = setTimeout(() => {
      root.style.scrollBehavior = originalScrollBehavior || "";
    }, 50);

    return () => clearTimeout(timer);
  }, [pathname, search, hash]);

  return null;
};

export default ScrollToTop;
