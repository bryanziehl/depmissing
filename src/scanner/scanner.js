/*
depmissing

Source scanner.

Walks project source files and extracts module imports.

Target ecosystem: Node.js (npm)

https://github.com/bryanziehl/depmissing
*/



const fs = require("fs");
const path = require("path");
const parser = require("@babel/parser");

function scanFile(filePath) {
  const code = fs.readFileSync(filePath, "utf8");

  const ast = parser.parse(code, {
    sourceType: "unambiguous",
    plugins: []
  });

  const imports = new Set();

  for (const node of ast.program.body) {

    if (node.type === "ImportDeclaration") {
      imports.add(node.source.value);
    }

    if (
      node.type === "VariableDeclaration" ||
      node.type === "ExpressionStatement"
    ) {
      const text = code.slice(node.start, node.end);

      const requireMatch = text.match(/require\(["']([^"']+)["']\)/);

      if (requireMatch) {
        imports.add(requireMatch[1]);
      }
    }
  }

  return imports;
}

function scanDirectory(dir, results = new Set()) {
  const entries = fs.readdirSync(dir);

  for (const entry of entries) {
    const fullPath = path.join(dir, entry);

    if (
      entry === "node_modules" ||
      entry === ".git" ||
      entry === "dist" ||
      entry === "build" ||
      entry === "coverage"
    ) {
      continue;
    }

    const stat = fs.statSync(fullPath);

    if (stat.isDirectory()) {
      scanDirectory(fullPath, results);
    }

    if (stat.isFile() && fullPath.endsWith(".js")) {
      const imports = scanFile(fullPath);

      for (const mod of imports) {
        results.add(mod);
      }
    }
  }

  return results;
}

module.exports = {
  scanDirectory
};
