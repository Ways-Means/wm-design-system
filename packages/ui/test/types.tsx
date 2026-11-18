// Compile-time checks, run by `tsc --noEmit`: each @ts-expect-error must be an
// error, or the build fails.
import { Badge, Button, Num } from "../src";

export function typeChecks() {
  return (
    <>
      <Button variant="primary">Save</Button>
      <Button size="icon" aria-label="Close">×</Button>
      {/* @ts-expect-error an unknown variant */}
      <Button variant="blue">Save</Button>
      {/* @ts-expect-error an icon-only button with no name */}
      <Button size="icon">×</Button>
      <Badge category="petty-cash">Petty cash</Badge>
      {/* @ts-expect-error not a cost category */}
      <Badge category="travel">Travel</Badge>
      {/* @ts-expect-error a tone and a category at once */}
      <Badge tone="warn" category="eft">EFT</Badge>
      <Num tone="over">12,500.00</Num>
      {/* @ts-expect-error not a tone */}
      <Num tone="red">12,500.00</Num>
    </>
  );
}
