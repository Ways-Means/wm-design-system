import * as React from "react";
import { CheckIcon, ChevronsUpDownIcon } from "lucide-react";
import { cn } from "../lib/cn";
import { Command, CommandEmpty, CommandInput, CommandItem, CommandList } from "./command";
import { useFieldControl } from "./field";
import { controlClasses } from "./input";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";

export type ComboboxOption<T> = {
  value: T;
  /** What is shown and searched. */
  label: string;
  /** More words that should find it, such as a code or an old name. */
  keywords?: string[];
  disabled?: boolean;
};

export type ComboboxProps<T> = {
  options: readonly ComboboxOption<T>[];
  /** The chosen value, or `null` for none. */
  value: T | null;
  onValueChange: (value: T) => void;
  /** Shown on the trigger when nothing is chosen: "Choose a vendor". */
  placeholder?: string;
  /** The search field's placeholder: "Find a vendor". */
  searchPlaceholder?: string;
  /** Shown when nothing matches. */
  emptyText?: React.ReactNode;
  /** How an option looks in the list. Defaults to its label. */
  renderOption?: (option: ComboboxOption<T>) => React.ReactNode;
  /** Whether two values are the same option. Defaults to `Object.is`. */
  isEqual?: (a: T, b: T) => boolean;
  disabled?: boolean;
  /** A 1px `border` edge on the list, as on PopoverContent. */
  bordered?: boolean;
  id?: string;
  className?: string;
  "aria-label"?: string;
  "aria-describedby"?: string;
  "aria-invalid"?: React.AriaAttributes["aria-invalid"];
};

// Each item's cmdk value is its label and its index (labels can repeat), so
// search only the label and keywords, not the index.
const matches = (value: string, search: string, keywords?: string[]) => {
  const words = [value.split("\u0000")[0], ...(keywords ?? [])].join(" ").toLowerCase();
  return words.includes(search.trim().toLowerCase()) ? 1 : 0;
};

/**
 * Picks one value from a long list by typing. A trigger shaped like Input
 * opens a Popover with a search field. Use NativeSelect for a short list of
 * plain options. Inside a Field it takes the Field's label, hint and error.
 */
function Combobox<T>({
  options,
  value,
  onValueChange,
  placeholder = "Choose…",
  searchPlaceholder = "Search",
  emptyText = "Nothing matches.",
  renderOption,
  isEqual = Object.is,
  disabled,
  bordered,
  id,
  className,
  "aria-label": ariaLabel,
  "aria-describedby": describedBy,
  "aria-invalid": invalid,
}: ComboboxProps<T>) {
  const [open, setOpen] = React.useState(false);
  const control = useFieldControl({ id, "aria-describedby": describedBy, "aria-invalid": invalid });
  const chosen = value === null ? undefined : options.find((o) => isEqual(o.value, value));
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          role="combobox"
          aria-expanded={open}
          aria-label={ariaLabel}
          disabled={disabled}
          data-slot="combobox-trigger"
          className={cn(controlClasses, "flex cursor-pointer items-center justify-between gap-2 text-left", className)}
          {...control}
        >
          <span className={cn("truncate", !chosen && "text-muted-foreground")}>{chosen?.label ?? placeholder}</span>
          <ChevronsUpDownIcon aria-hidden="true" className="size-3.5 shrink-0 text-muted-foreground" />
        </button>
      </PopoverTrigger>
      <PopoverContent align="start" bordered={bordered} className="w-(--radix-popover-trigger-width) min-w-56 p-0">
        <Command filter={matches}>
          <CommandInput placeholder={searchPlaceholder} />
          <CommandList>
            <CommandEmpty>{emptyText}</CommandEmpty>
            {options.map((option, i) => {
              const selected = chosen === option;
              return (
                <CommandItem
                  key={i}
                  value={`${option.label}\u0000${i}`}
                  keywords={option.keywords}
                  disabled={option.disabled}
                  onSelect={() => {
                    onValueChange(option.value);
                    setOpen(false);
                  }}
                  data-checked={selected || undefined}
                  className="pl-7"
                >
                  {selected && <CheckIcon aria-hidden="true" className="absolute left-2" />}
                  {renderOption ? renderOption(option) : option.label}
                </CommandItem>
              );
            })}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}

export { Combobox };
