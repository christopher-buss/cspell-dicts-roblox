import { spawnSync } from "node:child_process";
import { existsSync, readFileSync, rmSync } from "node:fs";
import process from "node:process";

function removeOldLintStagedHook(): void {
	const { stdout } = spawnSync("git", ["rev-parse", "--git-path", "hooks/pre-commit"], {
		encoding: "utf8",
	});
	const hook = stdout.trim();
	if (existsSync(hook) && readFileSync(hook, "utf8").includes("SKIP_SIMPLE_GIT_HOOKS")) {
		rmSync(hook);
	}
}

if (existsSync(".git")) {
	removeOldLintStagedHook();

	const { error, status } = spawnSync("hk", ["install", "--mise"], { stdio: "inherit" });
	if (error) {
		console.log("Skipped the pre-commit hook, because hk is not installed.");
	} else if (status !== 0) {
		process.exitCode = 1;
	}
}
