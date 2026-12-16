import { Lock } from "../../vendor/lucide-react/dist/esm/lucide-react.mjs";
import type { IconProps } from "./types";

/** lucide's lock, from the vendored set. */
export function LockIcon(props: IconProps) {
  return <Lock {...props} />;
}
