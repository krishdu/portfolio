import { useCallback, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

type SectionState = { section?: string } | null;

const scrollToId = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

/**
 * HashRouter already owns the URL hash, so in-page anchors (#experience) can't be used.
 * Navigate to the home route carrying the target section in router state instead.
 */
export const useSectionNavigation = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return useCallback(
    (id: string) => {
      if (pathname === "/") scrollToId(id);
      else navigate("/", { state: { section: id } });
    },
    [navigate, pathname],
  );
};

/** On the home page: scroll to a section requested via router state (see above). */
export const useScrollToRequestedSection = () => {
  const { state } = useLocation();
  const section = (state as SectionState)?.section;

  useEffect(() => {
    if (!section) return;
    // Wait one frame so the section has been laid out.
    const raf = requestAnimationFrame(() => scrollToId(section));
    return () => cancelAnimationFrame(raf);
  }, [section]);
};
