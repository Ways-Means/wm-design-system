// The token pages. Everything is read from @ways-means/tokens/tokens.json and drawn
// with the live --wm-* variables, so a page cannot drift from the tokens.
import { useEffect, useState } from "react";
import tokens from "@ways-means/tokens/tokens.json";

export type Role = (typeof tokens.roles)[number];
export const roles = tokens.roles;

// The value a variable has now, following theme and appearance changes.
function useLive(css: string) {
  const read = () => getComputedStyle(document.documentElement).getPropertyValue(css).trim();
  const [value, setValue] = useState(read);
  useEffect(() => {
    const observer = new MutationObserver(() => setValue(read()));
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "data-wm-theme"] });
    setValue(read());
    return () => observer.disconnect();
  }, [css]);
  return value;
}

const nameOf = (role: Role) => role.path.replace(/^color\./, "");

function Swatch({ role }: { role: Role }) {
  const value = useLive(role.css);
  return (
    <figure className="swatch">
      <div className="chip" style={{ background: `var(${role.css})` }} />
      <figcaption>
        <strong>{nameOf(role)}</strong>
        <code>{role.css}</code>
        <span className="value">{value}</span>
        <span className="note">{role.description}</span>
      </figcaption>
    </figure>
  );
}

export function Swatches({ filter }: { filter: (role: Role) => boolean }) {
  return (
    <div className="swatches">
      {roles.filter(filter).map((role) => (
        <Swatch key={role.path} role={role} />
      ))}
    </div>
  );
}

// Cost categories: a pill of text on its tint.
export function Categories() {
  const names = [...new Set(roles.filter((r) => r.path.startsWith("color.category.")).map((r) => r.path.split(".")[2]))];
  return (
    <div className="pills">
      {names.map((name) => (
        <span
          key={name}
          className="pill"
          style={{ background: `var(--wm-category-${name}-bg)`, color: `var(--wm-category-${name}-fg)` }}
        >
          {name.replace("-", " ")}
        </span>
      ))}
    </div>
  );
}

// The utility a type role gives: --text-caption → text-caption.
const utility = (role: Role) => (role.tailwind ?? "").replace(/^--/, "");

function TypeRow({ role }: { role: Role }) {
  const value = useLive(role.css);
  return (
    <tr>
      <td>
        <code>{utility(role)}</code>
        <br />
        <span className="note">{role.description}</span>
      </td>
      <td>{value}</td>
      <td style={{ fontSize: `var(${role.css})` }}>Bid total for Northbound, shoot day 2</td>
      <td style={{ fontSize: `var(${role.css})`, fontFamily: "var(--wm-font-mono)" }}>1,284,350.00</td>
    </tr>
  );
}

function TrackingRow({ role }: { role: Role }) {
  const value = useLive(role.css);
  return (
    <tr>
      <td>
        <code>{utility(role)}</code>
        <br />
        <span className="note">{role.description}</span>
      </td>
      <td>{value}</td>
      <td style={{ letterSpacing: `var(${role.css})`, fontSize: "var(--wm-text-caption)", textTransform: "uppercase", fontWeight: 600 }}>
        Shoot day 2
      </td>
      <td style={{ letterSpacing: `var(${role.css})`, fontSize: "var(--wm-text-heading)", fontWeight: 600 }}>
        Bid total
      </td>
    </tr>
  );
}

/** Each text role with its size, its utility and a sample in the text and figure faces; then the letter spacing roles. */
export function TypeScale() {
  const text = roles.filter((r) => r.path.startsWith("text."));
  const tracking = roles.filter((r) => r.path.startsWith("tracking."));
  return (
    <>
      <table className="table">
        <tbody>
          {text.map((role) => (
            <TypeRow key={role.path} role={role} />
          ))}
        </tbody>
      </table>
      <table className="table" style={{ marginTop: 24 }}>
        <tbody>
          {tracking.map((role) => (
            <TrackingRow key={role.path} role={role} />
          ))}
        </tbody>
      </table>
    </>
  );
}

// Every typeface the tokens offer, including system faces no theme uses,
// drawn in its own face from fonts.css.
const weights = [400, 500, 700];

export function Typefaces() {
  const faces = tokens.primitives.filter((p) => p.path.startsWith("typeface."));
  return (
    <table className="table" style={{ marginTop: 24 }}>
      <tbody>
        {faces.map((face) => (
          <tr key={face.path}>
            <td>
              <strong>{face.path.replace("typeface.", "")}</strong>
              <br />
              <code>{face.css}</code>
            </td>
            <td>
              {["normal", "italic"].map((style) => (
                <div key={style} style={{ fontFamily: `var(${face.css})`, fontStyle: style, fontSize: 18 }}>
                  {weights.map((weight) => (
                    <span key={weight} style={{ fontWeight: weight, marginRight: "1em" }}>
                      Northbound {weight}
                    </span>
                  ))}
                </div>
              ))}
              <span className="note">{String(face.value)}</span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function Shape() {
  const radii = tokens.primitives.filter((p) => p.path.startsWith("size.radius."));
  const space = tokens.primitives.filter((p) => p.path.startsWith("space."));
  const shadows = roles.filter((r) => r.path.startsWith("shadow.") || r.path.startsWith("radius."));
  return (
    <>
      <h3>In use</h3>
      <div className="shapes">
        {shadows.map((role) => (
          <figure key={role.path} className="shape">
            <div
              className="box"
              style={
                role.path.startsWith("shadow.")
                  ? { boxShadow: `var(${role.css})`, borderRadius: "var(--wm-radius)" }
                  : { borderRadius: `var(${role.css})`, border: "1px solid var(--wm-border-strong)" }
              }
            />
            <figcaption>
              <code>{role.css}</code>
              <span className="note">{role.description}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <h3>Control heights, layers and motion</h3>
      <table className="table">
        <tbody>
          {roles
            .filter((r) => /^(control|z|motion)\./.test(r.path))
            .map((role) => (
              <LiveRow key={role.path} role={role}>
                {role.path.startsWith("control.") && (
                  <div className="box" style={{ height: `var(${role.css})`, width: 120, borderRadius: "var(--wm-radius)", background: "var(--wm-secondary)" }} />
                )}
              </LiveRow>
            ))}
        </tbody>
      </table>
      <h3>Radius steps</h3>
      <div className="shapes">
        {radii.map((r) => (
          <figure key={r.path} className="shape">
            <div className="box" style={{ borderRadius: `var(${r.css})`, border: "1px solid var(--wm-border-strong)" }} />
            <figcaption><code>{r.css}</code> {String(r.value)}</figcaption>
          </figure>
        ))}
      </div>
      <h3>Space steps</h3>
      <table className="table">
        <tbody>
          {space.map((s) => (
            <tr key={s.path}>
              <td><code>{s.css}</code></td>
              <td>{String(s.value)}</td>
              <td><div className="bar" style={{ width: `var(${s.css})` }} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

// A role's CSS variable, what it is for, and its value now, with an optional sample.
function LiveRow({ role, children }: { role: Role; children?: React.ReactNode }) {
  const value = useLive(role.css);
  return (
    <tr>
      <td><code>{role.css}</code></td>
      <td>{value}</td>
      <td><span className="note">{role.description}</span></td>
      <td>{children}</td>
    </tr>
  );
}

function MappingRow({ role }: { role: Role }) {
  const value = useLive(role.css);
  return (
    <tr>
      <td><code>{role.path}</code></td>
      <td><code>{role.css}</code></td>
      <td>{role.tailwind ? <code>{role.tailwind}</code> : "—"}</td>
      <td>{role.shadcn ? <code>{role.shadcn}</code> : "—"}</td>
      <td>{role.swift ? <code>{role.swift}</code> : "—"}</td>
      <td>
        {role.type === "color" && <span className="dot" style={{ background: `var(${role.css})` }} />}
        <span className="value">{value}</span>
      </td>
    </tr>
  );
}

// Inputs: properties an element sets at runtime, read by utilities. Not roles.
export function Inputs() {
  return (
    <table className="table mapping">
      <thead>
        <tr>
          <th>Input</th>
          <th>Tailwind v4</th>
          <th>Unset</th>
          <th>What it is</th>
        </tr>
      </thead>
      <tbody>
        {tokens.inputs.map((input) => (
          <tr key={input.css}>
            <td><code>{input.css}</code></td>
            <td><code>{input.tailwind}</code></td>
            <td><code>{input.fallback}</code></td>
            <td><span className="note">{input.description}</span></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function Mapping() {
  return (
    <table className="table mapping">
      <thead>
        <tr>
          <th>Token</th>
          <th>CSS</th>
          <th>Tailwind v4</th>
          <th>shadcn</th>
          <th>Swift</th>
          <th>Now</th>
        </tr>
      </thead>
      <tbody>
        {roles.map((role) => (
          <MappingRow key={role.path} role={role} />
        ))}
      </tbody>
    </table>
  );
}
