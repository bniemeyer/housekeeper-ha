// Parse every inline <script> in the given HTML files; fail on a syntax error.
const fs = require("fs");
const vm = require("vm");
let bad = 0;
for (const file of process.argv.slice(2)) {
  const html = fs.readFileSync(file, "utf8");
  for (const m of html.matchAll(/<script\b(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)) {
    const line = html.slice(0, m.index).split("\n").length;
    try { new vm.Script(m[1], { filename: file, lineOffset: line - 1 }); }
    catch (e) { bad++; console.error(e.stack.split("\n").slice(0, 5).join("\n")); }
  }
}
process.exit(bad ? 1 : 0);
