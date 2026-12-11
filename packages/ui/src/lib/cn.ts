import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// tailwind-merge has to know the token names, or it reads `text-body` as a
// colour and drops `text-muted-foreground` beside it.
const merge = extendTailwindMerge({
  extend: {
    theme: {
      text: ["caption", "small", "body", "subtitle", "title", "heading", "page-title", "display"],
      tracking: ["heading", "label", "caps"],
      radius: ["control", "panel"],
      shadow: ["panel", "raised", "popover", "dialog"],
      spacing: ["control-xs", "control-sm", "control-md"],
      ease: ["standard"],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return merge(clsx(inputs));
}
