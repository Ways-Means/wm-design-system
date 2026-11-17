declare const __WM_BUILD__: { tokens: string; commit: string };

/** The tokens version and commit this Storybook was built from. */
export function BuildInfo() {
  const { tokens, commit } = __WM_BUILD__;
  return (
    <p>
      Built from <code>@ways-means/tokens@{tokens}</code>, commit <code>{commit}</code>.
    </p>
  );
}
