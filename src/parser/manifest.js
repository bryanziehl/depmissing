/*
depmissing

Manifest parser.

Reads package.json and extracts declared dependencies.

Target ecosystem: Node.js (npm)

https://github.com/bryanziehl/depmissing
*/



const fs = require("fs");
const path = require("path");

function loadManifest(projectRoot = process.cwd()) {
  const manifestPath = path.join(projectRoot, "package.json");

  if (!fs.existsSync(manifestPath)) {
    throw new Error("package.json not found in project root");
  }

  const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));

  const dependencies = manifest.dependencies || {};
  const devDependencies = manifest.devDependencies || {};

  return {
    dependencies: new Set(Object.keys(dependencies)),
    devDependencies: new Set(Object.keys(devDependencies))
  };
}

module.exports = {
  loadManifest
};
