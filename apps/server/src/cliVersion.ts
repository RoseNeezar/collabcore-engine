// A static JSON import: rolldown drops the manifest's named exports from the shared chunk when
// binMain reads `.default` off a dynamic `import("../package.json")`, breaking the whole bundle.
import packageJson from "../package.json" with { type: "json" };

/** The bare version, for the app that bundles this engine. */
export function printCliVersion(): void {
  process.stdout.write(`${packageJson.version}\n`);
}
