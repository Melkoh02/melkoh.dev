// Copies the app menu into every app. They must be in folders next to this one.
// "node app-menu/share.js swap" does one, and "--check" only says which copies are old.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { APPS as LIST } from "./app-menu.js";

const SCRIPT = "app-menu.js";
const BOTH = [SCRIPT, "app-menu.d.ts"];
/** Froggy is a phone app too, so it draws its own menu from the list alone. */
const DATA = "apps.json";
const APPS = {
  "video-editor": ["src/app-menu", BOTH],
  snap: ["src/app-menu", BOTH],
  swap: ["src/app-menu", BOTH],
  step: ["src/app-menu", BOTH],
  skip: ["src/app-menu", BOTH],
  games: ["shared", [SCRIPT]],
  "self-tracker": ["src/app-menu", BOTH],
  "family-tree": ["src/app-menu", BOTH],
  "my-wallet": ["src/constants", [DATA]],
};

const here = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const check = args.includes("--check");
const names = args.filter(arg => !arg.startsWith("--"));

for (const name of names.length ? names : Object.keys(APPS)) {
  const project = join(here, "../..", name);
  if (!APPS[name] || !existsSync(project)) {
    console.error(`${name}: no such app here`);
    process.exitCode = 1;
    continue;
  }
  const [folder, files] = APPS[name];
  for (const file of files) {
    const text =
      file === DATA
        ? `${JSON.stringify(LIST, null, 2)}\n`
        : readFileSync(join(here, file), "utf8").replaceAll("\r\n", "\n");
    const to = join(project, folder, file);
    const same =
      existsSync(to) &&
      readFileSync(to, "utf8").replaceAll("\r\n", "\n") === text;
    if (same) continue;
    if (check) {
      console.log(`${name}: ${file} is old or missing`);
      process.exitCode = 1;
    } else {
      mkdirSync(dirname(to), { recursive: true });
      writeFileSync(to, text);
      console.log(`${name}: copied ${file}`);
    }
  }
}
