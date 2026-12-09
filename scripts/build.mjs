import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import * as esbuild from "esbuild";

const rootDir = process.cwd();
const distDir = path.join(rootDir, "dist");
const assetsDir = path.join(distDir, "assets");

fs.rmSync(distDir, { recursive: true, force: true });
fs.mkdirSync(assetsDir, { recursive: true });

// 1. Bundle React + JSX with esbuild
await esbuild.build({
  entryPoints: [path.join(rootDir, "src", "main.jsx")],
  bundle: true,
  minify: true,
  sourcemap: true,
  format: "esm",
  jsx: "automatic",
  target: ["es2020"],
  outfile: path.join(assetsDir, "app.js"),
  define: {
    "process.env.NODE_ENV": '"production"',
  },
  loader: { ".css": "empty" },
});

// 2. Compile Tailwind CSS (pure JS, no native .node addons)
execFileSync(
  process.execPath,
  [
    path.join(rootDir, "node_modules", "tailwindcss", "lib", "cli.js"),
    "-i",
    path.join(rootDir, "src", "index.css"),
    "-o",
    path.join(assetsDir, "styles.css"),
    "--minify",
  ],
  { stdio: "inherit" }
);

// 3. Copy public/ assets if present
const publicDir = path.join(rootDir, "public");
if (fs.existsSync(publicDir)) {
  fs.cpSync(publicDir, distDir, { recursive: true });
}

// 4. Generate dist/index.html
const rawHtml = fs.readFileSync(path.join(rootDir, "index.html"), "utf8");
const builtHtml = rawHtml
  .replace(
    "</head>",
    `    <link rel="stylesheet" href="./assets/styles.css" />\n  </head>`
  )
  .replace(
    /<script\s+type="module"\s+src="\/src\/main\.jsx"\s*><\/script>/i,
    `<script type="module" src="./assets/app.js"></script>`
  );

fs.writeFileSync(path.join(distDir, "index.html"), builtHtml, "utf8");
console.log("Build complete: dist/");
