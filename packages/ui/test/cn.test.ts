import { describe, expect, it } from "vitest";
import { cn } from "../src/lib/cn";

describe("cn knows the token names", () => {
  it("keeps a token text size beside a role colour", () => {
    expect(cn("text-body", "text-muted-foreground")).toBe("text-body text-muted-foreground");
  });
  it("lets a later size replace text-body", () => {
    expect(cn("text-body", "text-xs")).toBe("text-xs");
  });
  it("keeps the type roles beside a role colour, and a later size replaces an earlier one", () => {
    expect(cn("text-caption", "text-muted-foreground")).toBe("text-caption text-muted-foreground");
    expect(cn("text-small", "text-caption")).toBe("text-caption");
    expect(cn("text-body", "text-page-title")).toBe("text-page-title");
    expect(cn("text-caption", "text-body")).toBe("text-body");
  });
  it("keeps a line height beside a size that sets the size alone", () => {
    expect(cn("leading-[27px]", "text-small")).toBe("leading-[27px] text-small");
    expect(cn("leading-6", "text-body")).toBe("text-body");
  });
  it("treats the tracking roles as letter spacing", () => {
    expect(cn("tracking-label", "tracking-caps")).toBe("tracking-caps");
    expect(cn("tracking-caps", "text-caption", "uppercase")).toBe("tracking-caps text-caption uppercase");
  });
  it("treats token radii as radii", () => {
    expect(cn("rounded-control", "rounded-panel")).toBe("rounded-panel");
    expect(cn("rounded-md", "rounded-control")).toBe("rounded-control");
  });
  it("treats token shadows as shadows", () => {
    expect(cn("shadow-raised", "shadow-popover")).toBe("shadow-popover");
  });
  it("treats control heights as heights", () => {
    expect(cn("h-control-md", "h-control-sm")).toBe("h-control-sm");
    expect(cn("h-control-md", "w-full")).toBe("h-control-md w-full");
  });
  it("keeps role colours apart from each other by property", () => {
    expect(cn("bg-secondary", "text-secondary-foreground", "bg-primary")).toBe("text-secondary-foreground bg-primary");
  });
});
