// Pure-JS git push using isomorphic-git + node-fetch
// No system Git installation required.

const path = require("path");
const fs   = require("fs");

async function main() {
  // Install deps if missing
  const needInstall = !fs.existsSync("node_modules/isomorphic-git") ||
                      !fs.existsSync("node_modules/node-fetch");
  if (needInstall) {
    console.log("Installing isomorphic-git and node-fetch...");
    require("child_process").execSync(
      "npm install --save-dev isomorphic-git node-fetch@2",
      { stdio: "inherit", cwd: __dirname }
    );
  }

  const git    = require("isomorphic-git");
  const http   = require("isomorphic-git/http/node");
  const dir    = __dirname;

  const REMOTE = "https://github.com/issahakualhassanlabbo-ship-it/saha-delivery-web.git";
  const AUTHOR = { name: "SAHA Delivery", email: "sahacompanylimited58@gmail.com" };

  // ── 1. Init ──────────────────────────────────────────────────────────
  console.log("\n[1/6] Initializing repository...");
  await git.init({ fs, dir, defaultBranch: "main" });

  // ── 2. Stage all files ───────────────────────────────────────────────
  console.log("[2/6] Staging all files...");
  await git.add({ fs, dir, filepath: "." });

  // ── 3. Commit ────────────────────────────────────────────────────────
  console.log("[3/6] Creating initial commit...");
  const sha = await git.commit({
    fs, dir,
    author: AUTHOR,
    message: "Initial commit: Completed Phase 1 launch version for SAHA Delivery",
  });
  console.log("     Commit SHA:", sha);

  // ── 4. Add remote ────────────────────────────────────────────────────
  console.log("[4/6] Setting remote origin...");
  const remotes = await git.listRemotes({ fs, dir });
  if (remotes.find(r => r.remote === "origin")) {
    await git.deleteRemote({ fs, dir, remote: "origin" });
  }
  await git.addRemote({ fs, dir, remote: "origin", url: REMOTE });

  // ── 5. Push ──────────────────────────────────────────────────────────
  console.log("[5/6] Pushing to GitHub...");
  console.log("      NOTE: GitHub requires authentication.");
  console.log("      Set env vars GITHUB_TOKEN or GIT_USERNAME + GIT_PASSWORD before running.");
  console.log("      Or use: set GITHUB_TOKEN=your_pat_here");

  const token    = process.env.GITHUB_TOKEN;
  const username = process.env.GIT_USERNAME || "git";
  const password = process.env.GIT_PASSWORD || token;

  if (!token && !password) {
    console.error("\nERROR: No GitHub credentials found.");
    console.error("Please run: set GITHUB_TOKEN=<your_personal_access_token>");
    console.error("Then run this script again.");
    process.exit(1);
  }

  const result = await git.push({
    fs, http, dir,
    remote: "origin",
    ref: "main",
    onAuth: () => ({ username, password }),
    onAuthFailure: () => {
      console.error("Authentication failed. Check your GITHUB_TOKEN.");
      return { cancel: true };
    },
    onProgress: (p) => {
      if (p.total) process.stdout.write(`\r     ${p.phase}: ${p.loaded}/${p.total}`);
    },
  });

  console.log("\n[6/6] Push complete!");
  console.log("      ok:", result.ok);
  if (result.errors) console.error("Errors:", result.errors);
  console.log("\n✅ Repository pushed to:", REMOTE);
}

main().catch(err => {
  console.error("\nFatal error:", err.message || err);
  process.exit(1);
});
