import { readFileSync } from "node:fs";

export function readExecutionProfile() {
  try {
    const settings = JSON.parse(
      readFileSync(new URL("../.sites-runtime/execution-profile.json", import.meta.url), "utf8"),
    );
    if (!["managed-linux", "portable"].includes(settings?.executionProfile)) {
      throw new Error("Invalid local execution profile; rerun the Sites plugin's configure-execution-profile.mjs.");
    }
    return settings.executionProfile;
  } catch (error) {
    if (error?.code === "ENOENT") return "portable";
    throw error;
  }
}
