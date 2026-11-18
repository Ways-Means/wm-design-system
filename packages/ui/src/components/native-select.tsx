import * as React from "react";
import { ChevronDownIcon } from "lucide-react";
import { cn } from "../lib/cn";
import { useFieldControl } from "./field";
import { controlClasses } from "./input";

export type NativeSelectProps = React.ComponentProps<"select">;

/** The browser's own select, styled like Input. Right for dense views and long lists of plain options. */
function NativeSelect({ className, id, "aria-describedby": describedBy, "aria-invalid": invalid, ...props }: NativeSelectProps) {
  const control = useFieldControl({ id, "aria-describedby": describedBy, "aria-invalid": invalid });
  return (
    <div data-slot="native-select-wrapper" className={cn("relative w-fit has-[select:disabled]:opacity-50", className)}>
      <select data-slot="native-select" className={cn(controlClasses, "appearance-none pr-7")} {...control} {...props} />
      <ChevronDownIcon
        aria-hidden="true"
        data-slot="native-select-icon"
        className="pointer-events-none absolute top-1/2 right-2 size-3.5 -translate-y-1/2 text-muted-foreground"
      />
    </div>
  );
}

export type NativeSelectOptionProps = React.ComponentProps<"option">;

function NativeSelectOption(props: NativeSelectOptionProps) {
  return <option data-slot="native-select-option" {...props} />;
}

export type NativeSelectOptGroupProps = React.ComponentProps<"optgroup">;

function NativeSelectOptGroup(props: NativeSelectOptGroupProps) {
  return <optgroup data-slot="native-select-optgroup" {...props} />;
}

export { NativeSelect, NativeSelectOption, NativeSelectOptGroup };
