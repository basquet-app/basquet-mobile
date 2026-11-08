import { extendTailwindMerge } from "tailwind-merge";

// Teaches tailwind-merge the custom type scale so text-title and text-ink don't cancel each other.
const merge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [{ text: ["amount", "display-xl", "display", "status", "logo-md", "page", "heading", "title", "section", "lead", "body", "control", "small", "caption", "tiny", "micro", "input"] }],
    },
  },
});

export function cn(...parts: (string | false | null | undefined)[]) {
  return merge(parts.filter(Boolean).join(" "));
}
