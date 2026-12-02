import { useEffect } from "react";
import { site } from "@/config/site";

const DEFAULT_TITLE = `${site.name} · Software Engineer (Backend & AI)`;

/** Sets the browser tab title for the current page. */
export const useDocumentTitle = (title?: string) => {
  useEffect(() => {
    document.title = title ? `${title} · ${site.name}` : DEFAULT_TITLE;
  }, [title]);
};
