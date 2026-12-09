import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import * as esbuild from "esbuild";

const rootDir = process.cwd();
const distDir = path.join(rootDir, "dist");
const assetsDir = path.join(distDir, "assets");

fs.mkdirSync(assetsDir, { recursive: true });

const rawHtml = fs.readFileSync(path.join(rootDir, "index.html"), "utf8");
const devHtml = rawHtml
  .replace(
    "</head>",
    `    <link rel="stylesheet" href="./assets/styles.css" />\n  </head>`
  )
  .replace(
    /<script\s+type="module"\s+src="\/src\/main\.jsx"\s*><\/script>/i,
    `<script type="module" src="./assets/app.js"></script>`
  );
fs.writeFileSync(path.join(distDir, "index.html"), devHtml, "utf8");

const publicDir = path.join(rootDir, "public");
if (fs.existsSync(publicDir)) {
  fs.cpSync(publicDir, distDir, { recursive: true });
}

// Watch Tailwind CSS
const tw = spawn(
  process.execPath,
  [
    path.join(rootDir, "node_modules", "tailwindcss", "lib", "cli.js"),
    "-i",
    path.join(rootDir, "src", "index.css"),
    "-o",
    path.join(assetsDir, "styles.css"),
    "--watch",
  ],
  { stdio: "inherit" }
);

const ctx = await esbuild.context({
  entryPoints: [path.join(rootDir, "src", "main.jsx")],
  bundle: true,
  sourcemap: true,
  format: "esm",
  jsx: "automatic",
  target: ["es2020"],
  outfile: path.join(assetsDir, "app.js"),
  define: {
    "process.env.NODE_ENV": '"development"',
  },
  loader: { ".css": "empty" },
});

await ctx.watch();

let port = Number(process.env.PORT) || 5175;
for (let attempt = 0; attempt < 10; attempt++) {
  try {
    const server = await ctx.serve({
      servedir: distDir,
      port: port + attempt,
    });
    port = server.port;
    break;
  } catch (err) {
    if (attempt === 9) throw err;
  }
}

console.log(`Web2Hub Quiz dev server running at http://localhost:${port}`);

process.on("SIGINT", async () => {
  tw.kill();
  await ctx.dispose();
  process.exit(0);
});
