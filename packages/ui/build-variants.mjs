// Builds dist/variants.json: for each component the package exports, the
// props that change how it looks, with their values and defaults. Figma's
// component sets are compared with it on each release (see the figma spec).
//
// Read from the sources with the type checker, because cva() doesn't expose
// its config at runtime. A prop counts when it is declared in src/ (not
// inherited from Radix, React or the HTML element) and its type is string
// literals or boolean.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

// `node build-variants.mjs [src] [out]`: the test points it at a changed copy.
const root = dirname(fileURLToPath(import.meta.url));
const src = resolve(process.argv[2] ?? join(root, "src"));
const out = resolve(process.argv[3] ?? join(root, "dist", "variants.json"));

// Typed props that change behaviour, not looks.
const behaviour = {
  asChild: "renders the child element instead; no look of its own",
  activationMode: "Tabs: when a panel opens, not how it looks",
  type: "ToggleGroup: single or multiple choice, not how it looks",
  alwaysRender: "CommandSeparator: shown while filtering, not how it looks",
  autoFocus: "EditableCell: takes focus on mount",
  suggestAtOnce: "EditableCell: when its suggestions open",
  reverse: "ResizeHandle: which way a drag grows the column",
  disabled: "drawn as Figma's state property, not as a prop of its own",
};

// cva() calls that only follow an exported component's props, so no component
// exposes them directly.
const internal = {
  chevronVariants: "NativeSelect's chevron: follows its size, and its cell variant",
  segmentedItemVariants: "TabsTrigger and ToggleGroupItem: their size comes from TabsList's or ToggleGroup's",
};

const program = ts.createProgram([join(src, "index.ts")], {
  target: ts.ScriptTarget.ES2022,
  module: ts.ModuleKind.ESNext,
  moduleResolution: ts.ModuleResolutionKind.Bundler,
  jsx: ts.JsxEmit.ReactJSX,
  strict: true,
  skipLibCheck: true,
  noEmit: true,
});
const checker = program.getTypeChecker();
const inSrc = (node) => node.getSourceFile().fileName.startsWith(src);

/** The string literals a type node names, in the order the source writes them. */
function literals(node) {
  if (!node) return null;
  if (ts.isParenthesizedTypeNode(node)) return literals(node.type);
  if (ts.isLiteralTypeNode(node) && ts.isStringLiteral(node.literal)) return [node.literal.text];
  if (ts.isUnionTypeNode(node)) {
    const parts = node.types.map(literals);
    return parts.every(Boolean) ? parts.flat() : null;
  }
  if (ts.isTypeReferenceNode(node)) {
    if (node.typeName.getText() === "NonNullable") return literals(node.typeArguments?.[0]);
    const decl = declarationOf(node.typeName);
    return decl && ts.isTypeAliasDeclaration(decl) ? literals(decl.type) : null;
  }
  if (ts.isIndexedAccessTypeNode(node)) {
    // VariantProps<typeof x>["prop"]: the keys of x's cva variants.prop.
    const obj = node.objectType;
    const index = node.indexType;
    if (ts.isTypeReferenceNode(obj) && obj.typeName.getText() === "VariantProps") {
      const query = obj.typeArguments?.[0];
      if (query && ts.isTypeQueryNode(query) && ts.isLiteralTypeNode(index) && ts.isStringLiteral(index.literal))
        return cvaValues(declarationOf(query.exprName), index.literal.text);
    }
    // (typeof list)[number]: the strings in an `as const` array.
    const inner = ts.isParenthesizedTypeNode(obj) ? obj.type : obj;
    if (ts.isTypeQueryNode(inner)) return arrayValues(declarationOf(inner.exprName));
  }
  // keyof typeof object: the object's keys.
  if (ts.isTypeOperatorNode(node) && node.operator === ts.SyntaxKind.KeyOfKeyword && ts.isTypeQueryNode(node.type)) {
    const decl = declarationOf(node.type.exprName);
    const obj = decl && ts.isVariableDeclaration(decl) ? unwrap(decl.initializer) : null;
    return obj && ts.isObjectLiteralExpression(obj) ? obj.properties.map((p) => p.name.getText().replace(/["']/g, "")) : null;
  }
  return null;
}

function declarationOf(name) {
  let sym = checker.getSymbolAtLocation(name);
  if (sym && sym.flags & ts.SymbolFlags.Alias) sym = checker.getAliasedSymbol(sym);
  return sym?.declarations?.[0];
}

const unwrap = (e) => (e && (ts.isAsExpression(e) || ts.isSatisfiesExpression(e)) ? unwrap(e.expression) : e);

/** A cva() call's config object, from the variable it's assigned to. */
function cvaConfig(decl) {
  const call = decl && ts.isVariableDeclaration(decl) ? unwrap(decl.initializer) : null;
  if (!call || !ts.isCallExpression(call) || call.expression.getText() !== "cva") return null;
  const config = call.arguments[1];
  return config && ts.isObjectLiteralExpression(config) ? config : null;
}

const member = (obj, name) =>
  obj?.properties.find((p) => ts.isPropertyAssignment(p) && p.name.getText().replace(/["']/g, "") === name)?.initializer;

function cvaValues(decl, prop) {
  const values = member(member(cvaConfig(decl), "variants"), prop);
  return values && ts.isObjectLiteralExpression(values)
    ? values.properties.map((p) => p.name.getText().replace(/["']/g, ""))
    : null;
}

function arrayValues(decl) {
  const list = decl && ts.isVariableDeclaration(decl) ? unwrap(decl.initializer) : null;
  return list && ts.isArrayLiteralExpression(list) && list.elements.every(ts.isStringLiteral)
    ? list.elements.map((e) => e.text)
    : null;
}

/** Every cva() call under src/, with its variants and defaults. */
function cvaCalls() {
  const calls = [];
  for (const file of program.getSourceFiles()) {
    if (!file.fileName.startsWith(src)) continue;
    const visit = (node) => {
      if (ts.isVariableDeclaration(node) && cvaConfig(node)) {
        const config = cvaConfig(node);
        const variants = member(config, "variants");
        const defaults = member(config, "defaultVariants");
        const props = {};
        for (const p of variants?.properties ?? []) {
          const name = p.name.getText().replace(/["']/g, "");
          const d = member(defaults, name);
          props[name] = {
            values: cvaValues(node, name),
            default: d ? (ts.isStringLiteral(d) ? d.text : d.kind === ts.SyntaxKind.TrueKeyword) : undefined,
          };
        }
        calls.push({ name: node.name.getText(), file: relative(src, file.fileName), props });
      }
      ts.forEachChild(node, visit);
    };
    visit(file);
  }
  return calls;
}

const isBoolean = (type) =>
  type.flags & ts.TypeFlags.Boolean ||
  (type.isUnion() && type.types.every((t) => t.flags & ts.TypeFlags.BooleanLiteral));

const calls = cvaCalls();
const problems = [];
const manifest = {};
const entry = program.getSourceFile(join(src, "index.ts"));
const exports = checker.getExportsOfModule(checker.getSymbolAtLocation(entry));
const exportedNames = new Set(exports.map((e) => e.getName()));
const bodies = {};
for (const exported of exports) {
  const name = exported.getName();
  if (!/^[A-Z]/.test(name)) continue;
  const sym = exported.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(exported) : exported;
  const decl = sym.valueDeclaration;
  const fn =
    decl && ts.isFunctionDeclaration(decl)
      ? decl
      : decl && ts.isVariableDeclaration(decl) && decl.initializer && ts.isArrowFunction(unwrap(decl.initializer))
        ? unwrap(decl.initializer)
        : null;
  if (!fn) continue;
  const param = fn.parameters[0];
  const props = {};
  if (param) {
    const defaults = {};
    if (ts.isObjectBindingPattern(param.name))
      for (const el of param.name.elements)
        if (el.initializer) defaults[(el.propertyName ?? el.name).getText()] = el.initializer;
    for (const prop of checker.getPropertiesOfType(checker.getTypeAtLocation(param))) {
      const key = prop.getName();
      if (key in behaviour) continue;
      const decls = (prop.declarations ?? []).filter(inSrc);
      if (!decls.length) continue;
      const type = checker.getNonNullableType(checker.getTypeOfSymbolAtLocation(prop, param));
      let values;
      if (isBoolean(type)) values = [false, true];
      else if (type.isUnion() ? type.types.every((t) => t.isStringLiteral()) : type.isStringLiteral()) {
        const want = (type.isUnion() ? type.types : [type]).map((t) => t.value);
        // The order the source writes them in. A prop split across a union of
        // props types (Button's text and icon sizes) takes each part in turn.
        // A branch that rules the prop out (`category?: never`) adds nothing.
        const read = decls
          .filter((d) => !(ts.isPropertySignature(d) && d.type?.kind === ts.SyntaxKind.NeverKeyword))
          .map((d) => (ts.isPropertySignature(d) ? literals(d.type) : null));
        values = read.every(Boolean) ? [...new Set(read.flat())] : null;
        if (!values || values.length !== want.length || !want.every((w) => values.includes(w))) {
          problems.push(`${name}.${key}: can't read the order of ${want.join(", ")} from the source`);
          continue;
        }
      } else continue;
      // The default: the parameter's own, or a cva call's with these values.
      const init = defaults[key];
      let def = init
        ? ts.isStringLiteral(init)
          ? init.text
          : init.kind === ts.SyntaxKind.TrueKeyword
            ? true
            : init.kind === ts.SyntaxKind.FalseKeyword
              ? false
              : undefined
        : undefined;
      if (def === undefined) {
        const same = calls.find(
          (c) => c.props[key]?.default !== undefined && values.every((v) => typeof v === "boolean" || c.props[key].values?.includes(v)),
        );
        def = same ? same.props[key].default : typeof values[0] === "boolean" ? false : null;
      }
      props[key] = { values, default: def };
    }
  }
  // A component that gives no classes to what it renders and renders no other
  // component of the package (a Radix root, trigger, group or provider) has
  // no look of its own, and no Figma set.
  const body = fn.body?.getText() ?? "";
  bodies[name] = body;
  const looks =
    /className=|cn\(|Variants\(/.test(body) ||
    [...body.matchAll(/<([A-Z]\w*)[\s/>]/g)].some(([, tag]) => tag !== name && exportedNames.has(tag));
  manifest[name] = { file: relative(src, fn.getSourceFile().fileName), ...(looks ? {} : { figma: "none" }), props };
}

// Each cva() prop must be a prop, with all its values, of a component that
// calls it.
for (const c of calls.filter((c) => !(c.name in internal))) {
  const users = Object.keys(manifest).filter((n) => bodies[n].includes(`${c.name}(`));
  if (!users.length) problems.push(`${c.file} ${c.name}: no exported component calls it`);
  for (const [prop, { values }] of Object.entries(c.props)) {
    if (!values) problems.push(`${c.file} ${c.name}.${prop}: values aren't written as keys`);
    const shown = users.some((n) => values?.every((v) => manifest[n].props[prop]?.values.some((w) => String(w) === v)));
    if (users.length && !shown)
      problems.push(`${c.file} ${c.name}.${prop}: no exported component that calls it has a prop with these values`);
  }
}

if (problems.length) {
  console.error(`variants.json:\n${problems.join("\n")}`);
  process.exit(1);
}
const sorted = Object.fromEntries(Object.keys(manifest).sort().map((k) => [k, manifest[k]]));
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, JSON.stringify(sorted, null, 2) + "\n");
console.log(`variants.json: ${Object.keys(sorted).length} components, ${Object.values(sorted).reduce((n, m) => n + Object.keys(m.props).length, 0)} props`);
