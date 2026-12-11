import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// tailwind-merge has to know the token names, or it reads `text-body` as a
// colour and drops `text-muted-foreground` beside it. `text-body` sets a line
// height too, so it is a font size as tailwind-merge knows them. The other
// sizes set the size alone: they replace each other and `text-body`, but keep a
// `leading-*` beside them.
const SIZES = ["caption", "small", "subtitle", "title", "heading", "page-title", "display"];
const merge = extendTailwindMerge<"text-size">({
  extend: {
    classGroups: { "text-size": [{ text: SIZES }] },
    conflictingClassGroups: { "text-size": ["font-size"], "font-size": ["text-size"] },
    theme: {
      text: ["body"],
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
