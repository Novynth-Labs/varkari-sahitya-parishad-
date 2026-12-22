// Lists every "TODO:" in content/ and messages/ as file:line.
// Same as: grep -rn "TODO:" content messages
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

let count = 0;
for (const root of ["content", "messages"]) {
  for (const entry of readdirSync(root, { recursive: true, withFileTypes: true })) {
    if (!entry.isFile()) continue;
    const file = join(entry.parentPath, entry.name);
    readFileSync(file, "utf8").split("\n").forEach((line, index) => {
      if (!line.includes("TODO:")) return;
      count += 1;
      console.log(`${file}:${index + 1}  ${line.trim()}`);
    });
  }
}
console.log(`\n${count} TODO(s)`);
