import { spawn } from "node:child_process";

const isWin = process.platform === "win32";

const services = [
  { name: "server", prefix: "\x1b[36m[server]\x1b[0m", dir: "server" },
  { name: "client", prefix: "\x1b[32m[client]\x1b[0m", dir: "client" },
];

const children = new Map();
let shuttingDown = false;

function writePrefixed(stream, prefix, chunk) {
  const lines = chunk.toString().split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (i === lines.length - 1 && line === "") continue;
    stream.write(`${prefix} ${line}\n`);
  }
}

function killChildTree(child) {
  if (!child || child.exitCode !== null || child.killed) return;
  if (isWin && child.pid) {
    spawn("taskkill", ["/pid", String(child.pid), "/T", "/F"], { stdio: "ignore" });
    return;
  }
  child.kill("SIGTERM");
}

function shutdown(exitCode = 0) {
  if (shuttingDown) return;
  shuttingDown = true;
  for (const child of children.values()) {
    killChildTree(child);
  }
  setTimeout(() => process.exit(exitCode), 250);
}

for (const svc of services) {
  const child = isWin
    ? spawn("cmd.exe", ["/d", "/s", "/c", `npm --prefix ${svc.dir} run dev`], {
        stdio: ["inherit", "pipe", "pipe"],
      })
    : spawn("npm", ["--prefix", svc.dir, "run", "dev"], {
        stdio: ["inherit", "pipe", "pipe"],
      });

  children.set(svc.name, child);

  child.stdout?.on("data", (chunk) => writePrefixed(process.stdout, svc.prefix, chunk));
  child.stderr?.on("data", (chunk) => writePrefixed(process.stderr, svc.prefix, chunk));

  child.on("exit", (code) => {
    if (shuttingDown) return;
    if (code && code !== 0) {
      console.error(`${svc.prefix} exited with code ${code}`);
      shutdown(code);
    } else if ([...children.values()].every((c) => c.exitCode !== null)) {
      process.exit(0);
    }
  });
}

process.on("SIGINT", () => shutdown(0));
process.on("SIGTERM", () => shutdown(0));
