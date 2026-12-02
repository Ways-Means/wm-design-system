import * as React from "react";
import { cn } from "../lib/cn";

// A Page is a main named by its PageTitle.
const PageTitleId = React.createContext<string | undefined>(undefined);

export type PageProps = React.ComponentProps<"main">;

/**
 * A page of its own inside the app: a list of vendors, say. It scrolls, with
 * its header kept at the top. Closing it (Escape, Back) is the app's.
 */
function Page({ className, ...props }: PageProps) {
  const titleId = React.useId();
  return (
    <PageTitleId value={titleId}>
      <main
        data-slot="page"
        aria-labelledby={props["aria-label"] ? undefined : titleId}
        className={cn("flex min-h-0 flex-1 flex-col overflow-y-auto text-body text-foreground", className)}
        {...props}
      />
    </PageTitleId>
  );
}

export type PageHeaderProps = React.ComponentProps<"header">;

/** The way back (first), a PageHeading, and PageActions (last). It wraps on a narrow window. */
function PageHeader({ className, ...props }: PageHeaderProps) {
  return (
    <header
      data-slot="page-header"
      className={cn(
        "sticky top-0 z-(--wm-z-sticky) flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-border bg-card px-4 pt-3.5 pb-3",
        className,
      )}
      {...props}
    />
  );
}

export type PageHeadingProps = React.ComponentProps<"div">;

/** The title with its description under it, taking the room the header has. */
function PageHeading({ className, ...props }: PageHeadingProps) {
  return <div data-slot="page-heading" className={cn("min-w-0 flex-[1_1_320px]", className)} {...props} />;
}

export type PageTitleProps = React.ComponentProps<"h1">;

function PageTitle({ className, ...props }: PageTitleProps) {
  return (
    <h1
      data-slot="page-title"
      id={React.useContext(PageTitleId)}
      className={cn("m-0 text-[length:var(--wm-size-text-2xl)] leading-tight font-semibold", className)}
      {...props}
    />
  );
}

export type PageDescriptionProps = React.ComponentProps<"p">;

function PageDescription({ className, ...props }: PageDescriptionProps) {
  return (
    <p
      data-slot="page-description"
      className={cn("m-0 mt-0.5 max-w-[90ch] text-[length:var(--wm-size-text-xs)] text-muted-foreground", className)}
      {...props}
    />
  );
}

export type PageActionsProps = React.ComponentProps<"div">;

function PageActions({ className, ...props }: PageActionsProps) {
  return <div data-slot="page-actions" className={cn("flex flex-wrap items-center gap-2", className)} {...props} />;
}

export type PageBodyProps = React.ComponentProps<"div">;

function PageBody({ className, ...props }: PageBodyProps) {
  return <div data-slot="page-body" className={cn("flex flex-col gap-3 px-4 pt-4 pb-8", className)} {...props} />;
}

export { Page, PageActions, PageBody, PageDescription, PageHeader, PageHeading, PageTitle };
