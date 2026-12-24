// Dev runner: watch Tailwind CSS and restart the Express server on server file changes.
const { spawn } = require("node:child_process");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const isWindows = process.platform === "win32";

function run(command, args, options = {}) {
  return spawn(command, args, {
    cwd: root,
    stdio: "inherit",
    ...options,
  });
}

const css = run(
  isWindows ? "npx.cmd" : "npx",
  ["tailwindcss", "-i", "./src/styles/app.css", "-o", "./public/css/app.css", "--watch"],
  { shell: isWindows },
);

const server = run(process.execPath, ["--watch", "server.js"]);

function shutdown() {
  css.kill();
  server.kill();
  process.exit(0);
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
css.on("exit", (code) => {
  if (code && code !== 0) {
    server.kill();
    process.exit(code);
  }
});
server.on("exit", (code) => {
  css.kill();
  process.exit(code || 0);
});
