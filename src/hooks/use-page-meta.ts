import { useEffect } from "react";
import { company } from "@/data/site";

/** Sets the document title and meta description for the current page. */
export function usePageMeta(title: string, description?: string) {
  useEffect(() => {
    document.title = title ? `${title} | ${company.legalName}` : `${company.legalName} | ${company.tagline}`;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", description ?? company.description);
  }, [title, description]);
}
