import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const name = readdirSync("/input")[0];
const text = readFileSync("/input/" + name, "utf8");
const lines = text.split("\n");
if (!text || text.endsWith("\n")) {
  lines.pop();
}
const output = lines
  .map((line) => [...line].reverse().join("") + "\n")
  .join("");
writeFileSync("/output/" + name.replace(".in", ".out"), output);
