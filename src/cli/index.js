#!/usr/bin/env node
/*
depmissing

Detect imports used in source code that are missing from package.json.

Target ecosystem: Node.js (npm)

https://github.com/bryanziehl/depmissing
*/



const { loadManifest } = require("../parser/manifest");
const { scanDirectory } = require("../scanner/scanner");
const { findMissing } = require("../compare/compare");

console.log("depmissing — undeclared dependency detector\n");

try {

  const manifest = loadManifest();
  const imports = scanDirectory(process.cwd());

  const missing = findMissing(imports, manifest);

  if (missing.length === 0) {

    console.log("No undeclared dependencies detected");

  } else {

    console.log("Undeclared Dependencies Detected\n");

    for (const dep of missing) {
      console.log(dep);
    }

  }

} catch (err) {

  console.error("Error:", err.message);

}
