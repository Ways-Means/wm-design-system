import * as React from "react";
import { cn } from "../lib/cn";
import { useFieldControl } from "./field";
import { controlClasses } from "./input";

export type TextareaProps = React.ComponentProps<"textarea">;

/** Input over several lines, for an address or a note. It resizes up and down, not across. */
function Textarea({ className, id, "aria-describedby": describedBy, "aria-invalid": invalid, ...props }: TextareaProps) {
  const control = useFieldControl({ id, "aria-describedby": describedBy, "aria-invalid": invalid });
  return (
    <textarea
      data-slot="textarea"
      className={cn(controlClasses, "h-auto min-h-16 resize-y py-1.5", className)}
      {...control}
      {...props}
    />
  );
}

export { Textarea };
