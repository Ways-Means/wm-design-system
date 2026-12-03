// The cost categories' colours, shared by Badge and NativeSelect, so a type
// shown as a badge and a type chosen in a table can't drift. Written out in
// full so Tailwind sees every class. The keys are the tokens' cost categories
// (color.category.*); a test keeps them in step.
export const categoryColours = {
  invoice: { bg: "bg-category-invoice-bg", fg: "text-category-invoice-fg" },
  timecard: { bg: "bg-category-timecard-bg", fg: "text-category-timecard-fg" },
  expense: { bg: "bg-category-expense-bg", fg: "text-category-expense-fg" },
  check: { bg: "bg-category-check-bg", fg: "text-category-check-fg" },
  "petty-cash": { bg: "bg-category-petty-cash-bg", fg: "text-category-petty-cash-fg" },
  "credit-card": { bg: "bg-category-credit-card-bg", fg: "text-category-credit-card-fg" },
  eft: { bg: "bg-category-eft-bg", fg: "text-category-eft-fg" },
  projection: { bg: "bg-category-projection-bg", fg: "text-category-projection-fg" },
  internal: { bg: "bg-category-internal-bg", fg: "text-category-internal-fg" },
} as const;

export type Category = keyof typeof categoryColours;

export const categories = Object.keys(categoryColours) as Category[];

/** A category's background and text classes together. */
export const categoryClass = (category: Category) =>
  `${categoryColours[category].bg} ${categoryColours[category].fg}`;
