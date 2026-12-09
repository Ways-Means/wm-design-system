declare const __WM_BUILD__: { tokens: string; ui: string; commit: string };

/** The tokens version and commit this Storybook was built from. */
export function BuildInfo() {
  const { tokens, commit } = __WM_BUILD__;
  return (
    <p>
      Built from <code>@ways-means/tokens@{tokens}</code>, commit <code>{commit}</code>.
    </p>
  );
}

const cdn = "https://cdn.jsdelivr.net/npm";

/** A whole page that uses the design system with no build step, pinned to this build's versions. */
export const artifactPage = () => {
  const { tokens, ui } = __WM_BUILD__;
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Budget summary</title>
    <link rel="stylesheet" href="${cdn}/@ways-means/tokens@${tokens}/dist/tokens.css" />
    <link rel="stylesheet" href="${cdn}/@ways-means/tokens@${tokens}/dist/fonts.css" />
    <link rel="stylesheet" href="${cdn}/@ways-means/ui@${ui}/dist/ui.css" />
  </head>
  <body class="bg-background text-foreground">
    <div id="root"></div>
    <script type="module">
      import { html, render, React, Button, Badge } from "${cdn}/@ways-means/ui@${ui}/dist/browser.js";

      function App() {
        const [saved, setSaved] = React.useState(false);
        return html\`
          <main className="flex max-w-xl flex-col gap-4 p-6">
            <h1 className="text-xl font-semibold">Budget summary</h1>
            <p className="text-muted-foreground">Three scenarios, one editing.</p>
            <div className="flex items-center gap-2">
              <\${Button} variant="primary" onClick=\${() => setSaved(true)}>Save<//>
              \${saved && html\`<\${Badge}>Saved<//>\`}
            </div>
          </main>\`;
      }

      render(html\`<\${App} />\`, document.getElementById("root"));
    </script>
  </body>
</html>
`;
};

/** The page above, to copy. */
export function ArtifactSnippet() {
  return (
    <pre style={{ fontSize: 12, overflowX: "auto" }}>
      <code>{artifactPage()}</code>
    </pre>
  );
}
