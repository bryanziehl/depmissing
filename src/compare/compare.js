/*
depmissing

Dependency comparison engine.

Identifies modules imported in source code but not declared in package.json.

Target ecosystem: Node.js (npm)

https://github.com/bryanziehl/depmissing
*/



function findMissing(imports, manifest) {

  const declared = new Set([
    ...manifest.dependencies,
    ...manifest.devDependencies
  ]);

  const missing = [];

  for (const mod of imports) {

    const root = mod.split("/")[0];

    if (!declared.has(root)) {
      missing.push(root);
    }
  }

  return [...new Set(missing)];
}

module.exports = {
  findMissing
};
