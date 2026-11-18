import { ClassValue } from 'clsx';
import * as class_variance_authority_types from 'class-variance-authority/types';
import * as React from 'react';
import { VariantProps } from 'class-variance-authority';
import { Checkbox as Checkbox$1, Label as Label$1, Separator as Separator$1 } from 'radix-ui';

declare function cn(...inputs: ClassValue[]): string;

declare const badgeVariants: (props?: ({
    tone?: "destructive" | "neutral" | "accent" | "warn" | "good" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
declare const categoryClasses: {
    readonly invoice: "bg-category-invoice-bg text-category-invoice-fg";
    readonly timecard: "bg-category-timecard-bg text-category-timecard-fg";
    readonly expense: "bg-category-expense-bg text-category-expense-fg";
    readonly check: "bg-category-check-bg text-category-check-fg";
    readonly "petty-cash": "bg-category-petty-cash-bg text-category-petty-cash-fg";
    readonly "credit-card": "bg-category-credit-card-bg text-category-credit-card-fg";
    readonly eft: "bg-category-eft-bg text-category-eft-fg";
    readonly projection: "bg-category-projection-bg text-category-projection-fg";
    readonly internal: "bg-category-internal-bg text-category-internal-fg";
};
type BadgeTone = "neutral" | "accent" | "warn" | "good" | "destructive";
type BadgeCategory = keyof typeof categoryClasses;
type BadgeBaseProps = React.ComponentProps<"span"> & {
    asChild?: boolean;
};
/** A status or label: either a tone, or a cost category's own colours. */
type BadgeProps = BadgeBaseProps & ({
    tone?: BadgeTone;
    category?: never;
} | {
    category: BadgeCategory;
    tone?: never;
});
declare function Badge({ className, tone, category, asChild, ...props }: BadgeProps): React.JSX.Element;
declare const badgeCategories: BadgeCategory[];

declare const buttonVariants: (props?: ({
    variant?: "default" | "primary" | "destructive" | "ghost" | "link" | null | undefined;
    size?: "md" | "sm" | "xs" | "icon" | "icon-sm" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
type ButtonVariant = NonNullable<VariantProps<typeof buttonVariants>["variant"]>;
type ButtonBaseProps = Omit<React.ComponentProps<"button">, "aria-label"> & {
    variant?: ButtonVariant;
    /** Render the child element (a link, say) with the button's look instead of a `button` element. */
    asChild?: boolean;
};
/** A button with a visible label. */
type LabelledButtonProps = ButtonBaseProps & {
    size?: "md" | "sm" | "xs";
    "aria-label"?: string;
};
/** An icon-only button: it has no visible text, so it must be named. */
type IconButtonProps = ButtonBaseProps & {
    size: "icon" | "icon-sm";
    "aria-label": string;
};
type ButtonProps = LabelledButtonProps | IconButtonProps;
declare function Button({ className, variant, size, asChild, ...props }: ButtonProps): React.JSX.Element;

type CheckboxProps = React.ComponentProps<typeof Checkbox$1.Root>;
declare function Checkbox({ className, id, "aria-describedby": describedBy, "aria-invalid": invalid, ...props }: CheckboxProps): React.JSX.Element;

type ControlProps = {
    id?: string;
    "aria-describedby"?: string;
    "aria-invalid"?: React.AriaAttributes["aria-invalid"];
};
/**
 * The id, description and invalid state a control should take: its own props
 * first, then its Field's. Outside a Field it returns the props unchanged.
 */
declare function useFieldControl(props: ControlProps): ControlProps;
type FieldProps = Omit<React.ComponentProps<"div">, "children"> & {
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
declare function Field({ label, hint, error, orientation, className, children, ...props }: FieldProps): React.JSX.Element;

type InputProps = React.ComponentProps<"input">;
declare function Input({ className, type, id, "aria-describedby": describedBy, "aria-invalid": invalid, ...props }: InputProps): React.JSX.Element;

type KbdProps = React.ComponentProps<"kbd">;
/** A key or shortcut, as in a menu: ⌘S. */
declare function Kbd({ className, ...props }: KbdProps): React.JSX.Element;
type KbdGroupProps = React.ComponentProps<"kbd">;
declare function KbdGroup({ className, ...props }: KbdGroupProps): React.JSX.Element;

type LabelProps = React.ComponentProps<typeof Label$1.Root>;
declare function Label({ className, ...props }: LabelProps): React.JSX.Element;

type NativeSelectProps = React.ComponentProps<"select">;
/** The browser's own select, styled like Input. Right for dense views and long lists of plain options. */
declare function NativeSelect({ className, id, "aria-describedby": describedBy, "aria-invalid": invalid, ...props }: NativeSelectProps): React.JSX.Element;
type NativeSelectOptionProps = React.ComponentProps<"option">;
declare function NativeSelectOption(props: NativeSelectOptionProps): React.JSX.Element;
type NativeSelectOptGroupProps = React.ComponentProps<"optgroup">;
declare function NativeSelectOptGroup(props: NativeSelectOptGroupProps): React.JSX.Element;

declare const numVariants: (props?: ({
    tone?: "over" | "under" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
type NumTone = "over" | "under";
type NumProps = Omit<React.ComponentProps<"span">, "children"> & {
    /** The figure as it should read, already formatted. Num never formats or calculates. */
    children: React.ReactNode;
    /** `over` a budget or limit, or `under` it. */
    tone?: NumTone;
};
declare function Num({ className, tone, ...props }: NumProps): React.JSX.Element;

type SeparatorProps = React.ComponentProps<typeof Separator$1.Root>;
/** A hairline rule. Decorative unless `decorative={false}`, when it separates content for assistive technology too. */
declare function Separator({ className, orientation, decorative, ...props }: SeparatorProps): React.JSX.Element;

declare const textVariants: (props?: ({
    variant?: "body" | "hint" | "label" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
type TextVariant = "body" | "hint" | "label";
type TextProps = React.ComponentProps<"span"> & {
    variant?: TextVariant;
    /** Render the child element (a `p`, say) with the text style instead of a `span`. */
    asChild?: boolean;
};
declare function Text({ className, variant, asChild, ...props }: TextProps): React.JSX.Element;

export { Badge, Button, Checkbox, Field, Input, Kbd, KbdGroup, Label, NativeSelect, NativeSelectOptGroup, NativeSelectOption, Num, Separator, Text, badgeCategories, badgeVariants, buttonVariants, cn, numVariants, textVariants, useFieldControl };
export type { BadgeCategory, BadgeProps, BadgeTone, ButtonProps, CheckboxProps, FieldProps, InputProps, KbdGroupProps, KbdProps, LabelProps, NativeSelectOptGroupProps, NativeSelectOptionProps, NativeSelectProps, NumProps, NumTone, SeparatorProps, TextProps, TextVariant };
