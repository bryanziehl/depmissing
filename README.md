# depmissing

Undeclared dependency detection for Node.js projects.

`depmissing` answers a simple question:

**Which modules are used in the codebase but missing from package.json?**

Modern JavaScript projects sometimes import modules that are available locally but never formally declared in the project manifest.  
This can happen through global installs, stale environments, or undeclared dependencies left behind during development.

`depmissing` scans project source files and reports external modules that are imported in code but missing from `package.json`.

---

## Installation

Global install:

npm install -g depmissing


Or run using npx:

npx depmissing


---

## Usage

Run the tool from the root of a Node.js project containing a `package.json`.

depmissing


---

## Example

Example command:

depmissing


Example output:

Undeclared Dependencies Detected

lodash


---

## Purpose

Projects can silently depend on modules that are never declared in the manifest.

`depmissing` identifies imports used in source code that are not present in `package.json`, helping developers:

- catch missing dependency declarations
- avoid CI and deployment failures
- reduce hidden environment assumptions
- keep dependency manifests accurate

---

## Troubleshooting

### Command not found (Windows)

If `depmissing` is not recognized after installation, your npm global bin directory may not be in your PATH.

Check your npm prefix:

npm config get prefix


Ensure the returned directory is included in your PATH.

Alternatively run the tool with:

npx depmissing


---

## Current Features

- `package.json` dependency parsing
- project source scanning
- AST-based import detection
- undeclared dependency reporting

---

## Planned Improvements

- TypeScript and JSX support
- additional module resolution edge cases
- JSON output for CI