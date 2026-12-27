import fs from "node:fs";

const name = fs.readdirSync("/input")[0];
const text = fs.readFileSync("/input/" + name, "utf8");
const lines = text.split("\n");
if (!text || text.endsWith("\n")) {
  lines.pop();
}
const output = lines
  .map((line) => [...line].reverse().join("") + "\n")
  .join("");
fs.writeFileSync("/output/" + name.replace(".in", ".out"), output);
