// Push SAHA project to GitHub using Contents API (works on empty repos)
// No system Git required. Uses standard HTTPS PUT requests.

process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0"; // bypass TLS inspection proxy

const fs    = require("fs");
const path  = require("path");
const https = require("https");

const TOKEN  = process.env.GITHUB_TOKEN;
const OWNER  = "issahakualhassanlabbo-ship-it";
const REPO   = "saha-delivery-web";
const BRANCH = "main";
const AUTHOR = { name: "SAHA Delivery", email: "sahacompanylimited58@gmail.com" };
const ROOT   = path.resolve(__dirname);

if (!TOKEN) { console.error("Set GITHUB_TOKEN env var first."); process.exit(1); }

// ── Ignore patterns ──────────────────────────────────────────────────────
const IGNORE = [
  "node_modules", ".next", ".git", ".vercel", "out", "build", "coverage",
  "git-push.js", "git-push.ps1", "git-push-api.js", "find-git.ps1", "copy-new.ps1",
];
function shouldIgnore(rel) {
  const parts = rel.replace(/\\/g, "/").split("/");
  return IGNORE.some(ig => parts.some(p => ig.startsWith("*.") ? p.endsWith(ig.slice(1)) : p === ig));
}

// ── HTTP helper ──────────────────────────────────────────────────────────
function apiReq(method, endpoint, body, timeoutMs) {
  timeoutMs = timeoutMs || 60000;
  return new Promise(function(resolve, reject) {
    var data = body ? JSON.stringify(body) : null;
    var headers = {
      "Authorization": "Bearer " + TOKEN,
      "User-Agent":    "saha-push/2.0",
      "Accept":        "application/vnd.github+json",
      "Content-Type":  "application/json",
    };
    if (data) headers["Content-Length"] = Buffer.byteLength(data);
    var req = https.request({
      hostname: "api.github.com",
      path:     "/repos/" + OWNER + "/" + REPO + endpoint,
      method:   method,
      headers:  headers,
      timeout:  timeoutMs,
    }, function(res) {
      var raw = "";
      res.on("data", function(c) { raw += c; });
      res.on("end", function() {
        try { resolve({ status: res.statusCode, body: JSON.parse(raw) }); }
        catch(e) { resolve({ status: res.statusCode, body: raw }); }
      });
    });
    req.on("error",   reject);
    req.on("timeout", function() { req.destroy(); reject(new Error("Timeout on " + method + " " + endpoint)); });
    if (data) req.write(data);
    req.end();
  });
}

function apiUser(method, p, body) {
  return new Promise(function(resolve, reject) {
    var data = body ? JSON.stringify(body) : null;
    var headers = {
      "Authorization": "Bearer " + TOKEN, "User-Agent": "saha-push/2.0",
      "Accept": "application/vnd.github+json", "Content-Type": "application/json",
    };
    if (data) headers["Content-Length"] = Buffer.byteLength(data);
    var req = https.request({ hostname: "api.github.com", path: p, method: method, headers: headers, timeout: 30000 },
      function(res) {
        var raw = ""; res.on("data", function(c) { raw += c; });
        res.on("end", function() { try { resolve({ status: res.statusCode, body: JSON.parse(raw) }); } catch(e) { resolve({ status: res.statusCode, body: raw }); } });
      });
    req.on("error", reject); req.on("timeout", function() { req.destroy(); reject(new Error("Timeout")); });
    if (data) req.write(data); req.end();
  });
}

// ── Collect files ────────────────────────────────────────────────────────
function collectFiles(dir, base) {
  base = base || "";
  var results = [];
  fs.readdirSync(dir).forEach(function(name) {
    var rel  = base ? base + "/" + name : name;
    var full = path.join(dir, name);
    if (shouldIgnore(rel)) return;
    var stat = fs.statSync(full);
    if (stat.isDirectory()) {
      results = results.concat(collectFiles(full, rel));
    } else {
      results.push({ rel: rel.replace(/\\/g, "/"), full: full, size: stat.size });
    }
  });
  return results;
}

var sleep = function(ms) { return new Promise(function(r) { setTimeout(r, ms); }); };

async function main() {
  console.log("=== SAHA GitHub Push via Contents API ===\n");

  // 1. Check repo
  console.log("[1] Checking repo " + OWNER + "/" + REPO + "...");
  var repoRes = await apiReq("GET", "", null);
  if (repoRes.status === 404) {
    console.log("    Creating repo...");
    var cr = await apiUser("POST", "/user/repos", {
      name: REPO, private: false, auto_init: false,
      description: "SAHA COMPANY LIMITED - Phase 1 Delivery Website",
    });
    if (cr.status !== 201) { console.error("Create failed:", cr.body.message); process.exit(1); }
    console.log("    Created.");
  } else {
    console.log("    Exists. default_branch:", repoRes.body.default_branch || "(none - empty)");
  }

  // 2. Collect files
  console.log("\n[2] Collecting files...");
  var files = collectFiles(ROOT);
  // Text files first so repo initialises before binary uploads
  files.sort(function(a, b) {
    var aB = /\.(png|jpg|jpeg|gif|ico|mp4|webm)$/i.test(a.rel) ? 1 : 0;
    var bB = /\.(png|jpg|jpeg|gif|ico|mp4|webm)$/i.test(b.rel) ? 1 : 0;
    return aB - bB;
  });
  console.log("    Found " + files.length + " files.");

  // 3. Upload
  console.log("\n[3] Uploading via Contents API...");
  var ok = 0, skipped = 0;

  for (var i = 0; i < files.length; i++) {
    var f       = files[i];
    var rel     = f.rel;
    var full    = f.full;
    var size    = f.size;
    var encoded = fs.readFileSync(full).toString("base64");
    var kb      = (size / 1024).toFixed(1);

    if (size > 50 * 1024 * 1024) {
      console.log("    SKIP (>50MB): " + rel);
      skipped++; continue;
    }

    // Get existing SHA if file already on branch
    var existingSha = null;
    var getRes = await apiReq("GET", "/contents/" + rel, null, 20000).catch(function() { return null; });
    if (getRes && getRes.status === 200 && !Array.isArray(getRes.body)) {
      existingSha = getRes.body.sha;
    }

    var payload = {
      message: "chore: add " + rel,
      content: encoded,
      branch:  BRANCH,
      author:  Object.assign({}, AUTHOR, { date: new Date().toISOString() }),
    };
    if (existingSha) payload.sha = existingSha;

    var timeout = size > 500 * 1024 ? 120000 : 45000;
    var success = false;
    var attempts = 0;

    while (attempts < 3 && !success) {
      attempts++;
      try {
        var res = await apiReq("PUT", "/contents/" + rel, payload, timeout);
        if (res.status === 200 || res.status === 201) {
          process.stdout.write("\r    [" + (i+1) + "/" + files.length + "] OK: " + rel + " (" + kb + "KB)           \n");
          ok++; success = true;
        } else {
          console.error("\n    ERROR [" + res.status + "] " + rel + ": " + (res.body.message || JSON.stringify(res.body)));
          break;
        }
      } catch(err) {
        if (attempts < 3) {
          process.stdout.write("\r    Retry " + attempts + "/3: " + rel + "...");
          await sleep(2000 * attempts);
        } else {
          console.error("\n    FAIL " + rel + ": " + err.message);
          skipped++;
        }
      }
    }
  }

  console.log("\n\n    Upload done: " + ok + " OK, " + skipped + " skipped.");
  console.log("\nSUCCESS: https://github.com/" + OWNER + "/" + REPO);
}

main().catch(function(err) { console.error("Fatal:", err.message); process.exit(1); });
