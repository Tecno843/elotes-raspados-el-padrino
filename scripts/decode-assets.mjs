import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
const manifest = JSON.parse(readFileSync("assets-base64/manifest.json", "utf8"));
for (const [name, rel] of Object.entries(manifest)) {
  const dest = join("public", rel);
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, Buffer.from(readFileSync(join("assets-base64", name), "utf8"), "base64"));
}
