import * as React from "react";
import { cn } from "../lib/cn";
import { Label } from "./label";

type FieldContextValue = { controlId: string; describedBy: string | undefined; invalid: boolean };

const FieldContext = React.createContext<FieldContextValue | null>(null);

type ControlProps = { id?: string; "aria-describedby"?: string; "aria-invalid"?: React.AriaAttributes["aria-invalid"] };

/**
 * The id, description and invalid state a control should take: its own props
 * first, then its Field's. Outside a Field it returns the props unchanged.
 */
export function useFieldControl(props: ControlProps): ControlProps {
  const field = React.useContext(FieldContext);
  if (!field) return props;
  const describedBy = [props["aria-describedby"], field.describedBy].filter(Boolean).join(" ") || undefined;
  return {
    id: props.id ?? field.controlId,
    "aria-describedby": describedBy,
    "aria-invalid": props["aria-invalid"] ?? (field.invalid || undefined),
  };
}

export type FieldProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** What the control is for, in a few words. */
  label: React.ReactNode;
  /** A short note under the control. */
  hint?: React.ReactNode;
  /** What's wrong, in a sentence. Marks the control invalid. */
  error?: React.ReactNode;
  /** `horizontal` puts the control before its label, for checkboxes. */
  orientation?: "vertical" | "horizontal";
  /** One control: Input, NativeSelect or Checkbox. */
  children: React.ReactNode;
};

function Field({ label, hint, error, orientation = "vertical", className, children, ...props }: FieldProps) {
  const id = React.useId();
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const value = React.useMemo(
    () => ({
      controlId: `${id}-control`,
      describedBy: [hintId, errorId].filter(Boolean).join(" ") || undefined,
      invalid: Boolean(error),
    }),
    [id, hintId, errorId, error],
  );
  const horizontal = orientation === "horizontal";
  return (
    <FieldContext.Provider value={value}>
      <div
        data-slot="field"
        data-orientation={orientation}
        data-invalid={error ? true : undefined}
        className={cn("grid gap-1", horizontal && "grid-cols-[auto_1fr] items-center gap-x-2", className)}
        {...props}
      >
        {horizontal ? (
          <>
            {children}
            <Label htmlFor={value.controlId}>{label}</Label>
          </>
        ) : (
          <>
            <Label htmlFor={value.controlId}>{label}</Label>
            {children}
          </>
        )}
        {hint && (
          <p id={hintId} data-slot="field-hint" className={cn("text-[length:var(--wm-size-text-xs)] text-muted-foreground", horizontal && "col-start-2")}>
            {hint}
          </p>
        )}
        {error && (
          <p id={errorId} data-slot="field-error" className={cn("text-[length:var(--wm-size-text-xs)] text-destructive", horizontal && "col-start-2")}>
            {error}
          </p>
        )}
      </div>
    </FieldContext.Provider>
  );
}

export { Field };
