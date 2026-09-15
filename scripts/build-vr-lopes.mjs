import { cpSync, existsSync, rmSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));
const workspaceRoot = path.resolve(projectRoot, "..");
const siteRoot = path.join(workspaceRoot, "artifacts", "vr-lopes");
const siteDist = path.join(siteRoot, "dist");
const workspaceDist = path.join(workspaceRoot, "dist");
const packageManager = "pnpm";

const result = spawnSync(
  packageManager,
  ["--filter", "@workspace/vr-lopes", "run", "build"],
  {
    cwd: workspaceRoot,
    stdio: "inherit",
    shell: process.platform === "win32",
  },
);

if (result.error) throw result.error;
if (result.status !== 0) process.exit(result.status ?? 1);
if (!existsSync(path.join(siteDist, "server", "index.js"))) {
  throw new Error("VR Lopes build did not produce artifacts/vr-lopes/dist/server/index.js");
}

rmSync(workspaceDist, { recursive: true, force: true });
cpSync(siteDist, workspaceDist, { recursive: true, dereference: true });
