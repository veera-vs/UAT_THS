import { useEffect } from "react";

// Lightweight SEO helper: sets document title and meta description
// without pulling in an extra dependency. Good enough for a static
// marketing site; swap for react-helmet-async later if pages become
// more dynamic.
export default function useSEO(title, description) {
  useEffect(() => {
    if (title) document.title = title;
    if (description) {
      let tag = document.querySelector('meta[name="description"]');
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute("name", "description");
        document.head.appendChild(tag);
      }
      tag.setAttribute("content", description);
    }
  }, [title, description]);
}
