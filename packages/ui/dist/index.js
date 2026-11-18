// src/lib/cn.ts
import { clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";
var merge = extendTailwindMerge({
  extend: {
    theme: {
      text: ["body"],
      radius: ["control", "panel"],
      shadow: ["panel", "raised", "popover", "dialog"],
      spacing: ["control-xs", "control-sm", "control-md"],
      ease: ["standard"]
    }
  }
});
function cn(...inputs) {
  return merge(clsx(inputs));
}

// src/components/badge.tsx
import { cva } from "class-variance-authority";
import { Slot } from "radix-ui";
import { jsx } from "react/jsx-runtime";
var badgeVariants = cva(
  "inline-flex h-5 w-fit shrink-0 items-center gap-1 rounded-sm px-2 text-[length:var(--wm-size-text-xs)] font-medium whitespace-nowrap [&>svg]:pointer-events-none [&>svg]:size-3",
  {
    variants: {
      tone: {
        neutral: "bg-secondary text-secondary-foreground",
        accent: "bg-accent text-accent-foreground",
        warn: "bg-warn-wash text-warn",
        good: "bg-good/15 text-good",
        destructive: "bg-destructive-wash text-destructive"
      }
    },
    defaultVariants: { tone: "neutral" }
  }
);
var categoryClasses = {
  invoice: "bg-category-invoice-bg text-category-invoice-fg",
  timecard: "bg-category-timecard-bg text-category-timecard-fg",
  expense: "bg-category-expense-bg text-category-expense-fg",
  check: "bg-category-check-bg text-category-check-fg",
  "petty-cash": "bg-category-petty-cash-bg text-category-petty-cash-fg",
  "credit-card": "bg-category-credit-card-bg text-category-credit-card-fg",
  eft: "bg-category-eft-bg text-category-eft-fg",
  projection: "bg-category-projection-bg text-category-projection-fg",
  internal: "bg-category-internal-bg text-category-internal-fg"
};
function Badge({ className, tone, category, asChild = false, ...props }) {
  const Comp = asChild ? Slot.Root : "span";
  return /* @__PURE__ */ jsx(
    Comp,
    {
      "data-slot": "badge",
      "data-tone": category ? void 0 : tone ?? "neutral",
      "data-category": category,
      className: cn(badgeVariants({ tone: category ? null : tone }), category && categoryClasses[category], className),
      ...props
    }
  );
}
var badgeCategories = Object.keys(categoryClasses);

// src/components/button.tsx
import { cva as cva2 } from "class-variance-authority";
import { Slot as Slot2 } from "radix-ui";
import { jsx as jsx2 } from "react/jsx-runtime";
var buttonVariants = cva2(
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-control border border-transparent text-body font-medium whitespace-nowrap transition-[background-color,filter] duration-(--wm-motion-duration-fast) ease-standard outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/50 active:not-disabled:brightness-95 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-secondary text-secondary-foreground hover:bg-secondary-hover",
        primary: "bg-primary text-primary-foreground hover:brightness-110",
        destructive: "bg-destructive-wash text-destructive hover:brightness-95",
        ghost: "bg-transparent text-foreground hover:bg-secondary",
        link: "h-auto bg-transparent px-0 font-normal text-accent-foreground underline-offset-4 hover:underline"
      },
      size: {
        md: "h-control-md px-3",
        sm: "h-control-sm px-2",
        xs: "h-control-xs px-1.5",
        icon: "size-control-md",
        "icon-sm": "size-control-sm"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "md"
    }
  }
);
function Button({ className, variant = "default", size = "md", asChild = false, ...props }) {
  const Comp = asChild ? Slot2.Root : "button";
  return /* @__PURE__ */ jsx2(
    Comp,
    {
      "data-slot": "button",
      "data-variant": variant,
      "data-size": size,
      className: cn(buttonVariants({ variant, size }), className),
      ...props
    }
  );
}

// src/components/checkbox.tsx
import { CheckIcon } from "lucide-react";
import { Checkbox as CheckboxPrimitive } from "radix-ui";

// src/components/field.tsx
import * as React from "react";

// src/components/label.tsx
import { Label as LabelPrimitive } from "radix-ui";
import { jsx as jsx3 } from "react/jsx-runtime";
function Label({ className, ...props }) {
  return /* @__PURE__ */ jsx3(
    LabelPrimitive.Root,
    {
      "data-slot": "label",
      className: cn(
        "flex items-center gap-2 text-body leading-none font-medium text-foreground select-none peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
        className
      ),
      ...props
    }
  );
}

// src/components/field.tsx
import { Fragment, jsx as jsx4, jsxs } from "react/jsx-runtime";
var FieldContext = React.createContext(null);
function useFieldControl(props) {
  const field = React.useContext(FieldContext);
  if (!field) return props;
  const describedBy = [props["aria-describedby"], field.describedBy].filter(Boolean).join(" ") || void 0;
  return {
    id: props.id ?? field.controlId,
    "aria-describedby": describedBy,
    "aria-invalid": props["aria-invalid"] ?? (field.invalid || void 0)
  };
}
function Field({ label, hint, error, orientation = "vertical", className, children, ...props }) {
  const id = React.useId();
  const hintId = hint ? `${id}-hint` : void 0;
  const errorId = error ? `${id}-error` : void 0;
  const value = React.useMemo(
    () => ({
      controlId: `${id}-control`,
      describedBy: [hintId, errorId].filter(Boolean).join(" ") || void 0,
      invalid: Boolean(error)
    }),
    [id, hintId, errorId, error]
  );
  const horizontal = orientation === "horizontal";
  return /* @__PURE__ */ jsx4(FieldContext.Provider, { value, children: /* @__PURE__ */ jsxs(
    "div",
    {
      "data-slot": "field",
      "data-orientation": orientation,
      "data-invalid": error ? true : void 0,
      className: cn("grid gap-1", horizontal && "grid-cols-[auto_1fr] items-center gap-x-2", className),
      ...props,
      children: [
        horizontal ? /* @__PURE__ */ jsxs(Fragment, { children: [
          children,
          /* @__PURE__ */ jsx4(Label, { htmlFor: value.controlId, children: label })
        ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsx4(Label, { htmlFor: value.controlId, children: label }),
          children
        ] }),
        hint && /* @__PURE__ */ jsx4("p", { id: hintId, "data-slot": "field-hint", className: cn("text-[length:var(--wm-size-text-xs)] text-muted-foreground", horizontal && "col-start-2"), children: hint }),
        error && /* @__PURE__ */ jsx4("p", { id: errorId, "data-slot": "field-error", className: cn("text-[length:var(--wm-size-text-xs)] text-destructive", horizontal && "col-start-2"), children: error })
      ]
    }
  ) });
}

// src/components/checkbox.tsx
import { jsx as jsx5 } from "react/jsx-runtime";
function Checkbox({ className, id, "aria-describedby": describedBy, "aria-invalid": invalid, ...props }) {
  const control = useFieldControl({ id, "aria-describedby": describedBy, "aria-invalid": invalid });
  return /* @__PURE__ */ jsx5(
    CheckboxPrimitive.Root,
    {
      "data-slot": "checkbox",
      className: cn(
        "peer relative flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-xs border border-border-strong bg-card transition-colors outline-none after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground",
        className
      ),
      ...control,
      ...props,
      children: /* @__PURE__ */ jsx5(CheckboxPrimitive.Indicator, { "data-slot": "checkbox-indicator", className: "grid place-content-center text-current [&>svg]:size-3.5", children: /* @__PURE__ */ jsx5(CheckIcon, { "aria-hidden": "true" }) })
    }
  );
}

// src/components/input.tsx
import { jsx as jsx6 } from "react/jsx-runtime";
var controlClasses = "h-control-md w-full min-w-0 rounded-control border border-border-strong bg-card px-2 text-body text-foreground transition-colors duration-(--wm-motion-duration-fast) outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20";
function Input({ className, type = "text", id, "aria-describedby": describedBy, "aria-invalid": invalid, ...props }) {
  const control = useFieldControl({ id, "aria-describedby": describedBy, "aria-invalid": invalid });
  return /* @__PURE__ */ jsx6("input", { type, "data-slot": "input", className: cn(controlClasses, className), ...control, ...props });
}

// src/components/kbd.tsx
import { jsx as jsx7 } from "react/jsx-runtime";
function Kbd({ className, ...props }) {
  return /* @__PURE__ */ jsx7(
    "kbd",
    {
      "data-slot": "kbd",
      className: cn(
        "pointer-events-none inline-flex h-5 w-fit min-w-5 items-center justify-center gap-1 rounded-xs bg-muted px-1 font-sans text-[length:var(--wm-size-text-xs)] font-medium text-muted-foreground select-none [&_svg:not([class*='size-'])]:size-3",
        className
      ),
      ...props
    }
  );
}
function KbdGroup({ className, ...props }) {
  return /* @__PURE__ */ jsx7("kbd", { "data-slot": "kbd-group", className: cn("inline-flex items-center gap-1", className), ...props });
}

// src/components/native-select.tsx
import { ChevronDownIcon } from "lucide-react";
import { jsx as jsx8, jsxs as jsxs2 } from "react/jsx-runtime";
function NativeSelect({ className, id, "aria-describedby": describedBy, "aria-invalid": invalid, ...props }) {
  const control = useFieldControl({ id, "aria-describedby": describedBy, "aria-invalid": invalid });
  return /* @__PURE__ */ jsxs2("div", { "data-slot": "native-select-wrapper", className: cn("relative w-fit has-[select:disabled]:opacity-50", className), children: [
    /* @__PURE__ */ jsx8("select", { "data-slot": "native-select", className: cn(controlClasses, "appearance-none pr-7"), ...control, ...props }),
    /* @__PURE__ */ jsx8(
      ChevronDownIcon,
      {
        "aria-hidden": "true",
        "data-slot": "native-select-icon",
        className: "pointer-events-none absolute top-1/2 right-2 size-3.5 -translate-y-1/2 text-muted-foreground"
      }
    )
  ] });
}
function NativeSelectOption(props) {
  return /* @__PURE__ */ jsx8("option", { "data-slot": "native-select-option", ...props });
}
function NativeSelectOptGroup(props) {
  return /* @__PURE__ */ jsx8("optgroup", { "data-slot": "native-select-optgroup", ...props });
}

// src/components/num.tsx
import { cva as cva3 } from "class-variance-authority";
import { jsx as jsx9 } from "react/jsx-runtime";
var numVariants = cva3("font-mono text-[length:var(--wm-size-text-sm)] tabular-nums text-right", {
  variants: {
    tone: {
      over: "text-destructive",
      under: "text-good"
    }
  }
});
function Num({ className, tone, ...props }) {
  return /* @__PURE__ */ jsx9("span", { "data-slot": "num", "data-tone": tone, className: cn(numVariants({ tone }), className), ...props });
}

// src/components/separator.tsx
import { Separator as SeparatorPrimitive } from "radix-ui";
import { jsx as jsx10 } from "react/jsx-runtime";
function Separator({ className, orientation = "horizontal", decorative = true, ...props }) {
  return /* @__PURE__ */ jsx10(
    SeparatorPrimitive.Root,
    {
      "data-slot": "separator",
      decorative,
      orientation,
      className: cn(
        "shrink-0 bg-border data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:w-px data-[orientation=vertical]:self-stretch",
        className
      ),
      ...props
    }
  );
}

// src/components/text.tsx
import { cva as cva4 } from "class-variance-authority";
import { Slot as Slot3 } from "radix-ui";
import { jsx as jsx11 } from "react/jsx-runtime";
var textVariants = cva4("", {
  variants: {
    variant: {
      body: "text-body text-foreground",
      /** Quiet, small, secondary: a note beside or under something. */
      hint: "text-[length:var(--wm-size-text-xs)] font-normal text-muted-foreground",
      label: "text-body font-medium text-foreground"
    }
  },
  defaultVariants: { variant: "body" }
});
function Text({ className, variant = "body", asChild = false, ...props }) {
  const Comp = asChild ? Slot3.Root : "span";
  return /* @__PURE__ */ jsx11(Comp, { "data-slot": "text", "data-variant": variant, className: cn(textVariants({ variant }), className), ...props });
}
export {
  Badge,
  Button,
  Checkbox,
  Field,
  Input,
  Kbd,
  KbdGroup,
  Label,
  NativeSelect,
  NativeSelectOptGroup,
  NativeSelectOption,
  Num,
  Separator,
  Text,
  badgeCategories,
  badgeVariants,
  buttonVariants,
  cn,
  numVariants,
  textVariants,
  useFieldControl
};
//# sourceMappingURL=index.js.map