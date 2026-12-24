#!/usr/bin/env node
// oxlint-disable effecttsgo/node-builtin-import, effecttsgo/global-console -- A one-shot script; synchronous Node APIs keep it small.
/**
 * TRADEMARK.md forbids the upstream product name in a fork. Run this again after each merge.
 * Package names, T3CODE_* names, cookies, storage keys and MCP tool names stay as they are.
 */
import * as NodeChildProcess from "node:child_process";
import * as NodeFS from "node:fs";
import * as NodeModule from "node:module";
import * as NodePath from "node:path";
import * as NodeURL from "node:url";

type TypeScript =
  typeof import("../node_modules/.pnpm/node_modules/typescript/lib/typescript.d.ts");
type TypeScriptNode =
  import("../node_modules/.pnpm/node_modules/typescript/lib/typescript.d.ts").Node;

const root = NodeURL.fileURLToPath(new URL("..", import.meta.url));
const require = NodeModule.createRequire(
  NodePath.join(root, "node_modules/.pnpm/node_modules/typescript/package.json"),
);
const ts = require("typescript") as TypeScript;

const COMMANDS =
  "app|auth|browser|connect|environment|feedback|install|link|logs|pair|policy|project|serve|service|start|status|theme|thread|triage|uninstall|up|update|workflow";

function rebrand(text: string): string {
  // The credit to the original project must keep its name.
  if (text.includes("unofficial fork")) return text;
  return (
    text
      .replaceAll("T3 Code", "CollabCore")
      .replaceAll("T3 Chat", "Rose")
      // `T3.workflow`, `T3-INSIGHT` and a PowerShell namespace are identifiers.
      .replace(/(?<![\w./@$-]|Namespace )T3(?![\w/]|\.\w|-[A-Z])/g, "CollabCore")
      .replace(
        new RegExp(String.raw`(?<![\w./@$-])(?:npx )?t3 (?=(?:${COMMANDS})\b|--)`, "g"),
        "collabcore-engine ",
      )
  );
}

function rebrandSource(path: string, source: string): string {
  const file = ts.createSourceFile(
    path,
    source,
    ts.ScriptTarget.Latest,
    false,
    path.endsWith("x") ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
  );
  const edits: Array<{ start: number; end: number; text: string }> = [];
  const visit = (node: TypeScriptNode): void => {
    if (
      ts.isStringLiteralLike(node) ||
      ts.isTemplateHead(node) ||
      ts.isTemplateMiddleOrTemplateTail(node) ||
      ts.isJsxText(node) ||
      ts.isRegularExpressionLiteral(node)
    ) {
      const start = node.getStart(file);
      const text = source.slice(start, node.end);
      const next = rebrand(text);
      if (next !== text) edits.push({ start, end: node.end, text: next });
    }
    ts.forEachChild(node, visit);
  };
  visit(file);
  return edits.reduceRight(
    (result, edit) => result.slice(0, edit.start) + edit.text + result.slice(edit.end),
    source,
  );
}

const catalogDir = "apps/web/src/i18n/translations";
const listed = NodeChildProcess.execFileSync(
  "git",
  ["ls-files", "apps/server", "apps/web", "packages", "skills"],
  { cwd: root, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 },
).split("\n");

for (const path of listed) {
  if (path.startsWith(catalogDir) || path.includes("/deps/")) continue;
  const isCode = /\.tsx?$/.test(path);
  if (!isCode && !/\.(html|webmanifest|md|ps1|sh)$/.test(path)) continue;
  const absolute = NodePath.join(root, path);
  if (!NodeFS.existsSync(absolute)) continue;
  const source = NodeFS.readFileSync(absolute, "utf8");
  if (!/T3|t3 /.test(source)) continue;
  const next = isCode ? rebrandSource(path, source) : rebrand(source);
  if (next !== source) {
    NodeFS.writeFileSync(absolute, next);
    console.log(path);
  }
}

// A catalog key is a hash of the English text, so a renamed message gets a new key. Generate the
// new keys, then carry each translation over by matching the English text.
type Catalog = Record<string, unknown>;
const catalogs = NodeFS.readdirSync(NodePath.join(root, catalogDir));
const readCatalog = (name: string) =>
  JSON.parse(NodeFS.readFileSync(NodePath.join(root, catalogDir, name), "utf8")) as Catalog;
const before = new Map(catalogs.map((name) => [name, readCatalog(name)]));
NodeChildProcess.execFileSync(
  process.execPath,
  [NodePath.join(root, "apps/web/node_modules/gt/bin/main.js"), "generate"],
  { cwd: NodePath.join(root, "apps/web"), stdio: "inherit" },
);
const oldEnglish = before.get("en.json") ?? {};
const newKeys = new Map<string, Array<string>>();
for (const [key, english] of Object.entries(readCatalog("en.json"))) {
  if (key in oldEnglish) continue;
  const text = JSON.stringify(english);
  newKeys.set(text, [...(newKeys.get(text) ?? []), key]);
}
for (const [name, old] of before) {
  if (name === "en.json") continue;
  const next = readCatalog(name);
  for (const [key, english] of Object.entries(oldEnglish)) {
    if (!(key in old)) continue;
    for (const newKey of newKeys.get(rebrand(JSON.stringify(english))) ?? []) {
      next[newKey] = JSON.parse(rebrand(JSON.stringify(old[key])));
    }
  }
  // German and Swedish join the name to the next word with a hyphen.
  const text = JSON.stringify(next, null, 2)
    .replace(/T3-Code(?!\w)/g, "CollabCore")
    .replace(/T3[- ]Chat(?!\w)/g, "Rose")
    .replace(/(?<![\w./@$-])T3-(?=\p{L})/gu, "CollabCore-");
  NodeFS.writeFileSync(NodePath.join(root, catalogDir, name), `${text}\n`);
}
