var __defProp = Object.defineProperty;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
var __esm = (fn, res, err) => function __init() {
  if (err) throw err[0];
  try {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
  } catch (e) {
    throw err = [e], e;
  }
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// quartz/cfg.ts
var SIDEBAR_MODES;
var init_cfg = __esm({
  "quartz/cfg.ts"() {
    "use strict";
    SIDEBAR_MODES = ["fit", "scroll", "static"];
  }
});

// quartz/cli/subprocess.js
import { execFile, execFileSync } from "node:child_process";
import { promisify } from "node:util";
function assertCommit(commit) {
  if (typeof commit !== "string" || !/^[0-9a-f]{7,64}$/i.test(commit)) {
    throw new Error(`Invalid commit ${JSON.stringify(commit)}: expected a hexadecimal SHA`);
  }
  return commit;
}
function assertRef(ref) {
  const invalid = typeof ref !== "string" || ref === "" || ref === "@" || ref.startsWith("-") || ref.startsWith("/") || /[\s\x00-\x1f\x7f~^:?*[\\]/.test(ref) || ref.includes("..") || ref.includes("@{") || ref.includes("//") || /(^|\/)\./.test(ref) || /[/.]$/.test(ref) || ref.endsWith(".lock");
  if (invalid) throw new Error(`Invalid git ref ${JSON.stringify(ref)}`);
  return ref;
}
function assertRepoUrl(url) {
  if (typeof url !== "string" || url === "" || url.startsWith("-") || /[\x00-\x1f\x7f]/.test(url)) {
    throw new Error(`Invalid repository ${JSON.stringify(url)}`);
  }
  return url;
}
function assertNpmSpec(spec) {
  if (typeof spec !== "string") throw new Error(`Invalid npm package ${JSON.stringify(spec)}`);
  const at = spec.lastIndexOf("@");
  const hasVersion = at > 0;
  const name = hasVersion ? spec.slice(0, at) : spec;
  const version = hasVersion ? spec.slice(at + 1) : void 0;
  if (!NPM_NAME.test(name) || name.length > 214 || version !== void 0 && (version === "" || !NPM_VERSION.test(version))) {
    throw new Error(`Invalid npm package ${JSON.stringify(spec)}`);
  }
  return spec;
}
function options(opts = {}, timeout) {
  return {
    cwd: opts.cwd,
    env: opts.env,
    encoding: "utf8",
    stdio: opts.stdio ?? "pipe",
    timeout: opts.timeout ?? timeout,
    maxBuffer: MAX_BUFFER,
    windowsHide: true
  };
}
function git(args, opts) {
  return execFileSync("git", args, options(opts, GIT_TIMEOUT_MS)) ?? "";
}
function npmCommand(args, platform = process.platform) {
  if (platform !== "win32") return { file: "npm", args, shell: false };
  const quoted = args.map((arg) => {
    if (!WINDOWS_SHELL_SAFE.test(arg)) {
      throw new Error(`Refusing to pass ${JSON.stringify(arg)} to npm through the Windows shell`);
    }
    return `"${arg}"`;
  });
  return { file: "npm.cmd", args: quoted, shell: true };
}
function npm(args, opts) {
  const cmd = npmCommand(args);
  return execFileSync(cmd.file, cmd.args, { ...options(opts, NPM_TIMEOUT_MS), shell: cmd.shell }) ?? "";
}
var execFileAsync, GIT_TIMEOUT_MS, NPM_TIMEOUT_MS, MAX_BUFFER, NPM_NAME, NPM_VERSION, WINDOWS_SHELL_SAFE;
var init_subprocess = __esm({
  "quartz/cli/subprocess.js"() {
    "use strict";
    execFileAsync = promisify(execFile);
    GIT_TIMEOUT_MS = 12e4;
    NPM_TIMEOUT_MS = 6e5;
    MAX_BUFFER = 64 * 1024 * 1024;
    __name(assertCommit, "assertCommit");
    __name(assertRef, "assertRef");
    __name(assertRepoUrl, "assertRepoUrl");
    NPM_NAME = /^(?:@[a-z0-9~][a-z0-9._~-]*\/)?[a-z0-9~][a-z0-9._~-]*$/;
    NPM_VERSION = /^[0-9A-Za-z.^~<>=*|+ -]+$/;
    __name(assertNpmSpec, "assertNpmSpec");
    __name(options, "options");
    __name(git, "git");
    WINDOWS_SHELL_SAFE = /^[A-Za-z0-9@._/:=+~^,<>|* -]+$/;
    __name(npmCommand, "npmCommand");
    __name(npm, "npm");
  }
});

// quartz/cli/npm-plugins.js
import fs from "fs";
import path from "path";
function npmPackageName(spec) {
  const at = spec.lastIndexOf("@");
  return at > 0 ? spec.slice(0, at) : spec;
}
function isNpmLockEntry(entry) {
  return !!entry && typeof entry === "object" && entry.commit === void 0 && typeof entry.version === "string";
}
function readNpmLockEntry(name, lockfilePath) {
  try {
    const entry = JSON.parse(fs.readFileSync(lockfilePath, "utf-8"))?.plugins?.[name];
    return isNpmLockEntry(entry) ? entry : void 0;
  } catch {
    return void 0;
  }
}
function isHostDependency(name, root = process.cwd()) {
  try {
    const pkg = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf-8"));
    return [
      pkg.dependencies,
      pkg.devDependencies,
      pkg.optionalDependencies,
      pkg.peerDependencies
    ].some((deps) => deps && Object.hasOwn(deps, name));
  } catch {
    return false;
  }
}
function npmPluginDir(name, pluginsDir = path.join(process.cwd(), ".quartz", "plugins")) {
  return path.join(pluginsDir, ...name.split("/"));
}
function installedNpmPluginVersion(name, pluginsDir) {
  try {
    const pkg = JSON.parse(
      fs.readFileSync(path.join(npmPluginDir(name, pluginsDir), "package.json"), "utf-8")
    );
    return pkg.name === name && typeof pkg.version === "string" ? pkg.version : null;
  } catch {
    return null;
  }
}
function isPinnedNpmPluginInstalled(name, pluginsDir, root = process.cwd()) {
  return !isHostDependency(name, root) && installedNpmPluginVersion(name, pluginsDir) !== null;
}
function listPluginDirNames(pluginsDir) {
  if (!fs.existsSync(pluginsDir)) return [];
  const isDir = /* @__PURE__ */ __name((p) => {
    try {
      return fs.statSync(p).isDirectory();
    } catch {
      return false;
    }
  }, "isDir");
  const names = [];
  for (const entry of fs.readdirSync(pluginsDir)) {
    const full = path.join(pluginsDir, entry);
    if (!isDir(full)) continue;
    if (entry.startsWith("@")) {
      for (const child of fs.readdirSync(full)) {
        if (isDir(path.join(full, child))) names.push(`${entry}/${child}`);
      }
    } else if (!entry.startsWith(".")) {
      names.push(entry);
    }
  }
  return names;
}
function sharedWithHost(dep, hostRoot) {
  let quartzDeps = [];
  try {
    const pkg = JSON.parse(fs.readFileSync(path.join(hostRoot, "package.json"), "utf-8"));
    quartzDeps = Object.keys(pkg.dependencies ?? {});
  } catch {
  }
  const shared = SINGLETONS.includes(dep) || SHARED_SCOPES.some((scope) => dep.startsWith(scope)) || quartzDeps.includes(dep);
  return shared && fs.existsSync(path.join(hostRoot, "node_modules", ...dep.split("/")));
}
function moveInto(from, to) {
  fs.mkdirSync(path.dirname(to), { recursive: true });
  fs.rmSync(to, { recursive: true, force: true });
  fs.renameSync(from, to);
}
function installNpmPlugin(name, { version = "latest", integrity, pluginsDir, verbose = false, run = npm } = {}) {
  const spec = assertNpmSpec(`${name}@${version}`);
  const quartzDir = path.dirname(pluginsDir);
  fs.mkdirSync(quartzDir, { recursive: true });
  const tmp = fs.mkdtempSync(path.join(quartzDir, ".npm-install-"));
  try {
    fs.writeFileSync(
      path.join(tmp, "package.json"),
      JSON.stringify({ name: "quartz-npm-plugin-install", private: true }) + "\n"
    );
    run(
      [
        "install",
        spec,
        "--save-exact",
        "--omit=dev",
        "--ignore-scripts",
        "--legacy-peer-deps",
        "--no-audit",
        "--no-fund"
      ],
      { cwd: tmp, stdio: verbose ? "inherit" : "pipe", timeout: NPM_INSTALL_TIMEOUT_MS }
    );
    const lock = JSON.parse(fs.readFileSync(path.join(tmp, "package-lock.json"), "utf-8"));
    const locked = lock.packages?.[`node_modules/${name}`];
    if (!locked?.version) throw new Error(`npm did not install ${name}`);
    if (integrity && locked.integrity && locked.integrity !== integrity) {
      throw new Error(
        `${name}@${locked.version} from the registry does not match the integrity in quartz.lock.json (${locked.integrity} instead of ${integrity})`
      );
    }
    const modules = path.join(tmp, "node_modules");
    const target = npmPluginDir(name, pluginsDir);
    moveInto(path.join(modules, ...name.split("/")), target);
    const hostRoot = path.dirname(quartzDir);
    const deps = path.join(target, "node_modules");
    const keep = /* @__PURE__ */ __name((dep, from, to) => {
      if (!sharedWithHost(dep, hostRoot)) moveInto(from, to);
    }, "keep");
    for (const entry of fs.readdirSync(modules)) {
      if (entry === ".bin" || entry.startsWith(".") || entry === "@types") continue;
      const from = path.join(modules, entry);
      if (entry.startsWith("@")) {
        for (const child of fs.readdirSync(from)) {
          keep(`${entry}/${child}`, path.join(from, child), path.join(deps, entry, child));
        }
      } else {
        keep(entry, from, path.join(deps, entry));
      }
    }
    return {
      version: locked.version,
      ...locked.integrity && { integrity: locked.integrity },
      ...locked.resolved && { resolved: locked.resolved }
    };
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}
function removeNpmPlugin(name, pluginsDir) {
  const dir = npmPluginDir(name, pluginsDir);
  fs.rmSync(dir, { recursive: true, force: true });
  const scope = path.dirname(dir);
  if (scope !== pluginsDir) {
    try {
      if (fs.readdirSync(scope).length === 0) fs.rmdirSync(scope);
    } catch {
    }
  }
}
function ensureNpmPlugin(name, { lockEntry, fallbackVersion, pluginsDir, verbose } = {}) {
  const wanted = lockEntry?.version ?? fallbackVersion;
  const installed = installedNpmPluginVersion(name, pluginsDir);
  if (installed && (!wanted || wanted === "latest" || installed === wanted)) return null;
  return installNpmPlugin(name, {
    version: wanted ?? "latest",
    integrity: lockEntry?.version === wanted ? lockEntry?.integrity : void 0,
    pluginsDir,
    verbose
  });
}
var NPM_INSTALL_TIMEOUT_MS, SINGLETONS, SHARED_SCOPES;
var init_npm_plugins = __esm({
  "quartz/cli/npm-plugins.js"() {
    "use strict";
    init_subprocess();
    NPM_INSTALL_TIMEOUT_MS = 3e5;
    __name(npmPackageName, "npmPackageName");
    __name(isNpmLockEntry, "isNpmLockEntry");
    __name(readNpmLockEntry, "readNpmLockEntry");
    __name(isHostDependency, "isHostDependency");
    __name(npmPluginDir, "npmPluginDir");
    __name(installedNpmPluginVersion, "installedNpmPluginVersion");
    __name(isPinnedNpmPluginInstalled, "isPinnedNpmPluginInstalled");
    __name(listPluginDirNames, "listPluginDirNames");
    SINGLETONS = ["preact", "@jackyzha0/quartz", "vfile", "unified"];
    SHARED_SCOPES = ["@quartz-community/", "@quartz-themes/"];
    __name(sharedWithHost, "sharedWithHost");
    __name(moveInto, "moveInto");
    __name(installNpmPlugin, "installNpmPlugin");
    __name(removeNpmPlugin, "removeNpmPlugin");
    __name(ensureNpmPlugin, "ensureNpmPlugin");
  }
});

// quartz/cli/plugin-index.js
var init_plugin_index = __esm({
  "quartz/cli/plugin-index.js"() {
    "use strict";
    init_npm_plugins();
    init_subprocess();
  }
});

// quartz/cli/lockfile-path.js
import fs2 from "fs";
import path2 from "path";
function resolveLockfilePath(configPath, cwd = process.cwd()) {
  const besideConfig = path2.join(path2.dirname(path2.resolve(configPath)), LOCKFILE_NAME);
  const inQuartz = path2.join(cwd, LOCKFILE_NAME);
  if (besideConfig !== inQuartz && !fs2.existsSync(besideConfig) && fs2.existsSync(inQuartz)) {
    return inQuartz;
  }
  return besideConfig;
}
function currentLockfilePath(cwd = process.cwd()) {
  return process.env.QUARTZ_CONFIG_PATH ? resolveLockfilePath(process.env.QUARTZ_CONFIG_PATH, cwd) : path2.join(cwd, LOCKFILE_NAME);
}
var LOCKFILE_NAME;
var init_lockfile_path = __esm({
  "quartz/cli/lockfile-path.js"() {
    "use strict";
    LOCKFILE_NAME = "quartz.lock.json";
    __name(resolveLockfilePath, "resolveLockfilePath");
    __name(currentLockfilePath, "currentLockfilePath");
  }
});

// quartz/plugins/loader/gitLoader.ts
import fs3 from "fs";
import path3 from "path";
import git2 from "isomorphic-git";
import http from "isomorphic-git/http/node";
import { styleText } from "util";
import { pathToFileURL } from "url";
function toFileUrl(filePath) {
  if (path3.isAbsolute(filePath)) {
    return pathToFileURL(filePath).href;
  }
  return filePath;
}
function readLockedCommit(spec, lockfilePath = currentLockfilePath()) {
  try {
    const lock = JSON.parse(fs3.readFileSync(lockfilePath, "utf-8"));
    const entry = lock?.plugins?.[spec.name];
    if (!entry || typeof entry.commit !== "string") return void 0;
    if (entry.commit === "local" || entry.commit === "unknown") return void 0;
    if (entry.resolved && entry.resolved !== spec.repo) return void 0;
    if ((entry.subdir ?? void 0) !== (spec.subdir ?? void 0)) return void 0;
    return entry.commit;
  } catch {
    return void 0;
  }
}
function cloneArgs(repo, ref, dir) {
  return [
    "clone",
    "--depth",
    "1",
    ...ref ? ["--branch", assertRef(ref)] : [],
    "--",
    assertRepoUrl(repo),
    dir
  ];
}
function checkoutLockedCommit(dir, commit, name) {
  try {
    assertCommit(commit);
    const head = git(["rev-parse", "HEAD"], { cwd: dir }).trim();
    if (head === commit) return;
    git(["fetch", "--depth", "1", "origin", commit], { cwd: dir, timeout: GIT_TIMEOUT_MS2 });
    git(["checkout", "--quiet", commit], { cwd: dir, timeout: 6e4 });
  } catch {
    console.warn(
      styleText("yellow", `\u26A0`) + ` ${name}: could not check out ${commit.slice(0, 7)} pinned in quartz.lock.json; using the latest commit instead. Run 'npx quartz plugin install' to fix the lockfile.`
    );
  }
}
function isLocalSource(source) {
  if (typeof source === "object") {
    return isLocalSource(source.repo);
  }
  if (source.startsWith("./") || source.startsWith("../") || source.startsWith("/")) {
    return true;
  }
  if (source.startsWith(".\\") || source.startsWith("..\\")) {
    return true;
  }
  if (/^[A-Za-z]:[\\/]/.test(source)) {
    return true;
  }
  return false;
}
function parsePluginSource(source) {
  if (typeof source === "object" && source !== null) {
    const url = source.repo;
    const subdir = source.subdir;
    const ref = source.ref;
    if (isLocalSource(url)) {
      const resolved = path3.resolve(url);
      const name2 = source.name ?? path3.basename(resolved);
      return { name: name2, repo: resolved, local: true, subdir };
    }
    const expanded = parsePluginSource(url);
    const name = source.name ?? expanded.name;
    return {
      name,
      repo: expanded.repo,
      ref: ref || expanded.ref || void 0,
      subdir,
      local: expanded.local,
      npmPackage: expanded.npmPackage
    };
  }
  if (isLocalSource(source)) {
    const resolved = path3.resolve(source);
    const name = path3.basename(resolved);
    return { name, repo: resolved, local: true };
  }
  if (source.startsWith("github:")) {
    const withoutPrefix = source.replace("github:", "");
    const [repoPath, ref] = withoutPrefix.split("#");
    const [owner, repo] = repoPath.split("/");
    if (!owner || !repo) {
      throw new Error(`Invalid GitHub source: ${source}. Expected format: github:user/repo`);
    }
    return {
      name: repo,
      repo: `https://github.com/${owner}/${repo}.git`,
      ref: ref || void 0
    };
  }
  if (source.startsWith("git+")) {
    const raw = source.replace("git+", "");
    const [url, ref] = raw.split("#");
    const name = extractRepoName(url);
    return { name, repo: url, ref: ref || void 0 };
  }
  if (source.startsWith("https://")) {
    const [url, ref] = source.split("#");
    const name = extractRepoName(url);
    return { name, repo: url, ref: ref || void 0 };
  }
  if (typeof source === "string" && source.startsWith("@") && source.includes("/") && !source.includes(":")) {
    return { name: source, repo: "", npmPackage: true };
  }
  const [shorthand, shorthandRef] = source.split("#");
  const parts = shorthand.split("/");
  if (parts.length === 2 && parts[0] && parts[1]) {
    return {
      name: parts[1],
      repo: `https://github.com/${shorthand}.git`,
      ref: shorthandRef || void 0
    };
  }
  throw new Error(
    `Cannot parse plugin source "${source}". Expected github:owner/repo, owner/repo, an https:// or git+https:// URL, an @scope/package npm name, or a local path (./path).`
  );
}
function extractRepoName(url) {
  const match2 = url.match(/\/([^\/]+?)(?:\.git)?$/);
  return match2 ? match2[1] : "unknown";
}
function collectNativeDeps(pluginDir) {
  const result = /* @__PURE__ */ new Map();
  const pkgPath = path3.join(pluginDir, "package.json");
  if (!fs3.existsSync(pkgPath)) return result;
  try {
    const pkg = JSON.parse(fs3.readFileSync(pkgPath, "utf-8"));
    const manifest = pkg.quartz ?? pkg.manifest ?? {};
    if (!manifest.requiresInstall) return result;
    const peerDeps = pkg.peerDependencies ?? {};
    const sharedExternals = getSharedExternals();
    for (const [name, range] of Object.entries(peerDeps)) {
      if (sharedExternals.some((prefix) => name.startsWith(prefix))) {
        continue;
      }
      result.set(name, range);
    }
  } catch {
  }
  return result;
}
function installNativeDeps(nativeDeps, options5) {
  const merged = /* @__PURE__ */ new Map();
  for (const [pluginName, deps] of nativeDeps) {
    for (const [pkg, range] of deps) {
      if (!merged.has(pkg)) {
        merged.set(pkg, /* @__PURE__ */ new Map());
      }
      merged.get(pkg).set(pluginName, range);
    }
  }
  if (merged.size === 0) return;
  const installArgs = [];
  for (const [pkg, pluginRanges] of merged) {
    const ranges = [...pluginRanges.values()];
    const uniqueRanges = [...new Set(ranges)];
    if (options5.verbose) {
      const sources = [...pluginRanges.entries()].map(([plugin, range]) => `${plugin} (${range})`).join(", ");
      console.log(
        styleText("cyan", `\u2192`),
        `Native dep ${styleText("bold", pkg)} required by: ${sources}`
      );
    }
    if (uniqueRanges.length === 1) {
      installArgs.push(assertNpmSpec(`${pkg}@${uniqueRanges[0]}`));
    } else {
      if (options5.verbose) {
        console.warn(
          styleText("yellow", `\u26A0`),
          `Multiple version ranges for ${pkg}: ${uniqueRanges.join(", ")}. npm will attempt to resolve a compatible version.`
        );
      }
      installArgs.push(assertNpmSpec(`${pkg}@${uniqueRanges[0]}`));
    }
  }
  if (installArgs.length === 0) return;
  if (options5.verbose) {
    console.log(
      styleText("cyan", `\u2192`),
      `Installing ${installArgs.length} native package(s) into Quartz root...`
    );
  }
  try {
    npm(["install", "--no-save", ...installArgs], {
      cwd: process.cwd(),
      stdio: options5.verbose ? "inherit" : "pipe",
      timeout: 12e4
    });
    if (options5.verbose) {
      console.log(
        styleText("green", `\u2713`),
        `Installed native dependencies: ${[...merged.keys()].join(", ")}`
      );
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(
      styleText("red", `\u2717`),
      `Failed to install native dependencies. This may indicate incompatible version ranges across plugins.
  Packages: ${[...merged.keys()].join(", ")}
  Error: ${message}`
    );
    throw new Error(`Native dependency installation failed: ${message}`);
  }
}
function isDistGitignored(pluginDir) {
  const gitignorePath = path3.join(pluginDir, ".gitignore");
  if (!fs3.existsSync(gitignorePath)) return false;
  const lines = fs3.readFileSync(gitignorePath, "utf-8").split("\n");
  return lines.some((line) => {
    const trimmed = line.trim();
    return trimmed === "dist" || trimmed === "dist/" || trimmed === "/dist" || trimmed === "/dist/";
  });
}
function hasPrebuiltDist(pluginDir) {
  const distDir = path3.join(pluginDir, "dist");
  return fs3.existsSync(distDir) && !isDistGitignored(pluginDir);
}
function needsBuild(pluginDir) {
  if (isDistGitignored(pluginDir)) return true;
  const distDir = path3.join(pluginDir, "dist");
  return !fs3.existsSync(distDir);
}
function findPluginByPackageName(packageName) {
  if (!fs3.existsSync(PLUGINS_CACHE_DIR)) return null;
  for (const pluginDirName of listPluginDirNames(PLUGINS_CACHE_DIR)) {
    const pkgPath = path3.join(PLUGINS_CACHE_DIR, pluginDirName, "package.json");
    if (!fs3.existsSync(pkgPath)) continue;
    try {
      const pkg = JSON.parse(fs3.readFileSync(pkgPath, "utf-8"));
      if (pkg.name === packageName) {
        return path3.join(PLUGINS_CACHE_DIR, pluginDirName);
      }
    } catch {
    }
  }
  return null;
}
function trySymlink(target, linkPath) {
  try {
    fs3.symlinkSync(target, linkPath, "dir");
  } catch (err) {
    if (err.code === "EEXIST") return;
    throw err;
  }
}
function linkPeerDependencies(pluginDir) {
  const pkgPath = path3.join(pluginDir, "package.json");
  if (!fs3.existsSync(pkgPath)) return;
  const pkg = JSON.parse(fs3.readFileSync(pkgPath, "utf-8"));
  const peers = pkg.peerDependencies ?? {};
  const scoped = path3.basename(path3.dirname(pluginDir)).startsWith("@");
  const quartzRoot = path3.resolve(
    pluginDir,
    ...scoped ? ["..", "..", "..", ".."] : ["..", "..", ".."]
  );
  const hostNodeModules = path3.join(quartzRoot, "node_modules");
  const realDir = fs3.realpathSync(pluginDir);
  const local = fs3.lstatSync(pluginDir).isSymbolicLink();
  for (const peerName of Object.keys(peers)) {
    const peerNodeModulesPath = path3.join(realDir, "node_modules", ...peerName.split("/"));
    const hostPeerPath = path3.join(hostNodeModules, ...peerName.split("/"));
    if (fs3.existsSync(peerNodeModulesPath)) {
      if (!local || peerName.startsWith("@quartz-community/") || !fs3.existsSync(hostPeerPath)) {
        continue;
      }
      if (fs3.realpathSync(peerNodeModulesPath) === fs3.realpathSync(hostPeerPath)) continue;
      if (!fs3.lstatSync(peerNodeModulesPath).isSymbolicLink()) {
        console.warn(
          styleText("yellow", `\u26A0`),
          `${peerName} is installed in ${realDir}, so it will not share Quartz's copy`
        );
        continue;
      }
      fs3.unlinkSync(peerNodeModulesPath);
    } else if (fs3.lstatSync(peerNodeModulesPath, { throwIfNoEntry: false })?.isSymbolicLink()) {
      fs3.unlinkSync(peerNodeModulesPath);
    }
    if (peerName.startsWith("@quartz-community/")) {
      const siblingPlugin = findPluginByPackageName(peerName);
      if (!siblingPlugin) continue;
      const scopeDir = path3.join(realDir, "node_modules", peerName.split("/")[0]);
      fs3.mkdirSync(scopeDir, { recursive: true });
      const target2 = path3.relative(scopeDir, siblingPlugin);
      trySymlink(target2, peerNodeModulesPath);
      continue;
    }
    if (!fs3.existsSync(hostPeerPath)) continue;
    const parts = peerName.split("/");
    if (parts.length > 1) {
      const scopeDir = path3.join(realDir, "node_modules", parts[0]);
      fs3.mkdirSync(scopeDir, { recursive: true });
    } else {
      fs3.mkdirSync(path3.join(realDir, "node_modules"), { recursive: true });
    }
    const target = path3.relative(path3.dirname(peerNodeModulesPath), hostPeerPath);
    trySymlink(target, peerNodeModulesPath);
  }
}
function buildInstalledPlugin(pluginDir, name, verbose) {
  if (hasPrebuiltDist(pluginDir)) {
    if (verbose) {
      console.log(styleText("green", `\u2713`), `${name}: using pre-built dist/`);
    }
    linkPeerDependencies(pluginDir);
    return;
  }
  try {
    const shouldBuild = needsBuild(pluginDir);
    if (verbose) {
      console.log(styleText("cyan", `\u2192`), `${name}: installing dependencies...`);
    }
    npm(["install", "--ignore-scripts", "--legacy-peer-deps"], {
      cwd: pluginDir,
      stdio: verbose ? "inherit" : "pipe",
      timeout: 12e4
    });
    if (shouldBuild) {
      if (verbose) {
        console.log(styleText("cyan", `\u2192`), `${name}: building...`);
      }
      npm(["run", "build"], {
        cwd: pluginDir,
        stdio: verbose ? "inherit" : "pipe",
        timeout: 12e4
      });
    }
    npm(["prune", "--omit=dev", "--legacy-peer-deps"], {
      cwd: pluginDir,
      stdio: verbose ? "inherit" : "pipe",
      timeout: 6e4
    });
    linkPeerDependencies(pluginDir);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(styleText("red", `\u2717`), `${name}: post-install build failed: ${message}`);
    throw new Error(`Failed to build plugin ${name}: ${message}`);
  }
}
async function installPlugin(spec, options5 = {}) {
  const pluginDir = path3.join(PLUGINS_CACHE_DIR, spec.name);
  if (spec.local) {
    if (!fs3.existsSync(spec.repo)) {
      throw new Error(`Local plugin path does not exist: ${spec.repo}`);
    }
    if (!options5.force && fs3.existsSync(pluginDir)) {
      let linked = false;
      try {
        const stat = fs3.lstatSync(pluginDir);
        linked = stat.isSymbolicLink() && fs3.realpathSync(pluginDir) === fs3.realpathSync(spec.repo);
      } catch {
      }
      if (linked) {
        if (options5.verbose) {
          console.log(styleText("cyan", `\u2192`), `Plugin ${spec.name} already linked`);
        }
        linkPeerDependencies(pluginDir);
        return { pluginDir, nativeDeps: collectNativeDeps(pluginDir) };
      }
    }
    if (fs3.existsSync(pluginDir)) {
      const stat = fs3.lstatSync(pluginDir);
      if (stat.isSymbolicLink()) {
        fs3.unlinkSync(pluginDir);
      } else {
        fs3.rmSync(pluginDir, { recursive: true });
      }
    }
    const parentDir = path3.dirname(pluginDir);
    if (!fs3.existsSync(parentDir)) {
      fs3.mkdirSync(parentDir, { recursive: true });
    }
    if (options5.verbose) {
      console.log(styleText("cyan", `\u2192`), `Linking ${spec.name} from ${spec.repo}...`);
    }
    fs3.symlinkSync(spec.repo, pluginDir, "dir");
    if (options5.verbose) {
      console.log(styleText("green", `\u2713`), `Linked ${spec.name}`);
    }
    linkPeerDependencies(pluginDir);
    return { pluginDir, nativeDeps: collectNativeDeps(pluginDir) };
  }
  if (!options5.force && fs3.existsSync(pluginDir)) {
    if (spec.subdir) {
      const pkgPath = path3.join(pluginDir, "package.json");
      if (fs3.existsSync(pkgPath)) {
        if (options5.verbose) {
          console.log(styleText("cyan", `\u2192`), `Plugin ${spec.name} already installed`);
        }
        return { pluginDir, nativeDeps: collectNativeDeps(pluginDir) };
      }
    } else {
      try {
        await git2.resolveRef({ fs: fs3, dir: pluginDir, ref: "HEAD" });
        if (options5.verbose) {
          console.log(styleText("cyan", `\u2192`), `Plugin ${spec.name} already installed`);
        }
        return { pluginDir, nativeDeps: collectNativeDeps(pluginDir) };
      } catch {
      }
    }
  }
  if (fs3.existsSync(pluginDir)) {
    fs3.rmSync(pluginDir, { recursive: true });
  }
  if (options5.verbose) {
    const refSuffix = spec.ref ? `#${spec.ref}` : "";
    const subdirSuffix = spec.subdir ? ` (subdir: ${spec.subdir})` : "";
    console.log(
      styleText("cyan", `\u2192`),
      `Cloning ${spec.name} from ${spec.repo}${refSuffix}${subdirSuffix}...`
    );
  }
  if (spec.subdir) {
    const tmpDir = pluginDir + ".__tmp__";
    if (fs3.existsSync(tmpDir)) {
      fs3.rmSync(tmpDir, { recursive: true });
    }
    git(cloneArgs(spec.repo, spec.ref, tmpDir), { timeout: GIT_TIMEOUT_MS2 });
    const locked = readLockedCommit(spec);
    if (locked) checkoutLockedCommit(tmpDir, locked, spec.name);
    const subdirPath = path3.join(tmpDir, spec.subdir);
    if (!fs3.existsSync(subdirPath)) {
      fs3.rmSync(tmpDir, { recursive: true });
      throw new Error(`Subdirectory "${spec.subdir}" not found in repository ${spec.repo}`);
    }
    fs3.renameSync(subdirPath, pluginDir);
    fs3.rmSync(tmpDir, { recursive: true });
  } else {
    git(cloneArgs(spec.repo, spec.ref, pluginDir), { timeout: GIT_TIMEOUT_MS2 });
    const locked = readLockedCommit(spec);
    if (locked) checkoutLockedCommit(pluginDir, locked, spec.name);
  }
  buildInstalledPlugin(pluginDir, spec.name, options5.verbose);
  if (options5.verbose) {
    console.log(styleText("green", `\u2713`), `Installed ${spec.name}`);
  }
  return { pluginDir, nativeDeps: collectNativeDeps(pluginDir) };
}
function getPluginDir(name) {
  return path3.join(PLUGINS_CACHE_DIR, name);
}
function getPluginEntryPoint(name) {
  const pluginDir = getPluginDir(name);
  const searchDir = pluginDir;
  const pkgJsonPath = path3.join(searchDir, "package.json");
  if (fs3.existsSync(pkgJsonPath)) {
    try {
      const pkg = JSON.parse(fs3.readFileSync(pkgJsonPath, "utf-8"));
      const exportEntry = pkg.exports?.["."];
      const importPath = typeof exportEntry === "string" ? exportEntry : exportEntry?.import;
      if (importPath) {
        const resolved = path3.join(searchDir, importPath);
        if (fs3.existsSync(resolved)) {
          return resolved;
        }
      }
      const mainField = pkg.module ?? pkg.main;
      if (mainField) {
        const resolved = path3.join(searchDir, mainField);
        if (fs3.existsSync(resolved)) {
          return resolved;
        }
      }
    } catch {
    }
  }
  const candidates = [
    path3.join(searchDir, "dist", "index.js"),
    path3.join(searchDir, "dist", "index.mjs"),
    path3.join(searchDir, "index.js"),
    path3.join(searchDir, "index.ts"),
    path3.join(searchDir, "src", "index.js"),
    path3.join(searchDir, "src", "index.ts")
  ];
  for (const candidate of candidates) {
    if (fs3.existsSync(candidate)) {
      return candidate;
    }
  }
  return searchDir;
}
function getPluginSubpathEntry(name, subpath) {
  const pluginDir = getPluginDir(name);
  const searchDir = pluginDir;
  const pkgJsonPath = path3.join(searchDir, "package.json");
  if (fs3.existsSync(pkgJsonPath)) {
    try {
      const pkg = JSON.parse(fs3.readFileSync(pkgJsonPath, "utf-8"));
      const exportEntry = pkg.exports?.[subpath];
      const importPath = typeof exportEntry === "string" ? exportEntry : exportEntry?.import;
      if (importPath) {
        const resolved = path3.join(searchDir, importPath);
        if (fs3.existsSync(resolved)) {
          return resolved;
        }
      }
    } catch {
    }
  }
  const subpathClean = subpath.replace(/^\.\/?/, "");
  const fallbackCandidates = [
    path3.join(searchDir, "dist", subpathClean, "index.js"),
    path3.join(searchDir, "dist", `${subpathClean}.js`),
    path3.join(searchDir, subpathClean, "index.js")
  ];
  for (const candidate of fallbackCandidates) {
    if (fs3.existsSync(candidate)) {
      return candidate;
    }
  }
  return null;
}
function getSharedExternals() {
  if (_sharedExternalsCache) return _sharedExternalsCache;
  const externals = [...SINGLETON_EXTERNALS, ...SHARED_SCOPES2];
  const quartzPkgPath = path3.join(process.cwd(), "package.json");
  if (fs3.existsSync(quartzPkgPath)) {
    try {
      const pkg = JSON.parse(fs3.readFileSync(quartzPkgPath, "utf-8"));
      const deps = Object.keys(pkg.dependencies ?? {});
      for (const dep of deps) {
        if (!externals.includes(dep)) {
          externals.push(dep);
        }
      }
    } catch {
    }
  }
  _sharedExternalsCache = externals;
  return externals;
}
function isAllowedExternal(specifier, pluginPeerDeps) {
  if (specifier.startsWith("node:")) return true;
  const bare = specifier.split("/")[0];
  if (NODE_BUILTINS.has(bare)) return true;
  const sharedExternals = getSharedExternals();
  if (sharedExternals.some((prefix) => specifier.startsWith(prefix))) return true;
  if (pluginPeerDeps.some((dep) => specifier === dep || specifier.startsWith(dep + "/"))) {
    return true;
  }
  return false;
}
function validatePluginExternals(pluginName, entryPoint, _options) {
  try {
    const content = fs3.readFileSync(entryPoint, "utf-8");
    let peerDeps = [];
    const pluginDir = path3.dirname(entryPoint).replace(/\/dist$/, "");
    const pkgPath = path3.join(pluginDir, "package.json");
    if (fs3.existsSync(pkgPath)) {
      try {
        const pkg = JSON.parse(fs3.readFileSync(pkgPath, "utf-8"));
        peerDeps = Object.keys(pkg.peerDependencies ?? {});
      } catch {
      }
    }
    const importPattern = /^\s*(?:import\s+.*\s+from|export\s+.*\s+from)\s+["']([^"'./][^"']*)["']/gm;
    const unexpected = [];
    for (const match2 of content.matchAll(importPattern)) {
      const specifier = match2[1];
      if (!isAllowedExternal(specifier, peerDeps)) {
        unexpected.push(specifier);
      }
    }
    const unique = [...new Set(unexpected)];
    if (unique.length > 0) {
      console.error(
        styleText("red", `\u2717`) + ` Plugin ${styleText("cyan", pluginName)} has unbundled external imports that will fail at runtime:
` + unique.map((s) => `  - ${s}`).join("\n") + `
  These packages are not provided by Quartz. The plugin must bundle them into dist/.
  In the plugin's tsup.config.ts, add these to noExternal or remove the imports.`
      );
    }
    return unique;
  } catch {
    return [];
  }
}
var PLUGINS_CACHE_DIR, GIT_TIMEOUT_MS2, NODE_BUILTINS, SINGLETON_EXTERNALS, SHARED_SCOPES2, _sharedExternalsCache;
var init_gitLoader = __esm({
  "quartz/plugins/loader/gitLoader.ts"() {
    "use strict";
    init_subprocess();
    init_plugin_index();
    init_npm_plugins();
    init_lockfile_path();
    __name(toFileUrl, "toFileUrl");
    PLUGINS_CACHE_DIR = path3.join(process.cwd(), ".quartz", "plugins");
    GIT_TIMEOUT_MS2 = 3e5;
    __name(readLockedCommit, "readLockedCommit");
    __name(cloneArgs, "cloneArgs");
    __name(checkoutLockedCommit, "checkoutLockedCommit");
    __name(isLocalSource, "isLocalSource");
    __name(parsePluginSource, "parsePluginSource");
    __name(extractRepoName, "extractRepoName");
    __name(collectNativeDeps, "collectNativeDeps");
    __name(installNativeDeps, "installNativeDeps");
    __name(isDistGitignored, "isDistGitignored");
    __name(hasPrebuiltDist, "hasPrebuiltDist");
    __name(needsBuild, "needsBuild");
    __name(findPluginByPackageName, "findPluginByPackageName");
    __name(trySymlink, "trySymlink");
    __name(linkPeerDependencies, "linkPeerDependencies");
    __name(buildInstalledPlugin, "buildInstalledPlugin");
    __name(installPlugin, "installPlugin");
    __name(getPluginDir, "getPluginDir");
    __name(getPluginEntryPoint, "getPluginEntryPoint");
    __name(getPluginSubpathEntry, "getPluginSubpathEntry");
    NODE_BUILTINS = /* @__PURE__ */ new Set([
      "assert",
      "buffer",
      "child_process",
      "cluster",
      "console",
      "constants",
      "crypto",
      "dgram",
      "dns",
      "domain",
      "events",
      "fs",
      "http",
      "http2",
      "https",
      "inspector",
      "module",
      "net",
      "os",
      "path",
      "perf_hooks",
      "process",
      "punycode",
      "querystring",
      "readline",
      "repl",
      "stream",
      "string_decoder",
      "sys",
      "timers",
      "tls",
      "trace_events",
      "tty",
      "url",
      "util",
      "v8",
      "vm",
      "wasi",
      "worker_threads",
      "zlib"
    ]);
    SINGLETON_EXTERNALS = ["preact", "@jackyzha0/quartz", "vfile", "unified"];
    SHARED_SCOPES2 = ["@quartz-community/", "@quartz-themes/"];
    _sharedExternalsCache = null;
    __name(getSharedExternals, "getSharedExternals");
    __name(isAllowedExternal, "isAllowedExternal");
    __name(validatePluginExternals, "validatePluginExternals");
  }
});

// quartz/components/registry.ts
var ComponentRegistry, componentRegistry;
var init_registry = __esm({
  "quartz/components/registry.ts"() {
    "use strict";
    ComponentRegistry = class {
      static {
        __name(this, "ComponentRegistry");
      }
      components = /* @__PURE__ */ new Map();
      instanceCache = /* @__PURE__ */ new Map();
      optionOverrides = /* @__PURE__ */ new Map();
      register(name, component, source, manifest) {
        const existing = this.components.get(name);
        if (existing && existing.source !== source) {
          console.warn(`Component "${name}" is being overwritten by ${source}`);
        }
        this.components.set(name, { component, source, manifest });
      }
      get(name) {
        return this.components.get(name);
      }
      getAll() {
        return new Map(this.components);
      }
      /** Store option overrides for a plugin, keyed by plugin directory name. */
      setOptionOverrides(pluginName, opts) {
        if (!opts || Object.keys(opts).length === 0) return;
        this.optionOverrides.set(pluginName, { ...this.optionOverrides.get(pluginName), ...opts });
        this.instanceCache.clear();
      }
      getOptionOverrides(pluginName) {
        return this.optionOverrides.get(pluginName);
      }
      /**
       * Instantiate a component constructor with options, returning a cached instance
       * if the same constructor was already called with equivalent options.
       * This prevents duplicate afterDOMLoaded scripts when the same component
       * appears in multiple page-type layouts.
       */
      instantiate(constructor, options5) {
        const optsKey = options5 !== void 0 ? JSON.stringify(options5) : "";
        const ctorId = constructor.__cacheId ?? (constructor.__cacheId = `ctor_${this.instanceCache.size}`);
        const cacheKey = `${ctorId}:${optsKey}`;
        const cached = this.instanceCache.get(cacheKey);
        if (cached) return cached;
        const instance = constructor(options5);
        this.instanceCache.set(cacheKey, instance);
        return instance;
      }
      getAllComponents() {
        const seen = /* @__PURE__ */ new Set();
        const results = [];
        for (const r of this.components.values()) {
          if (seen.has(r.component)) continue;
          seen.add(r.component);
          try {
            let instance;
            if (typeof r.component === "function") {
              const existing = this.findCachedInstance(r.component);
              instance = existing ?? this.instantiate(r.component, void 0);
            } else {
              instance = r.component;
            }
            if (instance) {
              results.push(instance);
            }
          } catch {
          }
        }
        return results;
      }
      /** @internal For testing only — resets all registry state. */
      clear() {
        this.components.clear();
        this.instanceCache.clear();
        this.optionOverrides.clear();
      }
      findCachedInstance(constructor) {
        const ctorId = constructor.__cacheId;
        if (!ctorId) return void 0;
        for (const [key, instance] of this.instanceCache) {
          if (key.startsWith(`${ctorId}:`)) return instance;
        }
        return void 0;
      }
    };
    componentRegistry = new ComponentRegistry();
  }
});

// quartz/util/diagnostics.ts
import { styleText as styleText2 } from "util";
import { isMainThread } from "node:worker_threads";
function store() {
  const g = globalThis;
  return g[STORE_KEY] ??= {
    diagnostics: [],
    keys: /* @__PURE__ */ new Set(),
    origins: /* @__PURE__ */ new WeakMap(),
    originsByName: /* @__PURE__ */ new Map(),
    knownProblems: /* @__PURE__ */ new Map(),
    filtered: /* @__PURE__ */ new Map()
  };
}
function recordDiagnostic(diagnostic) {
  const s = store();
  const key = `${diagnostic.severity}\0${diagnostic.area}\0${diagnostic.message}`;
  if (s.keys.has(key)) return false;
  s.keys.add(key);
  s.diagnostics.push(diagnostic);
  if (diagnostic.plugin && diagnostic.severity !== "info") {
    const list = s.knownProblems.get(diagnostic.plugin) ?? [];
    list.push(diagnostic.message);
    s.knownProblems.set(diagnostic.plugin, list);
  }
  return true;
}
function registerPluginOrigin(instance, origin) {
  const s = store();
  s.origins.set(instance, origin);
  for (const key of [origin.name, origin.displayName]) {
    if (!s.originsByName.has(key)) s.originsByName.set(key, origin);
  }
}
function getPluginOrigin(instanceOrName) {
  const s = store();
  return typeof instanceOrName === "string" ? s.originsByName.get(instanceOrName) : s.origins.get(instanceOrName);
}
function knownProblemsFor(origin) {
  const s = store();
  return [
    .../* @__PURE__ */ new Set([
      ...s.knownProblems.get(origin.displayName) ?? [],
      ...s.knownProblems.get(origin.name) ?? []
    ])
  ];
}
function recordFiltered(slug, filter) {
  store().filtered.set(slug, filter);
}
function warn(diagnostic) {
  const fresh = recordDiagnostic({ ...diagnostic, severity: "warning" });
  if (!fresh || !isMainThread || process.env.QUARTZ_CONFIG_QUIET === "1") return;
  console.warn(styleText2("yellow", "\u26A0") + ` ${diagnostic.message}`);
  if (diagnostic.hint) console.warn(styleText2("gray", `    \u2192 ${diagnostic.hint}`));
}
function reportError(diagnostic) {
  const fresh = recordDiagnostic({ ...diagnostic, severity: "error" });
  if (!fresh || !isMainThread || process.env.QUARTZ_CONFIG_QUIET === "1") return;
  console.error(styleText2("red", "\u2717") + ` ${diagnostic.message}`);
  for (const line of diagnostic.hint?.split("\n") ?? [])
    console.error(styleText2("gray", `    \u2192 ${line}`));
}
var STORE_KEY;
var init_diagnostics = __esm({
  "quartz/util/diagnostics.ts"() {
    "use strict";
    STORE_KEY = /* @__PURE__ */ Symbol.for("quartz.diagnostics");
    __name(store, "store");
    __name(recordDiagnostic, "recordDiagnostic");
    __name(registerPluginOrigin, "registerPluginOrigin");
    __name(getPluginOrigin, "getPluginOrigin");
    __name(knownProblemsFor, "knownProblemsFor");
    __name(recordFiltered, "recordFiltered");
    __name(warn, "warn");
    __name(reportError, "reportError");
  }
});

// quartz/util/pluginErrors.ts
function unreadableFileError(err, file) {
  const code = err?.code;
  if (typeof code !== "string") return void 0;
  const reason = fileErrorReasons[code] ?? err.message;
  return new ContentError(`Cannot read \`${file}\`: ${reason} (${code})`, { cause: err });
}
function isContentError(err) {
  let e = err;
  for (let depth = 0; depth < 10 && e && typeof e === "object"; depth++) {
    if (e.quartzContent === true) return true;
    e = e.cause;
  }
  return false;
}
function pluginErrorInfo(err) {
  const info = err?.quartzPlugin;
  return info && typeof info === "object" && info.origin ? info : void 0;
}
function attributeError(err, info) {
  if (pluginErrorInfo(err)) return err;
  return new PluginError(err, info);
}
function fileLabel(file) {
  if (!file) return void 0;
  const data = file.data;
  return data?.relativePath ?? file.path ?? data?.slug;
}
function wrapTransformer(fn, origin, stage) {
  const fail = /* @__PURE__ */ __name((err, file) => attributeError(err, { origin, stage, file: fileLabel(file) }), "fail");
  if (fn.length >= 3) {
    return function(tree, file, next) {
      const done = next;
      try {
        return fn.call(
          this,
          tree,
          file,
          (err, ...rest) => done(err ? fail(err, file) : err, ...rest)
        );
      } catch (err) {
        throw fail(err, file);
      }
    };
  }
  return function(tree, file) {
    try {
      const result = fn.call(this, tree, file);
      if (result && typeof result.then === "function") {
        return result.then(void 0, (err) => {
          throw fail(err, file);
        });
      }
      return result;
    } catch (err) {
      throw fail(err, file);
    }
  };
}
function wrapAttacher(attacher, origin, stage) {
  const cached = wrappedAttachers.get(attacher);
  if (cached) return cached;
  const wrapped = /* @__PURE__ */ __name(function(...args) {
    let transformer;
    try {
      transformer = attacher.apply(this, args);
    } catch (err) {
      throw attributeError(err, { origin, stage });
    }
    return typeof transformer === "function" ? wrapTransformer(transformer, origin, stage) : transformer;
  }, "wrapped");
  Object.defineProperty(wrapped, "name", { value: attacher.name });
  wrappedAttachers.set(attacher, wrapped);
  return wrapped;
}
function attributePluggables(list, origin, stage) {
  if (!origin) return list;
  return list.map((item) => {
    if (typeof item === "function")
      return wrapAttacher(item, origin, stage);
    if (Array.isArray(item) && typeof item[0] === "function") {
      const [attacher, ...settings] = item;
      return [wrapAttacher(attacher, origin, stage), ...settings];
    }
    return item;
  });
}
function originOf(instance) {
  return getPluginOrigin(instance) ?? {
    name: instance.name ?? "unknown",
    displayName: instance.name ?? "unknown",
    source: instance.name ?? "unknown"
  };
}
var PluginError, ContentError, fileErrorReasons, wrappedAttachers;
var init_pluginErrors = __esm({
  "quartz/util/pluginErrors.ts"() {
    "use strict";
    init_diagnostics();
    PluginError = class extends Error {
      static {
        __name(this, "PluginError");
      }
      quartzPlugin;
      constructor(cause, info) {
        const base = cause instanceof Error ? cause : new Error(String(cause));
        super(base.message, { cause: base });
        this.name = base.name;
        this.quartzPlugin = info;
        this.stack = base.stack;
      }
    };
    ContentError = class extends Error {
      static {
        __name(this, "ContentError");
      }
      quartzContent = true;
      constructor(message, options5) {
        super(message, options5);
        this.name = "ContentError";
      }
    };
    fileErrorReasons = {
      EACCES: "permission denied",
      EPERM: "permission denied",
      EISDIR: "it is a directory",
      ENOENT: "it no longer exists"
    };
    __name(unreadableFileError, "unreadableFileError");
    __name(isContentError, "isContentError");
    __name(pluginErrorInfo, "pluginErrorInfo");
    __name(attributeError, "attributeError");
    __name(fileLabel, "fileLabel");
    __name(wrapTransformer, "wrapTransformer");
    wrappedAttachers = /* @__PURE__ */ new WeakMap();
    __name(wrapAttacher, "wrapAttacher");
    __name(attributePluggables, "attributePluggables");
    __name(originOf, "originOf");
  }
});

// quartz/components/attribution.ts
import { cloneElement, isValidElement } from "preact";
function shortPluginName(pluginName) {
  const cleaned = pluginName.replace(/#.*$/, "").replace(/\/+$/, "");
  return cleaned.split(/[/:]/).pop() ?? cleaned;
}
function attributeVNode(rendered, attribution) {
  if (!isValidElement(rendered)) return rendered;
  const vnode = rendered;
  if (typeof vnode.type !== "string") return rendered;
  const props = vnode.props ?? {};
  if (props[PLUGIN_ATTRIBUTE] !== void 0) return rendered;
  return cloneElement(vnode, {
    [PLUGIN_ATTRIBUTE]: attribution.plugin,
    [COMPONENT_ATTRIBUTE]: attribution.component
  });
}
function attributeComponent(component, attribution) {
  if (component[ATTRIBUTED]) return component;
  const wrapped = /* @__PURE__ */ __name(((props) => {
    let rendered;
    try {
      rendered = component(props);
    } catch (err) {
      throw attributeError(err, {
        origin: getPluginOrigin(attribution.plugin) ?? {
          name: attribution.plugin,
          displayName: attribution.plugin,
          source: attribution.plugin
        },
        stage: "render",
        component: attribution.component,
        file: props?.fileData?.slug
      });
    }
    return attributeVNode(rendered, attribution);
  }), "wrapped");
  Object.assign(wrapped, component);
  Object.defineProperty(wrapped, "name", { value: component.name || attribution.component });
  Object.defineProperty(wrapped, ATTRIBUTED, { value: true });
  return wrapped;
}
function attributeComponentExport(exported, attribution) {
  if (typeof exported !== "function") return exported;
  if (exported[ATTRIBUTED]) return exported;
  if ("displayName" in exported) {
    return attributeComponent(exported, attribution);
  }
  const ctor = exported;
  const wrappedCtor = /* @__PURE__ */ __name(((opts) => {
    const instance = ctor(opts);
    return typeof instance === "function" ? attributeComponent(instance, attribution) : instance;
  }), "wrappedCtor");
  Object.assign(wrappedCtor, ctor);
  Object.defineProperty(wrappedCtor, "name", { value: ctor.name || attribution.component });
  Object.defineProperty(wrappedCtor, ATTRIBUTED, { value: true });
  return wrappedCtor;
}
var PLUGIN_ATTRIBUTE, COMPONENT_ATTRIBUTE, ATTRIBUTED;
var init_attribution = __esm({
  "quartz/components/attribution.ts"() {
    "use strict";
    init_pluginErrors();
    init_diagnostics();
    PLUGIN_ATTRIBUTE = "data-quartz-plugin";
    COMPONENT_ATTRIBUTE = "data-quartz-component";
    ATTRIBUTED = /* @__PURE__ */ Symbol.for("quartz.attributed");
    __name(shortPluginName, "shortPluginName");
    __name(attributeVNode, "attributeVNode");
    __name(attributeComponent, "attributeComponent");
    __name(attributeComponentExport, "attributeComponentExport");
  }
});

// quartz/plugins/loader/componentLoader.ts
var componentLoader_exports = {};
__export(componentLoader_exports, {
  loadComponentsFromPackage: () => loadComponentsFromPackage
});
async function loadComponentsFromPackage(pluginName, manifest) {
  if (!manifest?.components) return;
  try {
    const componentsPath = getPluginSubpathEntry(pluginName, "./components");
    let componentsModule;
    if (componentsPath) {
      componentsModule = await import(toFileUrl(componentsPath));
    } else {
      componentsModule = await import(`${pluginName}/components`);
    }
    const componentEntries = Object.entries(manifest.components);
    const attributed = /* @__PURE__ */ new Map();
    const resolveExport = /* @__PURE__ */ __name((exportName) => {
      if (!attributed.has(exportName)) {
        const raw = componentsModule[exportName];
        attributed.set(
          exportName,
          raw ? attributeComponentExport(raw, {
            plugin: shortPluginName(pluginName),
            component: exportName
          }) : raw
        );
      }
      return attributed.get(exportName);
    }, "resolveExport");
    for (const [exportName, componentManifest] of componentEntries) {
      const component = resolveExport(exportName);
      if (!component) {
        console.warn(
          `Component "${exportName}" declared in manifest but not found in ${pluginName}/components`
        );
        continue;
      }
      componentRegistry.register(
        `${pluginName}/${exportName}`,
        component,
        pluginName,
        componentManifest
      );
      if (!componentRegistry.get(exportName)) {
        componentRegistry.register(
          exportName,
          component,
          pluginName,
          componentManifest
        );
      }
    }
    if (componentEntries.length === 1) {
      const [exportName] = componentEntries[0];
      const component = resolveExport(exportName);
      if (component && !componentRegistry.get(pluginName)) {
        componentRegistry.register(
          pluginName,
          component,
          pluginName,
          componentEntries[0][1]
        );
      }
    }
  } catch {
    if (manifest.components && Object.keys(manifest.components).length > 0) {
      console.warn(`Plugin "${pluginName}" declares components but failed to load them`);
    }
  }
}
var init_componentLoader = __esm({
  "quartz/plugins/loader/componentLoader.ts"() {
    "use strict";
    init_registry();
    init_gitLoader();
    init_attribution();
    __name(loadComponentsFromPackage, "loadComponentsFromPackage");
  }
});

// quartz/components/frames/registry.ts
var FrameRegistry, frameRegistry;
var init_registry2 = __esm({
  "quartz/components/frames/registry.ts"() {
    "use strict";
    FrameRegistry = class {
      static {
        __name(this, "FrameRegistry");
      }
      frames = /* @__PURE__ */ new Map();
      register(name, frame, source) {
        const existing = this.frames.get(name);
        if (existing && existing.source !== source) {
          console.warn(
            `Page frame "${name}" from ${source} is overwriting frame from ${existing.source}`
          );
        }
        this.frames.set(name, { frame, source });
      }
      get(name) {
        return this.frames.get(name);
      }
      getAll() {
        return new Map(this.frames);
      }
      has(name) {
        return this.frames.has(name);
      }
    };
    frameRegistry = new FrameRegistry();
  }
});

// quartz/plugins/loader/frameLoader.ts
async function loadFramesFromPackage(pluginName, manifest) {
  if (!manifest?.frames) return;
  try {
    const framesPath = getPluginSubpathEntry(pluginName, "./frames");
    let framesModule;
    if (framesPath) {
      framesModule = await import(toFileUrl(framesPath));
    } else {
      framesModule = await import(`${pluginName}/frames`);
    }
    for (const [exportName, _frameMeta] of Object.entries(manifest.frames)) {
      const frame = framesModule[exportName];
      if (!frame) {
        console.warn(
          `Frame "${exportName}" declared in manifest but not found in ${pluginName}/frames`
        );
        continue;
      }
      const pageFrame = frame;
      if (!pageFrame.name || typeof pageFrame.render !== "function") {
        console.warn(
          `Frame "${exportName}" from ${pluginName} is not a valid PageFrame (missing name or render)`
        );
        continue;
      }
      frameRegistry.register(pageFrame.name, pageFrame, pluginName);
    }
  } catch {
    if (manifest.frames && Object.keys(manifest.frames).length > 0) {
      console.warn(`Plugin "${pluginName}" declares frames but failed to load them`);
    }
  }
}
var init_frameLoader = __esm({
  "quartz/plugins/loader/frameLoader.ts"() {
    "use strict";
    init_registry2();
    init_gitLoader();
    __name(loadFramesFromPackage, "loadFramesFromPackage");
  }
});

// quartz/plugins/loader/capabilities.ts
import { isMainThread as isMainThread2 } from "node:worker_threads";
import { styleText as styleText3 } from "util";
function coreCapabilities(configuration, options5 = {}) {
  const offline = options5.offline === true;
  const spa = configuration?.enableSPA !== false && !offline;
  const popovers = configuration?.enablePopovers !== false && !offline;
  const prefetch = configuration?.prefetch !== "off" && configuration?.prefetch !== false && !offline;
  return {
    // quartz/processors/parse.ts
    data: ["slug", "filePath", "relativePath"],
    // renderPage.tsx / frames
    dom: ["#quartz-body", ".page", ".center", "article", ".popover-hint", ".sidebar"],
    // renderPage.tsx (fetchData, quartzStaticUrl), componentResources.ts (spaNavigate/addCleanup,
    // SPA or not; quartzPrefetch unless prefetching is off)
    globals: [
      "fetchData",
      "addCleanup",
      "spaNavigate",
      "quartzStaticUrl",
      ...prefetch ? ["quartzPrefetch"] : []
    ],
    // componentResources.ts dispatches "nav" in both modes; spa.inline.ts adds "prenav",
    // popover.inline.ts "popover"
    events: ["nav", ...spa ? ["prenav"] : [], ...popovers ? ["popover"] : []]
  };
}
function normalize(kind, value) {
  const v = value.trim();
  if (kind === "files") return v.replace(/^\/+/, "");
  return v;
}
function parseCapabilities(raw, pluginName) {
  const problems = [];
  if (raw === void 0 || raw === null) return { capabilities: void 0, problems };
  if (typeof raw !== "object" || Array.isArray(raw)) {
    problems.push(`Plugin "${pluginName}": quartz.capabilities must be an object (ignored).`);
    return { capabilities: void 0, problems };
  }
  const out = {};
  for (const section of ["provides", "requires", "optional"]) {
    const value = raw[section];
    if (value === void 0) continue;
    if (typeof value !== "object" || value === null || Array.isArray(value)) {
      problems.push(`Plugin "${pluginName}": capabilities.${section} must be an object (ignored).`);
      continue;
    }
    const parsed = {};
    for (const [kind, list] of Object.entries(value)) {
      if (!CAPABILITY_KINDS.includes(kind)) {
        problems.push(
          `Plugin "${pluginName}": unknown capability kind "${section}.${kind}" (ignored). Known kinds: ${CAPABILITY_KINDS.join(", ")}.`
        );
        continue;
      }
      if (!Array.isArray(list)) {
        problems.push(`Plugin "${pluginName}": capabilities.${section}.${kind} must be an array.`);
        continue;
      }
      const items = list.filter((item) => {
        const ok = typeof item === "string" || section !== "provides" && typeof item === "object" && item !== null && typeof item.name === "string";
        if (!ok) {
          problems.push(
            `Plugin "${pluginName}": invalid entry in capabilities.${section}.${kind}: ${JSON.stringify(item)}`
          );
        }
        return ok;
      });
      parsed[kind] = items;
    }
    ;
    out[section] = parsed;
  }
  return { capabilities: out, problems };
}
function toRequirement(req) {
  if (typeof req === "string") return { name: req, from: [] };
  const from = req.from === void 0 ? [] : Array.isArray(req.from) ? req.from : [req.from];
  return { name: req.name, from, reason: req.reason };
}
function describeKind(kind) {
  switch (kind) {
    case "data":
      return "data";
    case "dom":
      return "DOM element";
    case "globals":
      return "browser global";
    case "events":
      return "event";
    case "files":
      return "file";
    case "cssVars":
      return "CSS variable";
  }
}
function checkCapabilities(enabled, options5 = {}) {
  const report = { warnings: [], infos: [], missing: [] };
  const parsedEnabled = enabled.map((plugin) => {
    const { capabilities, problems } = parseCapabilities(plugin.capabilities, plugin.name);
    report.infos.push(...problems);
    return { plugin, capabilities };
  });
  const parsedAvailable = (options5.available ?? []).map((plugin) => ({
    plugin,
    capabilities: parseCapabilities(plugin.capabilities, plugin.name).capabilities
  }));
  const key = /* @__PURE__ */ __name((kind, name) => `${kind}\0${normalize(kind, name)}`, "key");
  const provided = /* @__PURE__ */ new Set();
  for (const [kind, names] of Object.entries(options5.core ?? {})) {
    for (const name of names ?? []) provided.add(key(kind, name));
  }
  for (const { capabilities } of parsedEnabled) {
    for (const [kind, names] of Object.entries(capabilities?.provides ?? {})) {
      for (const name of names ?? []) provided.add(key(kind, name));
    }
  }
  const enabledNames = /* @__PURE__ */ new Set();
  for (const { plugin } of parsedEnabled) {
    enabledNames.add(plugin.name);
    for (const alias of plugin.aliases ?? []) enabledNames.add(alias);
  }
  for (const { plugin, capabilities } of parsedEnabled) {
    if (!capabilities) continue;
    for (const required of [true, false]) {
      const section = required ? capabilities.requires : capabilities.optional;
      for (const [kindRaw, reqs] of Object.entries(section ?? {})) {
        const kind = kindRaw;
        for (const raw of reqs ?? []) {
          const req = toRequirement(raw);
          if (provided.has(key(kind, req.name))) continue;
          if (req.from.some((name) => enabledNames.has(name))) continue;
          const renamed = /* @__PURE__ */ __name((name) => parsedAvailable.find(
            (o) => o.plugin.name === name || (o.plugin.aliases ?? []).includes(name)
          )?.plugin.name ?? name, "renamed");
          const candidates = new Set(req.from.map(renamed));
          for (const other of parsedAvailable) {
            const names = other.capabilities?.provides?.[kind] ?? [];
            if (names.some((n) => normalize(kind, n) === normalize(kind, req.name))) {
              candidates.add(other.plugin.name);
            }
          }
          const missing = {
            plugin: plugin.name,
            kind,
            name: req.name,
            required,
            reason: req.reason,
            candidates: [...candidates]
          };
          report.missing.push(missing);
          const what = `${describeKind(kind)} "${req.name}"`;
          const hint = missing.candidates.length > 0 ? ` \u2014 enable ${missing.candidates.map((c) => `"${c}"`).join(" or ")}` : "";
          const why = req.reason ? ` (${req.reason})` : "";
          if (required) {
            report.warnings.push(
              `Plugin "${plugin.name}" requires ${what}, but no enabled plugin provides it${hint}.${why}`
            );
          } else {
            report.infos.push(
              `Plugin "${plugin.name}" can use ${what}, which no enabled plugin provides${hint}.${why}`
            );
          }
        }
      }
    }
  }
  return report;
}
async function validatePluginCapabilities(args) {
  const toPlugin = /* @__PURE__ */ __name(async (entry) => {
    let manifest;
    try {
      manifest = await args.manifestFor(entry);
    } catch {
      manifest = void 0;
    }
    const sourceName = args.nameOf(entry);
    const shortName2 = sourceName.replace(/^@[^/]+\//, "");
    const name = manifest?.name ?? shortName2;
    return {
      name,
      aliases: [.../* @__PURE__ */ new Set([sourceName, shortName2, manifest?.displayName ?? name])],
      capabilities: manifest?.capabilities
    };
  }, "toPlugin");
  const enabled = [
    ...args.builtins?.enabled ?? [],
    ...await Promise.all(args.entries.filter((e) => e.enabled).map(toPlugin))
  ];
  const core = coreCapabilities(args.configuration, { offline: args.offline });
  const first = checkCapabilities(enabled, { core });
  if (first.missing.length === 0) return first;
  const available = [
    ...args.builtins?.available ?? [],
    ...await Promise.all(args.entries.filter((e) => !e.enabled).map(toPlugin))
  ];
  return checkCapabilities(enabled, { core, available });
}
function printCapabilityWarnings(report) {
  for (const m of report.missing) {
    if (!m.required) continue;
    const warning = report.warnings.find(
      (w) => w.startsWith(`Plugin "${m.plugin}" requires`) && w.includes(`"${m.name}"`)
    );
    recordDiagnostic({
      severity: "warning",
      area: "capabilities",
      plugin: m.plugin,
      message: warning ?? `${m.plugin} requires ${m.kind} "${m.name}", which nothing provides`
    });
  }
  if (!isMainThread2 || process.env.QUARTZ_CONFIG_QUIET === "1") return;
  for (const w of report.warnings) {
    if (printedWarnings.has(w)) continue;
    printedWarnings.add(w);
    console.warn(styleText3("yellow", "\u26A0") + ` ${w}`);
  }
}
var CAPABILITY_KINDS, printedWarnings;
var init_capabilities = __esm({
  "quartz/plugins/loader/capabilities.ts"() {
    "use strict";
    init_diagnostics();
    CAPABILITY_KINDS = ["data", "dom", "globals", "events", "files", "cssVars"];
    __name(coreCapabilities, "coreCapabilities");
    __name(normalize, "normalize");
    __name(parseCapabilities, "parseCapabilities");
    __name(toRequirement, "toRequirement");
    __name(describeKind, "describeKind");
    __name(checkCapabilities, "checkCapabilities");
    __name(validatePluginCapabilities, "validatePluginCapabilities");
    printedWarnings = globalThis[/* @__PURE__ */ Symbol.for("quartz.printedCapabilityWarnings")] ??= /* @__PURE__ */ new Set();
    __name(printCapabilityWarnings, "printCapabilityWarnings");
  }
});

// quartz/util/offline.ts
import { options as options2 } from "preact";
function isOffline(argv) {
  return argv?.offline === true;
}
function offlineHref(href, from, slugs) {
  if (href === "" || href.startsWith("#") || href.startsWith("/") || SCHEME.test(href)) return href;
  const cut = href.search(/[?#]/);
  const path18 = cut === -1 ? href : href.slice(0, cut);
  const rest = cut === -1 ? "" : href.slice(cut);
  if (path18 === "") return href;
  if (path18.endsWith("/")) return `${path18}index.html${rest}`;
  const last = path18.slice(path18.lastIndexOf("/") + 1);
  if (last === "." || last === "..") return `${path18}/index.html${rest}`;
  if (last.endsWith(".html")) return href;
  const target = resolve(from, path18);
  if (slugs.has(target)) return `${path18}.html${rest}`;
  if (slugs.has(`${target}/index`)) return `${path18}/index.html${rest}`;
  return /\.[A-Za-z\d]+$/.test(last) ? href : `${path18}.html${rest}`;
}
function resolve(from, path18) {
  const parts = from.split("/").slice(0, -1);
  for (const segment of path18.split("/")) {
    if (segment === "..") parts.pop();
    else if (segment !== "." && segment !== "") parts.push(segment);
  }
  try {
    return decodeURI(parts.join("/"));
  } catch {
    return parts.join("/");
  }
}
function pageSlugs(ctx) {
  const count = ctx.allSlugs.length + ctx.virtualPages.length;
  const known = slugSets.get(ctx.allSlugs);
  if (known && known.count === count) return known.slugs;
  const slugs = new Set(ctx.allSlugs);
  for (const page of ctx.virtualPages) {
    const slug = page[1]?.data?.slug;
    if (slug) slugs.add(slug);
  }
  slugSets.set(ctx.allSlugs, { count, slugs });
  return slugs;
}
function withOfflineLinks(offline, slug, slugs, fn) {
  if (!offline) return fn();
  const outer = active;
  active = { from: slug, slugs };
  try {
    return fn();
  } finally {
    active = outer;
  }
}
var OFFLINE_CONTENT_INDEX_GLOBAL, SCHEME, active, slugSets, previousVnodeHook, offlineLinksScript;
var init_offline = __esm({
  "quartz/util/offline.ts"() {
    "use strict";
    __name(isOffline, "isOffline");
    OFFLINE_CONTENT_INDEX_GLOBAL = "__quartzContentIndex";
    SCHEME = /^[a-zA-Z][a-zA-Z\d+.-]*:/;
    __name(offlineHref, "offlineHref");
    __name(resolve, "resolve");
    slugSets = /* @__PURE__ */ new WeakMap();
    __name(pageSlugs, "pageSlugs");
    previousVnodeHook = options2.vnode;
    options2.vnode = (vnode) => {
      if (active && vnode.type === "a") {
        const props = vnode.props;
        if (typeof props.href === "string")
          props.href = offlineHref(props.href, active.from, active.slugs);
      }
      previousVnodeHook?.(vnode);
    };
    __name(withOfflineLinks, "withOfflineLinks");
    offlineLinksScript = `
const siteRoot = () => {
  const depth = (document.body.dataset.slug || "").split("/").length - 1
  return new URL(depth > 0 ? "../".repeat(depth) : "./", location.href)
}
const pageFile = (href) => {
  const root = siteRoot()
  let url = new URL(href, location.href)
  if (url.protocol !== "file:") return url.href
  if (!url.pathname.startsWith(root.pathname)) {
    // a root-absolute site path (base path + slug, as scripts build them): on disk "/" is the
    // disk's root, so it is mapped onto the site's folder
    const base = document.body.dataset.basepath || ""
    let path = url.pathname
    if (base && (path === base || path.startsWith(base + "/"))) path = path.slice(base.length)
    while (path.startsWith("/")) path = path.slice(1)
    const onDisk = new URL(path, root)
    onDisk.search = url.search
    onDisk.hash = url.hash
    url = onDisk
  }
  if (url.pathname.endsWith(".html")) return url.href
  if (url.pathname.endsWith("/")) { url.pathname += "index.html"; return url.href }
  let slug = url.pathname.slice(root.pathname.length)
  try { slug = decodeURI(slug) } catch {}
  const index = window.${OFFLINE_CONTENT_INDEX_GLOBAL}
  const last = url.pathname.slice(url.pathname.lastIndexOf("/") + 1)
  if (index && index[slug + "/index"]) url.pathname += "/index.html"
  else if ((index && index[slug]) || !last.includes(".")) url.pathname += ".html"
  return url.href
}
const isPageLink = (href) =>
  href && !href.startsWith("#") && !/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(href) && !href.startsWith("//")
// links scripts add (the explorer's, search results \u2026) point to the page's file at once, so that
// opening one in a new tab or copying it works too
const fixLinks = (root) => {
  const links = root.matches?.("a[href]") ? [root] : root.querySelectorAll?.("a[href]") ?? []
  for (const a of links) {
    const href = a.getAttribute("href")
    if (!isPageLink(href)) continue
    const file = pageFile(href)
    if (file !== a.href) a.setAttribute("href", file)
  }
}
new MutationObserver((records) => {
  for (const r of records) for (const node of r.addedNodes) if (node.nodeType === 1) fixLinks(node)
}).observe(document.documentElement, { childList: true, subtree: true })
document.addEventListener("click", (e) => {
  const a = e.target instanceof Element ? e.target.closest("a[href]") : null
  if (!a || a.target === "_blank") return
  const href = a.getAttribute("href")
  if (!href || href.startsWith("#") || /^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(href)) return
  a.href = pageFile(href)
}, true)
window.spaNavigate = (url) => window.location.assign(pageFile(url))
`;
  }
});

// quartz/util/dates.ts
function dateIsFromFrontmatter(data, date, type = data.defaultDateType) {
  if (!(date instanceof Date) || isNaN(date.getTime())) return false;
  const frontmatter = data.frontmatter;
  if (!type || !frontmatter) return false;
  let raw = frontmatter[type];
  if (raw === void 0 || raw === null || raw === "") return false;
  if (typeof raw === "string" && DATE_ONLY.test(raw)) raw = `${raw}T00:00:00`;
  if (!(raw instanceof Date) && typeof raw !== "string" && typeof raw !== "number") return false;
  const fromFrontmatter = new Date(raw);
  return !isNaN(fromFrontmatter.getTime()) && fromFrontmatter.getTime() === date.getTime();
}
function realDate(data, type) {
  if (!type) return void 0;
  const date = data.dates?.[type];
  if (!(date instanceof Date) || isNaN(date.getTime())) return void 0;
  const fallbacks = data.fallbackDates;
  if (Array.isArray(fallbacks)) return fallbacks.includes(type) ? void 0 : date;
  if (type === "published" && !dateIsFromFrontmatter(data, date, "published")) return void 0;
  return date;
}
var DATE_ONLY;
var init_dates = __esm({
  "quartz/util/dates.ts"() {
    "use strict";
    DATE_ONLY = /^\d{4}-\d{2}-\d{2}$/;
    __name(dateIsFromFrontmatter, "dateIsFromFrontmatter");
    __name(realDate, "realDate");
  }
});

// quartz/util/escape.ts
import { escapeHTML, unescapeHTML } from "@quartz-community/utils";
var init_escape = __esm({
  "quartz/util/escape.ts"() {
    "use strict";
  }
});

// quartz/i18n/locales/en-US.ts
var en_US_default;
var init_en_US = __esm({
  "quartz/i18n/locales/en-US.ts"() {
    "use strict";
    en_US_default = {
      propertyDefaults: {
        title: "Untitled",
        description: "No description provided"
      },
      components: {
        callout: {
          note: "Note",
          abstract: "Abstract",
          info: "Info",
          todo: "Todo",
          tip: "Tip",
          success: "Success",
          question: "Question",
          warning: "Warning",
          failure: "Failure",
          danger: "Danger",
          bug: "Bug",
          example: "Example",
          quote: "Quote"
        },
        backlinks: {
          title: "Backlinks",
          noBacklinksFound: "No backlinks found"
        },
        themeToggle: {
          lightMode: "Light mode",
          darkMode: "Dark mode"
        },
        readerMode: {
          title: "Reader mode"
        },
        explorer: {
          title: "Explorer"
        },
        footer: {
          createdWith: "Created with"
        },
        graph: {
          title: "Graph View"
        },
        recentNotes: {
          title: "Recent Notes",
          seeRemainingMore: /* @__PURE__ */ __name(({ remaining }) => `See ${remaining} more \u2192`, "seeRemainingMore")
        },
        transcludes: {
          transcludeOf: /* @__PURE__ */ __name(({ targetSlug }) => `Transclude of ${targetSlug}`, "transcludeOf"),
          linkToOriginal: "Link to original"
        },
        search: {
          title: "Search",
          searchBarPlaceholder: "Search for something"
        },
        tableOfContents: {
          title: "Table of Contents"
        },
        contentMeta: {
          readingTime: /* @__PURE__ */ __name(({ minutes }) => `${minutes} min read`, "readingTime")
        }
      },
      pages: {
        rss: {
          recentNotes: "Recent notes",
          lastFewNotes: /* @__PURE__ */ __name(({ count }) => `Last ${count} notes`, "lastFewNotes")
        },
        error: {
          title: "Not Found",
          notFound: "Either this page is private or doesn't exist.",
          home: "Return to Homepage"
        },
        folderContent: {
          folder: "Folder",
          itemsUnderFolder: /* @__PURE__ */ __name(({ count }) => count === 1 ? "1 item under this folder." : `${count} items under this folder.`, "itemsUnderFolder")
        },
        tagContent: {
          tag: "Tag",
          tagIndex: "Tag Index",
          itemsUnderTag: /* @__PURE__ */ __name(({ count }) => count === 1 ? "1 item with this tag." : `${count} items with this tag.`, "itemsUnderTag"),
          showingFirst: /* @__PURE__ */ __name(({ count }) => `Showing first ${count} tags.`, "showingFirst"),
          totalTags: /* @__PURE__ */ __name(({ count }) => `Found ${count} total tags.`, "totalTags")
        }
      }
    };
  }
});

// quartz/i18n/locales/en-GB.ts
var en_GB_default;
var init_en_GB = __esm({
  "quartz/i18n/locales/en-GB.ts"() {
    "use strict";
    en_GB_default = {
      propertyDefaults: {
        title: "Untitled",
        description: "No description provided"
      },
      components: {
        callout: {
          note: "Note",
          abstract: "Abstract",
          info: "Info",
          todo: "To-Do",
          tip: "Tip",
          success: "Success",
          question: "Question",
          warning: "Warning",
          failure: "Failure",
          danger: "Danger",
          bug: "Bug",
          example: "Example",
          quote: "Quote"
        },
        backlinks: {
          title: "Backlinks",
          noBacklinksFound: "No backlinks found"
        },
        themeToggle: {
          lightMode: "Light mode",
          darkMode: "Dark mode"
        },
        readerMode: {
          title: "Reader mode"
        },
        explorer: {
          title: "Explorer"
        },
        footer: {
          createdWith: "Created with"
        },
        graph: {
          title: "Graph View"
        },
        recentNotes: {
          title: "Recent Notes",
          seeRemainingMore: /* @__PURE__ */ __name(({ remaining }) => `See ${remaining} more \u2192`, "seeRemainingMore")
        },
        transcludes: {
          transcludeOf: /* @__PURE__ */ __name(({ targetSlug }) => `Transclude of ${targetSlug}`, "transcludeOf"),
          linkToOriginal: "Link to original"
        },
        search: {
          title: "Search",
          searchBarPlaceholder: "Search for something"
        },
        tableOfContents: {
          title: "Table of Contents"
        },
        contentMeta: {
          readingTime: /* @__PURE__ */ __name(({ minutes }) => `${minutes} min read`, "readingTime")
        }
      },
      pages: {
        rss: {
          recentNotes: "Recent notes",
          lastFewNotes: /* @__PURE__ */ __name(({ count }) => `Last ${count} notes`, "lastFewNotes")
        },
        error: {
          title: "Not Found",
          notFound: "Either this page is private or doesn't exist.",
          home: "Return to Homepage"
        },
        folderContent: {
          folder: "Folder",
          itemsUnderFolder: /* @__PURE__ */ __name(({ count }) => count === 1 ? "1 item under this folder." : `${count} items under this folder.`, "itemsUnderFolder")
        },
        tagContent: {
          tag: "Tag",
          tagIndex: "Tag Index",
          itemsUnderTag: /* @__PURE__ */ __name(({ count }) => count === 1 ? "1 item with this tag." : `${count} items with this tag.`, "itemsUnderTag"),
          showingFirst: /* @__PURE__ */ __name(({ count }) => `Showing first ${count} tags.`, "showingFirst"),
          totalTags: /* @__PURE__ */ __name(({ count }) => `Found ${count} total tags.`, "totalTags")
        }
      }
    };
  }
});

// quartz/i18n/locales/fr-FR.ts
var fr_FR_default;
var init_fr_FR = __esm({
  "quartz/i18n/locales/fr-FR.ts"() {
    "use strict";
    fr_FR_default = {
      propertyDefaults: {
        title: "Sans titre",
        description: "Aucune description fournie"
      },
      components: {
        callout: {
          note: "Note",
          abstract: "R\xE9sum\xE9",
          info: "Info",
          todo: "\xC0 faire",
          tip: "Conseil",
          success: "Succ\xE8s",
          question: "Question",
          warning: "Avertissement",
          failure: "\xC9chec",
          danger: "Danger",
          bug: "Bogue",
          example: "Exemple",
          quote: "Citation"
        },
        backlinks: {
          title: "Liens retour",
          noBacklinksFound: "Aucun lien retour trouv\xE9"
        },
        themeToggle: {
          lightMode: "Mode clair",
          darkMode: "Mode sombre"
        },
        readerMode: {
          title: "Mode lecture"
        },
        explorer: {
          title: "Explorateur"
        },
        footer: {
          createdWith: "Cr\xE9\xE9 avec"
        },
        graph: {
          title: "Vue graphique"
        },
        recentNotes: {
          title: "Notes R\xE9centes",
          seeRemainingMore: /* @__PURE__ */ __name(({ remaining }) => `Voir ${remaining} de plus \u2192`, "seeRemainingMore")
        },
        transcludes: {
          transcludeOf: /* @__PURE__ */ __name(({ targetSlug }) => `Transclusion de ${targetSlug}`, "transcludeOf"),
          linkToOriginal: "Lien vers l'original"
        },
        search: {
          title: "Recherche",
          searchBarPlaceholder: "Rechercher quelque chose"
        },
        tableOfContents: {
          title: "Table des mati\xE8res"
        },
        contentMeta: {
          readingTime: /* @__PURE__ */ __name(({ minutes }) => `${minutes} min de lecture`, "readingTime")
        }
      },
      pages: {
        rss: {
          recentNotes: "Notes r\xE9centes",
          lastFewNotes: /* @__PURE__ */ __name(({ count }) => `Les derni\xE8res ${count} notes`, "lastFewNotes")
        },
        error: {
          title: "Introuvable",
          notFound: "Cette page est soit priv\xE9e, soit elle n'existe pas.",
          home: "Retour \xE0 la page d'accueil"
        },
        folderContent: {
          folder: "Dossier",
          itemsUnderFolder: /* @__PURE__ */ __name(({ count }) => count === 1 ? "1 \xE9l\xE9ment sous ce dossier." : `${count} \xE9l\xE9ments sous ce dossier.`, "itemsUnderFolder")
        },
        tagContent: {
          tag: "\xC9tiquette",
          tagIndex: "Index des \xE9tiquettes",
          itemsUnderTag: /* @__PURE__ */ __name(({ count }) => count === 1 ? "1 \xE9l\xE9ment avec cette \xE9tiquette." : `${count} \xE9l\xE9ments avec cette \xE9tiquette.`, "itemsUnderTag"),
          showingFirst: /* @__PURE__ */ __name(({ count }) => `Affichage des premi\xE8res ${count} \xE9tiquettes.`, "showingFirst"),
          totalTags: /* @__PURE__ */ __name(({ count }) => `Trouv\xE9 ${count} \xE9tiquettes au total.`, "totalTags")
        }
      }
    };
  }
});

// quartz/i18n/locales/it-IT.ts
var it_IT_default;
var init_it_IT = __esm({
  "quartz/i18n/locales/it-IT.ts"() {
    "use strict";
    it_IT_default = {
      propertyDefaults: {
        title: "Senza titolo",
        description: "Nessuna descrizione"
      },
      components: {
        callout: {
          note: "Nota",
          abstract: "Abstract",
          info: "Info",
          todo: "Da fare",
          tip: "Consiglio",
          success: "Completato",
          question: "Domanda",
          warning: "Attenzione",
          failure: "Errore",
          danger: "Pericolo",
          bug: "Problema",
          example: "Esempio",
          quote: "Citazione"
        },
        backlinks: {
          title: "Link entranti",
          noBacklinksFound: "Nessun link entrante"
        },
        themeToggle: {
          lightMode: "Tema chiaro",
          darkMode: "Tema scuro"
        },
        readerMode: {
          title: "Modalit\xE0 lettura"
        },
        explorer: {
          title: "Esplora"
        },
        footer: {
          createdWith: "Creato con"
        },
        graph: {
          title: "Vista grafico"
        },
        recentNotes: {
          title: "Note recenti",
          seeRemainingMore: /* @__PURE__ */ __name(({ remaining }) => remaining === 1 ? "Vedi 1 altra \u2192" : `Vedi altre ${remaining} \u2192`, "seeRemainingMore")
        },
        transcludes: {
          transcludeOf: /* @__PURE__ */ __name(({ targetSlug }) => `Inclusione di ${targetSlug}`, "transcludeOf"),
          linkToOriginal: "Link all'originale"
        },
        search: {
          title: "Cerca",
          searchBarPlaceholder: "Cerca qualcosa"
        },
        tableOfContents: {
          title: "Indice"
        },
        contentMeta: {
          readingTime: /* @__PURE__ */ __name(({ minutes }) => minutes === 1 ? "1 minuto" : `${minutes} minuti`, "readingTime")
        }
      },
      pages: {
        rss: {
          recentNotes: "Note recenti",
          lastFewNotes: /* @__PURE__ */ __name(({ count }) => count === 1 ? "Ultima nota" : `Ultime ${count} note`, "lastFewNotes")
        },
        error: {
          title: "Non trovato",
          notFound: "Questa pagina \xE8 privata o non esiste.",
          home: "Ritorna alla home page"
        },
        folderContent: {
          folder: "Cartella",
          itemsUnderFolder: /* @__PURE__ */ __name(({ count }) => count === 1 ? "1 oggetto in questa cartella." : `${count} oggetti in questa cartella.`, "itemsUnderFolder")
        },
        tagContent: {
          tag: "Etichetta",
          tagIndex: "Indice etichette",
          itemsUnderTag: /* @__PURE__ */ __name(({ count }) => count === 1 ? "1 oggetto con questa etichetta." : `${count} oggetti con questa etichetta.`, "itemsUnderTag"),
          showingFirst: /* @__PURE__ */ __name(({ count }) => count === 1 ? "Prima etichetta." : `Prime ${count} etichette.`, "showingFirst"),
          totalTags: /* @__PURE__ */ __name(({ count }) => count === 1 ? "Trovata 1 etichetta in totale." : `Trovate ${count} etichette totali.`, "totalTags")
        }
      }
    };
  }
});

// quartz/i18n/locales/ja-JP.ts
var ja_JP_default;
var init_ja_JP = __esm({
  "quartz/i18n/locales/ja-JP.ts"() {
    "use strict";
    ja_JP_default = {
      propertyDefaults: {
        title: "\u7121\u984C",
        description: "\u8AAC\u660E\u306A\u3057"
      },
      components: {
        callout: {
          note: "\u30CE\u30FC\u30C8",
          abstract: "\u6284\u9332",
          info: "\u60C5\u5831",
          todo: "\u3084\u308B\u3079\u304D\u3053\u3068",
          tip: "\u30D2\u30F3\u30C8",
          success: "\u6210\u529F",
          question: "\u8CEA\u554F",
          warning: "\u8B66\u544A",
          failure: "\u5931\u6557",
          danger: "\u5371\u967A",
          bug: "\u30D0\u30B0",
          example: "\u4F8B",
          quote: "\u5F15\u7528"
        },
        backlinks: {
          title: "\u30D0\u30C3\u30AF\u30EA\u30F3\u30AF",
          noBacklinksFound: "\u30D0\u30C3\u30AF\u30EA\u30F3\u30AF\u306F\u3042\u308A\u307E\u305B\u3093"
        },
        themeToggle: {
          lightMode: "\u30E9\u30A4\u30C8\u30E2\u30FC\u30C9",
          darkMode: "\u30C0\u30FC\u30AF\u30E2\u30FC\u30C9"
        },
        readerMode: {
          title: "\u30EA\u30FC\u30C0\u30FC\u30E2\u30FC\u30C9"
        },
        explorer: {
          title: "\u30A8\u30AF\u30B9\u30D7\u30ED\u30FC\u30E9\u30FC"
        },
        footer: {
          createdWith: "\u4F5C\u6210"
        },
        graph: {
          title: "\u30B0\u30E9\u30D5\u30D3\u30E5\u30FC"
        },
        recentNotes: {
          title: "\u6700\u8FD1\u306E\u8A18\u4E8B",
          seeRemainingMore: /* @__PURE__ */ __name(({ remaining }) => `\u3055\u3089\u306B${remaining}\u4EF6 \u2192`, "seeRemainingMore")
        },
        transcludes: {
          transcludeOf: /* @__PURE__ */ __name(({ targetSlug }) => `${targetSlug}\u306E\u307E\u3068\u3081`, "transcludeOf"),
          linkToOriginal: "\u5143\u8A18\u4E8B\u3078\u306E\u30EA\u30F3\u30AF"
        },
        search: {
          title: "\u691C\u7D22",
          searchBarPlaceholder: "\u691C\u7D22\u30EF\u30FC\u30C9\u3092\u5165\u529B"
        },
        tableOfContents: {
          title: "\u76EE\u6B21"
        },
        contentMeta: {
          readingTime: /* @__PURE__ */ __name(({ minutes }) => `${minutes} min read`, "readingTime")
        }
      },
      pages: {
        rss: {
          recentNotes: "\u6700\u8FD1\u306E\u8A18\u4E8B",
          lastFewNotes: /* @__PURE__ */ __name(({ count }) => `\u6700\u65B0\u306E${count}\u4EF6`, "lastFewNotes")
        },
        error: {
          title: "Not Found",
          notFound: "\u30DA\u30FC\u30B8\u304C\u5B58\u5728\u3057\u306A\u3044\u304B\u3001\u975E\u516C\u958B\u8A2D\u5B9A\u306B\u306A\u3063\u3066\u3044\u307E\u3059\u3002",
          home: "\u30DB\u30FC\u30E0\u30DA\u30FC\u30B8\u306B\u623B\u308B"
        },
        folderContent: {
          folder: "\u30D5\u30A9\u30EB\u30C0",
          itemsUnderFolder: /* @__PURE__ */ __name(({ count }) => `${count}\u4EF6\u306E\u30DA\u30FC\u30B8`, "itemsUnderFolder")
        },
        tagContent: {
          tag: "\u30BF\u30B0",
          tagIndex: "\u30BF\u30B0\u4E00\u89A7",
          itemsUnderTag: /* @__PURE__ */ __name(({ count }) => `${count}\u4EF6\u306E\u30DA\u30FC\u30B8`, "itemsUnderTag"),
          showingFirst: /* @__PURE__ */ __name(({ count }) => `\u306E\u3046\u3061\u6700\u521D\u306E${count}\u4EF6\u3092\u8868\u793A\u3057\u3066\u3044\u307E\u3059`, "showingFirst"),
          totalTags: /* @__PURE__ */ __name(({ count }) => `\u5168${count}\u500B\u306E\u30BF\u30B0\u3092\u8868\u793A\u4E2D`, "totalTags")
        }
      }
    };
  }
});

// quartz/i18n/locales/de-DE.ts
var de_DE_default;
var init_de_DE = __esm({
  "quartz/i18n/locales/de-DE.ts"() {
    "use strict";
    de_DE_default = {
      propertyDefaults: {
        title: "Unbenannt",
        description: "Keine Beschreibung angegeben"
      },
      components: {
        callout: {
          note: "Hinweis",
          abstract: "Zusammenfassung",
          info: "Info",
          todo: "Zu erledigen",
          tip: "Tipp",
          success: "Erfolg",
          question: "Frage",
          warning: "Warnung",
          failure: "Fehlgeschlagen",
          danger: "Gefahr",
          bug: "Fehler",
          example: "Beispiel",
          quote: "Zitat"
        },
        backlinks: {
          title: "Backlinks",
          noBacklinksFound: "Keine Backlinks gefunden"
        },
        themeToggle: {
          lightMode: "Heller Modus",
          darkMode: "Dunkler Modus"
        },
        readerMode: {
          title: "Lesemodus"
        },
        explorer: {
          title: "Explorer"
        },
        footer: {
          createdWith: "Erstellt mit"
        },
        graph: {
          title: "Graphansicht"
        },
        recentNotes: {
          title: "Zuletzt bearbeitete Seiten",
          seeRemainingMore: /* @__PURE__ */ __name(({ remaining }) => `${remaining} weitere ansehen \u2192`, "seeRemainingMore")
        },
        transcludes: {
          transcludeOf: /* @__PURE__ */ __name(({ targetSlug }) => `Transklusion von ${targetSlug}`, "transcludeOf"),
          linkToOriginal: "Link zum Original"
        },
        search: {
          title: "Suche",
          searchBarPlaceholder: "Suche nach etwas"
        },
        tableOfContents: {
          title: "Inhaltsverzeichnis"
        },
        contentMeta: {
          readingTime: /* @__PURE__ */ __name(({ minutes }) => `${minutes} Min. Lesezeit`, "readingTime")
        }
      },
      pages: {
        rss: {
          recentNotes: "Zuletzt bearbeitete Seiten",
          lastFewNotes: /* @__PURE__ */ __name(({ count }) => `Letzte ${count} Seiten`, "lastFewNotes")
        },
        error: {
          title: "Nicht gefunden",
          notFound: "Diese Seite ist entweder nicht \xF6ffentlich oder existiert nicht.",
          home: "Zur Startseite"
        },
        folderContent: {
          folder: "Ordner",
          itemsUnderFolder: /* @__PURE__ */ __name(({ count }) => count === 1 ? "1 Datei in diesem Ordner." : `${count} Dateien in diesem Ordner.`, "itemsUnderFolder")
        },
        tagContent: {
          tag: "Tag",
          tagIndex: "Tag-\xDCbersicht",
          itemsUnderTag: /* @__PURE__ */ __name(({ count }) => count === 1 ? "1 Datei mit diesem Tag." : `${count} Dateien mit diesem Tag.`, "itemsUnderTag"),
          showingFirst: /* @__PURE__ */ __name(({ count }) => `Die ersten ${count} Tags werden angezeigt.`, "showingFirst"),
          totalTags: /* @__PURE__ */ __name(({ count }) => `${count} Tags insgesamt.`, "totalTags")
        }
      }
    };
  }
});

// quartz/i18n/locales/nl-NL.ts
var nl_NL_default;
var init_nl_NL = __esm({
  "quartz/i18n/locales/nl-NL.ts"() {
    "use strict";
    nl_NL_default = {
      propertyDefaults: {
        title: "Naamloos",
        description: "Geen beschrijving gegeven."
      },
      components: {
        callout: {
          note: "Notitie",
          abstract: "Samenvatting",
          info: "Info",
          todo: "Te doen",
          tip: "Tip",
          success: "Succes",
          question: "Vraag",
          warning: "Waarschuwing",
          failure: "Mislukking",
          danger: "Gevaar",
          bug: "Bug",
          example: "Voorbeeld",
          quote: "Citaat"
        },
        backlinks: {
          title: "Backlinks",
          noBacklinksFound: "Geen backlinks gevonden"
        },
        themeToggle: {
          lightMode: "Lichte modus",
          darkMode: "Donkere modus"
        },
        readerMode: {
          title: "Leesmodus"
        },
        explorer: {
          title: "Verkenner"
        },
        footer: {
          createdWith: "Gemaakt met"
        },
        graph: {
          title: "Grafiekweergave"
        },
        recentNotes: {
          title: "Recente notities",
          seeRemainingMore: /* @__PURE__ */ __name(({ remaining }) => `Zie ${remaining} meer \u2192`, "seeRemainingMore")
        },
        transcludes: {
          transcludeOf: /* @__PURE__ */ __name(({ targetSlug }) => `Invoeging van ${targetSlug}`, "transcludeOf"),
          linkToOriginal: "Link naar origineel"
        },
        search: {
          title: "Zoeken",
          searchBarPlaceholder: "Doorzoek de website"
        },
        tableOfContents: {
          title: "Inhoudsopgave"
        },
        contentMeta: {
          readingTime: /* @__PURE__ */ __name(({ minutes }) => minutes === 1 ? "1 minuut leestijd" : `${minutes} minuten leestijd`, "readingTime")
        }
      },
      pages: {
        rss: {
          recentNotes: "Recente notities",
          lastFewNotes: /* @__PURE__ */ __name(({ count }) => `Laatste ${count} notities`, "lastFewNotes")
        },
        error: {
          title: "Niet gevonden",
          notFound: "Deze pagina is niet zichtbaar of bestaat niet.",
          home: "Keer terug naar de start pagina"
        },
        folderContent: {
          folder: "Map",
          itemsUnderFolder: /* @__PURE__ */ __name(({ count }) => count === 1 ? "1 item in deze map." : `${count} items in deze map.`, "itemsUnderFolder")
        },
        tagContent: {
          tag: "Label",
          tagIndex: "Label-index",
          itemsUnderTag: /* @__PURE__ */ __name(({ count }) => count === 1 ? "1 item met dit label." : `${count} items met dit label.`, "itemsUnderTag"),
          showingFirst: /* @__PURE__ */ __name(({ count }) => count === 1 ? "Eerste label tonen." : `Eerste ${count} labels tonen.`, "showingFirst"),
          totalTags: /* @__PURE__ */ __name(({ count }) => `${count} labels gevonden.`, "totalTags")
        }
      }
    };
  }
});

// quartz/i18n/locales/ro-RO.ts
var ro_RO_default;
var init_ro_RO = __esm({
  "quartz/i18n/locales/ro-RO.ts"() {
    "use strict";
    ro_RO_default = {
      propertyDefaults: {
        title: "F\u0103r\u0103 titlu",
        description: "Nici o descriere furnizat\u0103"
      },
      components: {
        callout: {
          note: "Not\u0103",
          abstract: "Rezumat",
          info: "Informa\u021Bie",
          todo: "De f\u0103cut",
          tip: "Sfat",
          success: "Succes",
          question: "\xCEntrebare",
          warning: "Avertisment",
          failure: "E\u0219ec",
          danger: "Pericol",
          bug: "Bug",
          example: "Exemplu",
          quote: "Citat"
        },
        backlinks: {
          title: "Leg\u0103turi \xEEnapoi",
          noBacklinksFound: "Nu s-au g\u0103sit leg\u0103turi \xEEnapoi"
        },
        themeToggle: {
          lightMode: "Modul luminos",
          darkMode: "Modul \xEEntunecat"
        },
        readerMode: {
          title: "Modul de citire"
        },
        explorer: {
          title: "Explorator"
        },
        footer: {
          createdWith: "Creat cu"
        },
        graph: {
          title: "Graf"
        },
        recentNotes: {
          title: "Noti\u021Be recente",
          seeRemainingMore: /* @__PURE__ */ __name(({ remaining }) => `Vezi \xEEnc\u0103 ${remaining} \u2192`, "seeRemainingMore")
        },
        transcludes: {
          transcludeOf: /* @__PURE__ */ __name(({ targetSlug }) => `Extras din ${targetSlug}`, "transcludeOf"),
          linkToOriginal: "Leg\u0103tur\u0103 c\u0103tre original"
        },
        search: {
          title: "C\u0103utare",
          searchBarPlaceholder: "Introduce\u021Bi termenul de c\u0103utare..."
        },
        tableOfContents: {
          title: "Cuprins"
        },
        contentMeta: {
          readingTime: /* @__PURE__ */ __name(({ minutes }) => minutes == 1 ? `lectur\u0103 de 1 minut` : `lectur\u0103 de ${minutes} minute`, "readingTime")
        }
      },
      pages: {
        rss: {
          recentNotes: "Noti\u021Be recente",
          lastFewNotes: /* @__PURE__ */ __name(({ count }) => `Ultimele ${count} noti\u021Be`, "lastFewNotes")
        },
        error: {
          title: "Pagina nu a fost g\u0103sit\u0103",
          notFound: "Fie aceast\u0103 pagin\u0103 este privat\u0103, fie nu exist\u0103.",
          home: "Reveni\u021Bi la pagina de pornire"
        },
        folderContent: {
          folder: "Dosar",
          itemsUnderFolder: /* @__PURE__ */ __name(({ count }) => count === 1 ? "1 articol \xEEn acest dosar." : `${count} elemente \xEEn acest dosar.`, "itemsUnderFolder")
        },
        tagContent: {
          tag: "Etichet\u0103",
          tagIndex: "Indexul etichetelor",
          itemsUnderTag: /* @__PURE__ */ __name(({ count }) => count === 1 ? "1 articol cu aceast\u0103 etichet\u0103." : `${count} articole cu aceast\u0103 etichet\u0103.`, "itemsUnderTag"),
          showingFirst: /* @__PURE__ */ __name(({ count }) => `Se afi\u0219eaz\u0103 primele ${count} etichete.`, "showingFirst"),
          totalTags: /* @__PURE__ */ __name(({ count }) => `Au fost g\u0103site ${count} etichete \xEEn total.`, "totalTags")
        }
      }
    };
  }
});

// quartz/i18n/locales/ca-ES.ts
var ca_ES_default;
var init_ca_ES = __esm({
  "quartz/i18n/locales/ca-ES.ts"() {
    "use strict";
    ca_ES_default = {
      propertyDefaults: {
        title: "Sense t\xEDtol",
        description: "Sense descripci\xF3"
      },
      components: {
        callout: {
          note: "Nota",
          abstract: "Resum",
          info: "Informaci\xF3",
          todo: "Per fer",
          tip: "Consell",
          success: "\xC8xit",
          question: "Pregunta",
          warning: "Advert\xE8ncia",
          failure: "Fall",
          danger: "Perill",
          bug: "Error",
          example: "Exemple",
          quote: "Cita"
        },
        backlinks: {
          title: "Retroenlla\xE7",
          noBacklinksFound: "No s'han trobat retroenlla\xE7os"
        },
        themeToggle: {
          lightMode: "Mode clar",
          darkMode: "Mode fosc"
        },
        readerMode: {
          title: "Mode lector"
        },
        explorer: {
          title: "Explorador"
        },
        footer: {
          createdWith: "Creat amb"
        },
        graph: {
          title: "Vista Gr\xE0fica"
        },
        recentNotes: {
          title: "Notes Recents",
          seeRemainingMore: /* @__PURE__ */ __name(({ remaining }) => `Vegi ${remaining} m\xE9s \u2192`, "seeRemainingMore")
        },
        transcludes: {
          transcludeOf: /* @__PURE__ */ __name(({ targetSlug }) => `Transcluit de ${targetSlug}`, "transcludeOf"),
          linkToOriginal: "Enlla\xE7 a l'original"
        },
        search: {
          title: "Cercar",
          searchBarPlaceholder: "Cerca alguna cosa"
        },
        tableOfContents: {
          title: "Taula de Continguts"
        },
        contentMeta: {
          readingTime: /* @__PURE__ */ __name(({ minutes }) => `Es llegeix en ${minutes} min`, "readingTime")
        }
      },
      pages: {
        rss: {
          recentNotes: "Notes recents",
          lastFewNotes: /* @__PURE__ */ __name(({ count }) => `\xDAltimes ${count} notes`, "lastFewNotes")
        },
        error: {
          title: "No s'ha trobat.",
          notFound: "Aquesta p\xE0gina \xE9s privada o no existeix.",
          home: "Torna a la p\xE0gina principal"
        },
        folderContent: {
          folder: "Carpeta",
          itemsUnderFolder: /* @__PURE__ */ __name(({ count }) => count === 1 ? "1 article en aquesta carpeta." : `${count} articles en esta carpeta.`, "itemsUnderFolder")
        },
        tagContent: {
          tag: "Etiqueta",
          tagIndex: "\xEDndex d'Etiquetes",
          itemsUnderTag: /* @__PURE__ */ __name(({ count }) => count === 1 ? "1 article amb aquesta etiqueta." : `${count} article amb aquesta etiqueta.`, "itemsUnderTag"),
          showingFirst: /* @__PURE__ */ __name(({ count }) => `Mostrant les primeres ${count} etiquetes.`, "showingFirst"),
          totalTags: /* @__PURE__ */ __name(({ count }) => `S'han trobat ${count} etiquetes en total.`, "totalTags")
        }
      }
    };
  }
});

// quartz/i18n/locales/es-ES.ts
var es_ES_default;
var init_es_ES = __esm({
  "quartz/i18n/locales/es-ES.ts"() {
    "use strict";
    es_ES_default = {
      propertyDefaults: {
        title: "Sin t\xEDtulo",
        description: "Sin descripci\xF3n"
      },
      components: {
        callout: {
          note: "Nota",
          abstract: "Resumen",
          info: "Informaci\xF3n",
          todo: "Por hacer",
          tip: "Consejo",
          success: "\xC9xito",
          question: "Pregunta",
          warning: "Advertencia",
          failure: "Fallo",
          danger: "Peligro",
          bug: "Error",
          example: "Ejemplo",
          quote: "Cita"
        },
        backlinks: {
          title: "Retroenlaces",
          noBacklinksFound: "No se han encontrado retroenlaces"
        },
        themeToggle: {
          lightMode: "Modo claro",
          darkMode: "Modo oscuro"
        },
        readerMode: {
          title: "Modo lector"
        },
        explorer: {
          title: "Explorador"
        },
        footer: {
          createdWith: "Creado con"
        },
        graph: {
          title: "Vista Gr\xE1fica"
        },
        recentNotes: {
          title: "Notas Recientes",
          seeRemainingMore: /* @__PURE__ */ __name(({ remaining }) => `Vea ${remaining} m\xE1s \u2192`, "seeRemainingMore")
        },
        transcludes: {
          transcludeOf: /* @__PURE__ */ __name(({ targetSlug }) => `Transcluido de ${targetSlug}`, "transcludeOf"),
          linkToOriginal: "Enlace al original"
        },
        search: {
          title: "Buscar",
          searchBarPlaceholder: "Busca algo"
        },
        tableOfContents: {
          title: "Tabla de Contenidos"
        },
        contentMeta: {
          readingTime: /* @__PURE__ */ __name(({ minutes }) => `Se lee en ${minutes} min`, "readingTime")
        }
      },
      pages: {
        rss: {
          recentNotes: "Notas recientes",
          lastFewNotes: /* @__PURE__ */ __name(({ count }) => `\xDAltimas ${count} notas`, "lastFewNotes")
        },
        error: {
          title: "No se ha encontrado.",
          notFound: "Esta p\xE1gina es privada o no existe.",
          home: "Regresa a la p\xE1gina principal"
        },
        folderContent: {
          folder: "Carpeta",
          itemsUnderFolder: /* @__PURE__ */ __name(({ count }) => count === 1 ? "1 art\xEDculo en esta carpeta." : `${count} art\xEDculos en esta carpeta.`, "itemsUnderFolder")
        },
        tagContent: {
          tag: "Etiqueta",
          tagIndex: "\xCDndice de Etiquetas",
          itemsUnderTag: /* @__PURE__ */ __name(({ count }) => count === 1 ? "1 art\xEDculo con esta etiqueta." : `${count} art\xEDculos con esta etiqueta.`, "itemsUnderTag"),
          showingFirst: /* @__PURE__ */ __name(({ count }) => `Mostrando las primeras ${count} etiquetas.`, "showingFirst"),
          totalTags: /* @__PURE__ */ __name(({ count }) => `Se han encontrado ${count} etiquetas en total.`, "totalTags")
        }
      }
    };
  }
});

// quartz/i18n/locales/ar-SA.ts
var ar_SA_default;
var init_ar_SA = __esm({
  "quartz/i18n/locales/ar-SA.ts"() {
    "use strict";
    ar_SA_default = {
      propertyDefaults: {
        title: "\u063A\u064A\u0631 \u0645\u0639\u0646\u0648\u0646",
        description: "\u0644\u0645 \u064A\u062A\u0645 \u062A\u0642\u062F\u064A\u0645 \u0623\u064A \u0648\u0635\u0641"
      },
      direction: "rtl",
      components: {
        callout: {
          note: "\u0645\u0644\u0627\u062D\u0638\u0629",
          abstract: "\u0645\u0644\u062E\u0635",
          info: "\u0645\u0639\u0644\u0648\u0645\u0627\u062A",
          todo: "\u0644\u0644\u0642\u064A\u0627\u0645",
          tip: "\u0646\u0635\u064A\u062D\u0629",
          success: "\u0646\u062C\u0627\u062D",
          question: "\u0633\u0624\u0627\u0644",
          warning: "\u062A\u062D\u0630\u064A\u0631",
          failure: "\u0641\u0634\u0644",
          danger: "\u062E\u0637\u0631",
          bug: "\u062E\u0644\u0644",
          example: "\u0645\u062B\u0627\u0644",
          quote: "\u0627\u0642\u062A\u0628\u0627\u0633"
        },
        backlinks: {
          title: "\u0648\u0635\u0644\u0627\u062A \u0627\u0644\u0639\u0648\u062F\u0629",
          noBacklinksFound: "\u0644\u0627 \u064A\u0648\u062C\u062F \u0648\u0635\u0644\u0627\u062A \u0639\u0648\u062F\u0629"
        },
        themeToggle: {
          lightMode: "\u0627\u0644\u0648\u0636\u0639 \u0627\u0644\u0646\u0647\u0627\u0631\u064A",
          darkMode: "\u0627\u0644\u0648\u0636\u0639 \u0627\u0644\u0644\u064A\u0644\u064A"
        },
        explorer: {
          title: "\u0627\u0644\u0645\u0633\u062A\u0639\u0631\u0636"
        },
        readerMode: {
          title: "\u0648\u0636\u0639 \u0627\u0644\u0642\u0627\u0631\u0626"
        },
        footer: {
          createdWith: "\u0623\u064F\u0646\u0634\u0626 \u0628\u0627\u0633\u062A\u062E\u062F\u0627\u0645"
        },
        graph: {
          title: "\u0627\u0644\u062A\u0645\u062B\u064A\u0644 \u0627\u0644\u062A\u0641\u0627\u0639\u0644\u064A"
        },
        recentNotes: {
          title: "\u0622\u062E\u0631 \u0627\u0644\u0645\u0644\u0627\u062D\u0638\u0627\u062A",
          seeRemainingMore: /* @__PURE__ */ __name(({ remaining }) => `\u062A\u0635\u0641\u062D ${remaining} \u0623\u0643\u062B\u0631 \u2192`, "seeRemainingMore")
        },
        transcludes: {
          transcludeOf: /* @__PURE__ */ __name(({ targetSlug }) => `\u0645\u0642\u062A\u0628\u0633 \u0645\u0646 ${targetSlug}`, "transcludeOf"),
          linkToOriginal: "\u0648\u0635\u0644\u0629 \u0644\u0644\u0645\u0644\u0627\u062D\u0638\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u0629"
        },
        search: {
          title: "\u0628\u062D\u062B",
          searchBarPlaceholder: "\u0627\u0628\u062D\u062B \u0639\u0646 \u0634\u064A\u0621 \u0645\u0627"
        },
        tableOfContents: {
          title: "\u0641\u0647\u0631\u0633 \u0627\u0644\u0645\u062D\u062A\u0648\u064A\u0627\u062A"
        },
        contentMeta: {
          readingTime: /* @__PURE__ */ __name(({ minutes }) => minutes == 1 ? `\u062F\u0642\u064A\u0642\u0629 \u0623\u0648 \u0623\u0642\u0644 \u0644\u0644\u0642\u0631\u0627\u0621\u0629` : minutes == 2 ? `\u062F\u0642\u064A\u0642\u062A\u0627\u0646 \u0644\u0644\u0642\u0631\u0627\u0621\u0629` : `${minutes} \u062F\u0642\u0627\u0626\u0642 \u0644\u0644\u0642\u0631\u0627\u0621\u0629`, "readingTime")
        }
      },
      pages: {
        rss: {
          recentNotes: "\u0622\u062E\u0631 \u0627\u0644\u0645\u0644\u0627\u062D\u0638\u0627\u062A",
          lastFewNotes: /* @__PURE__ */ __name(({ count }) => `\u0622\u062E\u0631 ${count} \u0645\u0644\u0627\u062D\u0638\u0629`, "lastFewNotes")
        },
        error: {
          title: "\u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F",
          notFound: "\u0625\u0645\u0627 \u0623\u0646 \u0647\u0630\u0647 \u0627\u0644\u0635\u0641\u062D\u0629 \u062E\u0627\u0635\u0629 \u0623\u0648 \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F\u0629.",
          home: "\u0627\u0644\u0639\u0648\u062F\u0647 \u0644\u0644\u0635\u0641\u062D\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629"
        },
        folderContent: {
          folder: "\u0645\u062C\u0644\u062F",
          itemsUnderFolder: /* @__PURE__ */ __name(({ count }) => count === 1 ? "\u064A\u0648\u062C\u062F \u0639\u0646\u0635\u0631 \u0648\u0627\u062D\u062F \u0641\u0642\u0637 \u062A\u062D\u062A \u0647\u0630\u0627 \u0627\u0644\u0645\u062C\u0644\u062F" : `\u064A\u0648\u062C\u062F ${count} \u0639\u0646\u0627\u0635\u0631 \u062A\u062D\u062A \u0647\u0630\u0627 \u0627\u0644\u0645\u062C\u0644\u062F.`, "itemsUnderFolder")
        },
        tagContent: {
          tag: "\u0627\u0644\u0648\u0633\u0645",
          tagIndex: "\u0645\u0624\u0634\u0631 \u0627\u0644\u0648\u0633\u0645",
          itemsUnderTag: /* @__PURE__ */ __name(({ count }) => count === 1 ? "\u064A\u0648\u062C\u062F \u0639\u0646\u0635\u0631 \u0648\u0627\u062D\u062F \u0641\u0642\u0637 \u062A\u062D\u062A \u0647\u0630\u0627 \u0627\u0644\u0648\u0633\u0645" : `\u064A\u0648\u062C\u062F ${count} \u0639\u0646\u0627\u0635\u0631 \u062A\u062D\u062A \u0647\u0630\u0627 \u0627\u0644\u0648\u0633\u0645.`, "itemsUnderTag"),
          showingFirst: /* @__PURE__ */ __name(({ count }) => `\u0625\u0638\u0647\u0627\u0631 \u0623\u0648\u0644 ${count} \u0623\u0648\u0633\u0645\u0629.`, "showingFirst"),
          totalTags: /* @__PURE__ */ __name(({ count }) => `\u064A\u0648\u062C\u062F ${count} \u0623\u0648\u0633\u0645\u0629.`, "totalTags")
        }
      }
    };
  }
});

// quartz/i18n/locales/uk-UA.ts
var uk_UA_default;
var init_uk_UA = __esm({
  "quartz/i18n/locales/uk-UA.ts"() {
    "use strict";
    uk_UA_default = {
      propertyDefaults: {
        title: "\u0411\u0435\u0437 \u043D\u0430\u0437\u0432\u0438",
        description: "\u041E\u043F\u0438\u0441 \u043D\u0435 \u043D\u0430\u0434\u0430\u043D\u043E"
      },
      components: {
        callout: {
          note: "\u041F\u0440\u0438\u043C\u0456\u0442\u043A\u0430",
          abstract: "\u0410\u0431\u0441\u0442\u0440\u0430\u043A\u0442",
          info: "\u0406\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0456\u044F",
          todo: "\u0417\u0430\u0432\u0434\u0430\u043D\u043D\u044F",
          tip: "\u041F\u043E\u0440\u0430\u0434\u0430",
          success: "\u0423\u0441\u043F\u0456\u0445",
          question: "\u041F\u0438\u0442\u0430\u043D\u043D\u044F",
          warning: "\u041F\u043E\u043F\u0435\u0440\u0435\u0434\u0436\u0435\u043D\u043D\u044F",
          failure: "\u041D\u0435\u0432\u0434\u0430\u0447\u0430",
          danger: "\u041D\u0435\u0431\u0435\u0437\u043F\u0435\u043A\u0430",
          bug: "\u0411\u0430\u0433",
          example: "\u041F\u0440\u0438\u043A\u043B\u0430\u0434",
          quote: "\u0426\u0438\u0442\u0430\u0442\u0430"
        },
        backlinks: {
          title: "\u0417\u0432\u043E\u0440\u043E\u0442\u043D\u0456 \u043F\u043E\u0441\u0438\u043B\u0430\u043D\u043D\u044F",
          noBacklinksFound: "\u0417\u0432\u043E\u0440\u043E\u0442\u043D\u0438\u0445 \u043F\u043E\u0441\u0438\u043B\u0430\u043D\u044C \u043D\u0435 \u0437\u043D\u0430\u0439\u0434\u0435\u043D\u043E"
        },
        themeToggle: {
          lightMode: "\u0421\u0432\u0456\u0442\u043B\u0438\u0439 \u0440\u0435\u0436\u0438\u043C",
          darkMode: "\u0422\u0435\u043C\u043D\u0438\u0439 \u0440\u0435\u0436\u0438\u043C"
        },
        readerMode: {
          title: "\u0420\u0435\u0436\u0438\u043C \u0447\u0438\u0442\u0430\u043D\u043D\u044F"
        },
        explorer: {
          title: "\u041F\u0440\u043E\u0432\u0456\u0434\u043D\u0438\u043A"
        },
        footer: {
          createdWith: "\u0421\u0442\u0432\u043E\u0440\u0435\u043D\u043E \u0437\u0430 \u0434\u043E\u043F\u043E\u043C\u043E\u0433\u043E\u044E"
        },
        graph: {
          title: "\u0412\u0438\u0433\u043B\u044F\u0434 \u0433\u0440\u0430\u0444\u0430"
        },
        recentNotes: {
          title: "\u041E\u0441\u0442\u0430\u043D\u043D\u0456 \u043D\u043E\u0442\u0430\u0442\u043A\u0438",
          seeRemainingMore: /* @__PURE__ */ __name(({ remaining }) => `\u041F\u0435\u0440\u0435\u0433\u043B\u044F\u043D\u0443\u0442\u0438 \u0449\u0435 ${remaining} \u2192`, "seeRemainingMore")
        },
        transcludes: {
          transcludeOf: /* @__PURE__ */ __name(({ targetSlug }) => `\u0412\u0438\u0434\u043E\u0431\u0443\u0442\u043E \u0437 ${targetSlug}`, "transcludeOf"),
          linkToOriginal: "\u041F\u043E\u0441\u0438\u043B\u0430\u043D\u043D\u044F \u043D\u0430 \u043E\u0440\u0438\u0433\u0456\u043D\u0430\u043B"
        },
        search: {
          title: "\u041F\u043E\u0448\u0443\u043A",
          searchBarPlaceholder: "\u0428\u0443\u043A\u0430\u0442\u0438 \u0449\u043E\u0441\u044C"
        },
        tableOfContents: {
          title: "\u0417\u043C\u0456\u0441\u0442"
        },
        contentMeta: {
          readingTime: /* @__PURE__ */ __name(({ minutes }) => `${minutes} \u0445\u0432 \u0447\u0438\u0442\u0430\u043D\u043D\u044F`, "readingTime")
        }
      },
      pages: {
        rss: {
          recentNotes: "\u041E\u0441\u0442\u0430\u043D\u043D\u0456 \u043D\u043E\u0442\u0430\u0442\u043A\u0438",
          lastFewNotes: /* @__PURE__ */ __name(({ count }) => `\u041E\u0441\u0442\u0430\u043D\u043D\u0456 \u043D\u043E\u0442\u0430\u0442\u043A\u0438: ${count}`, "lastFewNotes")
        },
        error: {
          title: "\u041D\u0435 \u0437\u043D\u0430\u0439\u0434\u0435\u043D\u043E",
          notFound: "\u0426\u044F \u0441\u0442\u043E\u0440\u0456\u043D\u043A\u0430 \u0430\u0431\u043E \u043F\u0440\u0438\u0432\u0430\u0442\u043D\u0430, \u0430\u0431\u043E \u043D\u0435 \u0456\u0441\u043D\u0443\u0454.",
          home: "\u041F\u043E\u0432\u0435\u0440\u043D\u0443\u0442\u0438\u0441\u044F \u043D\u0430 \u0433\u043E\u043B\u043E\u0432\u043D\u0443 \u0441\u0442\u043E\u0440\u0456\u043D\u043A\u0443"
        },
        folderContent: {
          folder: "\u0422\u0435\u043A\u0430",
          itemsUnderFolder: /* @__PURE__ */ __name(({ count }) => count === 1 ? "\u0423 \u0446\u0456\u0439 \u0442\u0435\u0446\u0456 1 \u0435\u043B\u0435\u043C\u0435\u043D\u0442." : `\u0415\u043B\u0435\u043C\u0435\u043D\u0442\u0456\u0432 \u0443 \u0446\u0456\u0439 \u0442\u0435\u0446\u0456: ${count}.`, "itemsUnderFolder")
        },
        tagContent: {
          tag: "\u041C\u0456\u0442\u043A\u0430",
          tagIndex: "\u0406\u043D\u0434\u0435\u043A\u0441 \u043C\u0456\u0442\u043A\u0438",
          itemsUnderTag: /* @__PURE__ */ __name(({ count }) => count === 1 ? "1 \u0435\u043B\u0435\u043C\u0435\u043D\u0442 \u0437 \u0446\u0456\u0454\u044E \u043C\u0456\u0442\u043A\u043E\u044E." : `\u0415\u043B\u0435\u043C\u0435\u043D\u0442\u0456\u0432 \u0437 \u0446\u0456\u0454\u044E \u043C\u0456\u0442\u043A\u043E\u044E: ${count}.`, "itemsUnderTag"),
          showingFirst: /* @__PURE__ */ __name(({ count }) => `\u041F\u043E\u043A\u0430\u0437 \u043F\u0435\u0440\u0448\u0438\u0445 ${count} \u043C\u0456\u0442\u043E\u043A.`, "showingFirst"),
          totalTags: /* @__PURE__ */ __name(({ count }) => `\u0412\u0441\u044C\u043E\u0433\u043E \u0437\u043D\u0430\u0439\u0434\u0435\u043D\u043E \u043C\u0456\u0442\u043E\u043A: ${count}.`, "totalTags")
        }
      }
    };
  }
});

// quartz/i18n/locales/ru-RU.ts
function getForm(number, form1, form2, form5) {
  const remainder100 = number % 100;
  const remainder10 = remainder100 % 10;
  if (remainder100 >= 10 && remainder100 <= 20) return form5;
  if (remainder10 > 1 && remainder10 < 5) return form2;
  if (remainder10 == 1) return form1;
  return form5;
}
var ru_RU_default;
var init_ru_RU = __esm({
  "quartz/i18n/locales/ru-RU.ts"() {
    "use strict";
    ru_RU_default = {
      propertyDefaults: {
        title: "\u0411\u0435\u0437 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u044F",
        description: "\u041E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 \u043E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0443\u0435\u0442"
      },
      components: {
        callout: {
          note: "\u0417\u0430\u043C\u0435\u0442\u043A\u0430",
          abstract: "\u0420\u0435\u0437\u044E\u043C\u0435",
          info: "\u0418\u043D\u0444\u043E",
          todo: "\u0421\u0434\u0435\u043B\u0430\u0442\u044C",
          tip: "\u041F\u043E\u0434\u0441\u043A\u0430\u0437\u043A\u0430",
          success: "\u0423\u0441\u043F\u0435\u0445",
          question: "\u0412\u043E\u043F\u0440\u043E\u0441",
          warning: "\u041F\u0440\u0435\u0434\u0443\u043F\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u0435",
          failure: "\u041D\u0435\u0443\u0434\u0430\u0447\u0430",
          danger: "\u041E\u043F\u0430\u0441\u043D\u043E\u0441\u0442\u044C",
          bug: "\u0411\u0430\u0433",
          example: "\u041F\u0440\u0438\u043C\u0435\u0440",
          quote: "\u0426\u0438\u0442\u0430\u0442\u0430"
        },
        backlinks: {
          title: "\u041E\u0431\u0440\u0430\u0442\u043D\u044B\u0435 \u0441\u0441\u044B\u043B\u043A\u0438",
          noBacklinksFound: "\u041E\u0431\u0440\u0430\u0442\u043D\u044B\u0435 \u0441\u0441\u044B\u043B\u043A\u0438 \u043E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0443\u044E\u0442"
        },
        themeToggle: {
          lightMode: "\u0421\u0432\u0435\u0442\u043B\u044B\u0439 \u0440\u0435\u0436\u0438\u043C",
          darkMode: "\u0422\u0451\u043C\u043D\u044B\u0439 \u0440\u0435\u0436\u0438\u043C"
        },
        readerMode: {
          title: "\u0420\u0435\u0436\u0438\u043C \u0447\u0442\u0435\u043D\u0438\u044F"
        },
        explorer: {
          title: "\u041F\u0440\u043E\u0432\u043E\u0434\u043D\u0438\u043A"
        },
        footer: {
          createdWith: "\u0421\u043E\u0437\u0434\u0430\u043D\u043E \u0441 \u043F\u043E\u043C\u043E\u0449\u044C\u044E"
        },
        graph: {
          title: "\u0412\u0438\u0434 \u0433\u0440\u0430\u0444\u0430"
        },
        recentNotes: {
          title: "\u041D\u0435\u0434\u0430\u0432\u043D\u0438\u0435 \u0437\u0430\u043C\u0435\u0442\u043A\u0438",
          seeRemainingMore: /* @__PURE__ */ __name(({ remaining }) => `\u041F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043E\u0441\u0442\u0430\u0432\u0448${getForm(remaining, "\u0443\u044E\u0441\u044F", "\u0438\u0435\u0441\u044F", "\u0438\u0435\u0441\u044F")} ${remaining} \u2192`, "seeRemainingMore")
        },
        transcludes: {
          transcludeOf: /* @__PURE__ */ __name(({ targetSlug }) => `\u041F\u0435\u0440\u0435\u0445\u043E\u0434 \u0438\u0437 ${targetSlug}`, "transcludeOf"),
          linkToOriginal: "\u0421\u0441\u044B\u043B\u043A\u0430 \u043D\u0430 \u043E\u0440\u0438\u0433\u0438\u043D\u0430\u043B"
        },
        search: {
          title: "\u041F\u043E\u0438\u0441\u043A",
          searchBarPlaceholder: "\u041D\u0430\u0439\u0442\u0438 \u0447\u0442\u043E-\u043D\u0438\u0431\u0443\u0434\u044C"
        },
        tableOfContents: {
          title: "\u041E\u0433\u043B\u0430\u0432\u043B\u0435\u043D\u0438\u0435"
        },
        contentMeta: {
          readingTime: /* @__PURE__ */ __name(({ minutes }) => `\u0432\u0440\u0435\u043C\u044F \u0447\u0442\u0435\u043D\u0438\u044F ~${minutes} \u043C\u0438\u043D.`, "readingTime")
        }
      },
      pages: {
        rss: {
          recentNotes: "\u041D\u0435\u0434\u0430\u0432\u043D\u0438\u0435 \u0437\u0430\u043C\u0435\u0442\u043A\u0438",
          lastFewNotes: /* @__PURE__ */ __name(({ count }) => `\u041F\u043E\u0441\u043B\u0435\u0434\u043D${getForm(count, "\u044F\u044F", "\u0438\u0435", "\u0438\u0435")} ${count} \u0437\u0430\u043C\u0435\u0442${getForm(count, "\u043A\u0430", "\u043A\u0438", "\u043E\u043A")}`, "lastFewNotes")
        },
        error: {
          title: "\u0421\u0442\u0440\u0430\u043D\u0438\u0446\u0430 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u0430",
          notFound: "\u042D\u0442\u0430 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430 \u043F\u0440\u0438\u0432\u0430\u0442\u043D\u0430\u044F \u0438\u043B\u0438 \u043D\u0435 \u0441\u0443\u0449\u0435\u0441\u0442\u0432\u0443\u0435\u0442",
          home: "\u0412\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F \u043D\u0430 \u0433\u043B\u0430\u0432\u043D\u0443\u044E \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443"
        },
        folderContent: {
          folder: "\u041F\u0430\u043F\u043A\u0430",
          itemsUnderFolder: /* @__PURE__ */ __name(({ count }) => `\u0432 \u044D\u0442\u043E\u0439 \u043F\u0430\u043F\u043A\u0435 ${count} \u044D\u043B\u0435\u043C\u0435\u043D\u0442${getForm(count, "", "\u0430", "\u043E\u0432")}`, "itemsUnderFolder")
        },
        tagContent: {
          tag: "\u0422\u0435\u0433",
          tagIndex: "\u0418\u043D\u0434\u0435\u043A\u0441 \u0442\u0435\u0433\u043E\u0432",
          itemsUnderTag: /* @__PURE__ */ __name(({ count }) => `\u0441 \u044D\u0442\u0438\u043C \u0442\u0435\u0433\u043E\u043C ${count} \u044D\u043B\u0435\u043C\u0435\u043D\u0442${getForm(count, "", "\u0430", "\u043E\u0432")}`, "itemsUnderTag"),
          showingFirst: /* @__PURE__ */ __name(({ count }) => `\u041F\u043E\u043A\u0430\u0437\u044B\u0432\u0430${getForm(count, "\u0435\u0442\u0441\u044F", "\u044E\u0442\u0441\u044F", "\u044E\u0442\u0441\u044F")} ${count} \u0442\u0435\u0433${getForm(count, "", "\u0430", "\u043E\u0432")}`, "showingFirst"),
          totalTags: /* @__PURE__ */ __name(({ count }) => `\u0412\u0441\u0435\u0433\u043E ${count} \u0442\u0435\u0433${getForm(count, "", "\u0430", "\u043E\u0432")}`, "totalTags")
        }
      }
    };
    __name(getForm, "getForm");
  }
});

// quartz/i18n/locales/ko-KR.ts
var ko_KR_default;
var init_ko_KR = __esm({
  "quartz/i18n/locales/ko-KR.ts"() {
    "use strict";
    ko_KR_default = {
      propertyDefaults: {
        title: "\uC81C\uBAA9 \uC5C6\uC74C",
        description: "\uC124\uBA85 \uC5C6\uC74C"
      },
      components: {
        callout: {
          note: "\uB178\uD2B8",
          abstract: "\uAC1C\uC694",
          info: "\uC815\uBCF4",
          todo: "\uD560\uC77C",
          tip: "\uD301",
          success: "\uC131\uACF5",
          question: "\uC9C8\uBB38",
          warning: "\uC8FC\uC758",
          failure: "\uC2E4\uD328",
          danger: "\uC704\uD5D8",
          bug: "\uBC84\uADF8",
          example: "\uC608\uC2DC",
          quote: "\uC778\uC6A9"
        },
        backlinks: {
          title: "\uBC31\uB9C1\uD06C",
          noBacklinksFound: "\uBC31\uB9C1\uD06C\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4."
        },
        themeToggle: {
          lightMode: "\uB77C\uC774\uD2B8 \uBAA8\uB4DC",
          darkMode: "\uB2E4\uD06C \uBAA8\uB4DC"
        },
        readerMode: {
          title: "\uB9AC\uB354 \uBAA8\uB4DC"
        },
        explorer: {
          title: "\uD0D0\uC0C9\uAE30"
        },
        footer: {
          createdWith: "Created with"
        },
        graph: {
          title: "\uADF8\uB798\uD504 \uBDF0"
        },
        recentNotes: {
          title: "\uCD5C\uADFC \uAC8C\uC2DC\uAE00",
          seeRemainingMore: /* @__PURE__ */ __name(({ remaining }) => `${remaining}\uAC74 \uB354\uBCF4\uAE30 \u2192`, "seeRemainingMore")
        },
        transcludes: {
          transcludeOf: /* @__PURE__ */ __name(({ targetSlug }) => `${targetSlug}\uC758 \uD3EC\uD568`, "transcludeOf"),
          linkToOriginal: "\uC6D0\uBCF8 \uB9C1\uD06C"
        },
        search: {
          title: "\uAC80\uC0C9",
          searchBarPlaceholder: "\uAC80\uC0C9\uC5B4\uB97C \uC785\uB825\uD558\uC138\uC694"
        },
        tableOfContents: {
          title: "\uBAA9\uCC28"
        },
        contentMeta: {
          readingTime: /* @__PURE__ */ __name(({ minutes }) => `${minutes} min read`, "readingTime")
        }
      },
      pages: {
        rss: {
          recentNotes: "\uCD5C\uADFC \uAC8C\uC2DC\uAE00",
          lastFewNotes: /* @__PURE__ */ __name(({ count }) => `\uCD5C\uADFC ${count} \uAC74`, "lastFewNotes")
        },
        error: {
          title: "Not Found",
          notFound: "\uD398\uC774\uC9C0\uAC00 \uC874\uC7AC\uD558\uC9C0 \uC54A\uAC70\uB098 \uBE44\uACF5\uAC1C \uC124\uC815\uC774 \uB418\uC5B4 \uC788\uC2B5\uB2C8\uB2E4.",
          home: "\uD648\uD398\uC774\uC9C0\uB85C \uB3CC\uC544\uAC00\uAE30"
        },
        folderContent: {
          folder: "\uD3F4\uB354",
          itemsUnderFolder: /* @__PURE__ */ __name(({ count }) => `${count}\uAC74\uC758 \uD56D\uBAA9`, "itemsUnderFolder")
        },
        tagContent: {
          tag: "\uD0DC\uADF8",
          tagIndex: "\uD0DC\uADF8 \uBAA9\uB85D",
          itemsUnderTag: /* @__PURE__ */ __name(({ count }) => `${count}\uAC74\uC758 \uD56D\uBAA9`, "itemsUnderTag"),
          showingFirst: /* @__PURE__ */ __name(({ count }) => `\uCC98\uC74C ${count}\uAC1C\uC758 \uD0DC\uADF8`, "showingFirst"),
          totalTags: /* @__PURE__ */ __name(({ count }) => `\uCD1D ${count}\uAC1C\uC758 \uD0DC\uADF8\uB97C \uCC3E\uC558\uC2B5\uB2C8\uB2E4.`, "totalTags")
        }
      }
    };
  }
});

// quartz/i18n/locales/zh-CN.ts
var zh_CN_default;
var init_zh_CN = __esm({
  "quartz/i18n/locales/zh-CN.ts"() {
    "use strict";
    zh_CN_default = {
      propertyDefaults: {
        title: "\u65E0\u9898",
        description: "\u65E0\u63CF\u8FF0"
      },
      components: {
        callout: {
          note: "\u7B14\u8BB0",
          abstract: "\u6458\u8981",
          info: "\u63D0\u793A",
          todo: "\u5F85\u529E",
          tip: "\u63D0\u793A",
          success: "\u6210\u529F",
          question: "\u95EE\u9898",
          warning: "\u8B66\u544A",
          failure: "\u5931\u8D25",
          danger: "\u5371\u9669",
          bug: "\u9519\u8BEF",
          example: "\u793A\u4F8B",
          quote: "\u5F15\u7528"
        },
        backlinks: {
          title: "\u53CD\u5411\u94FE\u63A5",
          noBacklinksFound: "\u65E0\u6CD5\u627E\u5230\u53CD\u5411\u94FE\u63A5"
        },
        themeToggle: {
          lightMode: "\u4EAE\u8272\u6A21\u5F0F",
          darkMode: "\u6697\u8272\u6A21\u5F0F"
        },
        readerMode: {
          title: "\u9605\u8BFB\u6A21\u5F0F"
        },
        explorer: {
          title: "\u63A2\u7D22"
        },
        footer: {
          createdWith: "Created with"
        },
        graph: {
          title: "\u5173\u7CFB\u56FE\u8C31"
        },
        recentNotes: {
          title: "\u6700\u8FD1\u7684\u7B14\u8BB0",
          seeRemainingMore: /* @__PURE__ */ __name(({ remaining }) => `\u67E5\u770B\u66F4\u591A${remaining}\u7BC7\u7B14\u8BB0 \u2192`, "seeRemainingMore")
        },
        transcludes: {
          transcludeOf: /* @__PURE__ */ __name(({ targetSlug }) => `\u5305\u542B${targetSlug}`, "transcludeOf"),
          linkToOriginal: "\u6307\u5411\u539F\u59CB\u7B14\u8BB0\u7684\u94FE\u63A5"
        },
        search: {
          title: "\u641C\u7D22",
          searchBarPlaceholder: "\u641C\u7D22\u4E9B\u4EC0\u4E48"
        },
        tableOfContents: {
          title: "\u76EE\u5F55"
        },
        contentMeta: {
          readingTime: /* @__PURE__ */ __name(({ minutes }) => `${minutes}\u5206\u949F\u9605\u8BFB`, "readingTime")
        }
      },
      pages: {
        rss: {
          recentNotes: "\u6700\u8FD1\u7684\u7B14\u8BB0",
          lastFewNotes: /* @__PURE__ */ __name(({ count }) => `\u6700\u8FD1\u7684${count}\u6761\u7B14\u8BB0`, "lastFewNotes")
        },
        error: {
          title: "\u65E0\u6CD5\u627E\u5230",
          notFound: "\u79C1\u6709\u7B14\u8BB0\u6216\u7B14\u8BB0\u4E0D\u5B58\u5728\u3002",
          home: "\u8FD4\u56DE\u9996\u9875"
        },
        folderContent: {
          folder: "\u6587\u4EF6\u5939",
          itemsUnderFolder: /* @__PURE__ */ __name(({ count }) => `\u6B64\u6587\u4EF6\u5939\u4E0B\u6709${count}\u6761\u7B14\u8BB0\u3002`, "itemsUnderFolder")
        },
        tagContent: {
          tag: "\u6807\u7B7E",
          tagIndex: "\u6807\u7B7E\u7D22\u5F15",
          itemsUnderTag: /* @__PURE__ */ __name(({ count }) => `\u6B64\u6807\u7B7E\u4E0B\u6709${count}\u6761\u7B14\u8BB0\u3002`, "itemsUnderTag"),
          showingFirst: /* @__PURE__ */ __name(({ count }) => `\u663E\u793A\u524D${count}\u4E2A\u6807\u7B7E\u3002`, "showingFirst"),
          totalTags: /* @__PURE__ */ __name(({ count }) => `\u603B\u5171\u6709${count}\u4E2A\u6807\u7B7E\u3002`, "totalTags")
        }
      }
    };
  }
});

// quartz/i18n/locales/zh-TW.ts
var zh_TW_default;
var init_zh_TW = __esm({
  "quartz/i18n/locales/zh-TW.ts"() {
    "use strict";
    zh_TW_default = {
      propertyDefaults: {
        title: "\u7121\u984C",
        description: "\u7121\u63CF\u8FF0"
      },
      components: {
        callout: {
          note: "\u7B46\u8A18",
          abstract: "\u6458\u8981",
          info: "\u63D0\u793A",
          todo: "\u5F85\u8FA6",
          tip: "\u63D0\u793A",
          success: "\u6210\u529F",
          question: "\u554F\u984C",
          warning: "\u8B66\u544A",
          failure: "\u5931\u6557",
          danger: "\u5371\u96AA",
          bug: "\u932F\u8AA4",
          example: "\u7BC4\u4F8B",
          quote: "\u5F15\u7528"
        },
        backlinks: {
          title: "\u53CD\u5411\u9023\u7D50",
          noBacklinksFound: "\u7121\u6CD5\u627E\u5230\u53CD\u5411\u9023\u7D50"
        },
        themeToggle: {
          lightMode: "\u4EAE\u8272\u6A21\u5F0F",
          darkMode: "\u6697\u8272\u6A21\u5F0F"
        },
        readerMode: {
          title: "\u95B1\u8B80\u6A21\u5F0F"
        },
        explorer: {
          title: "\u63A2\u7D22"
        },
        footer: {
          createdWith: "Created with"
        },
        graph: {
          title: "\u95DC\u4FC2\u5716\u8B5C"
        },
        recentNotes: {
          title: "\u6700\u8FD1\u7684\u7B46\u8A18",
          seeRemainingMore: /* @__PURE__ */ __name(({ remaining }) => `\u67E5\u770B\u66F4\u591A ${remaining} \u7BC7\u7B46\u8A18 \u2192`, "seeRemainingMore")
        },
        transcludes: {
          transcludeOf: /* @__PURE__ */ __name(({ targetSlug }) => `\u5305\u542B ${targetSlug}`, "transcludeOf"),
          linkToOriginal: "\u6307\u5411\u539F\u59CB\u7B46\u8A18\u7684\u9023\u7D50"
        },
        search: {
          title: "\u641C\u5C0B",
          searchBarPlaceholder: "\u641C\u5C0B\u4E9B\u4EC0\u9EBC"
        },
        tableOfContents: {
          title: "\u76EE\u9304"
        },
        contentMeta: {
          readingTime: /* @__PURE__ */ __name(({ minutes }) => `\u95B1\u8B80\u6642\u9593\u7D04 ${minutes} \u5206\u9418`, "readingTime")
        }
      },
      pages: {
        rss: {
          recentNotes: "\u6700\u8FD1\u7684\u7B46\u8A18",
          lastFewNotes: /* @__PURE__ */ __name(({ count }) => `\u6700\u8FD1\u7684 ${count} \u689D\u7B46\u8A18`, "lastFewNotes")
        },
        error: {
          title: "\u7121\u6CD5\u627E\u5230",
          notFound: "\u79C1\u4EBA\u7B46\u8A18\u6216\u7B46\u8A18\u4E0D\u5B58\u5728\u3002",
          home: "\u8FD4\u56DE\u9996\u9801"
        },
        folderContent: {
          folder: "\u8CC7\u6599\u593E",
          itemsUnderFolder: /* @__PURE__ */ __name(({ count }) => `\u6B64\u8CC7\u6599\u593E\u4E0B\u6709 ${count} \u689D\u7B46\u8A18\u3002`, "itemsUnderFolder")
        },
        tagContent: {
          tag: "\u6A19\u7C64",
          tagIndex: "\u6A19\u7C64\u7D22\u5F15",
          itemsUnderTag: /* @__PURE__ */ __name(({ count }) => `\u6B64\u6A19\u7C64\u4E0B\u6709 ${count} \u689D\u7B46\u8A18\u3002`, "itemsUnderTag"),
          showingFirst: /* @__PURE__ */ __name(({ count }) => `\u986F\u793A\u524D ${count} \u500B\u6A19\u7C64\u3002`, "showingFirst"),
          totalTags: /* @__PURE__ */ __name(({ count }) => `\u7E3D\u5171\u6709 ${count} \u500B\u6A19\u7C64\u3002`, "totalTags")
        }
      }
    };
  }
});

// quartz/i18n/locales/vi-VN.ts
var vi_VN_default;
var init_vi_VN = __esm({
  "quartz/i18n/locales/vi-VN.ts"() {
    "use strict";
    vi_VN_default = {
      propertyDefaults: {
        title: "Kh\xF4ng c\xF3 ti\xEAu \u0111\u1EC1",
        description: "Kh\xF4ng c\xF3 m\xF4 t\u1EA3"
      },
      components: {
        callout: {
          note: "Ghi ch\xFA",
          abstract: "T\u1ED5ng quan",
          info: "Th\xF4ng tin",
          todo: "C\u1EA7n ph\u1EA3i l\xE0m",
          tip: "G\u1EE3i \xFD",
          success: "Th\xE0nh c\xF4ng",
          question: "C\xE2u h\u1ECFi",
          warning: "C\u1EA3nh b\xE1o",
          failure: "Th\u1EA5t b\u1EA1i",
          danger: "Nguy hi\u1EC3m",
          bug: "L\u1ED7i",
          example: "V\xED d\u1EE5",
          quote: "Tr\xEDch d\u1EABn"
        },
        backlinks: {
          title: "Li\xEAn k\u1EBFt ng\u01B0\u1EE3c",
          noBacklinksFound: "Kh\xF4ng c\xF3 li\xEAn k\u1EBFt ng\u01B0\u1EE3c n\xE0o"
        },
        themeToggle: {
          lightMode: "Ch\u1EBF \u0111\u1ED9 s\xE1ng",
          darkMode: "Ch\u1EBF \u0111\u1ED9 t\u1ED1i"
        },
        readerMode: {
          title: "Ch\u1EBF \u0111\u1ED9 \u0111\u1ECDc"
        },
        explorer: {
          title: "N\u1ED9i dung"
        },
        footer: {
          createdWith: "\u0110\u01B0\u1EE3c t\u1EA1o b\u1EB1ng"
        },
        graph: {
          title: "S\u01A1 \u0111\u1ED3"
        },
        recentNotes: {
          title: "Ghi ch\xFA g\u1EA7n \u0111\xE2y",
          seeRemainingMore: /* @__PURE__ */ __name(({ remaining }) => `Xem th\xEAm ${remaining} ghi ch\xFA \u2192`, "seeRemainingMore")
        },
        transcludes: {
          transcludeOf: /* @__PURE__ */ __name(({ targetSlug }) => `Tr\xEDch d\u1EABn to\xE0n b\u1ED9 t\u1EEB ${targetSlug}`, "transcludeOf"),
          linkToOriginal: "Xem trang g\u1ED1c"
        },
        search: {
          title: "T\xECm",
          searchBarPlaceholder: "T\xECm ki\u1EBFm th\xF4ng tin"
        },
        tableOfContents: {
          title: "M\u1EE5c l\u1EE5c"
        },
        contentMeta: {
          readingTime: /* @__PURE__ */ __name(({ minutes }) => `${minutes} ph\xFAt \u0111\u1ECDc`, "readingTime")
        }
      },
      pages: {
        rss: {
          recentNotes: "Ghi ch\xFA g\u1EA7n \u0111\xE2y",
          lastFewNotes: /* @__PURE__ */ __name(({ count }) => `${count} Trang g\u1EA7n \u0111\xE2y`, "lastFewNotes")
        },
        error: {
          title: "Kh\xF4ng t\xECm th\u1EA5y",
          notFound: "Trang n\xE0y ri\xEAng t\u01B0 ho\u1EB7c kh\xF4ng t\u1ED3n t\u1EA1i.",
          home: "V\u1EC1 trang ch\u1EE7"
        },
        folderContent: {
          folder: "Th\u01B0 m\u1EE5c",
          itemsUnderFolder: /* @__PURE__ */ __name(({ count }) => `C\xF3 ${count} trang trong th\u01B0 m\u1EE5c n\xE0y.`, "itemsUnderFolder")
        },
        tagContent: {
          tag: "Th\u1EBB",
          tagIndex: "Danh s\xE1ch th\u1EBB",
          itemsUnderTag: /* @__PURE__ */ __name(({ count }) => `C\xF3 ${count} trang g\u1EAFn th\u1EBB n\xE0y.`, "itemsUnderTag"),
          showingFirst: /* @__PURE__ */ __name(({ count }) => `\u0110ang hi\u1EC3n th\u1ECB ${count} trang \u0111\u1EA7u ti\xEAn.`, "showingFirst"),
          totalTags: /* @__PURE__ */ __name(({ count }) => `C\xF3 t\u1ED5ng c\u1ED9ng ${count} th\u1EBB.`, "totalTags")
        }
      }
    };
  }
});

// quartz/i18n/locales/pt-BR.ts
var pt_BR_default;
var init_pt_BR = __esm({
  "quartz/i18n/locales/pt-BR.ts"() {
    "use strict";
    pt_BR_default = {
      propertyDefaults: {
        title: "Sem t\xEDtulo",
        description: "Sem descri\xE7\xE3o"
      },
      components: {
        callout: {
          note: "Nota",
          abstract: "Abstrato",
          info: "Info",
          todo: "Pend\xEAncia",
          tip: "Dica",
          success: "Sucesso",
          question: "Pergunta",
          warning: "Aviso",
          failure: "Falha",
          danger: "Perigo",
          bug: "Bug",
          example: "Exemplo",
          quote: "Cita\xE7\xE3o"
        },
        backlinks: {
          title: "Backlinks",
          noBacklinksFound: "Sem backlinks encontrados"
        },
        themeToggle: {
          lightMode: "Tema claro",
          darkMode: "Tema escuro"
        },
        readerMode: {
          title: "Modo leitor"
        },
        explorer: {
          title: "Explorador"
        },
        footer: {
          createdWith: "Criado com"
        },
        graph: {
          title: "Vis\xE3o de gr\xE1fico"
        },
        recentNotes: {
          title: "Notas recentes",
          seeRemainingMore: /* @__PURE__ */ __name(({ remaining }) => `Veja mais ${remaining} \u2192`, "seeRemainingMore")
        },
        transcludes: {
          transcludeOf: /* @__PURE__ */ __name(({ targetSlug }) => `Transcrever de ${targetSlug}`, "transcludeOf"),
          linkToOriginal: "Link ao original"
        },
        search: {
          title: "Pesquisar",
          searchBarPlaceholder: "Pesquisar por algo"
        },
        tableOfContents: {
          title: "Sum\xE1rio"
        },
        contentMeta: {
          readingTime: /* @__PURE__ */ __name(({ minutes }) => `Leitura de ${minutes} min`, "readingTime")
        }
      },
      pages: {
        rss: {
          recentNotes: "Notas recentes",
          lastFewNotes: /* @__PURE__ */ __name(({ count }) => `\xDAltimas ${count} notas`, "lastFewNotes")
        },
        error: {
          title: "N\xE3o encontrado",
          notFound: "Esta p\xE1gina \xE9 privada ou n\xE3o existe.",
          home: "Retornar a p\xE1gina inicial"
        },
        folderContent: {
          folder: "Arquivo",
          itemsUnderFolder: /* @__PURE__ */ __name(({ count }) => count === 1 ? "1 item neste arquivo." : `${count} items neste arquivo.`, "itemsUnderFolder")
        },
        tagContent: {
          tag: "Tag",
          tagIndex: "Sum\xE1rio de Tags",
          itemsUnderTag: /* @__PURE__ */ __name(({ count }) => count === 1 ? "1 item com esta tag." : `${count} items com esta tag.`, "itemsUnderTag"),
          showingFirst: /* @__PURE__ */ __name(({ count }) => `Mostrando as ${count} primeiras tags.`, "showingFirst"),
          totalTags: /* @__PURE__ */ __name(({ count }) => `Encontradas ${count} tags.`, "totalTags")
        }
      }
    };
  }
});

// quartz/i18n/locales/hu-HU.ts
var hu_HU_default;
var init_hu_HU = __esm({
  "quartz/i18n/locales/hu-HU.ts"() {
    "use strict";
    hu_HU_default = {
      propertyDefaults: {
        title: "N\xE9vtelen",
        description: "Nincs le\xEDr\xE1s"
      },
      components: {
        callout: {
          note: "Jegyzet",
          abstract: "Abstract",
          info: "Inform\xE1ci\xF3",
          todo: "Tennival\xF3",
          tip: "Tipp",
          success: "Siker",
          question: "K\xE9rd\xE9s",
          warning: "Figyelmeztet\xE9s",
          failure: "Hiba",
          danger: "Vesz\xE9ly",
          bug: "Bug",
          example: "P\xE9lda",
          quote: "Id\xE9zet"
        },
        backlinks: {
          title: "Visszautal\xE1sok",
          noBacklinksFound: "Nincs visszautal\xE1s"
        },
        themeToggle: {
          lightMode: "Vil\xE1gos m\xF3d",
          darkMode: "S\xF6t\xE9t m\xF3d"
        },
        readerMode: {
          title: "Olvas\xF3 m\xF3d"
        },
        explorer: {
          title: "F\xE1jlb\xF6ng\xE9sz\u0151"
        },
        footer: {
          createdWith: "K\xE9sz\xEDtve ezzel:"
        },
        graph: {
          title: "Grafikonn\xE9zet"
        },
        recentNotes: {
          title: "Legut\xF3bbi jegyzetek",
          seeRemainingMore: /* @__PURE__ */ __name(({ remaining }) => `${remaining} tov\xE1bbi megtekint\xE9se \u2192`, "seeRemainingMore")
        },
        transcludes: {
          transcludeOf: /* @__PURE__ */ __name(({ targetSlug }) => `${targetSlug} \xE1thivatkoz\xE1sa`, "transcludeOf"),
          linkToOriginal: "Hivatkoz\xE1s az eredetire"
        },
        search: {
          title: "Keres\xE9s",
          searchBarPlaceholder: "Keress valamire"
        },
        tableOfContents: {
          title: "Tartalomjegyz\xE9k"
        },
        contentMeta: {
          readingTime: /* @__PURE__ */ __name(({ minutes }) => `${minutes} perces olvas\xE1s`, "readingTime")
        }
      },
      pages: {
        rss: {
          recentNotes: "Legut\xF3bbi jegyzetek",
          lastFewNotes: /* @__PURE__ */ __name(({ count }) => `Legut\xF3bbi ${count} jegyzet`, "lastFewNotes")
        },
        error: {
          title: "Nem tal\xE1lhat\xF3",
          notFound: "Ez a lap vagy priv\xE1t vagy nem l\xE9tezik.",
          home: "Vissza a kezd\u0151lapra"
        },
        folderContent: {
          folder: "Mappa",
          itemsUnderFolder: /* @__PURE__ */ __name(({ count }) => `Ebben a mapp\xE1ban ${count} elem tal\xE1lhat\xF3.`, "itemsUnderFolder")
        },
        tagContent: {
          tag: "C\xEDmke",
          tagIndex: "C\xEDmke index",
          itemsUnderTag: /* @__PURE__ */ __name(({ count }) => `${count} elem tal\xE1lhat\xF3 ezzel a c\xEDmk\xE9vel.`, "itemsUnderTag"),
          showingFirst: /* @__PURE__ */ __name(({ count }) => `Els\u0151 ${count} c\xEDmke megjelen\xEDtve.`, "showingFirst"),
          totalTags: /* @__PURE__ */ __name(({ count }) => `\xD6sszesen ${count} c\xEDmke tal\xE1lhat\xF3.`, "totalTags")
        }
      }
    };
  }
});

// quartz/i18n/locales/fa-IR.ts
var fa_IR_default;
var init_fa_IR = __esm({
  "quartz/i18n/locales/fa-IR.ts"() {
    "use strict";
    fa_IR_default = {
      propertyDefaults: {
        title: "\u0628\u062F\u0648\u0646 \u0639\u0646\u0648\u0627\u0646",
        description: "\u062A\u0648\u0636\u06CC\u062D \u062E\u0627\u0635\u06CC \u0627\u0636\u0627\u0641\u0647 \u0646\u0634\u062F\u0647 \u0627\u0633\u062A"
      },
      direction: "rtl",
      components: {
        callout: {
          note: "\u06CC\u0627\u062F\u062F\u0627\u0634\u062A",
          abstract: "\u0686\u06A9\u06CC\u062F\u0647",
          info: "\u0627\u0637\u0644\u0627\u0639\u0627\u062A",
          todo: "\u0627\u0642\u062F\u0627\u0645",
          tip: "\u0646\u06A9\u062A\u0647",
          success: "\u062A\u06CC\u06A9",
          question: "\u0633\u0624\u0627\u0644",
          warning: "\u0647\u0634\u062F\u0627\u0631",
          failure: "\u0634\u06A9\u0633\u062A",
          danger: "\u062E\u0637\u0631",
          bug: "\u0628\u0627\u06AF",
          example: "\u0645\u062B\u0627\u0644",
          quote: "\u0646\u0642\u0644 \u0642\u0648\u0644"
        },
        backlinks: {
          title: "\u0628\u06A9\u200C\u0644\u06CC\u0646\u06A9\u200C\u0647\u0627",
          noBacklinksFound: "\u0628\u062F\u0648\u0646 \u0628\u06A9\u200C\u0644\u06CC\u0646\u06A9"
        },
        themeToggle: {
          lightMode: "\u062D\u0627\u0644\u062A \u0631\u0648\u0634\u0646",
          darkMode: "\u062D\u0627\u0644\u062A \u062A\u0627\u0631\u06CC\u06A9"
        },
        readerMode: {
          title: "\u062D\u0627\u0644\u062A \u062E\u0648\u0627\u0646\u062F\u0646"
        },
        explorer: {
          title: "\u0645\u0637\u0627\u0644\u0628"
        },
        footer: {
          createdWith: "\u0633\u0627\u062E\u062A\u0647 \u0634\u062F\u0647 \u0628\u0627"
        },
        graph: {
          title: "\u0646\u0645\u0627\u06CC \u06AF\u0631\u0627\u0641"
        },
        recentNotes: {
          title: "\u06CC\u0627\u062F\u062F\u0627\u0634\u062A\u200C\u0647\u0627\u06CC \u0627\u062E\u06CC\u0631",
          seeRemainingMore: /* @__PURE__ */ __name(({ remaining }) => `${remaining} \u06CC\u0627\u062F\u062F\u0627\u0634\u062A \u062F\u06CC\u06AF\u0631 \u2192`, "seeRemainingMore")
        },
        transcludes: {
          transcludeOf: /* @__PURE__ */ __name(({ targetSlug }) => `\u0627\u0632 ${targetSlug}`, "transcludeOf"),
          linkToOriginal: "\u067E\u06CC\u0648\u0646\u062F \u0628\u0647 \u0627\u0635\u0644\u06CC"
        },
        search: {
          title: "\u062C\u0633\u062A\u062C\u0648",
          searchBarPlaceholder: "\u0645\u0637\u0644\u0628\u06CC \u0631\u0627 \u062C\u0633\u062A\u062C\u0648 \u06A9\u0646\u06CC\u062F"
        },
        tableOfContents: {
          title: "\u0641\u0647\u0631\u0633\u062A"
        },
        contentMeta: {
          readingTime: /* @__PURE__ */ __name(({ minutes }) => `\u0632\u0645\u0627\u0646 \u062A\u0642\u0631\u06CC\u0628\u06CC \u0645\u0637\u0627\u0644\u0639\u0647: ${minutes} \u062F\u0642\u06CC\u0642\u0647`, "readingTime")
        }
      },
      pages: {
        rss: {
          recentNotes: "\u06CC\u0627\u062F\u062F\u0627\u0634\u062A\u200C\u0647\u0627\u06CC \u0627\u062E\u06CC\u0631",
          lastFewNotes: /* @__PURE__ */ __name(({ count }) => `${count} \u06CC\u0627\u062F\u062F\u0627\u0634\u062A \u0627\u062E\u06CC\u0631`, "lastFewNotes")
        },
        error: {
          title: "\u06CC\u0627\u0641\u062A \u0646\u0634\u062F",
          notFound: "\u0627\u06CC\u0646 \u0635\u0641\u062D\u0647 \u06CC\u0627 \u062E\u0635\u0648\u0635\u06CC \u0627\u0633\u062A \u06CC\u0627 \u0648\u062C\u0648\u062F \u0646\u062F\u0627\u0631\u062F",
          home: "\u0628\u0627\u0632\u06AF\u0634\u062A \u0628\u0647 \u0635\u0641\u062D\u0647 \u0627\u0635\u0644\u06CC"
        },
        folderContent: {
          folder: "\u067E\u0648\u0634\u0647",
          itemsUnderFolder: /* @__PURE__ */ __name(({ count }) => count === 1 ? ".\u06CC\u06A9 \u0645\u0637\u0644\u0628 \u062F\u0631 \u0627\u06CC\u0646 \u067E\u0648\u0634\u0647 \u0627\u0633\u062A" : `${count} \u0645\u0637\u0644\u0628 \u062F\u0631 \u0627\u06CC\u0646 \u067E\u0648\u0634\u0647 \u0627\u0633\u062A.`, "itemsUnderFolder")
        },
        tagContent: {
          tag: "\u0628\u0631\u0686\u0633\u0628",
          tagIndex: "\u0641\u0647\u0631\u0633\u062A \u0628\u0631\u0686\u0633\u0628\u200C\u0647\u0627",
          itemsUnderTag: /* @__PURE__ */ __name(({ count }) => count === 1 ? "\u06CC\u06A9 \u0645\u0637\u0644\u0628 \u0628\u0627 \u0627\u06CC\u0646 \u0628\u0631\u0686\u0633\u0628" : `${count} \u0645\u0637\u0644\u0628 \u0628\u0627 \u0627\u06CC\u0646 \u0628\u0631\u0686\u0633\u0628.`, "itemsUnderTag"),
          showingFirst: /* @__PURE__ */ __name(({ count }) => `\u062F\u0631 \u062D\u0627\u0644 \u0646\u0645\u0627\u06CC\u0634 ${count} \u0628\u0631\u0686\u0633\u0628.`, "showingFirst"),
          totalTags: /* @__PURE__ */ __name(({ count }) => `${count} \u0628\u0631\u0686\u0633\u0628 \u06CC\u0627\u0641\u062A \u0634\u062F.`, "totalTags")
        }
      }
    };
  }
});

// quartz/i18n/locales/pl-PL.ts
var pl_PL_default;
var init_pl_PL = __esm({
  "quartz/i18n/locales/pl-PL.ts"() {
    "use strict";
    pl_PL_default = {
      propertyDefaults: {
        title: "Bez nazwy",
        description: "Brak opisu"
      },
      components: {
        callout: {
          note: "Notatka",
          abstract: "Streszczenie",
          info: "informacja",
          todo: "Do zrobienia",
          tip: "Wskaz\xF3wka",
          success: "Zrobione",
          question: "Pytanie",
          warning: "Ostrze\u017Cenie",
          failure: "Usterka",
          danger: "Niebiezpiecze\u0144stwo",
          bug: "B\u0142\u0105d w kodzie",
          example: "Przyk\u0142ad",
          quote: "Cytat"
        },
        backlinks: {
          title: "Odno\u015Bniki zwrotne",
          noBacklinksFound: "Brak po\u0142\u0105cze\u0144 zwrotnych"
        },
        themeToggle: {
          lightMode: "Trzyb jasny",
          darkMode: "Tryb ciemny"
        },
        readerMode: {
          title: "Tryb czytania"
        },
        explorer: {
          title: "Przegl\u0105daj"
        },
        footer: {
          createdWith: "Stworzone z u\u017Cyciem"
        },
        graph: {
          title: "Graf"
        },
        recentNotes: {
          title: "Najnowsze notatki",
          seeRemainingMore: /* @__PURE__ */ __name(({ remaining }) => `Zobacz ${remaining} nastepnych \u2192`, "seeRemainingMore")
        },
        transcludes: {
          transcludeOf: /* @__PURE__ */ __name(({ targetSlug }) => `Osadzone ${targetSlug}`, "transcludeOf"),
          linkToOriginal: "\u0141\u0105cze do orygina\u0142u"
        },
        search: {
          title: "Szukaj",
          searchBarPlaceholder: "Wpisz fraz\u0119 wyszukiwania"
        },
        tableOfContents: {
          title: "Spis tre\u015Bci"
        },
        contentMeta: {
          readingTime: /* @__PURE__ */ __name(({ minutes }) => `${minutes} min. czytania `, "readingTime")
        }
      },
      pages: {
        rss: {
          recentNotes: "Najnowsze notatki",
          lastFewNotes: /* @__PURE__ */ __name(({ count }) => `Ostatnie ${count} notatek`, "lastFewNotes")
        },
        error: {
          title: "Nie znaleziono",
          notFound: "Ta strona jest prywatna lub nie istnieje.",
          home: "Powr\xF3t do strony g\u0142\xF3wnej"
        },
        folderContent: {
          folder: "Folder",
          itemsUnderFolder: /* @__PURE__ */ __name(({ count }) => count === 1 ? "W tym folderze jest 1 element." : `Element\xF3w w folderze: ${count}.`, "itemsUnderFolder")
        },
        tagContent: {
          tag: "Znacznik",
          tagIndex: "Spis znacznik\xF3w",
          itemsUnderTag: /* @__PURE__ */ __name(({ count }) => count === 1 ? "Oznaczony 1 element." : `Element\xF3w z tym znacznikiem: ${count}.`, "itemsUnderTag"),
          showingFirst: /* @__PURE__ */ __name(({ count }) => `Pokazuje ${count} pierwszych znacznik\xF3w.`, "showingFirst"),
          totalTags: /* @__PURE__ */ __name(({ count }) => `Znalezionych wszystkich znacznik\xF3w: ${count}.`, "totalTags")
        }
      }
    };
  }
});

// quartz/i18n/locales/cs-CZ.ts
var cs_CZ_default;
var init_cs_CZ = __esm({
  "quartz/i18n/locales/cs-CZ.ts"() {
    "use strict";
    cs_CZ_default = {
      propertyDefaults: {
        title: "Bez n\xE1zvu",
        description: "Nebyl uveden \u017E\xE1dn\xFD popis"
      },
      components: {
        callout: {
          note: "Pozn\xE1mka",
          abstract: "Abstract",
          info: "Info",
          todo: "Todo",
          tip: "Tip",
          success: "\xDAsp\u011Bch",
          question: "Ot\xE1zka",
          warning: "Upozorn\u011Bn\xED",
          failure: "Chyba",
          danger: "Nebezpe\u010D\xED",
          bug: "Bug",
          example: "P\u0159\xEDklad",
          quote: "Citace"
        },
        backlinks: {
          title: "P\u0159\xEDchoz\xED odkazy",
          noBacklinksFound: "Nenalezeny \u017E\xE1dn\xE9 p\u0159\xEDchoz\xED odkazy"
        },
        themeToggle: {
          lightMode: "Sv\u011Btl\xFD re\u017Eim",
          darkMode: "Tmav\xFD re\u017Eim"
        },
        readerMode: {
          title: "Re\u017Eim \u010Dte\u010Dky"
        },
        explorer: {
          title: "Proch\xE1zet"
        },
        footer: {
          createdWith: "Vytvo\u0159eno pomoc\xED"
        },
        graph: {
          title: "Graf"
        },
        recentNotes: {
          title: "Nejnov\u011Bj\u0161\xED pozn\xE1mky",
          seeRemainingMore: /* @__PURE__ */ __name(({ remaining }) => `Zobraz ${remaining} dal\u0161\xEDch \u2192`, "seeRemainingMore")
        },
        transcludes: {
          transcludeOf: /* @__PURE__ */ __name(({ targetSlug }) => `Zobrazen\xED ${targetSlug}`, "transcludeOf"),
          linkToOriginal: "Odkaz na p\u016Fvodn\xED dokument"
        },
        search: {
          title: "Hledat",
          searchBarPlaceholder: "Hledejte n\u011Bco"
        },
        tableOfContents: {
          title: "Obsah"
        },
        contentMeta: {
          readingTime: /* @__PURE__ */ __name(({ minutes }) => `${minutes} min \u010Dten\xED`, "readingTime")
        }
      },
      pages: {
        rss: {
          recentNotes: "Nejnov\u011Bj\u0161\xED pozn\xE1mky",
          lastFewNotes: /* @__PURE__ */ __name(({ count }) => `Posledn\xEDch ${count} pozn\xE1mek`, "lastFewNotes")
        },
        error: {
          title: "Nenalezeno",
          notFound: "Tato str\xE1nka je bu\u010F soukrom\xE1, nebo neexistuje.",
          home: "N\xE1vrat na domovskou str\xE1nku"
        },
        folderContent: {
          folder: "Slo\u017Eka",
          itemsUnderFolder: /* @__PURE__ */ __name(({ count }) => count === 1 ? "1 polo\u017Eka v t\xE9to slo\u017Ece." : `${count} polo\u017Eek v t\xE9to slo\u017Ece.`, "itemsUnderFolder")
        },
        tagContent: {
          tag: "Tag",
          tagIndex: "Rejst\u0159\xEDk tag\u016F",
          itemsUnderTag: /* @__PURE__ */ __name(({ count }) => count === 1 ? "1 polo\u017Eka s t\xEDmto tagem." : `${count} polo\u017Eek s t\xEDmto tagem.`, "itemsUnderTag"),
          showingFirst: /* @__PURE__ */ __name(({ count }) => `Zobrazuj\xED se prvn\xED ${count} tagy.`, "showingFirst"),
          totalTags: /* @__PURE__ */ __name(({ count }) => `Nalezeno celkem ${count} tag\u016F.`, "totalTags")
        }
      }
    };
  }
});

// quartz/i18n/locales/tr-TR.ts
var tr_TR_default;
var init_tr_TR = __esm({
  "quartz/i18n/locales/tr-TR.ts"() {
    "use strict";
    tr_TR_default = {
      propertyDefaults: {
        title: "\u0130simsiz",
        description: "Herhangi bir a\xE7\u0131klama eklenmedi"
      },
      components: {
        callout: {
          note: "Not",
          abstract: "\xD6zet",
          info: "Bilgi",
          todo: "Yap\u0131lacaklar",
          tip: "\u0130pucu",
          success: "Ba\u015Far\u0131l\u0131",
          question: "Soru",
          warning: "Uyar\u0131",
          failure: "Ba\u015Far\u0131s\u0131z",
          danger: "Tehlike",
          bug: "Hata",
          example: "\xD6rnek",
          quote: "Al\u0131nt\u0131"
        },
        backlinks: {
          title: "Backlinkler",
          noBacklinksFound: "Backlink bulunamad\u0131"
        },
        themeToggle: {
          lightMode: "A\xE7\u0131k mod",
          darkMode: "Koyu mod"
        },
        readerMode: {
          title: "Okuma modu"
        },
        explorer: {
          title: "Gezgin"
        },
        footer: {
          createdWith: "\u015Eununla olu\u015Fturuldu"
        },
        graph: {
          title: "Grafik G\xF6r\xFCn\xFCm\xFC"
        },
        recentNotes: {
          title: "Son Notlar",
          seeRemainingMore: /* @__PURE__ */ __name(({ remaining }) => `${remaining} tane daha g\xF6r \u2192`, "seeRemainingMore")
        },
        transcludes: {
          transcludeOf: /* @__PURE__ */ __name(({ targetSlug }) => `${targetSlug} sayfas\u0131ndan al\u0131nt\u0131`, "transcludeOf"),
          linkToOriginal: "Orijinal ba\u011Flant\u0131"
        },
        search: {
          title: "Arama",
          searchBarPlaceholder: "Bir \u015Fey aray\u0131n"
        },
        tableOfContents: {
          title: "\u0130\xE7indekiler"
        },
        contentMeta: {
          readingTime: /* @__PURE__ */ __name(({ minutes }) => `${minutes} dakika okuma s\xFCresi`, "readingTime")
        }
      },
      pages: {
        rss: {
          recentNotes: "Son notlar",
          lastFewNotes: /* @__PURE__ */ __name(({ count }) => `Son ${count} not`, "lastFewNotes")
        },
        error: {
          title: "Bulunamad\u0131",
          notFound: "Bu sayfa ya \xF6zel ya da mevcut de\u011Fil.",
          home: "Anasayfaya geri d\xF6n"
        },
        folderContent: {
          folder: "Klas\xF6r",
          itemsUnderFolder: /* @__PURE__ */ __name(({ count }) => count === 1 ? "Bu klas\xF6r alt\u0131nda 1 \xF6\u011Fe." : `Bu klas\xF6r alt\u0131ndaki ${count} \xF6\u011Fe.`, "itemsUnderFolder")
        },
        tagContent: {
          tag: "Etiket",
          tagIndex: "Etiket S\u0131ras\u0131",
          itemsUnderTag: /* @__PURE__ */ __name(({ count }) => count === 1 ? "Bu etikete sahip 1 \xF6\u011Fe." : `Bu etiket alt\u0131ndaki ${count} \xF6\u011Fe.`, "itemsUnderTag"),
          showingFirst: /* @__PURE__ */ __name(({ count }) => `\u0130lk ${count} etiket g\xF6steriliyor.`, "showingFirst"),
          totalTags: /* @__PURE__ */ __name(({ count }) => `Toplam ${count} adet etiket bulundu.`, "totalTags")
        }
      }
    };
  }
});

// quartz/i18n/locales/th-TH.ts
var th_TH_default;
var init_th_TH = __esm({
  "quartz/i18n/locales/th-TH.ts"() {
    "use strict";
    th_TH_default = {
      propertyDefaults: {
        title: "\u0E44\u0E21\u0E48\u0E21\u0E35\u0E0A\u0E37\u0E48\u0E2D",
        description: "\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49\u0E23\u0E30\u0E1A\u0E38\u0E04\u0E33\u0E2D\u0E18\u0E34\u0E1A\u0E32\u0E22\u0E22\u0E48\u0E2D"
      },
      components: {
        callout: {
          note: "\u0E2B\u0E21\u0E32\u0E22\u0E40\u0E2B\u0E15\u0E38",
          abstract: "\u0E1A\u0E17\u0E04\u0E31\u0E14\u0E22\u0E48\u0E2D",
          info: "\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25",
          todo: "\u0E15\u0E49\u0E2D\u0E07\u0E17\u0E33\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E40\u0E15\u0E34\u0E21",
          tip: "\u0E04\u0E33\u0E41\u0E19\u0E30\u0E19\u0E33",
          success: "\u0E40\u0E23\u0E35\u0E22\u0E1A\u0E23\u0E49\u0E2D\u0E22",
          question: "\u0E04\u0E33\u0E16\u0E32\u0E21",
          warning: "\u0E04\u0E33\u0E40\u0E15\u0E37\u0E2D\u0E19",
          failure: "\u0E02\u0E49\u0E2D\u0E1C\u0E34\u0E14\u0E1E\u0E25\u0E32\u0E14",
          danger: "\u0E2D\u0E31\u0E19\u0E15\u0E23\u0E32\u0E22",
          bug: "\u0E1A\u0E31\u0E4A\u0E01",
          example: "\u0E15\u0E31\u0E27\u0E2D\u0E22\u0E48\u0E32\u0E07",
          quote: "\u0E04\u0E33\u0E1E\u0E39\u0E01\u0E22\u0E01\u0E21\u0E32"
        },
        backlinks: {
          title: "\u0E2B\u0E19\u0E49\u0E32\u0E17\u0E35\u0E48\u0E01\u0E25\u0E48\u0E32\u0E27\u0E16\u0E36\u0E07",
          noBacklinksFound: "\u0E44\u0E21\u0E48\u0E21\u0E35\u0E2B\u0E19\u0E49\u0E32\u0E17\u0E35\u0E48\u0E42\u0E22\u0E07\u0E21\u0E32\u0E2B\u0E19\u0E49\u0E32\u0E19\u0E35\u0E49"
        },
        themeToggle: {
          lightMode: "\u0E42\u0E2B\u0E21\u0E14\u0E2A\u0E27\u0E48\u0E32\u0E07",
          darkMode: "\u0E42\u0E2B\u0E21\u0E14\u0E21\u0E37\u0E14"
        },
        readerMode: {
          title: "\u0E42\u0E2B\u0E21\u0E14\u0E2D\u0E48\u0E32\u0E19"
        },
        explorer: {
          title: "\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E2B\u0E19\u0E49\u0E32"
        },
        footer: {
          createdWith: "\u0E2A\u0E23\u0E49\u0E32\u0E07\u0E14\u0E49\u0E27\u0E22"
        },
        graph: {
          title: "\u0E21\u0E38\u0E21\u0E21\u0E2D\u0E07\u0E01\u0E23\u0E32\u0E1F"
        },
        recentNotes: {
          title: "\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E25\u0E48\u0E32\u0E2A\u0E38\u0E14",
          seeRemainingMore: /* @__PURE__ */ __name(({ remaining }) => `\u0E14\u0E39\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E2D\u0E35\u0E01 ${remaining} \u0E23\u0E32\u0E22\u0E01\u0E32\u0E23 \u2192`, "seeRemainingMore")
        },
        transcludes: {
          transcludeOf: /* @__PURE__ */ __name(({ targetSlug }) => `\u0E23\u0E27\u0E21\u0E02\u0E49\u0E32\u0E21\u0E40\u0E19\u0E37\u0E49\u0E2D\u0E2B\u0E32\u0E08\u0E32\u0E01 ${targetSlug}`, "transcludeOf"),
          linkToOriginal: "\u0E14\u0E39\u0E2B\u0E19\u0E49\u0E32\u0E15\u0E49\u0E19\u0E17\u0E32\u0E07"
        },
        search: {
          title: "\u0E04\u0E49\u0E19\u0E2B\u0E32",
          searchBarPlaceholder: "\u0E04\u0E49\u0E19\u0E2B\u0E32\u0E1A\u0E32\u0E07\u0E2D\u0E22\u0E48\u0E32\u0E07"
        },
        tableOfContents: {
          title: "\u0E2A\u0E32\u0E23\u0E1A\u0E31\u0E0D"
        },
        contentMeta: {
          readingTime: /* @__PURE__ */ __name(({ minutes }) => `\u0E2D\u0E48\u0E32\u0E19\u0E23\u0E32\u0E27 ${minutes} \u0E19\u0E32\u0E17\u0E35`, "readingTime")
        }
      },
      pages: {
        rss: {
          recentNotes: "\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E25\u0E48\u0E32\u0E2A\u0E38\u0E14",
          lastFewNotes: /* @__PURE__ */ __name(({ count }) => `${count} \u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E25\u0E48\u0E32\u0E2A\u0E38\u0E14`, "lastFewNotes")
        },
        error: {
          title: "\u0E44\u0E21\u0E48\u0E21\u0E35\u0E2B\u0E19\u0E49\u0E32\u0E19\u0E35\u0E49",
          notFound: "\u0E2B\u0E19\u0E49\u0E32\u0E19\u0E35\u0E49\u0E2D\u0E32\u0E08\u0E15\u0E31\u0E49\u0E07\u0E04\u0E48\u0E32\u0E40\u0E1B\u0E47\u0E19\u0E2A\u0E48\u0E27\u0E19\u0E15\u0E31\u0E27\u0E2B\u0E23\u0E37\u0E2D\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E16\u0E39\u0E01\u0E2A\u0E23\u0E49\u0E32\u0E07",
          home: "\u0E01\u0E25\u0E31\u0E1A\u0E2B\u0E19\u0E49\u0E32\u0E2B\u0E25\u0E31\u0E01"
        },
        folderContent: {
          folder: "\u0E42\u0E1F\u0E25\u0E40\u0E14\u0E2D\u0E23\u0E4C",
          itemsUnderFolder: /* @__PURE__ */ __name(({ count }) => `\u0E21\u0E35 ${count} \u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E43\u0E19\u0E42\u0E1F\u0E25\u0E40\u0E14\u0E2D\u0E23\u0E4C\u0E19\u0E35\u0E49`, "itemsUnderFolder")
        },
        tagContent: {
          tag: "\u0E41\u0E17\u0E47\u0E01",
          tagIndex: "\u0E41\u0E17\u0E47\u0E01\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14",
          itemsUnderTag: /* @__PURE__ */ __name(({ count }) => `\u0E21\u0E35 ${count} \u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E43\u0E19\u0E41\u0E17\u0E47\u0E01\u0E19\u0E35\u0E49`, "itemsUnderTag"),
          showingFirst: /* @__PURE__ */ __name(({ count }) => `\u0E41\u0E2A\u0E14\u0E07 ${count} \u0E41\u0E17\u0E47\u0E01\u0E41\u0E23\u0E01`, "showingFirst"),
          totalTags: /* @__PURE__ */ __name(({ count }) => `\u0E21\u0E35\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14 ${count} \u0E41\u0E17\u0E47\u0E01`, "totalTags")
        }
      }
    };
  }
});

// quartz/i18n/locales/lt-LT.ts
var lt_LT_default;
var init_lt_LT = __esm({
  "quartz/i18n/locales/lt-LT.ts"() {
    "use strict";
    lt_LT_default = {
      propertyDefaults: {
        title: "Be Pavadinimo",
        description: "Apra\u0161ymas Nepateiktas"
      },
      components: {
        callout: {
          note: "Pastaba",
          abstract: "Santrauka",
          info: "Informacija",
          todo: "Darb\u0173 s\u0105ra\u0161as",
          tip: "Patarimas",
          success: "S\u0117kmingas",
          question: "Klausimas",
          warning: "\u012Esp\u0117jimas",
          failure: "Nes\u0117kmingas",
          danger: "Pavojus",
          bug: "Klaida",
          example: "Pavyzdys",
          quote: "Citata"
        },
        backlinks: {
          title: "Atgalin\u0117s Nuorodos",
          noBacklinksFound: "Atgalini\u0173 Nuorod\u0173 Nerasta"
        },
        themeToggle: {
          lightMode: "\u0160viesus Re\u017Eimas",
          darkMode: "Tamsus Re\u017Eimas"
        },
        readerMode: {
          title: "Modalit\xE0 lettore"
        },
        explorer: {
          title: "Nar\u0161ykl\u0117"
        },
        footer: {
          createdWith: "Sukurta Su"
        },
        graph: {
          title: "Grafiko Vaizdas"
        },
        recentNotes: {
          title: "Naujausi U\u017Era\u0161ai",
          seeRemainingMore: /* @__PURE__ */ __name(({ remaining }) => `Per\u017Ei\u016Br\u0117ti dar ${remaining} \u2192`, "seeRemainingMore")
        },
        transcludes: {
          transcludeOf: /* @__PURE__ */ __name(({ targetSlug }) => `\u012Eterpimas i\u0161 ${targetSlug}`, "transcludeOf"),
          linkToOriginal: "Nuoroda \u012F original\u0105"
        },
        search: {
          title: "Paie\u0161ka",
          searchBarPlaceholder: "Ie\u0161koti"
        },
        tableOfContents: {
          title: "Turinys"
        },
        contentMeta: {
          readingTime: /* @__PURE__ */ __name(({ minutes }) => `${minutes} min skaitymo`, "readingTime")
        }
      },
      pages: {
        rss: {
          recentNotes: "Naujausi u\u017Era\u0161ai",
          lastFewNotes: /* @__PURE__ */ __name(({ count }) => count === 1 ? "Paskutinis 1 u\u017Era\u0161as" : count < 10 ? `Paskutiniai ${count} u\u017Era\u0161ai` : `Paskutiniai ${count} u\u017Era\u0161\u0173`, "lastFewNotes")
        },
        error: {
          title: "Nerasta",
          notFound: "Arba \u0161is puslapis yra pasiekiamas tik tam tikriems vartotojams, arba tokio puslapio n\u0117ra.",
          home: "Gr\u012F\u017Eti \u012F pagrindin\u012F puslap\u012F"
        },
        folderContent: {
          folder: "Aplankas",
          itemsUnderFolder: /* @__PURE__ */ __name(({ count }) => count === 1 ? "1 elementas \u0161iame aplanke." : count < 10 ? `${count} elementai \u0161iame aplanke.` : `${count} element\u0173 \u0161iame aplanke.`, "itemsUnderFolder")
        },
        tagContent: {
          tag: "\u017Dyma",
          tagIndex: "\u017Dym\u0173 indeksas",
          itemsUnderTag: /* @__PURE__ */ __name(({ count }) => count === 1 ? "1 elementas su \u0161ia \u017Eyma." : count < 10 ? `${count} elementai su \u0161ia \u017Eyma.` : `${count} element\u0173 su \u0161ia \u017Eyma.`, "itemsUnderTag"),
          showingFirst: /* @__PURE__ */ __name(({ count }) => count < 10 ? `Rodomos pirmosios ${count} \u017Eymos.` : `Rodomos pirmosios ${count} \u017Eym\u0173.`, "showingFirst"),
          totalTags: /* @__PURE__ */ __name(({ count }) => count === 1 ? "Rasta i\u0161 viso 1 \u017Eyma." : count < 10 ? `Rasta i\u0161 viso ${count} \u017Eymos.` : `Rasta i\u0161 viso ${count} \u017Eym\u0173.`, "totalTags")
        }
      }
    };
  }
});

// quartz/i18n/locales/fi-FI.ts
var fi_FI_default;
var init_fi_FI = __esm({
  "quartz/i18n/locales/fi-FI.ts"() {
    "use strict";
    fi_FI_default = {
      propertyDefaults: {
        title: "Nimet\xF6n",
        description: "Ei kuvausta saatavilla"
      },
      components: {
        callout: {
          note: "Merkint\xE4",
          abstract: "Tiivistelm\xE4",
          info: "Info",
          todo: "Teht\xE4v\xE4lista",
          tip: "Vinkki",
          success: "Onnistuminen",
          question: "Kysymys",
          warning: "Varoitus",
          failure: "Ep\xE4onnistuminen",
          danger: "Vaara",
          bug: "Virhe",
          example: "Esimerkki",
          quote: "Lainaus"
        },
        backlinks: {
          title: "Takalinkit",
          noBacklinksFound: "Takalinkkej\xE4 ei l\xF6ytynyt"
        },
        themeToggle: {
          lightMode: "Vaalea tila",
          darkMode: "Tumma tila"
        },
        readerMode: {
          title: "Lukijatila"
        },
        explorer: {
          title: "Selain"
        },
        footer: {
          createdWith: "Luotu k\xE4ytt\xE4en"
        },
        graph: {
          title: "Verkkon\xE4kym\xE4"
        },
        recentNotes: {
          title: "Viimeisimm\xE4t muistiinpanot",
          seeRemainingMore: /* @__PURE__ */ __name(({ remaining }) => `N\xE4yt\xE4 ${remaining} lis\xE4\xE4 \u2192`, "seeRemainingMore")
        },
        transcludes: {
          transcludeOf: /* @__PURE__ */ __name(({ targetSlug }) => `Upote kohteesta ${targetSlug}`, "transcludeOf"),
          linkToOriginal: "Linkki alkuper\xE4iseen"
        },
        search: {
          title: "Haku",
          searchBarPlaceholder: "Hae jotain"
        },
        tableOfContents: {
          title: "Sis\xE4llysluettelo"
        },
        contentMeta: {
          readingTime: /* @__PURE__ */ __name(({ minutes }) => `${minutes} min lukuaika`, "readingTime")
        }
      },
      pages: {
        rss: {
          recentNotes: "Viimeisimm\xE4t muistiinpanot",
          lastFewNotes: /* @__PURE__ */ __name(({ count }) => `Viimeiset ${count} muistiinpanoa`, "lastFewNotes")
        },
        error: {
          title: "Ei l\xF6ytynyt",
          notFound: "T\xE4m\xE4 sivu on joko yksityinen tai sit\xE4 ei ole olemassa.",
          home: "Palaa etusivulle"
        },
        folderContent: {
          folder: "Kansio",
          itemsUnderFolder: /* @__PURE__ */ __name(({ count }) => count === 1 ? "1 kohde t\xE4ss\xE4 kansiossa." : `${count} kohdetta t\xE4ss\xE4 kansiossa.`, "itemsUnderFolder")
        },
        tagContent: {
          tag: "Tunniste",
          tagIndex: "Tunnisteluettelo",
          itemsUnderTag: /* @__PURE__ */ __name(({ count }) => count === 1 ? "1 kohde t\xE4ll\xE4 tunnisteella." : `${count} kohdetta t\xE4ll\xE4 tunnisteella.`, "itemsUnderTag"),
          showingFirst: /* @__PURE__ */ __name(({ count }) => `N\xE4ytet\xE4\xE4n ensimm\xE4iset ${count} tunnistetta.`, "showingFirst"),
          totalTags: /* @__PURE__ */ __name(({ count }) => `L\xF6ytyi yhteens\xE4 ${count} tunnistetta.`, "totalTags")
        }
      }
    };
  }
});

// quartz/i18n/locales/nb-NO.ts
var nb_NO_default;
var init_nb_NO = __esm({
  "quartz/i18n/locales/nb-NO.ts"() {
    "use strict";
    nb_NO_default = {
      propertyDefaults: {
        title: "Uten navn",
        description: "Ingen beskrivelse angitt"
      },
      components: {
        callout: {
          note: "Notis",
          abstract: "Abstrakt",
          info: "Info",
          todo: "Husk p\xE5",
          tip: "Tips",
          success: "Suksess",
          question: "Sp\xF8rsm\xE5l",
          warning: "Advarsel",
          failure: "Feil",
          danger: "Farlig",
          bug: "Bug",
          example: "Eksempel",
          quote: "Sitat"
        },
        backlinks: {
          title: "Tilbakekoblinger",
          noBacklinksFound: "Ingen tilbakekoblinger funnet"
        },
        themeToggle: {
          lightMode: "Lys modus",
          darkMode: "M\xF8rk modus"
        },
        readerMode: {
          title: "L\xE6semodus"
        },
        explorer: {
          title: "Utforsker"
        },
        footer: {
          createdWith: "Laget med"
        },
        graph: {
          title: "Graf-visning"
        },
        recentNotes: {
          title: "Nylige notater",
          seeRemainingMore: /* @__PURE__ */ __name(({ remaining }) => `Se ${remaining} til \u2192`, "seeRemainingMore")
        },
        transcludes: {
          transcludeOf: /* @__PURE__ */ __name(({ targetSlug }) => `Transkludering of ${targetSlug}`, "transcludeOf"),
          linkToOriginal: "Lenke til original"
        },
        search: {
          title: "S\xF8k",
          searchBarPlaceholder: "S\xF8k etter noe"
        },
        tableOfContents: {
          title: "Oversikt"
        },
        contentMeta: {
          readingTime: /* @__PURE__ */ __name(({ minutes }) => `${minutes} min lesning`, "readingTime")
        }
      },
      pages: {
        rss: {
          recentNotes: "Nylige notat",
          lastFewNotes: /* @__PURE__ */ __name(({ count }) => `Siste ${count} notat`, "lastFewNotes")
        },
        error: {
          title: "Ikke funnet",
          notFound: "Enten er denne siden privat eller s\xE5 finnes den ikke.",
          home: "Returner til hovedsiden"
        },
        folderContent: {
          folder: "Mappe",
          itemsUnderFolder: /* @__PURE__ */ __name(({ count }) => count === 1 ? "1 gjenstand i denne mappen." : `${count} gjenstander i denne mappen.`, "itemsUnderFolder")
        },
        tagContent: {
          tag: "Tagg",
          tagIndex: "Tagg Indeks",
          itemsUnderTag: /* @__PURE__ */ __name(({ count }) => count === 1 ? "1 gjenstand med denne taggen." : `${count} gjenstander med denne taggen.`, "itemsUnderTag"),
          showingFirst: /* @__PURE__ */ __name(({ count }) => `Viser f\xF8rste ${count} tagger.`, "showingFirst"),
          totalTags: /* @__PURE__ */ __name(({ count }) => `Fant totalt ${count} tagger.`, "totalTags")
        }
      }
    };
  }
});

// quartz/i18n/locales/id-ID.ts
var id_ID_default;
var init_id_ID = __esm({
  "quartz/i18n/locales/id-ID.ts"() {
    "use strict";
    id_ID_default = {
      propertyDefaults: {
        title: "Tanpa Judul",
        description: "Tidak ada deskripsi"
      },
      components: {
        callout: {
          note: "Catatan",
          abstract: "Abstrak",
          info: "Info",
          todo: "Daftar Tugas",
          tip: "Tips",
          success: "Berhasil",
          question: "Pertanyaan",
          warning: "Peringatan",
          failure: "Gagal",
          danger: "Bahaya",
          bug: "Bug",
          example: "Contoh",
          quote: "Kutipan"
        },
        backlinks: {
          title: "Tautan Balik",
          noBacklinksFound: "Tidak ada tautan balik ditemukan"
        },
        themeToggle: {
          lightMode: "Mode Terang",
          darkMode: "Mode Gelap"
        },
        readerMode: {
          title: "Mode Pembaca"
        },
        explorer: {
          title: "Penjelajah"
        },
        footer: {
          createdWith: "Dibuat dengan"
        },
        graph: {
          title: "Tampilan Grafik"
        },
        recentNotes: {
          title: "Catatan Terbaru",
          seeRemainingMore: /* @__PURE__ */ __name(({ remaining }) => `Lihat ${remaining} lagi \u2192`, "seeRemainingMore")
        },
        transcludes: {
          transcludeOf: /* @__PURE__ */ __name(({ targetSlug }) => `Transklusi dari ${targetSlug}`, "transcludeOf"),
          linkToOriginal: "Tautan ke asli"
        },
        search: {
          title: "Cari",
          searchBarPlaceholder: "Cari sesuatu"
        },
        tableOfContents: {
          title: "Daftar Isi"
        },
        contentMeta: {
          readingTime: /* @__PURE__ */ __name(({ minutes }) => `${minutes} menit baca`, "readingTime")
        }
      },
      pages: {
        rss: {
          recentNotes: "Catatan terbaru",
          lastFewNotes: /* @__PURE__ */ __name(({ count }) => `${count} catatan terakhir`, "lastFewNotes")
        },
        error: {
          title: "Tidak Ditemukan",
          notFound: "Halaman ini bersifat privat atau tidak ada.",
          home: "Kembali ke Beranda"
        },
        folderContent: {
          folder: "Folder",
          itemsUnderFolder: /* @__PURE__ */ __name(({ count }) => count === 1 ? "1 item di bawah folder ini." : `${count} item di bawah folder ini.`, "itemsUnderFolder")
        },
        tagContent: {
          tag: "Tag",
          tagIndex: "Indeks Tag",
          itemsUnderTag: /* @__PURE__ */ __name(({ count }) => count === 1 ? "1 item dengan tag ini." : `${count} item dengan tag ini.`, "itemsUnderTag"),
          showingFirst: /* @__PURE__ */ __name(({ count }) => `Menampilkan ${count} tag pertama.`, "showingFirst"),
          totalTags: /* @__PURE__ */ __name(({ count }) => `Ditemukan total ${count} tag.`, "totalTags")
        }
      }
    };
  }
});

// quartz/i18n/locales/kk-KZ.ts
var kk_KZ_default;
var init_kk_KZ = __esm({
  "quartz/i18n/locales/kk-KZ.ts"() {
    "use strict";
    kk_KZ_default = {
      propertyDefaults: {
        title: "\u0410\u0442\u0430\u0443\u0441\u044B\u0437",
        description: "\u0421\u0438\u043F\u0430\u0442\u0442\u0430\u043C\u0430 \u0431\u0435\u0440\u0456\u043B\u043C\u0435\u0433\u0435\u043D"
      },
      components: {
        callout: {
          note: "\u0415\u0441\u043A\u0435\u0440\u0442\u0443",
          abstract: "\u0410\u043D\u043D\u043E\u0442\u0430\u0446\u0438\u044F",
          info: "\u0410\u049B\u043F\u0430\u0440\u0430\u0442",
          todo: "\u0406\u0441\u0442\u0435\u0443 \u043A\u0435\u0440\u0435\u043A",
          tip: "\u041A\u0435\u04A3\u0435\u0441",
          success: "\u0421\u04D9\u0442\u0442\u0456\u043B\u0456\u043A",
          question: "\u0421\u04B1\u0440\u0430\u049B",
          warning: "\u0415\u0441\u043A\u0435\u0440\u0442\u0443",
          failure: "\u049A\u0430\u0442\u0435",
          danger: "\u049A\u0430\u0443\u0456\u043F",
          bug: "\u049A\u0430\u0442\u0435",
          example: "\u041C\u044B\u0441\u0430\u043B",
          quote: "\u0414\u04D9\u0439\u0435\u043A\u0441\u04E9\u0437"
        },
        backlinks: {
          title: "\u0410\u0440\u0442\u049B\u0430 \u0441\u0456\u043B\u0442\u0435\u043C\u0435\u043B\u0435\u0440",
          noBacklinksFound: "\u0410\u0440\u0442\u049B\u0430 \u0441\u0456\u043B\u0442\u0435\u043C\u0435\u043B\u0435\u0440 \u0442\u0430\u0431\u044B\u043B\u043C\u0430\u0434\u044B"
        },
        themeToggle: {
          lightMode: "\u0416\u0430\u0440\u044B\u049B \u0440\u0435\u0436\u0438\u043C\u0456",
          darkMode: "\u049A\u0430\u0440\u0430\u04A3\u0493\u044B \u0440\u0435\u0436\u0438\u043C"
        },
        readerMode: {
          title: "\u041E\u049B\u0443 \u0440\u0435\u0436\u0438\u043C\u0456"
        },
        explorer: {
          title: "\u0417\u0435\u0440\u0442\u0442\u0435\u0443\u0448\u0456"
        },
        footer: {
          createdWith: "\u049A\u04B1\u0440\u0430\u0441\u0442\u044B\u0440\u044B\u043B\u0493\u0430\u043D \u049B\u04B1\u0440\u0430\u043B:"
        },
        graph: {
          title: "\u0413\u0440\u0430\u0444 \u043A\u04E9\u0440\u0456\u043D\u0456\u0441\u0456"
        },
        recentNotes: {
          title: "\u0421\u043E\u04A3\u0493\u044B \u0436\u0430\u0437\u0431\u0430\u043B\u0430\u0440",
          seeRemainingMore: /* @__PURE__ */ __name(({ remaining }) => `\u0422\u0430\u0493\u044B ${remaining} \u0436\u0430\u0437\u0431\u0430\u043D\u044B \u049B\u0430\u0440\u0430\u0443 \u2192`, "seeRemainingMore")
        },
        transcludes: {
          transcludeOf: /* @__PURE__ */ __name(({ targetSlug }) => `${targetSlug} \u043A\u0456\u0440\u0456\u0441\u0442\u0456\u0440\u0443`, "transcludeOf"),
          linkToOriginal: "\u0411\u0430\u0441\u0442\u0430\u043F\u049B\u044B\u0493\u0430 \u0441\u0456\u043B\u0442\u0435\u043C\u0435"
        },
        search: {
          title: "\u0406\u0437\u0434\u0435\u0443",
          searchBarPlaceholder: "\u0411\u0456\u0440\u0434\u0435\u04A3\u0435 \u0456\u0437\u0434\u0435\u0443"
        },
        tableOfContents: {
          title: "\u041C\u0430\u0437\u043C\u04B1\u043D\u044B"
        },
        contentMeta: {
          readingTime: /* @__PURE__ */ __name(({ minutes }) => `${minutes} \u043C\u0438\u043D \u043E\u049B\u0443`, "readingTime")
        }
      },
      pages: {
        rss: {
          recentNotes: "\u0421\u043E\u04A3\u0493\u044B \u0436\u0430\u0437\u0431\u0430\u043B\u0430\u0440",
          lastFewNotes: /* @__PURE__ */ __name(({ count }) => `\u0421\u043E\u04A3\u0493\u044B ${count} \u0436\u0430\u0437\u0431\u0430`, "lastFewNotes")
        },
        error: {
          title: "\u0422\u0430\u0431\u044B\u043B\u043C\u0430\u0434\u044B",
          notFound: "\u0411\u04B1\u043B \u0431\u0435\u0442 \u0436\u0435\u043A\u0435 \u043D\u0435\u043C\u0435\u0441\u0435 \u0436\u043E\u049B \u0431\u043E\u043B\u0443\u044B \u043C\u04AF\u043C\u043A\u0456\u043D.",
          home: "\u0411\u0430\u0441\u0442\u044B \u0431\u0435\u0442\u043A\u0435 \u043E\u0440\u0430\u043B\u0443"
        },
        folderContent: {
          folder: "\u049A\u0430\u043B\u0442\u0430",
          itemsUnderFolder: /* @__PURE__ */ __name(({ count }) => count === 1 ? "\u0411\u04B1\u043B \u049B\u0430\u043B\u0442\u0430\u0434\u0430 1 \u044D\u043B\u0435\u043C\u0435\u043D\u0442 \u0431\u0430\u0440." : `\u0411\u04B1\u043B \u049B\u0430\u043B\u0442\u0430\u0434\u0430 ${count} \u044D\u043B\u0435\u043C\u0435\u043D\u0442 \u0431\u0430\u0440.`, "itemsUnderFolder")
        },
        tagContent: {
          tag: "\u0422\u0435\u0433",
          tagIndex: "\u0422\u0435\u0433\u0442\u0435\u0440 \u0438\u043D\u0434\u0435\u043A\u0441\u0456",
          itemsUnderTag: /* @__PURE__ */ __name(({ count }) => count === 1 ? "\u0411\u04B1\u043B \u0442\u0435\u0433\u043F\u0435\u043D 1 \u044D\u043B\u0435\u043C\u0435\u043D\u0442." : `\u0411\u04B1\u043B \u0442\u0435\u0433\u043F\u0435\u043D ${count} \u044D\u043B\u0435\u043C\u0435\u043D\u0442.`, "itemsUnderTag"),
          showingFirst: /* @__PURE__ */ __name(({ count }) => `\u0410\u043B\u0493\u0430\u0448\u049B\u044B ${count} \u0442\u0435\u0433 \u043A\u04E9\u0440\u0441\u0435\u0442\u0456\u043B\u0443\u0434\u0435.`, "showingFirst"),
          totalTags: /* @__PURE__ */ __name(({ count }) => `\u0411\u0430\u0440\u043B\u044B\u0493\u044B ${count} \u0442\u0435\u0433 \u0442\u0430\u0431\u044B\u043B\u0434\u044B.`, "totalTags")
        }
      }
    };
  }
});

// quartz/i18n/locales/he-IL.ts
var he_IL_default;
var init_he_IL = __esm({
  "quartz/i18n/locales/he-IL.ts"() {
    "use strict";
    he_IL_default = {
      propertyDefaults: {
        title: "\u05DC\u05DC\u05D0 \u05DB\u05D5\u05EA\u05E8\u05EA",
        description: "\u05DC\u05D0 \u05E1\u05D5\u05E4\u05E7 \u05EA\u05D9\u05D0\u05D5\u05E8"
      },
      direction: "rtl",
      components: {
        callout: {
          note: "\u05D4\u05E2\u05E8\u05D4",
          abstract: "\u05EA\u05E7\u05E6\u05D9\u05E8",
          info: "\u05DE\u05D9\u05D3\u05E2",
          todo: "\u05DC\u05E2\u05E9\u05D5\u05EA",
          tip: "\u05D8\u05D9\u05E4",
          success: "\u05D4\u05E6\u05DC\u05D7\u05D4",
          question: "\u05E9\u05D0\u05DC\u05D4",
          warning: "\u05D0\u05D6\u05D4\u05E8\u05D4",
          failure: "\u05DB\u05E9\u05DC\u05D5\u05DF",
          danger: "\u05E1\u05DB\u05E0\u05D4",
          bug: "\u05D1\u05D0\u05D2",
          example: "\u05D3\u05D5\u05D2\u05DE\u05D4",
          quote: "\u05E6\u05D9\u05D8\u05D5\u05D8"
        },
        backlinks: {
          title: "\u05E7\u05D9\u05E9\u05D5\u05E8\u05D9\u05DD \u05D7\u05D5\u05D6\u05E8\u05D9\u05DD",
          noBacklinksFound: "\u05DC\u05D0 \u05E0\u05DE\u05E6\u05D0\u05D5 \u05E7\u05D9\u05E9\u05D5\u05E8\u05D9\u05DD \u05D7\u05D5\u05D6\u05E8\u05D9\u05DD"
        },
        themeToggle: {
          lightMode: "\u05DE\u05E6\u05D1 \u05D1\u05D4\u05D9\u05E8",
          darkMode: "\u05DE\u05E6\u05D1 \u05DB\u05D4\u05D4"
        },
        readerMode: {
          title: "\u05DE\u05E6\u05D1 \u05E7\u05E8\u05D9\u05D0\u05D4"
        },
        explorer: {
          title: "\u05E1\u05D9\u05D9\u05E8"
        },
        footer: {
          createdWith: "\u05E0\u05D5\u05E6\u05E8 \u05D1\u05D0\u05DE\u05E6\u05E2\u05D5\u05EA"
        },
        graph: {
          title: "\u05DE\u05D1\u05D8 \u05D2\u05E8\u05E3"
        },
        recentNotes: {
          title: "\u05D4\u05E2\u05E8\u05D5\u05EA \u05D0\u05D7\u05E8\u05D5\u05E0\u05D5\u05EA",
          seeRemainingMore: /* @__PURE__ */ __name(({ remaining }) => `\u05E2\u05D9\u05D9\u05DF \u05D1 ${remaining} \u05E0\u05D5\u05E1\u05E4\u05D9\u05DD \u2192`, "seeRemainingMore")
        },
        transcludes: {
          transcludeOf: /* @__PURE__ */ __name(({ targetSlug }) => `\u05DE\u05E6\u05D5\u05D8\u05D8 \u05DE ${targetSlug}`, "transcludeOf"),
          linkToOriginal: "\u05E7\u05D9\u05E9\u05D5\u05E8 \u05DC\u05DE\u05E7\u05D5\u05E8\u05D9"
        },
        search: {
          title: "\u05D7\u05D9\u05E4\u05D5\u05E9",
          searchBarPlaceholder: "\u05D7\u05E4\u05E9\u05D5 \u05DE\u05E9\u05D4\u05D5"
        },
        tableOfContents: {
          title: "\u05EA\u05D5\u05DB\u05DF \u05E2\u05E0\u05D9\u05D9\u05E0\u05D9\u05DD"
        },
        contentMeta: {
          readingTime: /* @__PURE__ */ __name(({ minutes }) => `${minutes} \u05D3\u05E7\u05D5\u05EA \u05E7\u05E8\u05D9\u05D0\u05D4`, "readingTime")
        }
      },
      pages: {
        rss: {
          recentNotes: "\u05D4\u05E2\u05E8\u05D5\u05EA \u05D0\u05D7\u05E8\u05D5\u05E0\u05D5\u05EA",
          lastFewNotes: /* @__PURE__ */ __name(({ count }) => `${count} \u05D4\u05E2\u05E8\u05D5\u05EA \u05D0\u05D7\u05E8\u05D5\u05E0\u05D5\u05EA`, "lastFewNotes")
        },
        error: {
          title: "\u05DC\u05D0 \u05E0\u05DE\u05E6\u05D0",
          notFound: "\u05D4\u05E2\u05DE\u05D5\u05D3 \u05D4\u05D6\u05D4 \u05E4\u05E8\u05D8\u05D9 \u05D0\u05D5 \u05DC\u05D0 \u05E7\u05D9\u05D9\u05DD.",
          home: "\u05D7\u05D6\u05E8\u05D4 \u05DC\u05E2\u05DE\u05D5\u05D3 \u05D4\u05D1\u05D9\u05EA"
        },
        folderContent: {
          folder: "\u05EA\u05D9\u05E7\u05D9\u05D9\u05D4",
          itemsUnderFolder: /* @__PURE__ */ __name(({ count }) => count === 1 ? "\u05E4\u05E8\u05D9\u05D8 \u05D0\u05D7\u05D3 \u05EA\u05D7\u05EA \u05EA\u05D9\u05E7\u05D9\u05D9\u05D4 \u05D6\u05D5." : `${count} \u05E4\u05E8\u05D9\u05D8\u05D9\u05DD \u05EA\u05D7\u05EA \u05EA\u05D9\u05E7\u05D9\u05D9\u05D4 \u05D6\u05D5.`, "itemsUnderFolder")
        },
        tagContent: {
          tag: "\u05EA\u05D2\u05D9\u05EA",
          tagIndex: "\u05DE\u05E4\u05EA\u05D7 \u05D4\u05EA\u05D2\u05D9\u05D5\u05EA",
          itemsUnderTag: /* @__PURE__ */ __name(({ count }) => count === 1 ? "\u05E4\u05E8\u05D9\u05D8 \u05D0\u05D7\u05D3 \u05E2\u05DD \u05EA\u05D2\u05D9\u05EA \u05D6\u05D5." : `${count} \u05E4\u05E8\u05D9\u05D8\u05D9\u05DD \u05E2\u05DD \u05EA\u05D2\u05D9\u05EA \u05D6\u05D5.`, "itemsUnderTag"),
          showingFirst: /* @__PURE__ */ __name(({ count }) => `\u05DE\u05E8\u05D0\u05D4 \u05D0\u05EA \u05D4-${count} \u05EA\u05D2\u05D9\u05D5\u05EA \u05D4\u05E8\u05D0\u05E9\u05D5\u05E0\u05D5\u05EA.`, "showingFirst"),
          totalTags: /* @__PURE__ */ __name(({ count }) => `${count} \u05EA\u05D2\u05D9\u05D5\u05EA \u05E0\u05DE\u05E6\u05D0\u05D5 \u05E1\u05DA \u05D4\u05DB\u05DC.`, "totalTags")
        }
      }
    };
  }
});

// quartz/i18n/index.ts
function resolveTranslationLocale(locale) {
  if (!locale) return defaultTranslation;
  const keys = Object.keys(TRANSLATIONS);
  const exact = keys.find((key) => key.toLowerCase() === locale.toLowerCase());
  if (exact) return exact;
  const language = locale.split("-")[0].toLowerCase();
  const chosen = keys.find((key) => key.split("-")[0].toLowerCase() === language) ?? defaultTranslation;
  if (!warnedLocales.has(locale)) {
    warnedLocales.add(locale);
    console.warn(
      `Quartz has no translation for locale "${locale}"; its text uses ${chosen}. Dates still use ${locale}. Translations: https://quartz.jzhao.xyz/features/i18n`
    );
  }
  return chosen;
}
var TRANSLATIONS, defaultTranslation, warnedLocales, i18n;
var init_i18n = __esm({
  "quartz/i18n/index.ts"() {
    "use strict";
    init_en_US();
    init_en_GB();
    init_fr_FR();
    init_it_IT();
    init_ja_JP();
    init_de_DE();
    init_nl_NL();
    init_ro_RO();
    init_ca_ES();
    init_es_ES();
    init_ar_SA();
    init_uk_UA();
    init_ru_RU();
    init_ko_KR();
    init_zh_CN();
    init_zh_TW();
    init_vi_VN();
    init_pt_BR();
    init_hu_HU();
    init_fa_IR();
    init_pl_PL();
    init_cs_CZ();
    init_tr_TR();
    init_th_TH();
    init_lt_LT();
    init_fi_FI();
    init_nb_NO();
    init_id_ID();
    init_kk_KZ();
    init_he_IL();
    TRANSLATIONS = {
      "en-US": en_US_default,
      "en-GB": en_GB_default,
      "fr-FR": fr_FR_default,
      "it-IT": it_IT_default,
      "ja-JP": ja_JP_default,
      "de-DE": de_DE_default,
      "nl-NL": nl_NL_default,
      "nl-BE": nl_NL_default,
      "ro-RO": ro_RO_default,
      "ro-MD": ro_RO_default,
      "ca-ES": ca_ES_default,
      "es-ES": es_ES_default,
      "ar-SA": ar_SA_default,
      "ar-AE": ar_SA_default,
      "ar-QA": ar_SA_default,
      "ar-BH": ar_SA_default,
      "ar-KW": ar_SA_default,
      "ar-OM": ar_SA_default,
      "ar-YE": ar_SA_default,
      "ar-IR": ar_SA_default,
      "ar-SY": ar_SA_default,
      "ar-IQ": ar_SA_default,
      "ar-JO": ar_SA_default,
      "ar-PL": ar_SA_default,
      "ar-LB": ar_SA_default,
      "ar-EG": ar_SA_default,
      "ar-SD": ar_SA_default,
      "ar-LY": ar_SA_default,
      "ar-MA": ar_SA_default,
      "ar-TN": ar_SA_default,
      "ar-DZ": ar_SA_default,
      "ar-MR": ar_SA_default,
      "uk-UA": uk_UA_default,
      "ru-RU": ru_RU_default,
      "ko-KR": ko_KR_default,
      "zh-CN": zh_CN_default,
      "zh-TW": zh_TW_default,
      "vi-VN": vi_VN_default,
      "pt-BR": pt_BR_default,
      "hu-HU": hu_HU_default,
      "fa-IR": fa_IR_default,
      "pl-PL": pl_PL_default,
      "cs-CZ": cs_CZ_default,
      "tr-TR": tr_TR_default,
      "th-TH": th_TH_default,
      "lt-LT": lt_LT_default,
      "fi-FI": fi_FI_default,
      "nb-NO": nb_NO_default,
      "id-ID": id_ID_default,
      "kk-KZ": kk_KZ_default,
      "he-IL": he_IL_default
    };
    defaultTranslation = "en-US";
    warnedLocales = /* @__PURE__ */ new Set();
    __name(resolveTranslationLocale, "resolveTranslationLocale");
    i18n = /* @__PURE__ */ __name((locale) => TRANSLATIONS[resolveTranslationLocale(locale)], "i18n");
  }
});

// quartz/util/path.ts
import {
  isFilePath,
  isFullSlug,
  isSimpleSlug,
  isRelativeURL,
  isAbsoluteURL,
  getFullSlug,
  simplifySlug,
  joinSegments,
  endsWith,
  trimSuffix,
  stripSlashes,
  getFileExtension,
  isFolderPath,
  getAllSegmentPrefixes,
  pathToRoot,
  resolveRelative,
  splitAnchor,
  slugTag,
  transformInternalLink,
  linkPathDecodes,
  transformLink,
  normalizeHastElement
} from "@quartz-community/utils";
import { getSlugOptions, stripDiacritics } from "@quartz-community/utils";
import {
  getSlugOptions as getSlugOptions2,
  setSlugOptions,
  slugifyFilePath,
  stripDiacritics as stripDiacritics2
} from "@quartz-community/utils";
function applySlugOptions(s) {
  return getSlugOptions().stripDiacritics ? stripDiacritics(s) : s;
}
var QUARTZ;
var init_path = __esm({
  "quartz/util/path.ts"() {
    "use strict";
    __name(applySlugOptions, "applySlugOptions");
    QUARTZ = "quartz";
  }
});

// quartz/plugins/builtins/contentIndex.ts
import path4 from "node:path";
import fs4 from "node:fs/promises";
import { toHtml } from "hast-util-to-html";
import { styleText as styleText4 } from "util";
function collectContentIndexExtensions(ctx) {
  const plugins = ctx.cfg?.plugins;
  if (!plugins) return [];
  const instances = [
    ...plugins.transformers,
    ...plugins.filters,
    ...plugins.emitters,
    ...plugins.pageTypes ?? []
  ];
  const extensions = [];
  for (const instance of instances) {
    const extend = instance.extendContentIndex;
    if (typeof extend === "function") {
      extensions.push({ plugin: instance.name, extend });
    }
  }
  return extensions;
}
function warnOnce(message) {
  if (warned.has(message)) return;
  warned.add(message);
  console.warn(styleText4("yellow", "\u26A0") + ` ${message}`);
}
function applyContentIndexExtensions(ctx, extensions, entry, fileData) {
  if (extensions.length === 0) return entry;
  const owners = /* @__PURE__ */ new Map();
  const result = { ...entry };
  for (const { plugin, extend } of extensions) {
    let fields;
    try {
      fields = extend({ ctx, fileData, entry: Object.freeze({ ...entry }) });
    } catch (err) {
      warnOnce(
        `Content index: "${plugin}".extendContentIndex threw for ${entry.slug}: ${err instanceof Error ? err.message : String(err)}`
      );
      continue;
    }
    if (!fields || typeof fields !== "object") continue;
    for (const [key, value] of Object.entries(fields)) {
      if (value === void 0) continue;
      if (CORE_CONTENT_INDEX_FIELDS.has(key)) {
        warnOnce(
          `Content index: "${plugin}" tried to override core field "${key}" (ignored). Use a different key.`
        );
        continue;
      }
      const owner = owners.get(key);
      if (owner !== void 0 && owner !== plugin) {
        warnOnce(
          `Content index: "${plugin}" and "${owner}" both add field "${key}"; keeping "${owner}"'s value.`
        );
        continue;
      }
      owners.set(key, plugin);
      result[key] = value;
    }
  }
  return result;
}
function buildTimeDate() {
  const date = /* @__PURE__ */ new Date();
  buildTimeDates.add(date);
  return date;
}
function entryDate(data) {
  const date = realDate(data, data.defaultDateType);
  if (!date) return buildTimeDate();
  if (dateIsFromFrontmatter2(data, date)) frontmatterDates.add(date);
  return date;
}
function dateIsFromFrontmatter2(data, date) {
  return dateIsFromFrontmatter(data, date);
}
function buildContentIndex(ctx, content, options5 = contentIndexDefaults) {
  const extensions = collectContentIndexExtensions(ctx);
  const index = /* @__PURE__ */ new Map();
  for (const [tree, file] of content) {
    const data = file.data ?? {};
    if (data.unlisted === true) continue;
    const text = data.text;
    if (!(options5.includeEmptyFiles ?? true) && !(text && text !== "")) continue;
    const slug = data.slug;
    const frontmatter = data.frontmatter ?? {};
    const entry = {
      slug,
      filePath: data.relativePath,
      title: frontmatter.title ?? "",
      links: data.links ?? [],
      tags: frontmatter.tags ?? [],
      content: text ?? "",
      richContent: options5.rssFullHtml && data.encrypted !== true ? escapeHTML(toHtml(tree, { allowDangerousHtml: true })) : void 0,
      date: entryDate(data),
      description: data.description ?? ""
    };
    index.set(slug, applyContentIndexExtensions(ctx, extensions, entry, data));
  }
  return index;
}
async function write(ctx, slug, ext, content) {
  const pathToPage = joinSegments(ctx.argv.output, slug + ext);
  await fs4.mkdir(path4.dirname(pathToPage), { recursive: true });
  await fs4.writeFile(pathToPage, content);
  return pathToPage;
}
function generateSiteMap(cfg, idx) {
  const base = cfg.baseUrl ?? "";
  const createURLEntry = /* @__PURE__ */ __name((slug, content) => `<url>
    <loc>https://${joinSegments(base, encodeURI(slug))}</loc>
    ${content.date && `<lastmod>${content.date.toISOString()}</lastmod>`}
  </url>`, "createURLEntry");
  const urls = Array.from(idx).map(([slug, content]) => createURLEntry(simplifySlug(slug), content)).join("");
  return `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls}</urlset>`;
}
function generateRSSFeed(cfg, idx, limit) {
  const base = cfg.baseUrl ?? "";
  const pageTitle = cfg.pageTitle ?? "";
  const createURLEntry = /* @__PURE__ */ __name((slug, content) => `<item>
    <title>${escapeHTML(content.title)}</title>
    <link>https://${joinSegments(base, encodeURI(slug))}</link>
    <guid>https://${joinSegments(base, encodeURI(slug))}</guid>
    <description><![CDATA[ ${content.richContent ?? content.description} ]]></description>
    <pubDate>${content.date?.toUTCString()}</pubDate>
  </item>`, "createURLEntry");
  const ownDate = /* @__PURE__ */ __name((c) => c.date && !buildTimeDates.has(c.date) ? c.date : void 0, "ownDate");
  const items = Array.from(idx).sort(([_, f1], [__, f2]) => {
    const d1 = ownDate(f1);
    const d2 = ownDate(f2);
    if (d1 && d2) return d2.getTime() - d1.getTime();
    if (d1 && !d2) return -1;
    if (!d1 && d2) return 1;
    return f1.title.localeCompare(f2.title);
  }).map(([slug, content]) => createURLEntry(simplifySlug(slug), content)).slice(0, limit ?? idx.size).join("");
  const rss = i18n(cfg.locale).pages.rss;
  const description = `${limit ? rss.lastFewNotes({ count: limit }) : rss.recentNotes} on ${escapeHTML(pageTitle)}`;
  return `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0">
    <channel>
      <title>${escapeHTML(pageTitle)}</title>
      <link>https://${base}</link>
      <description>${description}</description>
      <generator>Quartz -- quartz.jzhao.xyz</generator>
      ${items}
    </channel>
  </rss>`;
}
function serializeContentIndex(idx) {
  const simplified = Object.fromEntries(
    Array.from(idx).map(([slug, { date, description: _description, ...rest }]) => {
      const hasDate = date instanceof Date && !isNaN(date.getTime()) && !buildTimeDates.has(date);
      if (!hasDate) return [slug, rest];
      return [
        slug,
        frontmatterDates.has(date) ? { ...rest, date: date.toISOString(), dateFromFrontmatter: true } : { ...rest, date: date.toISOString() }
      ];
    })
  );
  return JSON.stringify(simplified);
}
var contentIndexDefaults, CORE_CONTENT_INDEX_FIELDS, warned, buildTimeDates, frontmatterDates, ContentIndex;
var init_contentIndex = __esm({
  "quartz/plugins/builtins/contentIndex.ts"() {
    "use strict";
    init_offline();
    init_dates();
    init_escape();
    init_i18n();
    init_path();
    contentIndexDefaults = {
      enableSiteMap: true,
      enableRSS: true,
      rssLimit: 10,
      rssFullHtml: false,
      rssSlug: "index",
      includeEmptyFiles: true
    };
    CORE_CONTENT_INDEX_FIELDS = /* @__PURE__ */ new Set([
      "slug",
      "filePath",
      "title",
      "links",
      "tags",
      "content",
      "richContent",
      "date",
      "dateFromFrontmatter",
      "description"
    ]);
    __name(collectContentIndexExtensions, "collectContentIndexExtensions");
    warned = /* @__PURE__ */ new Set();
    __name(warnOnce, "warnOnce");
    __name(applyContentIndexExtensions, "applyContentIndexExtensions");
    buildTimeDates = /* @__PURE__ */ new WeakSet();
    __name(buildTimeDate, "buildTimeDate");
    __name(entryDate, "entryDate");
    __name(dateIsFromFrontmatter2, "dateIsFromFrontmatter");
    frontmatterDates = /* @__PURE__ */ new WeakSet();
    __name(buildContentIndex, "buildContentIndex");
    __name(write, "write");
    __name(generateSiteMap, "generateSiteMap");
    __name(generateRSSFeed, "generateRSSFeed");
    __name(serializeContentIndex, "serializeContentIndex");
    ContentIndex = /* @__PURE__ */ __name((userOpts) => {
      const opts = { ...contentIndexDefaults, ...userOpts };
      const emitAll = /* @__PURE__ */ __name(async (ctx, content) => {
        const cfg = ctx.cfg.configuration;
        const index = ctx.contentIndex ?? buildContentIndex(ctx, content, opts);
        const outputs = [];
        if (opts.enableSiteMap) {
          outputs.push(await write(ctx, "sitemap", ".xml", generateSiteMap(cfg, index)));
        }
        if (opts.enableRSS) {
          outputs.push(
            await write(
              ctx,
              opts.rssSlug ?? "index",
              ".xml",
              generateRSSFeed(cfg, index, opts.rssLimit)
            )
          );
        }
        const serialized = serializeContentIndex(index);
        outputs.push(await write(ctx, joinSegments("static", "contentIndex"), ".json", serialized));
        if (isOffline(ctx.argv)) {
          const script = `window.${OFFLINE_CONTENT_INDEX_GLOBAL} = ${serialized};
`;
          outputs.push(await write(ctx, joinSegments("static", "contentIndex"), ".js", script));
        }
        return outputs;
      }, "emitAll");
      return {
        name: "ContentIndex",
        emit: /* @__PURE__ */ __name((ctx, content) => emitAll(ctx, content), "emit"),
        partialEmit: /* @__PURE__ */ __name((ctx, content) => emitAll(ctx, content), "partialEmit")
      };
    }, "ContentIndex");
  }
});

// quartz/plugins/builtins/drafts.ts
function isDraft(frontmatter) {
  const draft = frontmatter?.draft;
  return draft === true || draft === "true";
}
var Drafts;
var init_drafts = __esm({
  "quartz/plugins/builtins/drafts.ts"() {
    "use strict";
    __name(isDraft, "isDraft");
    Drafts = /* @__PURE__ */ __name(() => ({
      name: "Drafts",
      shouldPublish(_ctx, [_tree, vfile]) {
        return !isDraft(vfile.data?.frontmatter);
      }
    }), "Drafts");
  }
});

// quartz/plugins/builtins/frontmatter.ts
import matter from "gray-matter";
import remarkFrontmatter from "remark-frontmatter";
import { CORE_SCHEMA, loadAll } from "js-yaml";
import toml from "toml";
function coalesceAliases(data, aliases) {
  for (const alias of aliases) {
    if (data[alias] !== void 0 && data[alias] !== null) return data[alias];
  }
  return void 0;
}
function coerceToArray(input) {
  if (input === void 0 || input === null) return void 0;
  if (!Array.isArray(input)) {
    return String(input).split(",").map((s) => s.trim());
  }
  return input.filter((v) => typeof v === "string" || typeof v === "number").map((v) => v.toString());
}
function getAliasSlugs(aliases) {
  return aliases.map((alias) => {
    const isMd = getFileExtension(alias) === ".md";
    const mockFp = isMd ? alias : alias + ".md";
    return slugifyFilePath(mockFp);
  });
}
function slugifyWikilinkTarget(target) {
  const [rawPath, anchor] = splitAnchor(target);
  if (!rawPath) return anchor;
  const pathWithExt = rawPath.endsWith(".md") ? rawPath : `${rawPath}.md`;
  return slugifyFilePath(pathWithExt) + anchor;
}
function markdownLinkTarget(s, start) {
  let i = start;
  while (isSpace(s[i])) i++;
  const destStart = i;
  let dest;
  if (s[i] === "<") {
    let j = i + 1;
    while (j < s.length && s[j] !== ">" && s[j] !== "<" && s[j] !== "\n") {
      j += s[j] === "\\" && ASCII_PUNCTUATION.test(s[j + 1] ?? "") ? 2 : 1;
    }
    if (s[j] !== ">") return void 0;
    dest = unescapeLink(s.slice(i + 1, j));
    i = j + 1;
  } else {
    let depth2 = 0;
    while (i < s.length) {
      const c = s[i];
      if (c === "\\" && ASCII_PUNCTUATION.test(s[i + 1] ?? "")) {
        i += 2;
        continue;
      }
      if (isSpace(c)) break;
      if (c === "(") depth2++;
      else if (c === ")") {
        if (depth2 === 0) break;
        depth2--;
      }
      i++;
    }
    dest = unescapeLink(s.slice(destStart, i));
  }
  while (isSpace(s[i])) i++;
  if (s[i] === ")") return dest;
  const close = s[i] === '"' ? '"' : s[i] === "'" ? "'" : s[i] === "(" ? ")" : void 0;
  if (close) {
    let j = i + 1;
    while (j < s.length && s[j] !== close) {
      j += s[j] === "\\" && ASCII_PUNCTUATION.test(s[j + 1] ?? "") ? 2 : 1;
    }
    let k = j + 1;
    while (isSpace(s[k])) k++;
    if (j < s.length && s[k] === ")") return dest;
  }
  if (s[destStart] === "<") return void 0;
  let depth = 0;
  for (let j = destStart; j < s.length; j++) {
    if (s[j] === "(") depth++;
    else if (s[j] === ")") {
      if (depth === 0) return unescapeLink(s.slice(destStart, j).trim());
      depth--;
    }
  }
  return void 0;
}
function extractLinksFromValue(value) {
  if (typeof value === "string") {
    const links = [];
    for (const match2 of value.matchAll(WIKILINK_PATTERN))
      links.push(slugifyWikilinkTarget(match2[1]));
    for (const match2 of value.matchAll(MDLINK_START)) {
      const dest = markdownLinkTarget(value, match2.index + match2[0].length);
      if (dest) links.push(dest);
    }
    return links;
  }
  if (Array.isArray(value)) return value.flatMap((item) => extractLinksFromValue(item));
  if (value !== null && typeof value === "object") {
    return Object.values(value).flatMap((v) => extractLinksFromValue(v));
  }
  return [];
}
function normalizeFrontmatter(data, fallbackTitle) {
  if (data.title != null && data.title.toString() !== "") {
    data.title = data.title.toString();
  } else {
    data.title = fallbackTitle;
  }
  const tags = coerceToArray(coalesceAliases(data, ["tags", "tag"]));
  if (tags) data.tags = [...new Set(tags.map((tag) => slugTag(tag)))];
  const aliasSlugs = [];
  const aliases = coerceToArray(coalesceAliases(data, ["aliases", "alias"]));
  if (aliases) {
    data.aliases = aliases;
    aliasSlugs.push(...getAliasSlugs(aliases));
  }
  if (data.permalink != null && data.permalink.toString() !== "") {
    data.permalink = data.permalink.toString();
  }
  const cssclasses = coerceToArray(coalesceAliases(data, ["cssclasses", "cssclass"]));
  if (cssclasses) data.cssclasses = cssclasses;
  const socialImage = coalesceAliases(data, ["socialImage", "image", "cover"]);
  const created = coalesceAliases(data, ["created", "date"]);
  if (created) data.created = created;
  const modified = coalesceAliases(data, ["modified", "lastmod", "updated", "last-modified"]);
  if (modified) data.modified = modified;
  data.modified ||= created;
  const published = coalesceAliases(data, ["published", "publishDate", "date"]);
  if (published) data.published = published;
  if (socialImage) data.socialImage = socialImage;
  return { aliases: aliasSlugs };
}
function loadYaml(source) {
  const docs = loadAll(source, { schema: CORE_SCHEMA });
  if (docs.length > 1)
    throw new Error("expected a single document in the frontmatter, but found more");
  return docs[0] ?? {};
}
function readFrontmatterData(source, options5 = {}) {
  const language = options5.language ?? frontmatterDefaults.language;
  if (language !== "yaml" && language !== "toml") {
    throw new Error(
      `Frontmatter: unsupported \`language\` option ${JSON.stringify(language)} (use "yaml" or "toml")`
    );
  }
  try {
    const { data } = matter(Buffer.isBuffer(source) ? source : Buffer.from(source), {
      delimiters: options5.delimiters ?? frontmatterDefaults.delimiters,
      language,
      engines: {
        yaml: loadYaml,
        toml: /* @__PURE__ */ __name((s) => toml.parse(s), "toml"),
        javascript: refuseJavaScript,
        js: refuseJavaScript
      }
    });
    if (typeof data !== "object" || data === null || Array.isArray(data)) {
      const kind = Array.isArray(data) ? "list" : typeof data;
      throw new ContentError(
        `Invalid frontmatter: expected properties (\`key: value\` lines), got a ${kind} (${JSON.stringify(data)})`
      );
    }
    return data;
  } catch (err) {
    if (err instanceof ContentError) throw err;
    throw new ContentError(`Invalid frontmatter: ${err instanceof Error ? err.message : err}`, {
      cause: err
    });
  }
}
var frontmatterDefaults, WIKILINK_PATTERN, MDLINK_START, ASCII_PUNCTUATION, isSpace, unescapeLink, refuseJavaScript, Frontmatter;
var init_frontmatter = __esm({
  "quartz/plugins/builtins/frontmatter.ts"() {
    "use strict";
    init_pluginErrors();
    init_path();
    frontmatterDefaults = {
      delimiters: "---",
      language: "yaml"
    };
    __name(coalesceAliases, "coalesceAliases");
    __name(coerceToArray, "coerceToArray");
    __name(getAliasSlugs, "getAliasSlugs");
    __name(slugifyWikilinkTarget, "slugifyWikilinkTarget");
    WIKILINK_PATTERN = /\[\[([^\]|]+)(?:\|[^\]]+)?\]\]/g;
    MDLINK_START = /\[(?:[^\]]*)\]\(/g;
    ASCII_PUNCTUATION = /[!-/:-@[-`{-~]/;
    isSpace = /* @__PURE__ */ __name((c) => c === " " || c === "	" || c === "\n" || c === "\r", "isSpace");
    unescapeLink = /* @__PURE__ */ __name((s) => s.replace(/\\([!-/:-@[-`{-~])/g, "$1"), "unescapeLink");
    __name(markdownLinkTarget, "markdownLinkTarget");
    __name(extractLinksFromValue, "extractLinksFromValue");
    __name(normalizeFrontmatter, "normalizeFrontmatter");
    refuseJavaScript = /* @__PURE__ */ __name(() => {
      throw new ContentError(
        "JavaScript frontmatter (---js / ---javascript) is not supported: Quartz does not execute code from content. Use YAML or TOML frontmatter."
      );
    }, "refuseJavaScript");
    __name(loadYaml, "loadYaml");
    __name(readFrontmatterData, "readFrontmatterData");
    Frontmatter = /* @__PURE__ */ __name((userOpts) => {
      const opts = { ...frontmatterDefaults, ...userOpts };
      return {
        name: "Frontmatter",
        markdownPlugins(ctx) {
          const { allSlugs } = ctx;
          return [
            [remarkFrontmatter, ["yaml", "toml"]],
            () => {
              return (_, file) => {
                const data = readFrontmatterData(Buffer.from(file.value), opts);
                const { aliases } = normalizeFrontmatter(data, file.stem ?? "Untitled");
                const pathSlug = file.data.relativePath ? slugifyFilePath(file.data.relativePath) : void 0;
                if (pathSlug && file.data.slug && file.data.slug !== pathSlug) aliases.push(pathSlug);
                if (aliases.length > 0) {
                  file.data.aliases = aliases;
                  allSlugs.push(...aliases);
                  const unique = [...new Set(allSlugs)];
                  allSlugs.splice(0, allSlugs.length, ...unique);
                }
                const frontmatterLinks = extractLinksFromValue(data);
                if (frontmatterLinks.length > 0) {
                  file.data.frontmatterLinks = [
                    ...file.data.frontmatterLinks ?? [],
                    ...frontmatterLinks
                  ];
                }
                file.data.frontmatter = data;
              };
            }
          ];
        }
      };
    }, "Frontmatter");
  }
});

// quartz/util/permalinks.ts
function slugForFile(file, permalinks) {
  return permalinks?.[file] ?? slugifyFilePath(file);
}
function permalinkTargets(permalinks) {
  return new Map(
    Object.entries(permalinks ?? {}).map(([file, slug]) => [
      slugifyFilePath(file),
      slug
    ])
  );
}
var init_permalinks = __esm({
  "quartz/util/permalinks.ts"() {
    "use strict";
    init_path();
    __name(slugForFile, "slugForFile");
    __name(permalinkTargets, "permalinkTargets");
  }
});

// quartz/plugins/builtins/links.ts
import path5 from "path";
import { visit } from "unist-util-visit";
import isAbsoluteUrl from "is-absolute-url";
function canonicalSlug(dest, curSlug) {
  const url = new URL(dest, "https://base.com/" + stripSlashes(curSlug, true));
  let [canonical] = splitAnchor(url.pathname);
  if (canonical.endsWith("/")) canonical += "index";
  return decodeURIComponent(stripSlashes(canonical, true));
}
function pageExists(allSlugs, full) {
  if (allSlugs.includes(full)) return true;
  if (full === "index" || full.startsWith("tags/")) return true;
  if (full.endsWith("/index")) {
    const folder = full.slice(0, -"index".length);
    return allSlugs.some((s) => s.startsWith(folder));
  }
  return false;
}
function linkTargetMissing(allSlugs, full) {
  if (full === "404" || pageExists(allSlugs, full)) return false;
  if (full.startsWith("static/")) return false;
  const name = full.slice(full.lastIndexOf("/") + 1);
  const ext = /\.([a-z][a-z0-9]{0,9})$/i.exec(name)?.[1]?.toLowerCase();
  if (ext === void 0) return true;
  return VAULT_FILE_TYPES.has(ext);
}
function pageSlugs2(allSlugs, aliases, permalinks = {}, files = []) {
  const permalinkSlugs = Object.values(permalinks);
  if (Object.keys(aliases).length === 0 && permalinkSlugs.length === 0) return allSlugs;
  const c = pageSlugsCache;
  if (c.from === allSlugs && c.length === allSlugs.length && c.aliases === aliases && c.permalinks === permalinks && c.files === files) {
    return c.slugs;
  }
  const paths = new Set(files.map((file) => slugifyFilePath(file)));
  const addresses = new Set(permalinkSlugs.filter((slug) => !paths.has(slug)));
  const slugs = allSlugs.filter((slug) => !Object.hasOwn(aliases, slug) && !addresses.has(slug));
  pageSlugsCache = { from: allSlugs, length: allSlugs.length, aliases, permalinks, files, slugs };
  return slugs;
}
function isGeneratedTarget(slug) {
  return slug === "tags" || slug.startsWith("tags/") || slug !== "index" && slug.endsWith("/index");
}
function markUnpublishedLinks(published, removed, generated, changed) {
  const live = new Set(generated ?? []);
  for (const [, file] of published) {
    if (file.data.slug) live.add(file.data.slug);
    for (const alias of file.data.aliases ?? []) live.add(alias);
  }
  let marked = 0;
  for (const [tree, file] of published) {
    let touched = false;
    visit(tree, "element", (node) => {
      if (node.tagName !== "a" || !node.properties) return;
      const target = node.properties["data-slug"];
      if (typeof target !== "string") return;
      const props = node.properties;
      const classes = Array.isArray(props.className) ? props.className : [];
      let attr;
      let value = "";
      if (!live.has(target) && !live.has(`${target}/index`)) {
        const reason = removed.get(target);
        if (reason !== void 0) [attr, value] = [FILTERED_ATTR, reason];
        else if (generated && isGeneratedTarget(target)) attr = MISSING_ATTR;
      }
      let cleared = false;
      for (const other of [FILTERED_ATTR, MISSING_ATTR]) {
        if (other === attr || props[other] === void 0) continue;
        delete props[other];
        cleared = touched = true;
      }
      if (attr !== void 0) {
        if (props[attr] !== value || !classes.includes("broken")) touched = true;
        if (!classes.includes("broken")) classes.push("broken");
        props.className = classes;
        props[attr] = value;
        marked++;
      } else if (cleared) {
        props.className = classes.filter((c) => c !== "broken");
      }
    });
    if (touched && changed && file.data.slug) changed.add(file.data.slug);
  }
  return marked;
}
var linksDefaults, legacyCrawlLinksDefaults, isExternalUrl, decodedHref, EXTERNAL_ICON_PATH, VAULT_FILE_TYPES, pageSlugsCache, aliasTarget, FILTERED_ATTR, MISSING_ATTR, Links;
var init_links = __esm({
  "quartz/plugins/builtins/links.ts"() {
    "use strict";
    init_path();
    init_permalinks();
    linksDefaults = {
      markdownLinkResolution: "shortest",
      prettyLinks: true,
      openLinksInNewTab: false,
      lazyLoad: false,
      externalLinkIcon: true,
      disableBrokenWikilinks: true
    };
    legacyCrawlLinksDefaults = {
      markdownLinkResolution: "absolute"
    };
    isExternalUrl = /* @__PURE__ */ __name((url) => isAbsoluteUrl(url, { httpOnly: false }) || !linkPathDecodes(url), "isExternalUrl");
    decodedHref = /* @__PURE__ */ __name((href) => {
      try {
        return decodeURI(href);
      } catch {
        return href;
      }
    }, "decodedHref");
    EXTERNAL_ICON_PATH = "M320 0H288V64h32 82.7L201.4 265.4 178.7 288 224 333.3l22.6-22.6L448 109.3V192v32h64V192 32 0H480 320zM32 32H0V64 480v32H32 456h32V480 352 320H424v32 96H64V96h96 32V32H160 32z";
    __name(canonicalSlug, "canonicalSlug");
    __name(pageExists, "pageExists");
    VAULT_FILE_TYPES = new Set(
      "avif bmp gif jpeg jpg png svg webp flac m4a mp3 ogg wav 3gp mkv mov mp4 ogv webm pdf canvas base".split(
        " "
      )
    );
    __name(linkTargetMissing, "linkTargetMissing");
    pageSlugsCache = { from: [], length: -1, aliases: {}, permalinks: {}, files: [], slugs: [] };
    aliasTarget = /* @__PURE__ */ __name((aliases, slug) => Object.hasOwn(aliases, slug) ? aliases[slug] : void 0, "aliasTarget");
    __name(pageSlugs2, "pageSlugs");
    FILTERED_ATTR = "data-filtered";
    MISSING_ATTR = "data-missing";
    __name(isGeneratedTarget, "isGeneratedTarget");
    __name(markUnpublishedLinks, "markUnpublishedLinks");
    Links = /* @__PURE__ */ __name((userOpts) => {
      const opts = { ...linksDefaults, ...userOpts };
      const instance = {
        name: "Links",
        marksBrokenLinks: opts.disableBrokenWikilinks,
        htmlPlugins(ctx) {
          return [
            () => {
              return (tree, file) => {
                const fileSlug = file.data.slug;
                const curSlug = simplifySlug(fileSlug);
                const outgoing = /* @__PURE__ */ new Set();
                const transformOptions = {
                  strategy: opts.markdownLinkResolution,
                  allSlugs: ctx.allSlugs
                };
                const targets = permalinkTargets(ctx.permalinks);
                const pathSlug = file.data.relativePath ? slugifyFilePath(file.data.relativePath) : fileSlug;
                const rebase = targets.size > 0 || pathSlug !== fileSlug;
                const aliases = ctx.aliases ?? {};
                const pageOptions = {
                  ...transformOptions,
                  allSlugs: pageSlugs2(ctx.allSlugs, aliases, ctx.permalinks, ctx.allFiles)
                };
                const resolveLink = /* @__PURE__ */ __name((raw) => {
                  let rel = transformLink(pathSlug, raw, pageOptions);
                  let target = canonicalSlug(rel, simplifySlug(pathSlug));
                  let page = aliasTarget(aliases, target);
                  if (page === void 0 && linkTargetMissing(pageOptions.allSlugs, target)) {
                    rel = transformLink(pathSlug, raw, transformOptions);
                    target = canonicalSlug(rel, simplifySlug(pathSlug));
                    page = aliasTarget(aliases, target);
                  }
                  if (page === void 0 && !rebase) return rel;
                  const hash = rel.indexOf("#");
                  const anchor = hash === -1 ? "" : rel.slice(hash);
                  return resolveRelative(fileSlug, page ?? targets.get(target) ?? target) + anchor;
                }, "resolveLink");
                visit(tree, "element", (node) => {
                  if (node.tagName === "a" && node.properties && typeof node.properties.href === "string") {
                    let dest = node.properties.href;
                    const classes = node.properties.className ?? [];
                    const isExternal = isExternalUrl(dest);
                    const isFootnote = node.properties.dataFootnoteRef !== void 0 || node.properties.dataFootnoteBackref !== void 0;
                    classes.push(
                      ...isExternal ? ["external", "external-link"] : isFootnote ? ["internal"] : ["internal", "internal-link"]
                    );
                    if (isExternal && opts.externalLinkIcon) {
                      node.children.push({
                        type: "element",
                        tagName: "svg",
                        properties: {
                          "aria-hidden": "true",
                          class: "external-icon",
                          style: "max-width:0.8em;max-height:0.8em",
                          viewBox: "0 0 512 512"
                        },
                        children: [
                          {
                            type: "element",
                            tagName: "path",
                            properties: { d: EXTERNAL_ICON_PATH },
                            children: []
                          }
                        ]
                      });
                    }
                    const firstChild = node.children[0];
                    if (node.children.length === 1 && firstChild?.type === "text" && firstChild.value !== dest && firstChild.value !== decodedHref(dest)) {
                      classes.push("alias");
                    }
                    node.properties.className = classes;
                    if (isExternal && opts.openLinksInNewTab) {
                      node.properties.target = "_blank";
                    }
                    const isInternal = !(isExternal || dest.startsWith("#"));
                    if (isInternal) {
                      dest = node.properties.href = resolveLink(dest);
                      const full = canonicalSlug(dest, curSlug);
                      outgoing.add(simplifySlug(full));
                      node.properties["data-slug"] = full;
                      if (opts.disableBrokenWikilinks && linkTargetMissing(ctx.allSlugs, full)) {
                        classes.push("broken");
                        node.properties.className = classes;
                      }
                    }
                    if (opts.prettyLinks && isInternal && node.children.length === 1) {
                      const textChild = node.children[0];
                      if (textChild?.type === "text" && !textChild.value.startsWith("#") && !classes.includes("alias")) {
                        textChild.value = path5.posix.basename(textChild.value);
                      }
                    }
                  }
                  if (["img", "video", "audio", "iframe"].includes(node.tagName) && node.properties && typeof node.properties.src === "string") {
                    if (opts.lazyLoad) node.properties.loading = "lazy";
                    const src = node.properties.src;
                    if (!isExternalUrl(src)) {
                      node.properties.src = resolveLink(src);
                      const target = node.tagName === "img" && !node.properties.alt && !src.startsWith("#") ? canonicalSlug(node.properties.src, curSlug) : void 0;
                      if (target && !target.startsWith("static/") && !ctx.allSlugs.includes(target)) {
                        node.properties.alt = decodeURI(splitAnchor(src)[0]);
                      }
                    }
                  }
                  const resourceAttr = node.tagName === "object" ? "data" : node.tagName === "source" ? "src" : void 0;
                  if (resourceAttr && node.properties) {
                    const value = node.properties[resourceAttr];
                    if (typeof value === "string" && value.length > 0 && !value.startsWith("#") && !isExternalUrl(value)) {
                      node.properties[resourceAttr] = resolveLink(value);
                    }
                  }
                });
                for (const fmLink of file.data.frontmatterLinks ?? []) {
                  if (isExternalUrl(fmLink)) continue;
                  const [targetRaw] = splitAnchor(fmLink);
                  if (!targetRaw) continue;
                  const dest = resolveLink(targetRaw);
                  outgoing.add(simplifySlug(canonicalSlug(dest, curSlug)));
                }
                file.data.links = [...outgoing];
              };
            }
          ];
        }
      };
      return instance;
    }, "Links");
  }
});

// quartz/plugins/builtins/fontMetrics.ts
var CATEGORIES;
var init_fontMetrics = __esm({
  "quartz/plugins/builtins/fontMetrics.ts"() {
    "use strict";
    CATEGORIES = ["sans-serif", "serif", "monospace", "display", "handwriting"];
  }
});

// quartz/plugins/builtins/fontMetrics.generated.ts
var FONT_METRICS;
var init_fontMetrics_generated = __esm({
  "quartz/plugins/builtins/fontMetrics.generated.ts"() {
    "use strict";
    FONT_METRICS = {
      ABeeZee: [0, 1e3, 920, -262, 0, 481],
      "ADLaM Display": [3, 2048, 2140, -532, 0, 991],
      "AR One Sans": [0, 1e3, 1060, -300, 0, 476, 501],
      Abel: [0, 2048, 2006, -604, 0, 783],
      "Abhaya Libre": [1, 1024, 860, -348, 0, 417, 424],
      Aboreto: [3, 1e3, 930, -230, 0, 585],
      "Abril Fatface": [3, 1e3, 1058, -291, 0, 461],
      "Abyssinica SIL": [1, 2048, 2034, -682, 0, 973],
      Aclonica: [0, 2048, 1687, -533, 101, 1132],
      Acme: [0, 1e3, 959, -307, 0, 392],
      Actor: [0, 1e3, 941, -262, 0, 426],
      Adamina: [1, 1e3, 1072, -290, 0, 477],
      "Advent Pro": [0, 1e3, 964, -232, 0, 366, 380],
      Afacad: [0, 1440, 1440, -480, 0, 574, 569],
      "Afacad Flux": [0, 1440, 1440, -480, 0, 574, 569],
      Agbalumo: [3, 1e3, 1200, -280, 0, 457],
      Agdasima: [0, 2048, 2015, -410, 0, 649, 702],
      "Agrave Pro": [4, 1e3, 1050, -390, 0, 423, 436],
      "Agu Display": [3, 1e3, 1190, -310, 0, 487],
      "Aguafina Script": [4, 1e3, 966, -581, 0, 293],
      Akatab: [0, 2048, 2093, -713, 0, 914, 942],
      "Akaya Kanadaka": [3, 1e3, 920, -276, 0, 408],
      "Akaya Telivigala": [3, 1e3, 920, -276, 0, 411],
      Akronim: [3, 1e3, 785, -314, 43, 333],
      Akshar: [0, 1e3, 990, -390, 0, 382, 454],
      Akt: [0, 1e3, 950, -250, 0, 457, 457],
      Aladin: [3, 1e3, 905, -321, 0, 334],
      "Alan Sans": [0, 1e3, 990, -310, 0, 463, 478],
      Alata: [0, 1e3, 1100, -280, 0, 458],
      Alatsi: [0, 2e3, 2e3, -560, 0, 864],
      "Albert Sans": [0, 1e3, 950, -250, 0, 463, 469],
      Aldrich: [0, 2048, 1475, -430, 98, 1060],
      Alef: [0, 2048, 2067, -722, 0, 941, 1020],
      Alegreya: [1, 1e3, 1016, -345, 0, 410, 416],
      "Alegreya SC": [1, 1e3, 1016, -345, 0, 467, 469],
      "Alegreya Sans": [0, 1e3, 900, -300, 0, 387, 397],
      "Alegreya Sans SC": [0, 1e3, 900, -300, 0, 429, 438],
      Aleo: [1, 1e3, 905, -295, 0, 459, 475],
      "Alex Brush": [4, 1e3, 825, -425, 0, 341],
      Alexandria: [0, 1e3, 968, -251, 0, 501, 519],
      "Alfa Slab One": [3, 1e3, 1036, -333, 0, 538],
      Alice: [1, 1e3, 909, -234, 0, 451],
      "Alien Block": [3, 1e3, 1010, -290, 0, 681],
      Alike: [1, 1e3, 984, -270, 0, 451],
      "Alike Angular": [1, 1e3, 984, -270, 0, 451],
      Alkalami: [1, 1e3, 1035, -857, 0, 442],
      Alkatra: [3, 1e3, 1095, -589, 0, 419, 437],
      Allan: [3, 2048, 1928, -412, 0, 638, 688],
      Allerta: [0, 1024, 1057, -252, 0, 519],
      "Allerta Stencil": [0, 1024, 1057, -252, 0, 519],
      Allison: [4, 1e3, 890, -380, 0, 246],
      Allkin: [3, 2e3, 1200, 0, 0, 879],
      Allura: [4, 1e3, 800, -450, 0, 338],
      Almarai: [0, 1e3, 905, -211, 0, 424, 461],
      Almendra: [1, 1e3, 951, -345, 0, 406, 439],
      "Almendra Display": [3, 1e3, 951, -345, 0, 408],
      "Almendra SC": [1, 1e3, 939, -251, 0, 441],
      "Alumni Sans": [0, 1e3, 900, -300, 0, 300, 314],
      "Alumni Sans Collegiate One": [0, 1e3, 900, -300, 0, 305],
      "Alumni Sans Inline One": [3, 1e3, 900, -300, 0, 324],
      "Alumni Sans Pinstripe": [0, 1e3, 900, -300, 0, 289],
      "Alumni Sans SC": [0, 1e3, 900, -300, 0, 300, 314],
      Alyamama: [1, 1e3, 900, -530, 0, 415, 431],
      Amarante: [3, 2048, 2020, -540, 0, 908],
      Amaranth: [0, 1e3, 976, -236, 0, 431, 443],
      Amarna: [0, 1e3, 1025, -350, 0, 448, 452],
      "Amatic SC": [4, 1e3, 1016, -245, 0, 287, 293],
      Amethysta: [1, 2048, 2022, -563, 0, 1004],
      Amiko: [0, 1e3, 928, -406, 0, 500, 500],
      Amiri: [1, 1e3, 1124, -634, 0, 406, 440],
      "Amiri Quran": [1, 1e3, 1815, -634, 0, 406],
      Amita: [4, 1e3, 1292, -650, 0, 450, 459],
      Anaheim: [0, 2048, 1968, -672, 0, 842, 931],
      "Ancizar Sans": [0, 1e3, 900, -300, 0, 395, 406],
      "Ancizar Serif": [1, 1e3, 900, -300, 0, 420, 428],
      "Andada Pro": [1, 1e3, 942, -235, 0, 461, 477],
      Andika: [0, 2048, 2500, -800, 0, 958, 1006],
      "Anek Bangla": [0, 2e3, 2500, -1232, 0, 829, 873],
      "Anek Devanagari": [0, 2e3, 2026, -1385, 0, 839, 886],
      "Anek Gujarati": [0, 2e3, 1975, -1064, 0, 836, 882],
      "Anek Gurmukhi": [0, 2e3, 1500, -900, 0, 859, 905],
      "Anek Kannada": [0, 2e3, 2030, -1310, 0, 848, 895],
      "Anek Latin": [0, 2e3, 1800, -400, 0, 838, 885],
      "Anek Malayalam": [0, 2e3, 2035, -830, 0, 847, 897],
      "Anek Odia": [0, 2e3, 1960, -1400, 0, 838, 885],
      "Anek Tamil": [0, 2e3, 1963, -853, 0, 859, 905],
      "Anek Telugu": [0, 2e3, 1800, -1200, 0, 845, 895],
      Angkor: [3, 2048, 2500, -1200, 0, 1180],
      "Annapurna SIL": [1, 2048, 1939, -984, 0, 842, 903],
      "Annie Use Your Telescope": [4, 1024, 1049, -419, 0, 353],
      "Anonymous Pro": [2, 2048, 1675, -373, 0, 1118, 1118],
      Anta: [0, 2048, 1966, -534, 0, 970],
      Antic: [0, 1e3, 940, -251, 0, 430],
      "Antic Didone": [1, 1e3, 940, -250, 0, 473],
      "Antic Slab": [1, 1e3, 940, -250, 0, 473],
      Anton: [0, 2048, 2409, -674, 0, 828],
      "Anton SC": [0, 2048, 2409, -674, 0, 828],
      Antonio: [0, 2048, 2365, -285, 0, 765, 791],
      Anuphan: [0, 1e3, 1025, -275, 0, 451, 473],
      Anybody: [3, 2e3, 1590, -480, 0, 983, 1098],
      "Aoboshi One": [1, 1e3, 1160, -288, 0, 482],
      "-apple-system": [0, 2048, 1980, -432, 0, 853],
      Arapey: [1, 1e3, 868, -228, 0, 400],
      Arbutus: [1, 2048, 2010, -550, 0, 1302],
      "Arbutus Slab": [1, 2048, 2010, -550, 0, 1022],
      "Architects Daughter": [4, 1024, 1010, -413, 0, 484],
      Archivo: [0, 1e3, 878, -210, 0, 440, 472],
      "Archivo Black": [0, 1e3, 878, -210, 0, 553],
      "Archivo Narrow": [0, 1e3, 1035, -312, 0, 368, 394],
      "Are You Serious": [4, 1e3, 880, -320, 0, 320],
      "Aref Ruqaa": [1, 1e3, 1221, -244, 98, 434, 465],
      "Aref Ruqaa Ink": [1, 1e3, 1221, -244, 98, 434, 465],
      Arial: [0, 2048, 1854, -434, 67, 913, 983],
      Arima: [3, 1e3, 1073, -560, 0, 450, 459],
      Arimo: [0, 2048, 1854, -434, 67, 913, 983],
      Arizonia: [4, 1e3, 900, -350, 0, 364],
      Armata: [0, 2048, 2e3, -560, 0, 1079],
      Arsenal: [0, 1e3, 1e3, -254, 0, 399, 425],
      "Arsenal SC": [0, 1e3, 1e3, -254, 0, 399, 425],
      Artifika: [1, 2048, 1984, -508, 0, 1075],
      Arvo: [1, 2048, 1968, -506, 55, 1e3, 1062],
      Arya: [0, 1e3, 1265, -544, 0, 421, 426],
      Asap: [0, 1e3, 934, -212, 0, 442, 442],
      "Asap Condensed": [0, 1e3, 934, -212, 0, 362, 362],
      "Asap Sharp": [0, 1e3, 934, -212, 0, 442, 442],
      Asar: [1, 1e3, 1196, -557, 0, 426],
      Asimovian: [0, 1e3, 1e3, -300, 0, 462],
      Asset: [3, 2048, 1971, -589, 0, 2298],
      Assistant: [0, 1e3, 1021, -287, 0, 414, 439],
      "Asta Sans": [0, 1e3, 952, -241, 0, 455, 471],
      Astloch: [3, 2048, 1948, -526, 53, 704, 730],
      Asul: [1, 1e3, 949, -264, 0, 446, 485],
      Athiti: [0, 1e3, 1150, -450, 0, 423, 473],
      "Atkinson Hyperlegible": [0, 1e3, 950, -290, 0, 443, 481],
      "Atkinson Hyperlegible Mono": [0, 1e3, 984, -316, 0, 632, 632],
      "Atkinson Hyperlegible Next": [0, 1e3, 984, -316, 0, 444, 478],
      Atma: [3, 1e3, 1101, -518, 0, 375, 478],
      "Atomic Age": [3, 2048, 2091, -656, 0, 1083],
      Aubrey: [3, 1e3, 830, -212, 0, 339],
      Audiowide: [3, 2048, 2027, -584, 0, 1157],
      "Autour One": [3, 2048, 2010, -550, 0, 1251],
      Average: [1, 1e3, 953, -263, 0, 424],
      "Average Sans": [0, 1e3, 1027, -269, 0, 412],
      "Averia Gruesa Libre": [3, 2048, 1952, -492, 0, 913],
      "Averia Libre": [3, 2048, 1952, -492, 0, 920, 952],
      "Averia Sans Libre": [3, 2048, 2035, -499, 0, 902, 935],
      "Averia Serif Libre": [3, 2048, 1828, -465, 184, 944, 975],
      "Azeret Mono": [2, 1e3, 937, -230, 0, 650, 650],
      B612: [0, 2e3, 1930, -500, 0, 977, 977],
      "B612 Mono": [2, 2e3, 1930, -500, 0, 1300, 1300],
      "BBH Bartle": [0, 1e3, 950, -250, 0, 1130],
      "BBH Bogle": [0, 1e3, 950, -250, 0, 385],
      "BBH Hegarty": [0, 1e3, 950, -250, 0, 549],
      "BIZ UDGothic": [0, 2048, 1802, -246, 0, 1024, 1024],
      "BIZ UDMincho": [1, 2048, 1802, -246, 0, 1024, 1024],
      "BIZ UDPGothic": [0, 2048, 1802, -246, 0, 1152, 1178],
      "BIZ UDPMincho": [1, 2048, 1802, -246, 0, 1096, 1223],
      BJCree: [1, 2048, 2080, -400, 0, 1026, 1180],
      Babylonica: [4, 1e3, 875, -450, 0, 281],
      "Bacasime Antique": [1, 2048, 1536, -512, 0, 819],
      "Bad Script": [4, 1e3, 1324, -648, 0, 363],
      "Badeen Display": [3, 1e3, 1150, -250, 0, 507],
      "Bagel Fat One": [3, 1e3, 1160, -288, 0, 463],
      Bahiana: [3, 1e3, 900, -250, 0, 283],
      Bahianita: [3, 1e3, 962, -238, 0, 244],
      "Bai Jamjuree": [0, 1e3, 1e3, -250, 0, 461, 488],
      "Bakbak One": [3, 1e3, 1050, -350, 0, 470],
      Ballet: [4, 1e3, 1130, -770, 0, 323],
      "Baloo 2": [3, 1e3, 1078, -524, 0, 427, 450],
      "Baloo Bhai 2": [3, 1e3, 1078, -544, 0, 427, 451],
      "Baloo Bhaijaan 2": [3, 1e3, 1080, -632, 0, 427, 450],
      "Baloo Bhaina 2": [3, 1e3, 1185, -827, 0, 427, 449],
      "Baloo Chettan 2": [3, 1e3, 1078, -392, 0, 427, 450],
      "Baloo Da 2": [3, 1e3, 1095, -589, 0, 427, 450],
      "Baloo Paaji 2": [3, 1e3, 1157, -614, 0, 427, 450],
      "Baloo Tamma 2": [3, 1e3, 1078, -673, 0, 443, 452],
      "Baloo Tammudu 2": [3, 1e3, 1177, -1119, 0, 427, 447],
      "Baloo Thambi 2": [3, 1e3, 1078, -486, 0, 427, 450],
      "Balsamiq Sans": [3, 1e3, 900, -300, 0, 453, 460],
      Balthazar: [1, 1e3, 796, -222, 0, 384],
      Bangers: [3, 1e3, 883, -181, 0, 367],
      Barlow: [0, 1e3, 1e3, -200, 0, 431, 444],
      "Barlow Condensed": [0, 1e3, 1e3, -200, 0, 341, 365],
      "Barlow Semi Condensed": [0, 1e3, 1e3, -200, 0, 386, 405],
      Barriecito: [3, 1e3, 962, -238, 0, 424],
      Barrio: [3, 1e3, 880, -247, 0, 500],
      Basic: [0, 2048, 2066, -511, 0, 885],
      Baskervville: [1, 1e3, 998, -295, 0, 444, 460],
      "Baskervville SC": [1, 1e3, 998, -295, 0, 444, 460],
      Battambang: [3, 2048, 2500, -1200, 0, 1001, 1014],
      Baumans: [3, 1e3, 942, -240, 0, 429],
      Bayon: [0, 2048, 2500, -1200, 0, 813],
      "Be Vietnam Pro": [0, 1e3, 1e3, -265, 0, 492, 511],
      "Beau Rivage": [4, 1e3, 940, -400, 0, 288],
      "Bebas Neue": [0, 1e3, 900, -300, 0, 342],
      Beiruti: [0, 1e3, 900, -300, 0, 343, 358],
      Belanosima: [0, 2048, 1835, -416, 0, 851, 983],
      Belgrano: [1, 1e3, 990, -278, 0, 502],
      Bellefair: [1, 1e3, 869, -277, 0, 377],
      Belleza: [0, 1e3, 928, -224, 0, 401],
      Bellota: [3, 1e3, 968, -290, 0, 459, 469],
      "Bellota Text": [3, 1e3, 968, -290, 0, 438, 448],
      BenchNine: [0, 2048, 2020, -720, 0, 582, 595],
      Benne: [1, 1e3, 630, -370, 0, 389],
      Bentham: [1, 1024, 879, -260, 92, 427],
      "Berkshire Swash": [4, 2048, 2007, -537, 0, 870],
      Besley: [1, 2e3, 2500, -850, 0, 1007, 1096],
      "Betania Patmos": [4, 1e3, 1038, -262, 0, 475],
      "Betania Patmos GDL": [4, 1e3, 1038, -262, 0, 475],
      "Betania Patmos In": [4, 1e3, 1038, -262, 0, 475],
      "Betania Patmos In GDL": [4, 1e3, 1038, -262, 0, 475],
      "Beth Ellen": [4, 2e3, 3250, -1190, 0, 1105],
      Bevan: [1, 2048, 2366, -925, 0, 1151],
      "BhuTuka Expanded One": [1, 1e3, 826, -182, 0, 690],
      "Big Shoulders": [3, 2e3, 1971, -429, 0, 673, 785],
      "Big Shoulders Inline": [3, 4e3, 3942, -858, 0, 1352, 1577],
      "Big Shoulders Stencil": [3, 2e3, 1971, -429, 0, 675, 787],
      "Bigelow Rules": [3, 2048, 1857, -516, 0, 512],
      "Bigshot One": [3, 1e3, 869, -179, 0, 443],
      Bilbo: [4, 1e3, 850, -400, 0, 280],
      "Bilbo Swash Caps": [4, 1e3, 850, -400, 0, 289],
      BioRhyme: [1, 1e3, 1127, -422, 0, 537, 540],
      "BioRhyme Expanded": [1, 1e3, 1127, -422, 0, 897, 897],
      Birthstone: [4, 1e3, 950, -410, 0, 282],
      "Birthstone Bounce": [4, 1e3, 950, -410, 0, 329],
      Biryani: [0, 1e3, 1109, -656, 0, 487, 506],
      Bitcount: [3, 1e3, 840, -360, 0, 600, 600],
      "Bitcount Grid Double": [3, 1e3, 840, -360, 0, 600, 600],
      "Bitcount Grid Double Ink": [3, 1e3, 840, -360, 0, 600, 600],
      "Bitcount Grid Single": [3, 1e3, 840, -360, 0, 600, 600],
      "Bitcount Grid Single Ink": [3, 1e3, 840, -360, 0, 600, 600],
      "Bitcount Ink": [3, 1e3, 840, -360, 0, 600, 600],
      "Bitcount Prop Double": [3, 1e3, 840, -360, 0, 522, 522],
      "Bitcount Prop Double Ink": [3, 1e3, 840, -360, 0, 522, 522],
      "Bitcount Prop Single": [3, 1e3, 840, -360, 0, 501, 501],
      "Bitcount Prop Single Ink": [3, 1e3, 840, -360, 0, 501, 501],
      "Bitcount Single": [3, 1e3, 840, -360, 0, 600, 600],
      "Bitcount Single Ink": [3, 1e3, 840, -360, 0, 600, 600],
      Bitter: [1, 1e3, 935, -265, 0, 465, 474],
      "Black And White Picture": [3, 1e3, 800, -200, 250, 373],
      "Black Han Sans": [0, 1e3, 790, -210, 250, 558],
      "Black Ops One": [3, 2048, 1871, -689, 0, 1125],
      Blaka: [3, 1e3, 932, -235, 0, 356],
      "Blaka Hollow": [3, 1e3, 932, -235, 0, 356],
      "Blaka Ink": [3, 1e3, 932, -235, 0, 356],
      BlinkMacSystemFont: [0, 2048, 1980, -432, 0, 853],
      Blinker: [0, 1e3, 960, -240, 0, 412, 412],
      "Bodoni Moda": [1, 2e3, 2250, -800, 0, 928, 980],
      "Bodoni Moda SC": [1, 2e3, 2250, -800, 0, 928, 980],
      Bokor: [3, 2048, 2500, -1200, 0, 741],
      Boldonse: [3, 1e3, 1520, -400, 0, 603],
      "Bona Nova": [1, 1e3, 932, -268, 0, 442, 466],
      "Bona Nova SC": [1, 1e3, 932, -268, 0, 442, 466],
      Bonbon: [4, 1e3, 845, -330, 0, 500],
      "Bonheur Royale": [4, 1e3, 780, -380, 0, 285],
      Boogaloo: [3, 1e3, 943, -246, 0, 348],
      Borel: [4, 1e3, 986, -1014, 0, 534],
      "Bowlby One": [3, 2048, 2276, -932, 0, 1268],
      "Bowlby One SC": [3, 2048, 2248, -876, 0, 1214],
      "Bpmf Huninn": [0, 1e3, 940, -180, 0, 473],
      "Bpmf Iansui": [4, 1e3, 940, -180, 0, 481],
      "Bpmf Zihi Kai Std": [0, 1e3, 940, -180, 0, 488],
      "Braah One": [0, 1e3, 1018, -382, 0, 482],
      Brawler: [1, 1e3, 971, -248, 0, 472, 532],
      "Bree Serif": [1, 1e3, 1077, -281, 0, 450],
      "Bricolage Grotesque": [0, 1e3, 930, -270, 0, 470, 489],
      "Bruno Ace": [3, 1e3, 953, -253, 0, 629],
      "Bruno Ace SC": [3, 1e3, 953, -253, 0, 634],
      "Brush Script": [4, 2048, 1820, -692, 0, 683],
      "Brygada 1918": [1, 1e3, 920, -250, 0, 467, 482],
      "Bubblegum Sans": [3, 1e3, 852, -311, 0, 370],
      "Bubbler One": [0, 1e3, 900, -263, 0, 372],
      Buda: [3, 2048, 1836, -724, 0, 793],
      Buenard: [1, 1e3, 1031, -270, 0, 415, 421],
      Bungee: [3, 1e3, 1020, -300, 0, 618],
      "Bungee Hairline": [3, 1e3, 1020, -300, 0, 618],
      "Bungee Inline": [3, 1e3, 1020, -300, 0, 618],
      "Bungee Outline": [3, 1e3, 1020, -300, 0, 618],
      "Bungee Shade": [3, 1e3, 1020, -300, 0, 718],
      "Bungee Spice": [3, 1e3, 1020, -300, 0, 618],
      "Bungee Tint": [3, 1e3, 1020, -300, 0, 618],
      Butcherman: [3, 2048, 2600, -1363, 0, 1044],
      "Butterfly Kids": [4, 1024, 917, -304, 0, 305],
      Bytesized: [0, 16, 12, -8, 0, 8],
      "Caacupe One": [3, 1e3, 960, -340, 0, 309],
      Cabin: [0, 2e3, 1930, -500, 0, 844, 863],
      "Cabin Condensed": [0, 1e3, 965, -250, 0, 369, 373],
      "Cabin Sketch": [3, 1e3, 873, -298, 0, 440, 440],
      "Cactus Classical Serif": [1, 1e3, 995, -229, 0, 449],
      "Caesar Dressing": [3, 1024, 1017, -226, 0, 455],
      Cagliostro: [0, 1e3, 998, -355, 0, 435],
      Cairo: [0, 1e3, 1303, -571, 0, 422, 434],
      "Cairo Play": [0, 1e3, 1303, -571, 0, 422, 434],
      "Cal Sans": [0, 1e3, 1e3, -300, 0, 442],
      Caladea: [1, 1e3, 900, -250, 0, 411, 451],
      Calistoga: [3, 1e3, 1e3, -300, 0, 455],
      Calligraffitti: [4, 1024, 986, -607, 14, 392],
      Cambay: [0, 800, 800, -503, 0, 352, 367],
      Cambo: [1, 1e3, 879, -243, 0, 451],
      Candal: [0, 2048, 2226, -432, 0, 1190],
      Cantarell: [0, 2048, 2240, -660, 0, 957, 1084],
      "Cantata One": [1, 2048, 2040, -560, 0, 1075],
      "Cantora One": [0, 1e3, 1e3, -250, 0, 416],
      Caprasimo: [3, 2048, 1880, -469, 0, 1053],
      Capriola: [0, 2048, 1992, -568, 0, 1043],
      Caramel: [4, 1e3, 900, -300, 0, 261],
      Carattere: [4, 1e3, 800, -350, 0, 302],
      Cardo: [1, 2048, 2028, -745, 0, 875, 951],
      Carlito: [0, 2048, 1950, -550, 0, 840, 859],
      Carme: [0, 2048, 1946, -513, 0, 946],
      "Carrois Gothic": [0, 1e3, 922, -270, 0, 439],
      "Carrois Gothic SC": [0, 1e3, 922, -270, 0, 482],
      "Carter One": [3, 2048, 2264, -890, 0, 1005],
      "Cascadia Code": [0, 2048, 1900, -480, 0, 1200, 1200],
      "Cascadia Mono": [0, 2048, 1900, -480, 0, 1200, 1200],
      Castoro: [1, 1e3, 755, -245, 330, 450, 473],
      "Castoro Titling": [3, 1e3, 755, -245, 330, 608],
      Catamaran: [0, 1e3, 1100, -540, 0, 411, 438],
      Caudex: [1, 2048, 2034, -606, 0, 934, 934],
      Cause: [4, 1e3, 950, -250, 0, 441, 460],
      Caveat: [4, 1e3, 960, -300, 0, 343, 349],
      "Caveat Brush": [4, 1e3, 960, -300, 0, 354],
      "Cedarville Cursive": [4, 1024, 1279, -663, 0, 464],
      "Ceviche One": [3, 1e3, 806, -237, 0, 358],
      "Chakra Petch": [0, 1e3, 992, -308, 0, 457, 482],
      Changa: [0, 1e3, 1227, -613, 0, 444, 457],
      "Changa One": [3, 1e3, 882, -180, 0, 453],
      Chango: [3, 1e3, 995, -216, 0, 686],
      "Charis SIL": [1, 2048, 2450, -900, 0, 923, 993],
      Charm: [4, 1e3, 1115, -434, 0, 385, 398],
      Charmonman: [4, 1e3, 1200, -700, 0, 407, 426],
      Chathura: [0, 1e3, 1020, -602, 0, 220, 220],
      "Chau Philomene One": [0, 1e3, 1033, -334, 0, 397],
      "Chela One": [3, 1e3, 942, -235, 0, 375],
      "Chelsea Market": [3, 1024, 1029, -274, 0, 554],
      Chenla: [3, 2048, 2500, -1200, 67, 1359],
      Cherish: [4, 1e3, 850, -320, 0, 256],
      "Cherry Bomb One": [3, 1e3, 1160, -288, 0, 480],
      "Cherry Cream Soda": [3, 1024, 1006, -247, 29, 568],
      "Cherry Swash": [3, 1e3, 1025, -301, 0, 470, 498],
      Chewy: [3, 1024, 1003, -310, 25, 406],
      Chicle: [3, 1e3, 915, -294, 0, 336],
      Chilanka: [4, 2048, 1500, -750, 0, 948],
      "Chiron GoRound TC": [0, 1e3, 970, -210, 0, 458, 480],
      "Chiron Hei HK": [0, 1e3, 970, -210, 0, 463, 492],
      "Chiron Sung HK": [1, 1e3, 970, -210, 0, 468, 494],
      Chivo: [0, 1e3, 940, -250, 0, 478, 486],
      "Chivo Mono": [2, 1e3, 940, -250, 0, 600, 600],
      "Chocolate Classical Sans": [0, 1e3, 1160, -288, 0, 467],
      Chokokutai: [3, 1e3, 1160, -288, 0, 530],
      Chonburi: [3, 1e3, 950, -250, 0, 568],
      Cinzel: [1, 1e3, 976, -372, 0, 556, 567],
      "Cinzel Decorative": [3, 1e3, 976, -372, 0, 589, 626],
      "Clarity City": [0, 1e3, 994, -306, 0, 479, 501],
      "Clicker Script": [4, 2048, 1898, -807, 0, 643],
      "Climate Crisis": [3, 1e3, 1070, -260, 0, 705],
      Coda: [3, 2048, 2124, -784, 0, 907],
      Codystar: [3, 1024, 953, -255, 0, 613],
      Coiny: [3, 1e3, 750, 250, 600, 519],
      Combo: [3, 1e3, 907, -269, 0, 401],
      Comfortaa: [3, 1e3, 881, -234, 0, 524, 528],
      Comforter: [4, 1e3, 930, -480, 0, 296],
      "Comforter Brush": [4, 1e3, 930, -480, 0, 295],
      "Comic Neue": [4, 1e3, 900, -250, 0, 433, 439],
      "Comic Relief": [3, 2048, 2160, -697, 0, 970, 1029],
      "Coming Soon": [4, 1024, 1053, -498, 21, 472],
      Comme: [0, 2048, 1957, -501, 0, 967, 1023],
      Commissioner: [0, 2e3, 2034, -412, 0, 901, 917],
      "Concert One": [3, 2048, 2005, -410, 0, 927],
      Condiment: [4, 1e3, 882, -641, 0, 347],
      Content: [3, 2048, 2500, -1200, 67, 1359, 1359],
      "Contrail One": [3, 2048, 1939, -625, 0, 836],
      Convergence: [0, 1e3, 943, -230, 0, 488],
      Cookie: [4, 1e3, 789, -320, 0, 296],
      Copse: [1, 2048, 1991, -483, 57, 936],
      "Coral Pixels": [3, 1e3, 1039, -346, 0, 475],
      Corben: [3, 2048, 2826, -969, 0, 949, 1336],
      Corinthia: [4, 1e3, 760, -440, 0, 255, 327],
      Cormorant: [1, 1e3, 924, -287, 0, 393, 398],
      "Cormorant Garamond": [1, 1e3, 924, -287, 0, 394, 398],
      "Cormorant Infant": [1, 1e3, 924, -287, 0, 400, 404],
      "Cormorant SC": [1, 1e3, 924, -287, 0, 461, 465],
      "Cormorant Unicase": [1, 1e3, 924, -287, 0, 452, 457],
      "Cormorant Upright": [1, 1e3, 924, -287, 0, 379, 388],
      "Cossette Texte": [0, 1e3, 1e3, -210, 0, 441, 467],
      "Cossette Titre": [0, 1e3, 1e3, -210, 0, 330, 357],
      Courgette: [4, 2048, 2e3, -560, 0, 920],
      "Courier New": [2, 2048, 1705, -615, 0, 1229, 1229],
      "Courier Prime": [2, 2048, 1600, -700, 0, 1228, 1228],
      Cousine: [2, 2048, 1705, -615, 0, 1229, 1229],
      Coustard: [1, 2048, 2095, -781, 0, 1014],
      "Covered By Your Grace": [4, 1024, 995, -384, 0, 380],
      "Crafty Girls": [4, 1024, 1001, -461, 21, 524],
      Creepster: [3, 1024, 974, -223, 0, 410],
      "Crete Round": [1, 1e3, 990, -286, 0, 448],
      "Crimson Pro": [1, 1024, 918, -220, 0, 410, 437],
      "Crimson Text": [1, 1024, 972, -359, 0, 405, 443],
      "Croissant One": [3, 1e3, 1071, -344, 0, 546],
      Crushed: [3, 2048, 1820, -483, 51, 757],
      Cuprum: [0, 1e3, 895, -260, 0, 384, 405],
      "Cute Font": [3, 1e3, 710, -290, 250, 356],
      Cutive: [1, 2048, 1580, -666, 0, 1173],
      "Cutive Mono": [2, 2048, 1697, -558, 0, 1240],
      "DM Mono": [2, 1e3, 992, -310, 0, 600],
      "DM Sans": [0, 1e3, 992, -310, 0, 466, 493],
      "DM Serif Display": [1, 1e3, 1036, -335, 0, 446],
      "DM Serif Text": [1, 1e3, 1036, -335, 0, 444],
      "Dai Banna SIL": [1, 2048, 1685, -638, 0, 809, 864],
      Damion: [4, 2048, 2068, -746, 0, 758],
      "Dancing Script": [4, 1e3, 920, -280, 0, 363, 373],
      Danfo: [1, 1e3, 1050, -250, 0, 535],
      Dangrek: [3, 2048, 2500, -1200, 0, 882],
      "Darker Grotesque": [0, 1e3, 1060, -296, 0, 361, 385],
      "Darumadrop One": [3, 1e3, 1160, -288, 0, 439],
      Datatype: [2, 1e3, 1e3, -300, 0, 462, 462],
      "David Libre": [1, 2048, 1599, -449, 0, 848, 896],
      "Dawning of a New Day": [4, 1024, 1151, -500, 0, 381],
      "Days One": [0, 2048, 2040, -567, 0, 1128],
      Dekko: [4, 1e3, 910, -519, 0, 380],
      "Dela Gothic One": [3, 1e3, 1160, -288, 0, 586],
      "Delicious Handrawn": [4, 1e3, 1e3, -200, 0, 333],
      Delius: [4, 1e3, 986, -270, 0, 450],
      "Delius Swash Caps": [4, 1e3, 986, -270, 0, 454],
      "Delius Unicase": [4, 1e3, 1016, -236, 0, 634, 637],
      "Della Respira": [1, 2048, 2196, -607, 0, 900],
      "Denk One": [0, 2048, 2118, -442, 0, 899],
      Devonshire: [4, 1e3, 981, -433, 0, 311],
      Dhurjati: [0, 870, 1101, -509, 0, 325],
      "Didact Gothic": [0, 1e3, 1046, -265, 0, 423],
      Diphylleia: [1, 1e3, 1160, -288, 0, 455],
      Diplomata: [3, 1e3, 930, -287, 0, 965],
      "Diplomata SC": [3, 1e3, 930, -287, 0, 1050],
      "Do Hyeon": [0, 1e3, 800, -200, 250, 491],
      Dokdo: [3, 1e3, 696, -304, 250, 486],
      Domine: [1, 1e3, 900, -240, 0, 485, 495],
      "Donegal One": [1, 2048, 2e3, -560, 0, 1023],
      Dongle: [0, 1e3, 850, -598, 0, 293, 301],
      "Doppio One": [0, 2048, 2060, -500, 0, 967],
      Dorsa: [0, 1e3, 857, -200, 0, 165],
      Dosis: [0, 1e3, 1027, -237, 0, 377, 406],
      DotGothic16: [0, 1e3, 1160, -288, 0, 500],
      Doto: [0, 1e3, 950, -250, 0, 600, 600],
      "Dr Sugiyama": [4, 1e3, 1009, -450, 0, 308],
      "Duru Sans": [0, 2048, 2020, -540, 0, 1066],
      DynaPuff: [3, 1e3, 965, -235, 0, 506, 517],
      Dynalight: [3, 2048, 1840, -645, 0, 629],
      "EB Garamond": [1, 1e3, 1007, -298, 0, 385, 424],
      "Eagle Lake": [4, 2048, 2420, -925, 0, 1170],
      "East Sea Dokdo": [4, 1e3, 706, -294, 250, 372],
      Eater: [3, 2048, 2898, -919, 0, 1251],
      Economica: [0, 1e3, 949, -200, 0, 308, 330],
      Eczar: [1, 1e3, 1143, -634, 0, 438, 484],
      "Edu AU VIC WA NT Arrows": [4, 2e3, 2576, -903, 0, 983, 1076],
      "Edu AU VIC WA NT Dots": [4, 2e3, 2576, -903, 0, 984, 1077],
      "Edu AU VIC WA NT Guides": [4, 2e3, 2576, -903, 0, 838, 915],
      "Edu AU VIC WA NT Hand": [4, 2e3, 2576, -903, 0, 838, 916],
      "Edu AU VIC WA NT Pre": [4, 2e3, 2576, -903, 0, 838, 915],
      "Edu NSW ACT Cursive": [4, 2e3, 2642, -926, 0, 922, 988],
      "Edu NSW ACT Foundation": [4, 1e3, 1016, -244, 0, 350, 395],
      "Edu NSW ACT Hand Pre": [4, 2e3, 2642, -926, 0, 961, 1007],
      "Edu QLD Beginner": [4, 1e3, 1016, -244, 0, 382, 435],
      "Edu QLD Hand": [4, 2e3, 2727, -1143, 0, 931, 990],
      "Edu SA Beginner": [4, 1e3, 1016, -244, 0, 363, 402],
      "Edu SA Hand": [4, 2e3, 2576, -903, 0, 909, 999],
      "Edu TAS Beginner": [4, 1e3, 1016, -244, 0, 384, 404],
      "Edu VIC WA NT Beginner": [4, 1e3, 1016, -244, 0, 378, 428],
      "Edu VIC WA NT Hand": [4, 2e3, 2576, -903, 0, 818, 896],
      "Edu VIC WA NT Hand Pre": [4, 2e3, 2576, -903, 0, 879, 996],
      "El Messiri": [0, 1e3, 1019, -544, 0, 427, 444],
      Electrolize: [0, 1e3, 911, -275, 0, 457],
      "Elms Sans": [0, 1e3, 1e3, -300, 0, 497, 524],
      Elsie: [3, 1e3, 878, -274, 0, 443],
      "Elsie Swash Caps": [3, 1e3, 878, -274, 0, 442],
      "Emblema One": [3, 2048, 1898, -546, 0, 1229],
      "Emilys Candy": [3, 1024, 996, -286, 0, 437],
      "Encode Sans": [0, 2e3, 2060, -440, 0, 884, 963],
      "Encode Sans Condensed": [0, 2e3, 2060, -440, 0, 762, 828],
      "Encode Sans Expanded": [0, 2e3, 2060, -440, 0, 1007, 1098],
      "Encode Sans SC": [0, 2e3, 2060, -440, 0, 1001, 1081],
      "Encode Sans Semi Condensed": [0, 2e3, 2060, -440, 0, 824, 895],
      "Encode Sans Semi Expanded": [0, 2e3, 2060, -440, 0, 944, 1032],
      Engagement: [4, 2048, 1843, -684, 0, 529],
      Englebert: [0, 2048, 2064, -598, 0, 780],
      Enriqueta: [1, 1e3, 1077, -261, 0, 449, 451],
      Ephesis: [4, 1e3, 900, -400, 0, 311],
      Epilogue: [0, 2e3, 1580, -470, 0, 990, 1034],
      "Epunda Sans": [0, 1e3, 985, -316, 0, 411, 423],
      "Epunda Slab": [1, 1e3, 985, -316, 0, 414, 443],
      "Erica One": [3, 1e3, 1153, -339, 0, 554],
      Esteban: [1, 1e3, 984, -290, 0, 443],
      Estedad: [0, 1e3, 1025, -500, 0, 466, 476],
      Estonia: [4, 1e3, 900, -340, 0, 241],
      "Euphoria Script": [4, 1250, 1014, -442, 0, 390],
      Ewert: [3, 1e3, 944, -299, 0, 655],
      Exile: [3, 1e3, 1e3, -350, 0, 599],
      Exo: [0, 1e3, 1002, -327, 0, 464, 471],
      "Exo 2": [0, 1e3, 999, -201, 0, 455, 474],
      "Expletus Sans": [3, 2e3, 2066, -612, 0, 923, 957],
      Explora: [4, 1e3, 850, -350, 0, 242],
      "Faculty Glyphic": [0, 1e3, 1037, -262, 0, 469],
      Fahkwang: [0, 1e3, 1008, -292, 0, 505, 545],
      "Familjen Grotesk": [0, 1200, 1230, -270, 0, 506, 533],
      "Fanwood Text": [1, 4096, 3761, -1609, 0, 1572],
      Farro: [0, 1e3, 800, -200, 0, 488, 470],
      Farsan: [3, 1e3, 711, -289, 200, 312],
      Fascinate: [3, 2048, 2125, -591, 0, 1116],
      "Fascinate Inline": [3, 2048, 2125, -591, 0, 1116],
      "Faster One": [3, 1e3, 898, -165, 0, 613],
      Fasthand: [3, 2048, 2500, -1200, 0, 755],
      "Fauna One": [1, 1e3, 987, -243, 0, 510],
      Faustina: [1, 1e3, 1043, -217, 0, 416, 440],
      Federant: [3, 1e3, 942, -284, 0, 452],
      Federo: [0, 2048, 1883, -530, 0, 831],
      Felipa: [4, 1e3, 966, -319, 0, 346],
      Fenix: [1, 1e3, 879, -238, 0, 410],
      Festive: [4, 1e3, 1100, -590, 0, 320],
      Figtree: [0, 1e3, 950, -250, 0, 449, 463],
      "Finger Paint": [3, 1e3, 1097, -377, 0, 537],
      "Finlandica Headline": [0, 1e3, 950, -250, 0, 417, 452],
      "Finlandica Text": [0, 1e3, 950, -250, 0, 481, 513],
      "Fira Code": [2, 2e3, 1980, -644, 0, 1200, 1200],
      "Fira Mono": [2, 1e3, 935, -265, 0, 600, 600],
      "Fira Sans": [0, 1e3, 935, -265, 0, 458, 459],
      "Fira Sans Condensed": [0, 1e3, 935, -265, 0, 412, 418],
      "Fira Sans Extra Condensed": [0, 1e3, 935, -265, 0, 379, 384],
      Firjar: [0, 1e3, 1e3, -400, 0, 438, 447],
      "Fjalla One": [0, 2048, 2066, -508, 0, 798],
      "Fjord One": [1, 2048, 1940, -620, 0, 919],
      Flamenco: [3, 1e3, 800, -231, 0, 395],
      Flavors: [3, 1024, 1015, -293, 0, 428],
      "Fleur De Leah": [4, 1e3, 920, -450, 0, 317],
      "Flow Block": [3, 1e3, 1e3, -200, 0, 500],
      "Flow Circular": [3, 1e3, 1e3, -200, 0, 494],
      "Flow Rounded": [3, 1e3, 1e3, -200, 0, 500],
      Foldit: [3, 1e3, 900, -300, 0, 327, 510],
      Fondamento: [4, 2048, 2060, -774, 0, 883],
      "Fontdiner Swanky": [3, 1024, 1047, -510, 20, 559],
      Forum: [3, 1e3, 856, -248, 0, 406],
      "Fragment Mono": [2, 1e3, 950, -250, 0, 618],
      "Francois One": [0, 1e3, 1089, -329, 0, 419],
      "Frank Ruhl Libre": [1, 1e3, 957, -334, 0, 439, 462],
      Fraunces: [1, 2e3, 1956, -510, 0, 938, 1e3],
      "Freckle Face": [3, 2048, 1946, -571, 0, 871],
      "Fredericka the Great": [3, 1024, 1001, -254, 0, 481],
      Fredoka: [0, 1e3, 974, -236, 0, 454, 456],
      Freehand: [3, 2048, 2500, -1200, 0, 755],
      Freeman: [3, 1e3, 1050, -280, 0, 404],
      Fresca: [0, 1e3, 869, -285, 0, 403],
      Frijole: [3, 1024, 1075, -337, 0, 757],
      Fruktur: [3, 2048, 2020, -540, 0, 921],
      "Fugaz One": [3, 1e3, 1046, -422, 0, 502],
      Fuggles: [4, 1e3, 850, -351, 0, 234],
      "Funnel Display": [3, 1200, 1200, -300, 0, 570, 585],
      "Funnel Sans": [0, 1200, 1200, -300, 0, 541, 551],
      Fustat: [0, 1e3, 1e3, -420, 0, 448, 470],
      "Fuzzy Bubbles": [4, 1e3, 900, -350, 0, 521, 521],
      "GFS Didot": [1, 1e3, 947, -277, 25, 460],
      "GFS Neohellenic": [0, 1e3, 873, -245, 24, 389, 396],
      "Ga Maamli": [3, 1e3, 1e3, -250, 0, 433],
      Gabarito: [3, 1e3, 940, -260, 0, 442, 451],
      Gabriela: [1, 1e3, 986, -295, 0, 483],
      Gaegu: [4, 1e3, 760, -240, 250, 493, 495],
      Gafata: [0, 1e3, 921, -202, 0, 406],
      "Gajraj One": [3, 1e3, 1065, -400, 0, 565],
      Galada: [3, 1e3, 1035, -592, 0, 392],
      Galdeano: [0, 1e3, 820, -230, 0, 396],
      Galindo: [3, 2048, 2014, -883, 0, 1085],
      "Gamja Flower": [4, 1024, 800, -224, 256, 473],
      Gantari: [0, 1e3, 950, -250, 0, 461, 464],
      "Gasoek One": [0, 1e3, 1160, -288, 0, 555],
      Gayathri: [0, 2048, 1500, -1e3, 0, 899, 932],
      Geist: [0, 1e3, 1005, -295, 0, 467, 499],
      "Geist Mono": [2, 1e3, 1005, -295, 0, 600, 600],
      "Geist Pixel": [3, 1e3, 1005, -295, 0, 488],
      Gelasio: [1, 2048, 1900, -700, 0, 913, 1062],
      "Gemunu Libre": [0, 1e3, 884, -200, 0, 354, 370],
      Genos: [0, 1e3, 900, -300, 0, 395, 447],
      "Gentium Book Plus": [1, 2048, 2250, -750, 0, 863, 915],
      "Gentium Plus": [1, 2048, 2250, -750, 0, 846, 898],
      Geo: [0, 1024, 821, -225, 92, 410],
      Geologica: [0, 2e3, 1950, -550, 0, 964, 1006],
      Geom: [0, 1e3, 1015, -235, 0, 457, 491],
      Geomini: [0, 1e3, 1048, -152, 0, 503, 525],
      Georama: [0, 1e3, 968, -226, 0, 439, 474],
      Georgia: [1, 2048, 1878, -449, 0, 913, 1062],
      Geostar: [3, 1e3, 922, -226, 0, 655],
      "Geostar Fill": [3, 1e3, 922, -226, 0, 655],
      "Germania One": [3, 1e3, 911, -250, 0, 394],
      "Gideon Roman": [3, 1e3, 900, -300, 0, 465],
      Gidole: [0, 2048, 1960, -560, 0, 883],
      Gidugu: [0, 1124, 1294, -790, 0, 332],
      "Gilda Display": [1, 1e3, 892, -285, 0, 451],
      Girassol: [3, 1e3, 944, -250, 0, 419],
      "Give You Glory": [4, 1024, 1020, -625, 0, 457],
      "Glass Antiqua": [3, 1e3, 835, -200, 0, 372],
      Glegoo: [1, 1e3, 1267, -526, 0, 507, 508],
      Gloock: [1, 1e3, 975, -225, 0, 467],
      "Gloria Hallelujah": [4, 1024, 1439, -591, 0, 517],
      Glory: [0, 1e3, 900, -220, 0, 390, 395],
      Gluten: [3, 2e3, 1290, -475, 0, 1017, 1142],
      "Goblin One": [3, 2048, 1920, -640, 0, 1524],
      "Gochi Hand": [4, 2048, 1579, -835, 0, 857],
      Goldman: [3, 1e3, 900, -300, 0, 520, 555],
      "Golos Text": [0, 1e3, 980, -220, 0, 484, 490],
      "Google Sans": [0, 1e3, 966, -286, 0, 450, 481],
      "Google Sans Code": [2, 2e3, 1932, -572, 0, 1200, 1200],
      "Google Sans Flex": [0, 2e3, 1932, -572, 0, 903, 983],
      Gorditas: [3, 1e3, 954, -259, 0, 509, 514],
      "Gothic A1": [0, 1024, 817, -207, 256, 465, 492],
      Gotu: [0, 1e3, 1115, -545, 0, 495],
      "Goudy Bookletter 1911": [1, 1024, 983, -318, 92, 403],
      "Gowun Batang": [1, 1e3, 1160, -288, 0, 444, 460],
      "Gowun Dodum": [0, 1e3, 1160, -288, 0, 431],
      Graduate: [1, 1e3, 953, -186, 0, 594],
      "Grand Hotel": [4, 2048, 1938, -844, 0, 629],
      "Grandiflora One": [1, 1e3, 1160, -288, 0, 440],
      Grandstander: [3, 2e3, 1465, -530, 0, 995, 996],
      "Grape Nuts": [4, 1e3, 900, -325, 0, 380],
      "Gravitas One": [3, 2048, 1937, -668, 0, 1480],
      "Great Vibes": [4, 1e3, 851, -401, 0, 304],
      "Grechen Fuemen": [4, 1e3, 900, -320, 0, 429],
      Grenze: [1, 1e3, 1100, -380, 0, 356, 386],
      "Grenze Gotisch": [3, 1e3, 1100, -380, 0, 354, 377],
      "Grey Qo": [4, 1e3, 900, -360, 0, 257],
      Griffy: [3, 1024, 984, -399, 0, 431],
      Gruppo: [0, 2048, 1639, -340, 0, 928],
      Gudea: [0, 1e3, 972, -264, 0, 426, 437],
      Gugi: [3, 1e3, 858, -142, 250, 588],
      Gulzar: [1, 1e3, 1500, -1200, 0, 405],
      Gupter: [1, 1e3, 900, -250, 0, 385, 414],
      Gurajada: [0, 1070, 1294, -810, 0, 296],
      "Gveret Levin": [4, 1e3, 990, -310, 0, 488],
      Gwendolyn: [4, 1e3, 880, -320, 0, 320, 343],
      Habibi: [1, 2048, 2e3, -560, 0, 954],
      "Hachi Maru Pop": [4, 1e3, 1160, -288, 0, 660],
      Hahmlet: [1, 1e3, 1160, -288, 0, 497, 517],
      Halant: [1, 1e3, 1089, -486, 0, 424, 467],
      "Hammersmith One": [0, 2048, 1844, -716, 0, 978],
      Hanalei: [3, 2048, 2124, -541, 0, 934],
      "Hanalei Fill": [3, 2048, 2124, -541, 0, 934],
      Handjet: [3, 8160, 7200, -1920, 0, 2704, 2704],
      Handlee: [4, 1e3, 934, -401, 0, 402],
      "Hanken Grotesk": [0, 1e3, 1e3, -303, 0, 450, 457],
      Hanuman: [1, 2048, 2e3, -1e3, 0, 1002, 1002],
      "Happy Monkey": [3, 1e3, 950, -255, 0, 503],
      Harmattan: [0, 2048, 2166, -1323, 0, 722, 758],
      "Headland One": [1, 2048, 2043, -522, 0, 1100],
      "Hedvig Letters Sans": [0, 1e3, 1020, -320, 0, 454],
      "Hedvig Letters Serif": [1, 1e3, 1020, -320, 0, 462],
      Heebo: [0, 2048, 2146, -862, 0, 912, 927],
      Helvetica: [0, 2048, 1577, -471, 0, 913, 983],
      "Helvetica Neue": [0, 1e3, 952, -213, 28, 450, 480],
      "Henny Penny": [3, 2048, 2324, -1305, 0, 941],
      "Hepta Slab": [1, 2e3, 1976, -526, 0, 1102, 1145],
      "Herr Von Muellerhoff": [4, 1e3, 925, -497, 0, 260],
      "Hi Melody": [4, 1024, 679, -345, 256, 432],
      "Hibur Mono": [2, 1e3, 1069, -293, 0, 600],
      "Hina Mincho": [1, 1e3, 1160, -288, 0, 375],
      Hind: [0, 1e3, 1055, -546, 0, 429, 455],
      "Hind Guntur": [0, 1e3, 1115, -773, 0, 429, 455],
      "Hind Madurai": [0, 1e3, 982, -398, 0, 429, 455],
      "Hind Mysuru": [0, 1e3, 989, -725, 0, 429, 455],
      "Hind Siliguri": [0, 1e3, 1116, -501, 0, 426, 455],
      "Hind Vadodara": [0, 1e3, 1125, -373, 0, 429, 455],
      "Holtwood One SC": [1, 2048, 2457, -876, 0, 1426],
      "Homemade Apple": [4, 1024, 1327, -866, 18, 567],
      Homenaje: [0, 1e3, 892, -204, 0, 311],
      Honk: [3, 2e3, 1800, -640, 0, 876],
      "Host Grotesk": [0, 1e3, 1015, -315, 0, 468, 468],
      Hubballi: [0, 1e3, 765, -191, 0, 413],
      "Hubot Sans": [0, 1e3, 1090, -320, 0, 453, 499],
      Huninn: [0, 1e3, 940, -180, 0, 473],
      Hurricane: [4, 1e3, 950, -430, 0, 287],
      "IBM Plex Mono": [2, 1e3, 1025, -275, 0, 600, 600],
      "IBM Plex Sans": [0, 1e3, 1025, -275, 0, 451, 473],
      "IBM Plex Sans Arabic": [0, 1e3, 1085, -415, 0, 451, 473],
      "IBM Plex Sans Condensed": [0, 1e3, 1025, -275, 0, 407, 428],
      "IBM Plex Sans Devanagari": [0, 1e3, 1070, -460, 0, 451, 473],
      "IBM Plex Sans Hebrew": [0, 1e3, 1025, -275, 0, 451, 473],
      "IBM Plex Sans JP": [0, 1e3, 1060, -440, 0, 472, 494],
      "IBM Plex Sans KR": [0, 1e3, 1085, -415, 0, 451, 473],
      "IBM Plex Sans Thai": [0, 1e3, 1116, -534, 0, 451, 473],
      "IBM Plex Sans Thai Looped": [0, 1e3, 1116, -534, 0, 451, 473],
      "IBM Plex Serif": [1, 1e3, 1025, -275, 0, 473, 496],
      "IM Fell DW Pica": [1, 2048, 1868, -692, 0, 815],
      "IM Fell DW Pica SC": [1, 2048, 1868, -692, 0, 876],
      "IM Fell Double Pica": [1, 2048, 1924, -643, 0, 810],
      "IM Fell Double Pica SC": [1, 2048, 1924, -643, 0, 889],
      "IM Fell English": [1, 2048, 1854, -744, 0, 849],
      "IM Fell English SC": [1, 2048, 1854, -744, 0, 898],
      "IM Fell French Canon": [1, 2048, 1868, -530, 0, 879],
      "IM Fell French Canon SC": [1, 2048, 1868, -530, 0, 932],
      "IM Fell Great Primer": [1, 2048, 1942, -562, 0, 837],
      "IM Fell Great Primer SC": [1, 2048, 1942, -562, 0, 944],
      Iansui: [4, 1e3, 940, -180, 0, 481],
      "Ibarra Real Nova": [1, 1e3, 950, -300, 0, 422, 447],
      Iceberg: [3, 1e3, 936, -284, 0, 414],
      Iceland: [3, 1e3, 750, -220, 0, 393],
      Idiqlat: [1, 2048, 2233, -1109, 0, 1033],
      Imbue: [1, 2e3, 1900, -500, 0, 580, 681],
      "Imperial Script": [4, 1e3, 880, -330, 0, 296],
      Imprima: [0, 1e3, 919, -239, 0, 434],
      "Inclusive Sans": [0, 1e3, 950, -250, 0, 481, 506],
      Inconsolata: [2, 1e3, 859, -190, 0, 500, 500],
      Inder: [0, 2048, 2040, -520, 0, 980],
      "Indie Flower": [4, 1024, 994, -500, 0, 430],
      "Ingrid Darling": [4, 1e3, 860, -380, 0, 255],
      Inika: [1, 1e3, 1006, -297, 0, 464, 463],
      "Inknut Antiqua": [1, 1e3, 1703, -876, 0, 558, 580],
      "Inria Sans": [0, 1e3, 976, -223, 0, 431, 440],
      "Inria Serif": [1, 1e3, 976, -223, 0, 462, 467],
      Inspiration: [4, 1e3, 870, -400, 0, 252],
      "Instrument Sans": [0, 1e3, 970, -250, 0, 458, 478],
      "Instrument Serif": [1, 1e3, 990, -310, 0, 341],
      "Intel One Mono": [2, 1e3, 1090, -290, 0, 614, 614],
      Inter: [0, 2048, 1984, -494, 0, 978, 1008],
      "Inter Tight": [0, 2048, 1984, -494, 0, 880, 944],
      "Iosevka Charon": [2, 1e3, 1015, -265, 0, 456, 456],
      "Iosevka Charon Mono": [2, 1e3, 1015, -265, 0, 500, 500],
      "Irish Grover": [3, 1024, 965, -246, 27, 474],
      "Island Moments": [4, 1e3, 750, -400, 0, 288],
      Isometra: [1, 1e3, 1050, -250, 0, 683],
      "Istok Web": [0, 2048, 2061, -887, 0, 929, 987],
      Italiana: [0, 1e3, 928, -250, 0, 433],
      Italianno: [4, 1e3, 800, -450, 0, 266],
      Itim: [4, 1e3, 950, -250, 0, 432],
      "Jacquard 12": [3, 1260, 960, -300, 0, 467],
      "Jacquard 12 Charted": [3, 1260, 960, -300, 0, 467],
      "Jacquard 24": [3, 1290, 1020, -270, 0, 454],
      "Jacquard 24 Charted": [3, 1290, 1020, -270, 0, 454],
      "Jacquarda Bastarda 9": [3, 1040, 1045, -320, 0, 512],
      "Jacquarda Bastarda 9 Charted": [3, 1040, 1045, -320, 0, 512],
      "Jacques Francois": [1, 2048, 2095, -606, 0, 949],
      "Jacques Francois Shadow": [3, 2048, 2095, -606, 0, 1039],
      Jaini: [3, 1e3, 1048, -266, 0, 342],
      "Jaini Purva": [3, 1e3, 1048, -266, 0, 342],
      Jaldi: [0, 2048, 2350, -1111, 0, 786, 786],
      Jaro: [0, 2e3, 2e3, -500, 0, 809],
      "Jersey 10": [3, 1400, 1125, -375, 0, 494],
      "Jersey 10 Charted": [3, 1400, 1125, -375, 0, 494],
      "Jersey 15": [3, 1350, 1050, -300, 0, 505],
      "Jersey 15 Charted": [3, 1350, 1050, -300, 0, 505],
      "Jersey 20": [3, 1292, 1026, -266, 0, 495],
      "Jersey 20 Charted": [3, 1292, 1026, -266, 0, 495],
      "Jersey 25": [3, 1230, 988, -242, 0, 475],
      "Jersey 25 Charted": [3, 1230, 988, -242, 0, 475],
      "JetBrains Mono": [2, 1e3, 1020, -300, 0, 600, 600],
      "Jim Nightshade": [4, 2048, 1852, -1050, 0, 623],
      Joan: [1, 1e3, 1e3, -292, 0, 414],
      "Jockey One": [0, 1e3, 1079, -319, 0, 369],
      "Jolly Lodger": [3, 1024, 988, -257, 0, 293],
      Jomhuria: [3, 3e3, 1840, -1160, 0, 739],
      Jomolhari: [1, 1024, 1248, -392, 0, 466],
      "Josefin Sans": [0, 1e3, 750, -250, 0, 456, 485],
      "Josefin Slab": [1, 1e3, 750, -250, 0, 426, 440],
      Jost: [0, 1e3, 1070, -375, 0, 428, 472],
      "Joti One": [3, 1e3, 1003, -331, 0, 502],
      Jua: [0, 1e3, 800, -200, 250, 527],
      Judson: [1, 1e3, 902, -248, 0, 425, 442],
      Julee: [4, 1e3, 894, -284, 0, 393],
      "Julius Sans One": [0, 1e3, 863, -228, 0, 556],
      Junge: [1, 2048, 1901, -588, 0, 961],
      Jura: [0, 2e3, 1930, -436, 0, 951, 1051],
      "Just Another Hand": [4, 2048, 1440, -608, 0, 450],
      "Just Me Again Down Here": [4, 1e3, 1069, -429, 0, 315],
      K2D: [0, 1e3, 1048, -252, 0, 457, 470],
      Kablammo: [3, 2e3, 2078, -506, 0, 1007],
      Kadwa: [1, 2048, 2691, -1421, 0, 992, 1040],
      "Kaisei Decol": [1, 1e3, 1160, -288, 0, 489, 489],
      "Kaisei HarunoUmi": [1, 1e3, 1160, -288, 0, 489, 489],
      "Kaisei Opti": [1, 1e3, 1160, -288, 0, 489, 489],
      "Kaisei Tokumin": [1, 1e3, 1160, -288, 0, 489, 489],
      Kalam: [4, 1e3, 1063, -531, 0, 435, 458],
      Kalnia: [1, 1e3, 1045, -300, 0, 523, 562],
      "Kalnia Glaze": [3, 1e3, 1045, -300, 0, 516, 547],
      Kameron: [1, 2048, 1823, -608, 0, 914, 1031],
      Kanchenjunga: [0, 2048, 2500, -800, 0, 957, 987],
      Kanit: [0, 1e3, 1100, -395, 0, 452, 470],
      "Kantumruy Pro": [0, 1e3, 920, -260, 0, 478, 497],
      Kapakana: [4, 1e3, 680, -320, 0, 293],
      Karantina: [3, 1e3, 859, -153, 0, 257, 318],
      Karla: [0, 2e3, 1834, -504, 0, 913, 957],
      "Karla Tamil Inclined": [0, 1e3, 796, -345, 17, 444, 470],
      "Karla Tamil Upright": [0, 1e3, 750, -250, 9, 488, 515],
      Karma: [1, 1e3, 945, -508, 0, 439, 468],
      Katibeh: [3, 1e3, 490, -510, 200, 321],
      "Kaushan Script": [4, 1e3, 1084, -367, 0, 401],
      Kavivanar: [4, 1e3, 1065, -417, 0, 419],
      Kavoon: [3, 2048, 2020, -540, 0, 998],
      "Kay Pho Du": [1, 2048, 1944, -525, 0, 945, 950],
      "Kdam Thmor Pro": [0, 1e3, 1146, -400, 0, 453],
      "Keania One": [3, 1e3, 989, -228, 0, 437],
      Kedebideri: [0, 1e3, 1e3, -250, 0, 438, 454],
      "Kelly Slab": [3, 1e3, 962, -250, 0, 446],
      Kenia: [3, 1e3, 750, -250, 0, 376],
      Khand: [0, 1e3, 1050, -479, 0, 351, 368],
      Khmer: [0, 2048, 2300, -1200, 0, 1761],
      Khula: [0, 1978, 1978, -1198, 0, 873, 936],
      Kings: [4, 1e3, 950, -450, 0, 370],
      "Kirang Haerang": [3, 1e3, 750, -250, 250, 447],
      "Kite One": [0, 1e3, 1094, -351, 0, 435],
      "Kiwi Maru": [1, 1e3, 1160, -288, 0, 517],
      "Klee One": [4, 1e3, 1160, -288, 0, 481],
      Knewave: [3, 1e3, 1169, -385, 0, 470],
      KoHo: [0, 1e3, 1045, -255, 0, 434, 453],
      Kodchasan: [0, 1e3, 1024, -276, 0, 501, 513],
      "Kode Mono": [2, 1e3, 980, -300, 0, 600, 600],
      "Koh Santepheap": [1, 2048, 2050, -550, 0, 986, 1047],
      "Kolker Brush": [4, 1e3, 750, -350, 0, 226],
      "Konkhmer Sleokchher": [3, 2048, 2500, -1200, 0, 1012],
      Kosugi: [0, 1024, 901, -123, 0, 512],
      "Kosugi Maru": [0, 1024, 901, -123, 0, 512],
      "Kotta One": [1, 1e3, 915, -288, 0, 434],
      Koulen: [3, 2048, 2500, -1200, 0, 813],
      Kranky: [3, 1024, 977, -294, 28, 461],
      Kreon: [1, 1e3, 974, -286, 0, 412, 424],
      Kripa: [0, 1e3, 1080, -390, 0, 481, 510],
      Kristi: [4, 2048, 1836, -724, 0, 545],
      "Krona One": [0, 2048, 2030, -530, 0, 1350],
      Krub: [0, 1e3, 1007, -293, 0, 470, 483],
      Kufam: [0, 1e3, 900, -400, 0, 487, 520],
      "Kulim Park": [0, 1e3, 931, -204, 0, 452, 466],
      "Kumar One": [3, 1e3, 1137, -642, 0, 595],
      "Kumar One Outline": [3, 1e3, 1137, -642, 0, 595],
      "Kumbh Sans": [0, 2048, 2020, -520, 0, 954, 969],
      Kurale: [1, 1e3, 1095, -383, 0, 448],
      "LINE Seed JP": [0, 1e3, 932, -168, 0, 516, 549],
      "LXGW Marker Gothic": [0, 1e3, 982, -198, 0, 478],
      "LXGW WenKai Mono TC": [2, 1e3, 928, -241, 0, 500, 500],
      "LXGW WenKai TC": [4, 1e3, 1032, -285, 0, 481, 481],
      "La Belle Aurore": [4, 1024, 1103, -794, 0, 425],
      Labrada: [1, 1e3, 1145, -300, 0, 423, 443],
      Lacquer: [3, 1e3, 1e3, -200, 0, 485],
      Laila: [1, 1e3, 1098, -452, 0, 465, 505],
      "Lakki Reddy": [4, 1024, 938, -765, 0, 462],
      Lalezar: [0, 1e3, 979, -588, 0, 416],
      Lancelot: [3, 2048, 1595, -668, 0, 732],
      Langar: [3, 1e3, 739, -200, 455, 447],
      Lateef: [1, 2048, 1937, -1024, 0, 671, 706],
      Lato: [0, 2e3, 1974, -426, 0, 871, 891],
      "Lavishly Yours": [4, 1e3, 1100, -500, 0, 304],
      "League Gothic": [0, 2e3, 1935, -465, 0, 528],
      "League Script": [4, 1536, 1100, -600, 0, 683],
      "League Spartan": [0, 2e3, 1400, -440, 0, 827, 886],
      "Leckerli One": [4, 1e3, 1032, -313, 0, 468],
      Ledger: [1, 1e3, 1062, -329, 0, 504],
      Lekton: [2, 1e3, 750, -250, 0, 500, 500],
      Lemon: [3, 1e3, 1019, -287, 0, 589],
      Lemonada: [3, 1e3, 1345, -653, 0, 581, 591],
      Lexend: [0, 1e3, 1e3, -250, 0, 490, 519],
      "Lexend Deca": [0, 1e3, 1e3, -250, 0, 490, 519],
      "Lexend Exa": [0, 1e3, 1e3, -250, 0, 619, 648],
      "Lexend Giga": [0, 1e3, 1e3, -250, 0, 670, 700],
      "Lexend Mega": [0, 1e3, 1e3, -250, 0, 696, 726],
      "Lexend Peta": [0, 1e3, 1e3, -250, 0, 722, 751],
      "Lexend Tera": [0, 1e3, 1e3, -250, 0, 747, 777],
      "Lexend Zetta": [0, 1e3, 1e3, -250, 0, 812, 841],
      "Libertinus Keyboard": [3, 1e3, 894, -246, 0, 969],
      "Libertinus Math": [3, 1e3, 894, -246, 0, 414],
      "Libertinus Mono": [2, 1e3, 894, -246, 0, 640],
      "Libertinus Sans": [0, 1e3, 894, -246, 0, 416, 459],
      "Libertinus Serif": [1, 1e3, 894, -246, 0, 413, 457],
      "Libertinus Serif Display": [3, 1e3, 894, -246, 0, 402],
      "Libre Barcode 128": [3, 1e3, 600, -400, 0, 330],
      "Libre Barcode 128 Text": [3, 1e3, 600, -400, 0, 330],
      "Libre Barcode 39": [3, 1e3, 600, -400, 0, 481],
      "Libre Barcode 39 Extended": [3, 1e3, 600, -400, 0, 854],
      "Libre Barcode 39 Extended Text": [3, 1e3, 600, -400, 0, 854],
      "Libre Barcode 39 Text": [3, 1e3, 600, -400, 0, 481],
      "Libre Barcode EAN13 Text": [3, 1024, 840, -120, 0, 123],
      "Libre Baskerville": [1, 1e3, 970, -270, 0, 517, 530],
      "Libre Bodoni": [1, 1e3, 924, -326, 0, 450, 466],
      "Libre Caslon Condensed": [1, 2e3, 2061, -539, 0, 767, 826],
      "Libre Caslon Display": [1, 1e3, 970, -266, 0, 374],
      "Libre Caslon Text": [1, 1e3, 970, -260, 0, 478, 522],
      "Libre Franklin": [0, 1e3, 966, -246, 0, 465, 481],
      Licorice: [4, 1e3, 850, -400, 0, 286],
      "Life Savers": [3, 1e3, 972, -250, 0, 422, 438],
      Lilex: [2, 1e3, 999, -301, 0, 600, 600],
      "Lilita One": [3, 1e3, 923, -220, 0, 428],
      "Lily Script One": [3, 1e3, 1017, -359, 0, 434],
      Limelight: [3, 2048, 1864, -629, 0, 1096],
      "Linden Hill": [1, 4096, 3633, -1888, 0, 1548],
      Linefont: [3, 1e3, 1300, -300, 0, 100, 100],
      "Lisu Bosa": [1, 1e3, 800, -200, 0, 432, 435],
      Liter: [0, 1e3, 1030, -396, 0, 437],
      Literata: [1, 1e3, 1177, -308, 0, 480, 512],
      "Liu Jian Mao Cao": [4, 1e3, 880, -120, 0, 381],
      Livvic: [0, 1e3, 1005, -250, 0, 449, 489],
      Lobster: [3, 1e3, 1e3, -250, 0, 392],
      "Lobster Two": [3, 1e3, 1e3, -250, 0, 364, 392],
      "Londrina Outline": [3, 1e3, 945, -238, 0, 383],
      "Londrina Shadow": [3, 1e3, 945, -238, 0, 383],
      "Londrina Sketch": [3, 1e3, 945, -238, 0, 383],
      "Londrina Solid": [3, 1e3, 945, -238, 0, 383],
      "Long Cang": [4, 1e3, 880, -120, 0, 400],
      Lora: [1, 1e3, 1006, -274, 0, 468, 482],
      "Love Light": [4, 1e3, 900, -500, 0, 296],
      "Love Ya Like A Sister": [3, 1024, 942, -333, 0, 470],
      "Loved by the King": [4, 2048, 2398, -1137, 0, 657],
      "Lovers Quarrel": [4, 1e3, 726, -401, 0, 236],
      "Lucida Grande": [0, 2048, 1980, -432, 0, 1007, 1071],
      "Luckiest Guy": [3, 2048, 1440, -608, 0, 1040],
      Lugrasimo: [4, 2048, 2122, -666, 0, 1105],
      Lumanosimo: [4, 2048, 2098, -727, 0, 1173],
      Lunasima: [0, 2048, 1980, -432, 0, 1007, 1071],
      Lusitana: [1, 1e3, 956, -341, 0, 422, 440],
      Lustria: [1, 1e3, 955, -327, 0, 468],
      "Luxurious Roman": [3, 1e3, 950, -250, 0, 465],
      "Luxurious Script": [4, 1e3, 850, -350, 0, 254],
      "M PLUS 1": [0, 1e3, 1160, -288, 0, 490, 500],
      "M PLUS 1 Code": [2, 1e3, 1e3, -235, 0, 500, 500],
      "M PLUS 1p": [0, 1e3, 1075, -320, 90, 489, 513],
      "M PLUS 2": [0, 1e3, 1160, -288, 0, 492, 502],
      "M PLUS Code Latin": [0, 1e3, 1e3, -235, 0, 500, 500],
      "M PLUS Rounded 1c": [0, 1e3, 1075, -320, 90, 476, 500],
      "M PLUS U": [0, 1e3, 1160, -288, 0, 531, 537],
      "Ma Shan Zheng": [4, 1e3, 880, -120, 0, 313],
      Macondo: [3, 1e3, 888, -292, 0, 416],
      "Macondo Swash Caps": [3, 1e3, 888, -292, 0, 417],
      Mada: [0, 1e3, 950, -350, 0, 418, 443],
      "Madimi One": [0, 1e3, 1010, -310, 0, 444],
      Magra: [0, 1e3, 968, -247, 0, 413, 420],
      "Maiden Orange": [1, 2048, 1440, -608, 0, 670],
      Maitree: [1, 1e3, 1150, -500, 0, 473, 508],
      "Major Mono Display": [2, 1e3, 900, -100, 0, 740],
      Mako: [0, 2048, 2141, -538, 0, 889],
      Mali: [4, 1e3, 1050, -250, 0, 499, 514],
      Mallanna: [0, 870, 1105, -504, 0, 351],
      Maname: [1, 1e3, 1200, 0, 0, 436],
      Mandali: [0, 790, 1087, -475, 0, 358],
      Manjari: [0, 2048, 1500, -750, 0, 928, 944],
      Manrope: [0, 2e3, 2132, -600, 0, 920, 971],
      Mansalva: [4, 1e3, 1112, -466, 0, 443],
      Manuale: [1, 1e3, 980, -236, 221, 439, 441],
      "Manufacturing Consent": [3, 1200, 1100, -340, 0, 428],
      Marcellus: [1, 2048, 1995, -573, 0, 936],
      "Marcellus SC": [1, 2048, 1995, -573, 0, 964],
      "Marck Script": [4, 1e3, 864, -385, 0, 414],
      Margarine: [3, 2048, 2075, -678, 0, 931],
      Marhey: [3, 1e3, 1100, -640, 0, 487, 521],
      "Markazi Text": [1, 2048, 1718, -740, 0, 687, 705],
      "Marko One": [1, 2048, 2019, -727, 0, 1084],
      Marmelad: [0, 1e3, 972, -221, 0, 467],
      Martel: [1, 1e3, 1125, -562, 0, 501, 509],
      "Martel Sans": [0, 1e3, 1150, -674, 0, 478, 506],
      "Martian Mono": [2, 1e3, 1e3, -200, 0, 700, 700],
      Marvel: [0, 1e3, 951, -259, 0, 343, 344],
      Matangi: [0, 1e3, 1200, -360, 0, 467, 507],
      Mate: [1, 1e3, 958, -262, 0, 427],
      "Mate SC": [1, 1e3, 958, -262, 0, 462],
      Matemasie: [0, 1e3, 1250, -230, 0, 525],
      "Material Icons": [2, 512, 512, 0, 0, 512],
      "Material Icons Outlined": [2, 512, 512, 0, 0, 512],
      "Material Icons Round": [2, 512, 512, 0, 0, 512],
      "Material Icons Sharp": [2, 512, 512, 0, 0, 512],
      "Material Icons Two Tone": [2, 512, 512, 0, 0, 512],
      "Material Symbols": [2, 960, 1056, -96, 0, 960, 960],
      "Material Symbols Outlined": [2, 960, 1056, -96, 0, 960, 960],
      "Material Symbols Rounded": [2, 960, 1056, -96, 0, 960, 960],
      "Material Symbols Sharp": [2, 960, 1056, -96, 0, 960, 960],
      "Maven Pro": [0, 1e3, 965, -210, 0, 462, 487],
      McLaren: [3, 2048, 2216, -722, 0, 1042],
      "Mea Culpa": [4, 1e3, 1e3, -400, 0, 293],
      Meddon: [4, 2048, 2860, -1457, 0, 1250],
      MedievalSharp: [3, 2048, 1771, -543, 0, 947],
      "Medula One": [3, 1e3, 846, -162, 0, 255],
      "Meera Inimai": [0, 2048, 1986, -1200, 184, 895],
      Megrim: [3, 1e3, 880, -200, 90, 481],
      "Meie Script": [4, 2048, 1814, -780, 0, 844],
      Menbere: [0, 1e3, 1229, -338, 0, 491, 517],
      "Meow Script": [4, 1e3, 830, -370, 0, 323],
      Merienda: [4, 1e3, 1102, -342, 0, 503, 504],
      Merriweather: [1, 2e3, 1968, -546, 0, 970, 998],
      "Merriweather Sans": [0, 2e3, 1968, -546, 0, 949, 985],
      Metal: [3, 2048, 2600, -1600, 0, 746],
      "Metal Mania": [3, 1024, 965, -303, 0, 399],
      Metamorphous: [3, 2048, 1972, -588, 0, 1140],
      Metrophobic: [0, 2048, 2065, -460, 0, 945],
      Michroma: [0, 2048, 2368, -544, 0, 1293],
      "Micro 5": [3, 1650, 1190, -460, 0, 530],
      "Micro 5 Charted": [3, 1650, 1190, -460, 0, 530],
      Milonga: [3, 1e3, 990, -260, 0, 454],
      Miltonian: [3, 1e3, 918, -274, 0, 503],
      "Miltonian Tattoo": [3, 1e3, 918, -274, 0, 503],
      Mina: [0, 1e3, 1075, -515, 0, 463, 466],
      Mingzat: [0, 1e3, 1427, -670, 0, 512],
      Miniver: [3, 1024, 1019, -474, 0, 441],
      "Miranda Sans": [0, 1e3, 990, -240, 0, 463, 484],
      "Miriam Libre": [0, 1e3, 969, -344, 0, 486, 506],
      Mirza: [1, 1e3, 547, -453, 200, 397, 398],
      "Miss Fajardose": [4, 1e3, 859, -389, 0, 217],
      Mitr: [0, 1e3, 1150, -420, 0, 510, 515],
      "Mochiy Pop One": [0, 1e3, 1160, -288, 0, 568],
      "Mochiy Pop P One": [0, 1e3, 1160, -288, 0, 568],
      Modak: [3, 2048, 2035, -1049, 0, 954],
      "Modern Antiqua": [3, 2048, 1815, -508, 0, 1022],
      Moderustic: [0, 1e3, 1e3, -250, 0, 469, 469],
      Mogra: [3, 1e3, 750, -250, 200, 505],
      Mohave: [0, 2e3, 1980, -806, 0, 755, 762],
      "Moirai One": [3, 1e3, 1160, -288, 0, 528],
      Molengo: [0, 2048, 1928, -522, 0, 861],
      Molle: [4, 2048, 1852, -701, 0, 1003],
      "Momo Signature": [0, 1e3, 1145, -285, 0, 603],
      "Momo Trust Display": [0, 1e3, 1025, -275, 0, 511],
      "Momo Trust Sans": [0, 1e3, 1025, -275, 0, 483, 492],
      "Mona Sans": [0, 1e3, 1090, -320, 0, 464, 488],
      Monda: [0, 2048, 2461, -875, 0, 979, 989],
      Monofett: [2, 2048, 2001, -315, 0, 1038],
      Monomakh: [3, 1e3, 932, -341, 0, 482],
      "Monomaniac One": [0, 1e3, 1160, -288, 0, 386],
      Monoton: [3, 2048, 2366, -822, 0, 1273],
      "Monsieur La Doulaise": [4, 1e3, 1048, -513, 0, 307],
      Montaga: [1, 1e3, 978, -254, 0, 442],
      "Montagu Slab": [1, 1e3, 982, -300, 0, 494, 526],
      MonteCarlo: [4, 1e3, 1200, -500, 0, 297],
      "Montenegrin Gothic One": [1, 1e3, 950, -350, 0, 516],
      Montez: [4, 2048, 1831, -848, 0, 668],
      Montserrat: [0, 1e3, 968, -251, 0, 503, 530],
      "Montserrat Alternates": [0, 1e3, 968, -251, 0, 514, 537],
      "Montserrat Underline": [0, 1e3, 968, -251, 0, 504, 530],
      "Moo Lah Lah": [3, 1e3, 920, -300, 0, 415],
      Mooli: [0, 2e3, 1928, -472, 0, 970],
      "Moon Dance": [4, 1e3, 970, -370, 0, 306],
      Moul: [3, 2048, 2500, -1200, 0, 1180],
      Moulpali: [0, 2048, 2900, -1600, 0, 827],
      "Mountains of Christmas": [3, 1024, 1066, -354, 0, 366, 385],
      "Mouse Memoirs": [0, 2048, 1917, -428, 0, 596],
      "Mozilla Headline": [0, 1e3, 945, -255, 0, 474, 474],
      "Mozilla Text": [0, 1e3, 945, -255, 0, 494, 494],
      "Mr Bedfort": [4, 1e3, 1015, -661, 0, 386],
      "Mr Dafoe": [4, 1e3, 981, -416, 0, 361],
      "Mr De Haviland": [4, 1e3, 875, -442, 0, 254],
      "Mrs Saint Delafield": [4, 1e3, 906, -619, 0, 275],
      "Mrs Sheppards": [4, 1e3, 959, -378, 0, 356],
      "Ms Madi": [4, 1e3, 900, -420, 0, 321],
      Mukta: [0, 1e3, 1130, -532, 0, 420, 442],
      "Mukta Mahee": [0, 1e3, 1130, -532, 0, 419, 441],
      "Mukta Malar": [0, 1e3, 1130, -532, 0, 426, 447],
      "Mukta Vaani": [0, 1e3, 1130, -532, 0, 420, 442],
      Mulish: [0, 1e3, 1005, -250, 0, 464, 482],
      Murecho: [0, 1e3, 1160, -288, 0, 436, 466],
      MuseoModerno: [3, 1e3, 1145, -445, 0, 488, 497],
      "My Soul": [4, 1e3, 975, -350, 0, 360],
      Mynerve: [4, 1e3, 930, -380, 0, 434],
      "Mystery Quest": [3, 1024, 989, -409, 0, 432],
      NTR: [0, 1024, 1294, -877, 0, 394],
      Nabla: [3, 1e3, 1263, -380, 0, 472],
      Namdhinggo: [1, 2048, 1600, -550, 0, 851, 894],
      "Nanum Brush Script": [4, 1e3, 630, -370, 250, 412],
      "Nanum Gothic": [0, 1e3, 844, -156, 0, 567, 567],
      "Nanum Gothic Coding": [4, 1e3, 800, -200, 0, 500, 500],
      "Nanum Myeongjo": [1, 1024, 819, -205, 256, 557, 557],
      "Nanum Pen Script": [4, 1e3, 800, -200, 250, 474],
      Narnoor: [0, 1e3, 1314, -237, 0, 441, 456],
      "Nata Sans": [0, 1e3, 1050, -250, 0, 482, 498],
      "National Park": [0, 1e3, 1030, -300, 0, 445, 483],
      Neonderthaw: [4, 1e3, 1050, -300, 0, 394],
      "Nerko One": [4, 1e3, 894, -317, 0, 410],
      Neucha: [4, 1024, 787, -292, 49, 379],
      Neuton: [1, 2048, 2106, -485, 0, 757, 866],
      "New Amsterdam": [0, 1e3, 925, -275, 0, 354],
      "New Rocker": [3, 1e3, 946, -283, 0, 426],
      "New Tegomin": [1, 1e3, 1160, -288, 0, 501],
      "News Cycle": [0, 2048, 2574, -794, 0, 795, 807],
      Newsreader: [1, 2e3, 1470, -530, 0, 857, 923],
      Niconne: [4, 2048, 1898, -585, 0, 699],
      Niramit: [0, 1e3, 1105, -195, 0, 450, 469],
      "Nixie One": [3, 1e3, 926, -210, 0, 503],
      Nobile: [0, 2048, 1731, -578, 0, 987, 1081],
      Nokora: [0, 2048, 1907, -800, 0, 970, 970],
      Norican: [4, 2048, 2095, -791, 0, 734],
      Nosifer: [3, 2048, 2236, -1328, 0, 1586],
      Notable: [0, 1e3, 1143, -157, 0, 750],
      "Nothing You Could Do": [4, 1024, 959, -407, 0, 496],
      "Noticia Text": [1, 2048, 2202, -593, 0, 964, 998],
      "Noto Color Emoji": [0, 1024, 950, -250, 0, 1275],
      "Noto Emoji": [0, 2048, 1900, -500, 0, 1272, 1272],
      "Noto Kufi Arabic": [0, 1e3, 1282, -615, 0, 486, 517],
      "Noto Music": [0, 1e3, 1389, -398, 0, 474],
      "Noto Naskh Arabic": [1, 1e3, 1069, -634, 0, 475, 505],
      "Noto Nastaliq Urdu": [1, 1e3, 1904, -596, 0, 461, 494],
      "Noto Rashi Hebrew": [1, 1e3, 896, -290, 0, 481, 512],
      "Noto Sans": [0, 1e3, 1069, -293, 0, 474, 503],
      "Noto Sans Adlam": [0, 1e3, 1069, -293, 0, 472, 495],
      "Noto Sans Adlam Unjoined": [0, 1e3, 1069, -293, 0, 472, 495],
      "Noto Sans Anatolian Hieroglyphs": [0, 1e3, 1153, -253, 0, 474],
      "Noto Sans Arabic": [0, 1e3, 1374, -738, 0, 474, 504],
      "Noto Sans Armenian": [0, 1e3, 1068, -292, 0, 474, 504],
      "Noto Sans Avestan": [0, 1e3, 1069, -293, 0, 474],
      "Noto Sans Balinese": [0, 1e3, 1363, -838, 0, 474, 504],
      "Noto Sans Bamum": [0, 1e3, 1069, -293, 0, 474, 501],
      "Noto Sans Bassa Vah": [0, 1e3, 1069, -293, 0, 486, 517],
      "Noto Sans Batak": [0, 1e3, 1069, -293, 0, 474],
      "Noto Sans Bengali": [0, 1e3, 917, -408, 0, 474, 506],
      "Noto Sans Bhaiksuki": [0, 1e3, 960, -460, 0, 468],
      "Noto Sans Brahmi": [0, 1e3, 1069, -306, 0, 474],
      "Noto Sans Buginese": [0, 1e3, 1069, -293, 0, 474],
      "Noto Sans Buhid": [0, 1e3, 1069, -293, 0, 474],
      "Noto Sans Canadian Aboriginal": [0, 1e3, 1069, -293, 0, 479, 508],
      "Noto Sans Carian": [0, 1e3, 1069, -293, 0, 474],
      "Noto Sans Caucasian Albanian": [0, 1e3, 976, -274, 0, 480],
      "Noto Sans Chakma": [0, 1e3, 1140, -320, 0, 474],
      "Noto Sans Cham": [0, 1e3, 1117, -351, 0, 474, 502],
      "Noto Sans Cherokee": [0, 1e3, 1069, -293, 0, 474, 504],
      "Noto Sans Chorasmian": [0, 1e3, 1069, -293, 0, 480],
      "Noto Sans Coptic": [0, 1e3, 1069, -293, 0, 474],
      "Noto Sans Cuneiform": [0, 1e3, 1596, -690, 0, 474],
      "Noto Sans Cypriot": [0, 1e3, 1069, -293, 0, 474],
      "Noto Sans Cypro Minoan": [0, 1e3, 1069, -293, 0, 474],
      "Noto Sans Deseret": [0, 1e3, 1069, -293, 0, 474],
      "Noto Sans Devanagari": [0, 1e3, 896, -408, 0, 474, 503],
      "Noto Sans Display": [0, 1e3, 1069, -293, 0, 447, 482],
      "Noto Sans Duployan": [0, 1e3, 1069, -293, 0, 475, 506],
      "Noto Sans Egyptian Hieroglyphs": [0, 1e3, 1324, -326, 0, 471],
      "Noto Sans Elbasan": [0, 1e3, 847, -270, 0, 474],
      "Noto Sans Elymaic": [0, 1e3, 920, -280, 0, 495],
      "Noto Sans Ethiopic": [0, 1e3, 1069, -293, 0, 474, 504],
      "Noto Sans Georgian": [0, 1e3, 1068, -292, 0, 474, 502],
      "Noto Sans Glagolitic": [0, 1e3, 1069, -293, 0, 474],
      "Noto Sans Gothic": [0, 1e3, 1069, -293, 0, 474],
      "Noto Sans Grantha": [0, 1e3, 1290, -534, 0, 474],
      "Noto Sans Gujarati": [0, 1e3, 896, -408, 0, 474, 504],
      "Noto Sans Gunjala Gondi": [0, 1e3, 1014, -252, 0, 475, 502],
      "Noto Sans Gurmukhi": [0, 1e3, 896, -408, 0, 474, 505],
      "Noto Sans HK": [0, 1e3, 1160, -288, 0, 467, 495],
      "Noto Sans Hanifi Rohingya": [0, 1e3, 1069, -293, 0, 474, 517],
      "Noto Sans Hanunoo": [0, 1e3, 1069, -293, 0, 474],
      "Noto Sans Hatran": [0, 1e3, 1069, -293, 0, 474],
      "Noto Sans Hebrew": [0, 1e3, 1068, -292, 0, 471, 502],
      "Noto Sans Imperial Aramaic": [0, 1e3, 1069, -293, 0, 474],
      "Noto Sans Indic Siyaq Numbers": [0, 1e3, 1215, -347, 0, 454],
      "Noto Sans Inscriptional Pahlavi": [0, 1e3, 1069, -352, 0, 474],
      "Noto Sans Inscriptional Parthian": [0, 1e3, 1069, -301, 0, 474],
      "Noto Sans JP": [0, 1e3, 1160, -288, 0, 467, 495],
      "Noto Sans Javanese": [0, 1e3, 1120, -916, 0, 474, 504],
      "Noto Sans KR": [0, 1e3, 1160, -288, 0, 467, 495],
      "Noto Sans Kaithi": [0, 1e3, 1077, -425, 0, 475],
      "Noto Sans Kannada": [0, 1e3, 809, -540, 0, 478, 479],
      "Noto Sans Kawi": [0, 1e3, 1100, -900, 0, 464, 503],
      "Noto Sans Kayah Li": [0, 1e3, 1069, -293, 0, 474, 504],
      "Noto Sans Kharoshthi": [0, 1e3, 1069, -301, 0, 474],
      "Noto Sans Khmer": [0, 1e3, 1069, -293, 0, 474, 503],
      "Noto Sans Khojki": [0, 1e3, 1409, -447, 0, 474],
      "Noto Sans Khudawadi": [0, 1e3, 944, -373, 0, 474],
      "Noto Sans Lao": [0, 1e3, 1183, -462, 0, 474, 502],
      "Noto Sans Lao Looped": [0, 1e3, 1250, -350, 0, 474, 501],
      "Noto Sans Lepcha": [0, 1e3, 1069, -450, 0, 474],
      "Noto Sans Limbu": [0, 1e3, 1069, -293, 0, 474],
      "Noto Sans Linear A": [0, 1e3, 1069, -293, 0, 474],
      "Noto Sans Linear B": [0, 1e3, 1069, -293, 0, 474],
      "Noto Sans Lisu": [0, 1e3, 1069, -293, 0, 474, 504],
      "Noto Sans Lycian": [0, 1e3, 1069, -293, 0, 463],
      "Noto Sans Lydian": [0, 1e3, 1069, -293, 0, 474],
      "Noto Sans Mahajani": [0, 1e3, 757, -243, 0, 474],
      "Noto Sans Malayalam": [0, 1e3, 864, -383, 0, 481, 512],
      "Noto Sans Mandaic": [0, 1e3, 724, -423, 0, 474],
      "Noto Sans Manichaean": [0, 1e3, 790, -340, 0, 474],
      "Noto Sans Marchen": [0, 1e3, 1107, -534, 0, 468],
      "Noto Sans Masaram Gondi": [0, 1e3, 1e3, -200, 0, 492],
      "Noto Sans Math": [0, 1e3, 1069, -423, 0, 473],
      "Noto Sans Mayan Numerals": [0, 1e3, 1069, -293, 0, 474],
      "Noto Sans Medefaidrin": [0, 1e3, 1069, -293, 0, 474, 504],
      "Noto Sans Meetei Mayek": [0, 1e3, 1069, -321, 0, 477, 498],
      "Noto Sans Mende Kikakui": [0, 1e3, 1030, -237, 0, 474],
      "Noto Sans Meroitic": [0, 1e3, 928, -415, 0, 474],
      "Noto Sans Miao": [0, 1e3, 1142, -350, 0, 474],
      "Noto Sans Modi": [0, 1e3, 891, -463, 0, 474],
      "Noto Sans Mongolian": [0, 1e3, 1457, -293, 0, 474],
      "Noto Sans Mono": [0, 1e3, 1069, -293, 0, 600, 600],
      "Noto Sans Mro": [0, 1e3, 1069, -293, 0, 474],
      "Noto Sans Multani": [0, 1e3, 1069, -293, 0, 474],
      "Noto Sans Myanmar": [0, 1e3, 1324, -860, 0, 474, 504],
      "Noto Sans NKo": [0, 1e3, 1069, -293, 0, 474],
      "Noto Sans NKo Unjoined": [0, 1e3, 1069, -293, 0, 474, 504],
      "Noto Sans Nabataean": [0, 1e3, 1069, -293, 0, 474],
      "Noto Sans Nag Mundari": [0, 1e3, 1069, -293, 0, 463, 495],
      "Noto Sans Nandinagari": [0, 1e3, 900, -560, 0, 480],
      "Noto Sans New Tai Lue": [0, 1e3, 1069, -293, 0, 474, 504],
      "Noto Sans Newa": [0, 1e3, 1036, -396, 0, 474],
      "Noto Sans Nushu": [0, 1e3, 1069, -321, 0, 474],
      "Noto Sans Ogham": [0, 1e3, 1069, -293, 0, 474],
      "Noto Sans Ol Chiki": [0, 1e3, 1069, -293, 0, 474, 504],
      "Noto Sans Old Hungarian": [0, 1e3, 859, -177, 0, 474],
      "Noto Sans Old Italic": [0, 1e3, 1069, -293, 0, 474],
      "Noto Sans Old North Arabian": [0, 1e3, 1069, -293, 0, 474],
      "Noto Sans Old Permic": [0, 1e3, 1069, -293, 0, 471],
      "Noto Sans Old Persian": [0, 1e3, 1069, -293, 0, 474],
      "Noto Sans Old Sogdian": [0, 1e3, 1069, -293, 0, 457],
      "Noto Sans Old South Arabian": [0, 1e3, 1069, -293, 0, 474],
      "Noto Sans Old Turkic": [0, 1e3, 1069, -293, 0, 474],
      "Noto Sans Oriya": [0, 1e3, 1069, -293, 0, 473, 501],
      "Noto Sans Osage": [0, 1e3, 1069, -293, 0, 474],
      "Noto Sans Osmanya": [0, 1e3, 1069, -293, 0, 479],
      "Noto Sans Pahawh Hmong": [0, 1e3, 1069, -293, 0, 474],
      "Noto Sans Palmyrene": [0, 1e3, 1069, -293, 0, 474],
      "Noto Sans Pau Cin Hau": [0, 1e3, 1069, -293, 0, 477],
      "Noto Sans PhagsPa": [0, 1e3, 1069, -293, 0, 474],
      "Noto Sans Phoenician": [0, 1e3, 1069, -293, 0, 474],
      "Noto Sans Psalter Pahlavi": [0, 1e3, 737, -554, 0, 474],
      "Noto Sans Rejang": [0, 1e3, 1069, -293, 0, 474],
      "Noto Sans Runic": [0, 1e3, 1069, -293, 0, 474],
      "Noto Sans SC": [0, 1e3, 1160, -288, 0, 467, 495],
      "Noto Sans Samaritan": [0, 1e3, 1069, -293, 0, 474],
      "Noto Sans Saurashtra": [0, 1e3, 1069, -293, 0, 478],
      "Noto Sans Sharada": [0, 1e3, 925, -455, 0, 474],
      "Noto Sans Shavian": [0, 1e3, 1069, -293, 0, 474],
      "Noto Sans Siddham": [0, 1e3, 1e3, -1030, 0, 464],
      "Noto Sans SignWriting": [0, 1e3, 802, -200, 0, 588],
      "Noto Sans Sinhala": [0, 1e3, 1011, -293, 0, 511, 541],
      "Noto Sans Sogdian": [0, 1e3, 1069, -313, 0, 457],
      "Noto Sans Sora Sompeng": [0, 1e3, 1069, -293, 0, 474, 504],
      "Noto Sans Soyombo": [0, 1e3, 1239, -357, 0, 474],
      "Noto Sans Sundanese": [0, 1e3, 1069, -368, 0, 474, 504],
      "Noto Sans Sunuwar": [0, 1e3, 1069, -293, 0, 495],
      "Noto Sans Syloti Nagri": [0, 1e3, 1069, -293, 0, 474],
      "Noto Sans Symbols": [0, 1e3, 1480, -570, 0, 474, 502],
      "Noto Sans Symbols 2": [0, 1e3, 1069, -630, 0, 482],
      "Noto Sans Syriac": [0, 1e3, 926, -486, 0, 474, 501],
      "Noto Sans Syriac Eastern": [0, 1e3, 926, -486, 0, 474, 501],
      "Noto Sans Syriac Western": [0, 1e3, 926, -486, 0, 474, 501],
      "Noto Sans TC": [0, 1e3, 1160, -288, 0, 467, 495],
      "Noto Sans Tagalog": [0, 1e3, 1069, -293, 0, 474],
      "Noto Sans Tagbanwa": [0, 1e3, 1069, -293, 0, 474],
      "Noto Sans Tai Le": [0, 1e3, 1069, -293, 0, 474],
      "Noto Sans Tai Tham": [0, 1e3, 1069, -520, 0, 494, 524],
      "Noto Sans Tai Viet": [0, 1e3, 1069, -293, 0, 474],
      "Noto Sans Takri": [0, 1e3, 955, -307, 0, 474],
      "Noto Sans Tamil": [0, 1e3, 870, -370, 0, 474, 504],
      "Noto Sans Tamil Supplement": [0, 1e3, 870, -370, 0, 474],
      "Noto Sans Tangsa": [0, 1e3, 1069, -293, 0, 474, 504],
      "Noto Sans Telugu": [0, 1e3, 869, -483, 0, 478, 508],
      "Noto Sans Thaana": [0, 1e3, 1069, -424, 0, 474, 504],
      "Noto Sans Thai": [0, 1e3, 1061, -450, 0, 474, 504],
      "Noto Sans Thai Looped": [0, 1e3, 1250, -350, 0, 474, 502],
      "Noto Sans Tifinagh": [0, 1e3, 1069, -293, 0, 474],
      "Noto Sans Tirhuta": [0, 1e3, 1026, -519, 0, 474],
      "Noto Sans Ugaritic": [0, 1e3, 743, -381, 0, 474],
      "Noto Sans Vai": [0, 1e3, 1069, -293, 0, 474],
      "Noto Sans Vithkuqi": [0, 1e3, 1069, -293, 0, 474, 504],
      "Noto Sans Wancho": [0, 1e3, 1096, -161, 0, 496],
      "Noto Sans Warang Citi": [0, 1e3, 1042, -100, 0, 480],
      "Noto Sans Yi": [0, 1e3, 1069, -293, 0, 471],
      "Noto Sans Zanabazar Square": [0, 1e3, 1621, -821, 0, 474],
      "Noto Serif": [1, 1e3, 1069, -293, 0, 481, 512],
      "Noto Serif Ahom": [1, 1e3, 980, -675, 0, 475],
      "Noto Serif Armenian": [1, 1e3, 1068, -292, 0, 481, 512],
      "Noto Serif Balinese": [1, 1e3, 1069, -726, 0, 481],
      "Noto Serif Bengali": [1, 1e3, 1092, -502, 0, 482, 512],
      "Noto Serif Devanagari": [1, 1e3, 930, -625, 0, 482, 516],
      "Noto Serif Display": [1, 1e3, 1069, -293, 0, 476, 506],
      "Noto Serif Dives Akuru": [1, 1e3, 1069, -710, 0, 488],
      "Noto Serif Dogra": [1, 1e3, 1130, -364, 0, 478],
      "Noto Serif Ethiopic": [1, 1e3, 1069, -293, 0, 481, 512],
      "Noto Serif Georgian": [1, 1e3, 1068, -292, 0, 481, 512],
      "Noto Serif Grantha": [1, 1e3, 1290, -534, 0, 481],
      "Noto Serif Gujarati": [1, 1e3, 997, -450, 0, 488, 518],
      "Noto Serif Gurmukhi": [1, 1e3, 1006, -428, 0, 481, 512],
      "Noto Serif HK": [1, 1e3, 1151, -286, 0, 492, 514],
      "Noto Serif Hebrew": [1, 1e3, 896, -290, 0, 481, 512],
      "Noto Serif Hentaigana": [1, 1e3, 1151, -286, 0, 509, 568],
      "Noto Serif JP": [1, 1e3, 1151, -286, 0, 492, 514],
      "Noto Serif KR": [1, 1e3, 1151, -286, 0, 492, 514],
      "Noto Serif Kannada": [1, 1e3, 910, -710, 0, 476, 509],
      "Noto Serif Khitan Small Script": [1, 1e3, 2300, -1700, 0, 534],
      "Noto Serif Khmer": [1, 1e3, 1069, -293, 0, 481, 512],
      "Noto Serif Khojki": [1, 1e3, 1409, -447, 0, 482, 512],
      "Noto Serif Lao": [1, 1e3, 1174, -482, 0, 481, 512],
      "Noto Serif Makasar": [1, 1e3, 1069, -293, 0, 472],
      "Noto Serif Malayalam": [1, 1e3, 864, -383, 0, 489, 519],
      "Noto Serif Myanmar": [1, 1e3, 1239, -1260, 0, 558, 559],
      "Noto Serif NP Hmong": [1, 1e3, 1068, -292, 0, 481, 512],
      "Noto Serif Old Uyghur": [1, 1e3, 1069, -313, 0, 472],
      "Noto Serif Oriya": [1, 1e3, 917, -492, 0, 503, 537],
      "Noto Serif Ottoman Siyaq": [1, 1e3, 1069, -634, 0, 481],
      "Noto Serif SC": [1, 1e3, 1151, -286, 0, 492, 514],
      "Noto Serif Sinhala": [1, 1e3, 997, -307, 0, 519, 549],
      "Noto Serif TC": [1, 1e3, 1151, -286, 0, 492, 514],
      "Noto Serif Tamil": [1, 1e3, 1069, -492, 0, 481, 512],
      "Noto Serif Tangut": [1, 1e3, 856, -150, 0, 518],
      "Noto Serif Telugu": [1, 1e3, 869, -483, 0, 485, 515],
      "Noto Serif Thai": [1, 1e3, 1064, -534, 0, 481, 512],
      "Noto Serif Tibetan": [1, 1e3, 1466, -1349, 0, 480, 510],
      "Noto Serif Todhri": [1, 1024, 1069, -293, 0, 481],
      "Noto Serif Toto": [1, 1e3, 925, -378, 0, 481, 512],
      "Noto Serif Vithkuqi": [1, 1e3, 1069, -293, 0, 481, 512],
      "Noto Serif Yezidi": [1, 1e3, 1068, -292, 0, 481, 512],
      "Noto Traditional Nushu": [0, 1e3, 1055, -117, 0, 527, 557],
      "Noto Znamenny Musical Notation": [0, 1e3, 995, -292, 0, 472],
      "Nova Cut": [3, 2048, 1966, -506, 0, 1011],
      "Nova Flat": [3, 2048, 1966, -506, 0, 994],
      "Nova Mono": [2, 2048, 2215, -639, 0, 1150],
      "Nova Oval": [3, 2048, 1966, -506, 0, 995],
      "Nova Round": [3, 2048, 1966, -506, 0, 994],
      "Nova Script": [3, 2048, 1966, -506, 0, 1003],
      "Nova Slim": [3, 2048, 1966, -506, 0, 995],
      "Nova Square": [3, 2048, 1966, -506, 0, 994],
      Numans: [0, 2048, 1853, -553, 0, 1093],
      Nunito: [0, 1e3, 1011, -353, 0, 452, 470],
      "Nunito Sans": [0, 1e3, 1011, -353, 0, 452, 470],
      "Nuosu SIL": [0, 2048, 2200, -500, 0, 866],
      "Odibee Sans": [3, 1e3, 858, -250, 0, 315],
      "Odor Mean Chey": [1, 2048, 2500, -1200, 0, 918],
      Offside: [3, 1e3, 996, -265, 0, 530],
      Oi: [3, 1e3, 1070, -510, 0, 805],
      Ojuju: [0, 1e3, 1130, -276, 0, 431, 447],
      "Old Standard TT": [1, 1e3, 762, -238, 236, 439, 451],
      Oldenburg: [3, 2048, 2020, -540, 9, 1101],
      Ole: [4, 1e3, 880, -380, 0, 278],
      "Oleo Script": [3, 1e3, 1004, -379, 0, 383, 415],
      "Oleo Script Swash Caps": [3, 1e3, 1004, -379, 0, 387, 419],
      Onest: [0, 1e3, 970, -305, 0, 469, 483],
      "Oooh Baby": [4, 1e3, 900, -325, 0, 364],
      "Open Sans": [0, 2048, 2189, -600, 0, 960, 1030],
      Oranienbaum: [1, 1e3, 895, -260, 0, 401],
      Orbit: [0, 1e3, 1160, -288, 0, 598],
      Orbitron: [0, 1e3, 1011, -243, 0, 553, 563],
      Oregano: [3, 2048, 1975, -669, 0, 678],
      "Orelega One": [3, 4096, 3296, -801, 369, 1844],
      Orienta: [0, 1e3, 960, -235, 0, 482],
      "Original Surfer": [3, 2048, 2036, -526, 0, 962],
      Oswald: [0, 1e3, 1193, -289, 0, 363, 411],
      Outfit: [0, 1e3, 1e3, -260, 0, 445, 461],
      "Over the Rainbow": [4, 1024, 1412, -677, 0, 470],
      Overlock: [3, 1e3, 966, -254, 0, 405, 421],
      "Overlock SC": [3, 1e3, 966, -254, 0, 443],
      Overpass: [0, 2e3, 1766, -766, 0, 898, 942],
      "Overpass Mono": [2, 2e3, 1766, -766, 0, 1232, 1232],
      Ovo: [1, 2048, 1770, -534, 0, 903],
      Oxanium: [3, 1e3, 790, -210, 250, 463, 478],
      Oxygen: [0, 2048, 2103, -483, 0, 923, 977],
      "Oxygen Mono": [2, 2048, 2015, -672, 0, 1229],
      "PT Mono": [2, 1e3, 885, -235, 0, 600],
      "PT Sans": [0, 1e3, 1018, -276, 0, 431, 431],
      "PT Sans Caption": [0, 1e3, 1018, -276, 0, 499, 495],
      "PT Sans Narrow": [0, 1e3, 1018, -276, 0, 347, 358],
      "PT Serif": [1, 1e3, 1039, -286, 0, 448, 484],
      "PT Serif Caption": [1, 1e3, 1039, -286, 0, 504],
      Pacifico: [4, 1e3, 1303, -453, 0, 423],
      Padauk: [0, 1024, 1010, -500, 0, 434, 469],
      "Padyakke Expanded One": [1, 1e3, 813, -628, 0, 674],
      Palanquin: [0, 1e3, 1320, -491, 0, 428, 450],
      "Palanquin Dark": [0, 1e3, 1320, -491, 0, 450, 478],
      "Palette Mosaic": [3, 1e3, 1160, -288, 0, 636],
      Pangolin: [4, 1e3, 937, -312, 0, 418],
      Paprika: [3, 1e3, 1145, -274, 0, 532],
      Parastoo: [1, 2727, 2635, -1200, 0, 965, 994],
      Parisienne: [4, 2048, 1875, -915, 0, 769],
      Parkinsans: [0, 1e3, 1050, -350, 0, 505, 518],
      "Passero One": [3, 2048, 1820, -618, 0, 815],
      "Passion One": [3, 1e3, 835, -266, 0, 372, 417],
      "Passions Conflict": [4, 1e3, 750, -350, 0, 262],
      "Pathway Extreme": [0, 1e3, 1070, -286, 0, 495, 543],
      "Pathway Gothic One": [0, 1e3, 954, -198, 0, 308],
      "Patrick Hand": [4, 1e3, 1042, -312, 0, 363],
      "Patrick Hand SC": [4, 1e3, 1042, -312, 0, 368],
      Pattaya: [0, 2048, 2065, -777, 0, 803],
      "Patua One": [3, 1e3, 972, -247, 0, 443],
      Pavanam: [0, 1e3, 952, -339, 0, 391],
      "Paytone One": [0, 1e3, 1113, -283, 0, 505],
      Peddana: [1, 750, 703, -518, 0, 235],
      Peralta: [1, 2048, 2004, -647, 0, 1171],
      "Permanent Marker": [4, 1024, 1136, -325, 31, 519],
      Petemoss: [4, 1e3, 800, -300, 0, 228],
      "Petit Formal Script": [4, 2048, 2033, -527, 0, 1108],
      Petrona: [1, 1e3, 858, -270, 0, 434, 459],
      Phetsarath: [0, 2048, 2123, -857, 0, 133, 132],
      Philosopher: [0, 1e3, 900, -220, 0, 427, 444],
      Phudu: [3, 1e3, 1025, -200, 0, 463, 452],
      Piazzolla: [1, 1e3, 1110, -310, 0, 445, 453],
      Piedra: [3, 1e3, 973, -328, 0, 401],
      "Pinyon Script": [4, 2048, 1768, -787, 0, 731],
      "Pirata One": [3, 1e3, 1006, -279, 0, 351],
      "Pixelify Sans": [3, 1e3, 920, -280, 0, 502, 517],
      Plaster: [3, 2048, 2e3, -560, 0, 1411],
      Platypi: [1, 1e3, 1125, -251, 0, 495, 523],
      Play: [0, 1e3, 937, -220, 0, 450, 472],
      Playball: [3, 1e3, 950, -300, 0, 382],
      Playfair: [1, 1240, 1098, -390, 0, 540, 535],
      "Playfair Display": [1, 1e3, 1082, -251, 0, 452, 463],
      "Playfair Display SC": [1, 1e3, 1082, -251, 0, 549, 569],
      "Playpen Sans": [4, 1e3, 1170, -340, 0, 491, 517],
      "Playpen Sans Arabic": [4, 1e3, 1100, -550, 0, 491, 517],
      "Playpen Sans Deva": [4, 1e3, 1280, -750, 0, 491, 517],
      "Playpen Sans Hebrew": [4, 1e3, 1070, -460, 0, 491, 517],
      "Playpen Sans Thai": [4, 1e3, 1363, -380, 0, 491, 517],
      "Playwrite AR": [4, 1e3, 1508, -571, 0, 529],
      "Playwrite AR Guides": [4, 1e3, 1508, -571, 0, 529],
      "Playwrite AT": [4, 1e3, 1275, -375, 0, 532],
      "Playwrite AT Guides": [4, 1e3, 1275, -375, 0, 531],
      "Playwrite AU NSW": [4, 1e3, 1428, -504, 0, 508],
      "Playwrite AU NSW Guides": [4, 1e3, 1428, -504, 0, 508],
      "Playwrite AU QLD": [4, 1e3, 1428, -504, 0, 519],
      "Playwrite AU QLD Guides": [4, 1e3, 1428, -504, 0, 518],
      "Playwrite AU SA": [4, 1e3, 1413, -492, 0, 509],
      "Playwrite AU SA Guides": [4, 1e3, 1413, -492, 0, 508],
      "Playwrite AU TAS": [4, 1e3, 1428, -504, 0, 507],
      "Playwrite AU TAS Guides": [4, 1e3, 1428, -504, 0, 506],
      "Playwrite AU VIC": [4, 1e3, 1428, -504, 0, 517],
      "Playwrite AU VIC Guides": [4, 1e3, 1428, -504, 0, 517],
      "Playwrite BE VLG": [4, 1e3, 1428, -504, 0, 525],
      "Playwrite BE VLG Guides": [4, 1e3, 1428, -504, 0, 525],
      "Playwrite BE WAL": [4, 1e3, 1924, -922, 0, 546],
      "Playwrite BE WAL Guides": [4, 1e3, 1924, -922, 0, 546],
      "Playwrite BR": [4, 1e3, 1588, -639, 0, 531],
      "Playwrite BR Guides": [4, 1e3, 1588, -639, 0, 531],
      "Playwrite CA": [4, 1e3, 1423, -500, 0, 527],
      "Playwrite CA Guides": [4, 1e3, 1423, -500, 0, 527],
      "Playwrite CL": [4, 1e3, 1591, -641, 0, 532],
      "Playwrite CL Guides": [4, 1e3, 1591, -641, 0, 532],
      "Playwrite CO": [4, 1e3, 1452, -525, 0, 527],
      "Playwrite CO Guides": [4, 1e3, 1452, -525, 0, 526],
      "Playwrite CU": [4, 1e3, 1569, -623, 0, 532],
      "Playwrite CU Guides": [4, 1e3, 1569, -623, 0, 532],
      "Playwrite CZ": [4, 1e3, 1410, -489, 0, 540],
      "Playwrite CZ Guides": [4, 1e3, 1410, -489, 0, 540],
      "Playwrite DE Grund": [4, 1e3, 1330, -421, 0, 502],
      "Playwrite DE Grund Guides": [4, 1e3, 1330, -421, 0, 502],
      "Playwrite DE LA": [4, 1e3, 1330, -421, 0, 520],
      "Playwrite DE LA Guides": [4, 1e3, 1330, -421, 0, 520],
      "Playwrite DE SAS": [4, 1e3, 1291, -388, 0, 532],
      "Playwrite DE SAS Guides": [4, 1e3, 1291, -388, 0, 532],
      "Playwrite DE VA": [4, 1e3, 1402, -482, 0, 535],
      "Playwrite DE VA Guides": [4, 1e3, 1402, -482, 0, 534],
      "Playwrite DK Loopet": [4, 1e3, 1275, -375, 0, 503],
      "Playwrite DK Loopet Guides": [4, 1e3, 1275, -375, 0, 503],
      "Playwrite DK Uloopet": [4, 1e3, 1275, -375, 0, 498],
      "Playwrite DK Uloopet Guides": [4, 1e3, 1275, -375, 0, 498],
      "Playwrite ES": [4, 1e3, 1428, -504, 0, 519],
      "Playwrite ES Deco": [4, 1e3, 1428, -504, 0, 526],
      "Playwrite ES Deco Guides": [4, 1e3, 1428, -504, 0, 526],
      "Playwrite ES Guides": [4, 1e3, 1428, -504, 0, 518],
      "Playwrite FR Moderne": [4, 1e3, 1550, -607, 0, 513],
      "Playwrite FR Moderne Guides": [4, 1e3, 1550, -607, 0, 513],
      "Playwrite FR Trad": [4, 1e3, 1927, -925, 0, 545],
      "Playwrite FR Trad Guides": [4, 1e3, 1927, -925, 0, 545],
      "Playwrite GB J": [4, 1e3, 1275, -375, 0, 505],
      "Playwrite GB J Guides": [4, 1e3, 1275, -375, 0, 505],
      "Playwrite GB S": [4, 1e3, 1275, -375, 0, 502],
      "Playwrite GB S Guides": [4, 1e3, 1275, -375, 0, 501],
      "Playwrite HR": [4, 1e3, 1280, -379, 0, 524],
      "Playwrite HR Guides": [4, 1e3, 1280, -379, 0, 523],
      "Playwrite HR Lijeva": [4, 1e3, 1280, -379, 0, 524],
      "Playwrite HR Lijeva Guides": [4, 1e3, 1280, -379, 0, 523],
      "Playwrite HU": [4, 1e3, 1362, -448, 0, 527],
      "Playwrite HU Guides": [4, 1e3, 1362, -448, 0, 526],
      "Playwrite ID": [4, 1e3, 1964, -956, 0, 541],
      "Playwrite ID Guides": [4, 1e3, 1964, -956, 0, 541],
      "Playwrite IE": [4, 1e3, 1405, -484, 0, 527],
      "Playwrite IE Guides": [4, 1e3, 1405, -484, 0, 527],
      "Playwrite IN": [4, 1e3, 1456, -528, 0, 534],
      "Playwrite IN Guides": [4, 1e3, 1456, -528, 0, 534],
      "Playwrite IS": [4, 1e3, 1275, -375, 0, 506],
      "Playwrite IS Guides": [4, 1e3, 1275, -375, 0, 505],
      "Playwrite IT Moderna": [4, 1e3, 1275, -375, 0, 505],
      "Playwrite IT Moderna Guides": [4, 1e3, 1275, -375, 0, 505],
      "Playwrite IT Trad": [4, 1e3, 1378, -462, 0, 523],
      "Playwrite IT Trad Guides": [4, 1e3, 1378, -462, 0, 523],
      "Playwrite MX": [4, 1e3, 1428, -504, 0, 526],
      "Playwrite MX Guides": [4, 1e3, 1428, -504, 0, 525],
      "Playwrite NG Modern": [4, 1e3, 1428, -504, 0, 506],
      "Playwrite NG Modern Guides": [4, 1e3, 1428, -504, 0, 506],
      "Playwrite NL": [4, 1e3, 1762, -786, 0, 537],
      "Playwrite NL Guides": [4, 1e3, 1762, -786, 0, 537],
      "Playwrite NO": [4, 1e3, 1391, -473, 0, 517],
      "Playwrite NO Guides": [4, 1e3, 1391, -473, 0, 516],
      "Playwrite NZ": [4, 1e3, 1275, -375, 0, 502],
      "Playwrite NZ Basic": [4, 1e3, 1275, -375, 0, 489],
      "Playwrite NZ Basic Guides": [4, 1e3, 1275, -375, 0, 489],
      "Playwrite NZ Guides": [4, 1e3, 1275, -375, 0, 501],
      "Playwrite PE": [4, 1e3, 1428, -504, 0, 526],
      "Playwrite PE Guides": [4, 1e3, 1428, -504, 0, 526],
      "Playwrite PL": [4, 1e3, 1411, -490, 0, 518],
      "Playwrite PL Guides": [4, 1e3, 1411, -490, 0, 518],
      "Playwrite PT": [4, 1e3, 1527, -588, 0, 529],
      "Playwrite PT Guides": [4, 1e3, 1527, -588, 0, 529],
      "Playwrite RO": [4, 1e3, 1428, -504, 0, 526],
      "Playwrite RO Guides": [4, 1e3, 1428, -504, 0, 525],
      "Playwrite SK": [4, 1e3, 1410, -489, 0, 540],
      "Playwrite SK Guides": [4, 1e3, 1410, -489, 0, 540],
      "Playwrite TZ": [4, 1e3, 1428, -504, 0, 522],
      "Playwrite TZ Guides": [4, 1e3, 1428, -504, 0, 522],
      "Playwrite US Modern": [4, 1e3, 1352, -440, 0, 511],
      "Playwrite US Modern Guides": [4, 1e3, 1352, -440, 0, 511],
      "Playwrite US Trad": [4, 1e3, 1428, -504, 0, 527],
      "Playwrite US Trad Guides": [4, 1e3, 1428, -504, 0, 527],
      "Playwrite VN": [4, 1e3, 1743, -769, 0, 536],
      "Playwrite VN Guides": [4, 1e3, 1743, -769, 0, 536],
      "Playwrite ZA": [4, 1e3, 1428, -504, 0, 516],
      "Playwrite ZA Guides": [4, 1e3, 1428, -504, 0, 516],
      Pliant: [0, 1e3, 950, -250, 0, 450, 496],
      "Plus Jakarta Sans": [0, 1e3, 1038, -222, 0, 468, 484],
      Pochaevsk: [3, 1e3, 1051, -400, 0, 423],
      Podkova: [1, 1e3, 859, -249, 0, 452, 478],
      "Poetsen One": [3, 1e3, 1e3, -200, 0, 473],
      "Poiret One": [3, 1e3, 962, -208, 0, 428],
      "Poller One": [3, 2048, 1920, -514, 0, 1272],
      "Poltawski Nowy": [1, 1e3, 1e3, -300, 0, 449, 470],
      Poly: [1, 1e3, 964, -224, 0, 446],
      Pompiere: [3, 2048, 1918, -543, 0, 618],
      Ponnala: [3, 1024, 938, -861, 0, 354],
      Ponomar: [3, 1e3, 1150, -460, 0, 422],
      "Pontano Sans": [0, 2048, 2025, -599, 0, 860, 885],
      "Poor Story": [3, 1024, 819, -205, 256, 462],
      Poppins: [0, 1e3, 1050, -350, 100, 500, 515],
      "Port Lligat Sans": [0, 1e3, 860, -211, 0, 402],
      "Port Lligat Slab": [1, 1e3, 860, -211, 0, 401],
      "Potta One": [3, 1e3, 1160, -288, 0, 559],
      "Pragati Narrow": [0, 1e3, 1158, -534, 0, 336, 362],
      Praise: [4, 1e3, 850, -350, 0, 327],
      Prata: [1, 1e3, 993, -362, 0, 481],
      Preahvihear: [0, 2048, 2500, -1200, 0, 1067],
      "Press Start 2P": [3, 1e3, 1e3, 0, 0, 1e3],
      Pridi: [1, 1e3, 1100, -450, 0, 480, 485],
      "Princess Sofia": [4, 1024, 1010, -574, 0, 365],
      Prociono: [1, 1e3, 1008, -212, 0, 429],
      Prompt: [0, 1e3, 1090, -422, 0, 499, 507],
      "Prosto One": [3, 1e3, 940, -295, 0, 562],
      "Protest Guerrilla": [3, 1e3, 960, -240, 0, 431],
      "Protest Revolution": [3, 1e3, 960, -240, 0, 431],
      "Protest Riot": [3, 1e3, 960, -240, 0, 427],
      "Protest Strike": [3, 1e3, 960, -240, 0, 431],
      "Proza Libre": [0, 2048, 1996, -800, 0, 992, 1050],
      "Public Sans": [0, 2e3, 1900, -450, 0, 935, 959],
      "Puppies Play": [4, 1e3, 750, -250, 0, 236],
      Puritan: [0, 1024, 881, -256, 0, 431, 430],
      "Purple Purse": [3, 2048, 1870, -690, 0, 930],
      Qahiri: [0, 750, 600, -250, 0, 192],
      Quando: [1, 2048, 2030, -530, 0, 1120],
      Quantico: [0, 1e3, 1063, -367, 0, 473, 485],
      Quattrocento: [1, 1e3, 848, -260, 0, 452, 464],
      "Quattrocento Sans": [0, 1e3, 848, -260, 0, 433, 435],
      Questrial: [0, 1e3, 820, -210, 0, 444],
      Quicksand: [0, 1e3, 1e3, -250, 0, 465, 489],
      Quintessential: [4, 2048, 2341, -799, 0, 809],
      Qwigley: [4, 1e3, 750, -500, 0, 252],
      "Qwitcher Grypen": [4, 1e3, 800, -300, 0, 242, 267],
      REM: [0, 1e3, 980, -270, 0, 478, 508],
      "Racing Sans One": [3, 1e3, 976, -284, 0, 462],
      "Radio Canada": [0, 1e3, 945, -255, 0, 466, 485],
      "Radio Canada Big": [0, 1e3, 995, -305, 0, 446, 457],
      Radley: [1, 2048, 1973, -615, 0, 902],
      Rajdhani: [0, 1e3, 930, -346, 0, 406, 415],
      Rakkas: [3, 1e3, 1046, -445, 0, 398],
      Raleway: [0, 1e3, 940, -234, 0, 463, 481],
      "Raleway Dots": [3, 1e3, 918, -213, 0, 453],
      Ramabhadra: [0, 830, 1101, -474, 0, 396],
      Ramaraja: [1, 750, 741, -544, 0, 276],
      Rambla: [0, 1e3, 929, -295, 0, 409, 421],
      "Rammetto One": [3, 2048, 2437, -1022, 0, 1289],
      "Rampart One": [3, 1e3, 1160, -288, 0, 533],
      Ramsina: [1, 2048, 1560, -689, 0, 639],
      Ranchers: [3, 1e3, 1045, -205, 0, 381],
      Rancho: [4, 1024, 919, -329, 24, 311],
      Ranga: [3, 2218, 2218, -1027, 0, 663, 703],
      Rasa: [1, 1e3, 728, -272, 218, 396, 404],
      Rationale: [0, 1e3, 903, -250, 0, 360],
      "Ravi Prakash": [3, 1024, 938, -684, 0, 411],
      "Readex Pro": [0, 1e3, 1e3, -250, 0, 483, 513],
      Recursive: [0, 1e3, 950, -250, 0, 510, 510],
      "Red Hat Display": [0, 1e3, 1018, -305, 0, 442, 464],
      "Red Hat Mono": [2, 1e3, 1018, -305, 0, 600, 600],
      "Red Hat Text": [0, 1e3, 1018, -305, 0, 447, 495],
      "Red Rose": [3, 1e3, 937, -312, 0, 485, 492],
      Redacted: [3, 1e3, 800, -200, 0, 317],
      "Redacted Script": [3, 1e3, 800, -200, 0, 464, 464],
      Redaction: [1, 1e3, 900, -300, 0, 443, 484],
      "Redaction 10": [1, 1e3, 900, -300, 0, 442, 484],
      "Redaction 100": [3, 1e3, 900, -300, 0, 436, 464],
      "Redaction 20": [1, 1e3, 900, -300, 0, 441, 482],
      "Redaction 35": [3, 1e3, 900, -300, 0, 442, 484],
      "Redaction 50": [3, 1e3, 900, -300, 0, 444, 481],
      "Redaction 70": [3, 1e3, 900, -300, 0, 443, 489],
      "Reddit Mono": [2, 2048, 2068, -592, 0, 1152, 1152],
      "Reddit Sans": [0, 2048, 2068, -592, 0, 918, 954],
      "Reddit Sans Condensed": [0, 2048, 2068, -592, 0, 816, 860],
      Redressed: [4, 2048, 1907, -494, 0, 735],
      "Reem Kufi": [0, 1e3, 1100, -400, 0, 432, 455],
      "Reem Kufi Fun": [0, 1e3, 1100, -400, 0, 432, 455],
      "Reem Kufi Ink": [0, 1e3, 1100, -400, 0, 432],
      "Reenie Beanie": [4, 1e3, 750, -250, 0, 339],
      "Reggae One": [3, 1e3, 1160, -288, 0, 538],
      "Rethink Sans": [0, 1e3, 992, -310, 0, 467, 450],
      Revalia: [3, 2048, 2146, 382, 0, 1329],
      "Rhodium Libre": [1, 1e3, 1100, -610, 0, 505],
      Ribeye: [3, 2048, 2130, -668, 0, 1096],
      "Ribeye Marrow": [3, 2048, 2130, -668, 0, 1096],
      Righteous: [3, 2048, 2017, -526, 0, 966],
      Risque: [3, 2048, 1853, -514, 0, 884],
      "Road Rage": [3, 1e3, 850, -250, 0, 260],
      Roboto: [0, 2048, 1900, -500, 0, 911, 926],
      "Roboto Condensed": [0, 2048, 1900, -500, 0, 811, 826],
      "Roboto Flex": [0, 2048, 1900, -500, 0, 908],
      "Roboto Mono": [2, 2048, 2146, -555, 0, 1229, 1229],
      "Roboto Serif": [1, 1e3, 927, -244, 0, 516, 543],
      "Roboto Slab": [1, 2048, 2146, -555, 0, 972, 984],
      Rochester: [4, 2048, 2109, -528, 0, 687],
      "Rock 3D": [3, 1e3, 1160, -288, 0, 686],
      "Rock Salt": [4, 1024, 1623, -788, 32, 643],
      "RocknRoll One": [0, 1e3, 1160, -288, 0, 523],
      Rokkitt: [1, 1e3, 817, -320, 0, 423, 437],
      Romanesco: [4, 2048, 1866, -483, 0, 495],
      "Ropa Sans": [0, 1e3, 841, -231, 0, 377],
      Rosario: [0, 1e3, 977, -235, 0, 422, 422],
      Rosarivo: [1, 1e3, 979, -424, 0, 476],
      "Rouge Script": [4, 1250, 1050, -419, 0, 372],
      Rowdies: [3, 1e3, 997, -245, 0, 487, 506],
      "Rozha One": [1, 1e3, 998, -422, 0, 467],
      Rubik: [0, 1e3, 935, -250, 0, 468, 501],
      "Rubik 80s Fade": [3, 1e3, 935, -250, 0, 528],
      "Rubik Beastly": [3, 1e3, 935, -250, 0, 528],
      "Rubik Broken Fax": [3, 1e3, 935, -250, 0, 528],
      "Rubik Bubbles": [3, 1e3, 935, -250, 0, 528],
      "Rubik Burned": [3, 1e3, 935, -250, 0, 528],
      "Rubik Dirt": [3, 1e3, 935, -250, 0, 528],
      "Rubik Distressed": [3, 1e3, 935, -250, 0, 528],
      "Rubik Doodle Shadow": [3, 1e3, 935, -250, 0, 528],
      "Rubik Doodle Triangles": [3, 1e3, 935, -250, 0, 528],
      "Rubik Gemstones": [3, 1e3, 935, -250, 0, 528],
      "Rubik Glitch": [3, 1e3, 935, -250, 0, 528],
      "Rubik Glitch Pop": [3, 1e3, 935, -250, 0, 528],
      "Rubik Iso": [3, 1e3, 935, -250, 0, 528],
      "Rubik Lines": [3, 1e3, 935, -250, 0, 528],
      "Rubik Maps": [3, 1e3, 935, -250, 0, 528],
      "Rubik Marker Hatch": [3, 1e3, 935, -250, 0, 528],
      "Rubik Maze": [3, 1e3, 935, -250, 0, 528],
      "Rubik Microbe": [3, 1e3, 935, -250, 0, 528],
      "Rubik Mono One": [0, 1e3, 932, -306, 0, 850],
      "Rubik Moonrocks": [3, 1e3, 935, -250, 0, 528],
      "Rubik Pixels": [3, 1e3, 935, -250, 0, 528],
      "Rubik Puddles": [3, 1e3, 935, -250, 0, 528],
      "Rubik Scribble": [3, 1e3, 935, -250, 0, 528],
      "Rubik Spray Paint": [3, 1e3, 935, -250, 0, 528],
      "Rubik Storm": [3, 1e3, 935, -250, 0, 528],
      "Rubik Vinyl": [3, 1e3, 935, -250, 0, 528],
      "Rubik Wet Paint": [3, 1e3, 935, -250, 0, 528],
      Ruda: [0, 1e3, 922, -295, 0, 462, 478],
      Rufina: [1, 1e3, 945, -290, 0, 466, 473],
      "Ruge Boogie": [4, 1e3, 875, -375, 0, 309],
      Ruluko: [0, 1e3, 914, -241, 0, 412],
      "Rum Raisin": [0, 2048, 2013, -629, 0, 725],
      "Ruslan Display": [3, 1e3, 688, -397, 0, 610],
      "Russo One": [0, 1e3, 926, -279, 0, 516],
      Ruthie: [4, 1e3, 800, -450, 0, 292],
      Ruwudu: [1, 1e3, 867, -741, 0, 417, 444],
      Rye: [3, 2048, 2020, -540, 0, 1081],
      "SN Pro": [0, 1e3, 985, -315, 0, 445, 467],
      "STIX Two Math": [1, 1e3, 762, -238, 250, 426],
      "STIX Two Text": [1, 1e3, 762, -238, 250, 426, 471],
      SUSE: [0, 1e3, 980, -280, 0, 439, 452],
      "SUSE Mono": [0, 1e3, 980, -280, 0, 600, 600],
      Sacramento: [4, 2048, 1905, -1084, 0, 672],
      Sahitya: [1, 1e3, 1106, -447, 0, 411, 415],
      Sail: [3, 1e3, 860, -294, 0, 402],
      Saira: [0, 1e3, 1135, -439, 0, 462, 475],
      "Saira Condensed": [0, 1e3, 1135, -439, 0, 353, 357],
      "Saira Extra Condensed": [0, 1e3, 1135, -439, 0, 301, 309],
      "Saira Semi Condensed": [0, 1e3, 1135, -439, 0, 409, 419],
      "Saira Stencil": [3, 1e3, 1135, -439, 0, 462, 475],
      Salsa: [3, 1e3, 974, -252, 0, 458],
      Sanchez: [1, 1e3, 1004, -274, 0, 491],
      Sancreek: [3, 2048, 2104, -738, 0, 953],
      "Sankofa Display": [0, 1e3, 1e3, -200, 0, 395],
      Sansation: [0, 2048, 1854, -438, 0, 932, 923],
      Sansita: [0, 1e3, 1020, -180, 0, 401, 431],
      "Sansita Swashed": [3, 1e3, 1020, -180, 0, 415, 451],
      Sarabun: [0, 1e3, 1068, -232, 0, 435, 454],
      Sarala: [0, 2048, 2398, -941, 0, 932, 978],
      Sarina: [3, 2048, 1916, -644, 0, 1284],
      Sarpanch: [0, 1e3, 1050, -350, 0, 499, 524],
      "Sassy Frass": [4, 1e3, 800, -300, 0, 224],
      Satisfy: [4, 1024, 957, -501, 17, 389],
      Savate: [0, 1e3, 1015, -285, 0, 452, 466],
      "Sawarabi Gothic": [0, 1e3, 1110, -272, 90, 460],
      "Sawarabi Mincho": [1, 1e3, 1070, -319, 90, 480],
      Scada: [0, 1e3, 955, -289, 0, 438, 460],
      "Scheherazade New": [1, 2048, 2750, -1427, 0, 770, 833],
      "Schibsted Grotesk": [0, 2048, 2e3, -528, 0, 954, 1003],
      Schoolbell: [4, 1024, 1019, -383, 24, 416],
      "Science Gothic": [0, 2e3, 2176, -776, 0, 1132, 1216],
      "Scope One": [1, 1e3, 928, -455, 0, 457],
      "Scoutie Sans": [0, 2e3, 2e3, -600, 0, 920, 933],
      "Seaweed Script": [3, 1024, 969, -421, 0, 372],
      "Secular One": [0, 1e3, 1022, -433, 0, 480],
      Sedan: [1, 1e3, 950, -250, 0, 443],
      "Sedan SC": [1, 1e3, 950, -250, 0, 443],
      "Sedgwick Ave": [4, 1e3, 937, -312, 0, 423],
      "Sedgwick Ave Display": [4, 1e3, 937, -312, 0, 417],
      "Segoe UI": [0, 2048, 2210, -514, 0, 908, 973],
      Sekuya: [3, 1e3, 1e3, -300, 0, 841],
      Sen: [0, 1024, 962, -270, 0, 490, 503],
      "Send Flowers": [4, 1e3, 975, -350, 0, 365],
      Sevillana: [3, 2048, 2062, -717, 0, 769],
      "Seymour One": [0, 2048, 2015, -559, 0, 1468],
      "Shadows Into Light": [4, 1024, 1203, -442, 0, 386],
      "Shadows Into Light Two": [4, 1024, 1145, -341, 0, 411],
      Shafarik: [3, 1e3, 1080, -462, 0, 423],
      Shalimar: [4, 1e3, 800, -420, 0, 236],
      "Shantell Sans": [3, 1e3, 1020, -320, 0, 505, 542],
      Shanti: [0, 2048, 2012, -599, 0, 905],
      Share: [0, 1e3, 885, -242, 0, 404, 425],
      "Share Tech": [0, 1e3, 885, -242, 0, 399],
      "Share Tech Mono": [2, 1e3, 885, -242, 0, 540],
      "Shippori Antique": [0, 1e3, 1160, -288, 0, 487],
      "Shippori Antique B1": [0, 1e3, 1160, -288, 0, 487],
      "Shippori Mincho": [1, 1e3, 1160, -288, 0, 478, 498],
      "Shippori Mincho B1": [1, 1e3, 1160, -288, 0, 478, 498],
      Shizuru: [3, 1e3, 1160, -288, 0, 547],
      Shojumaru: [3, 2048, 2020, -692, 0, 1393],
      "Short Stack": [4, 2048, 1913, -609, 0, 1186],
      Shrikhand: [3, 1e3, 1026, -432, 0, 533],
      Siemreap: [0, 2048, 2500, -1200, 67, 1359],
      Sigmar: [3, 1e3, 1172, -466, 0, 541],
      "Sigmar One": [3, 1e3, 1172, -466, 0, 623],
      Signika: [0, 2e3, 1880, -584, 0, 855, 874],
      "Signika Negative": [0, 2e3, 1880, -584, 0, 853, 872],
      Silkscreen: [3, 1e3, 1030, -250, 0, 667, 773],
      Simonetta: [3, 2048, 1970, -594, 0, 829],
      "Single Day": [3, 1024, 779, -245, 256, 399],
      Sintony: [0, 1e3, 995, -308, 0, 492, 494],
      "Sirin Stencil": [3, 2048, 2380, -604, 0, 835],
      Sirivennela: [0, 1200, 927, -513, 0, 390],
      "Six Caps": [0, 2048, 2263, -432, 0, 408],
      Sixtyfour: [2, 1024, 896, -128, 0, 1024],
      "Sixtyfour Convergence": [2, 1024, 896, -128, 0, 1024],
      Skranji: [3, 1024, 1008, -383, 0, 468, 513],
      "Slabo 13px": [1, 780, 720, -240, 0, 371],
      "Slabo 27px": [1, 810, 750, -240, 0, 320],
      Slackey: [3, 1024, 1078, -351, 28, 629],
      "Slackside One": [4, 1e3, 1160, -288, 0, 418],
      Smokum: [3, 2048, 1986, -512, 0, 691],
      Smooch: [4, 1e3, 950, -450, 0, 350],
      "Smooch Sans": [0, 1e3, 900, -300, 0, 311, 319],
      Smythe: [3, 2048, 1883, -480, 0, 622],
      Sniglet: [3, 1e3, 956, -289, 0, 440],
      Snippet: [0, 1e3, 890, -261, 0, 450],
      "Snowburst One": [3, 2048, 2134, -454, 0, 1163],
      "Sofadi One": [3, 1e3, 856, -310, 0, 491],
      Sofia: [4, 1e3, 1138, -438, 0, 440],
      "Sofia Sans": [0, 1e3, 900, -300, 0, 430, 436],
      "Sofia Sans Condensed": [0, 1e3, 900, -300, 0, 334, 353],
      "Sofia Sans Extra Condensed": [0, 1e3, 900, -300, 0, 272, 297],
      "Sofia Sans Semi Condensed": [0, 1e3, 900, -300, 0, 409, 417],
      Solitreo: [4, 1e3, 880, -550, 0, 420],
      Solway: [1, 1e3, 950, -250, 0, 493, 511],
      "Sometype Mono": [2, 1e3, 925, -275, 0, 580, 580],
      "Song Myung": [1, 1e3, 848, -152, 250, 443],
      Sono: [0, 2e3, 1824, -576, 0, 1238, 1238],
      "Sonsie One": [3, 2048, 2050, -600, 0, 1483],
      Sora: [0, 1e3, 970, -290, 0, 507, 517],
      "Sorts Mill Goudy": [1, 1e3, 960, -478, 0, 430],
      "Sour Gummy": [0, 1e3, 996, -296, 0, 475, 492],
      "Source Code Pro": [2, 1e3, 984, -273, 0, 600, 600],
      "Source Sans 3": [0, 1e3, 1024, -400, 0, 418, 443],
      "Source Serif 4": [1, 1e3, 1036, -335, 0, 479, 494],
      "Space Grotesk": [0, 1e3, 984, -292, 0, 489, 490],
      "Space Mono": [2, 1e3, 1120, -361, 0, 612, 612],
      "Special Elite": [3, 2048, 1440, -608, 0, 1070],
      "Special Gothic": [0, 1e3, 1005, -295, 0, 423, 453],
      "Special Gothic Condensed One": [0, 1e3, 1005, -295, 0, 328],
      "Special Gothic Expanded One": [0, 1e3, 1005, -295, 0, 590],
      Spectral: [1, 1e3, 1059, -463, 0, 446, 464],
      "Spectral SC": [1, 1e3, 1059, -463, 0, 446, 464],
      "Spicy Rice": [3, 2048, 2091, -733, 0, 868],
      Spinnaker: [0, 2048, 1920, -487, 0, 998],
      Spirax: [3, 1e3, 947, -288, 0, 425],
      Splash: [4, 1e3, 1050, -580, 0, 400],
      "Spline Sans": [0, 2e3, 1927, -473, 0, 904, 935],
      "Spline Sans Mono": [2, 2e3, 1927, -473, 0, 1200, 1200],
      "Squada One": [3, 1e3, 861, -196, 0, 369],
      "Square Peg": [4, 1e3, 920, -400, 0, 257],
      "Sree Krushnadevaraya": [1, 720, 1105, -378, 0, 286],
      Sriracha: [4, 1e3, 1220, -550, 0, 448],
      Srisakdi: [3, 1e3, 950, -250, 0, 412, 455],
      Staatliches: [3, 1e3, 950, -300, 0, 380],
      "Stack Sans Headline": [0, 1e3, 1e3, -300, 0, 462, 471],
      "Stack Sans Notch": [0, 1e3, 1e3, -300, 0, 464, 474],
      "Stack Sans Text": [0, 1e3, 1e3, -300, 0, 492, 501],
      Stalemate: [4, 2048, 1837, -1165, 0, 460],
      "Stalinist One": [3, 1e3, 1037, -439, 0, 888],
      "Stardos Stencil": [3, 2048, 1994, -831, 0, 908, 960],
      Stick: [0, 1e3, 1160, -288, 0, 467],
      "Stick No Bills": [0, 1e3, 940, -312, 0, 374, 390],
      "Stint Ultra Condensed": [1, 2048, 1829, -483, 0, 513],
      "Stint Ultra Expanded": [1, 2048, 1853, -483, 0, 1218],
      Stoke: [1, 2048, 2030, -530, 0, 1168],
      "Story Script": [0, 1e3, 959, -340, 0, 373],
      Strait: [0, 1e3, 901, -194, 0, 413],
      "Strichpunkt Sans": [0, 1e3, 1e3, -300, 0, 457, 474],
      "Style Script": [4, 1e3, 1e3, -520, 0, 299],
      Stylish: [0, 1e3, 821, -179, 250, 396],
      "Sue Ellen Francisco": [4, 1024, 1362, -634, 0, 286],
      "Suez One": [1, 1e3, 987, -319, 0, 475],
      "Sulphur Point": [0, 1e3, 790, -210, 0, 466, 468],
      Sumana: [1, 1e3, 1922, -1005, 0, 443, 473],
      Sunflower: [0, 1e3, 782, -218, 250, 421, 435],
      Sunshiney: [4, 1024, 1019, -306, 27, 353],
      "Supermercado One": [3, 2048, 1925, -527, 0, 898],
      Sura: [1, 2048, 2359, -872, 0, 902, 931],
      Suranna: [1, 780, 1101, -607, 0, 294],
      Suravaram: [1, 980, 1295, -794, 0, 350],
      Suwannaphum: [1, 2048, 2500, -1200, 0, 1001, 1014],
      "Swanky and Moo Moo": [4, 1024, 995, -507, 0, 424],
      Syncopate: [0, 2048, 1556, -426, 150, 1501, 1638],
      Syne: [0, 1e3, 925, -275, 0, 439, 548],
      "Syne Mono": [2, 1e3, 925, -275, 0, 550],
      "Syne Tactile": [3, 1e3, 925, -275, 0, 400],
      "TASA Explorer": [0, 1e3, 940, -260, 0, 461, 457],
      "TASA Orbiter": [0, 1e3, 940, -260, 0, 464, 462],
      "Tac One": [0, 1e3, 830, -200, 0, 360],
      Tagesschrift: [3, 1e3, 1e3, -300, 0, 459],
      Tahoma: [0, 2048, 2049, -423, 0, 917, 1044],
      "Tai Heritage Pro": [1, 2048, 2700, -1600, 0, 849, 931],
      Tajawal: [0, 1e3, 643, -357, 200, 422, 440],
      Tangerine: [4, 1e3, 750, -250, 0, 237, 259],
      Tapestry: [4, 1e3, 950, -300, 0, 434],
      Taprom: [3, 2048, 2500, -1200, 0, 755],
      Tauri: [0, 2048, 2040, -520, 0, 978],
      Taviraj: [1, 1e3, 1172, -534, 0, 466, 539],
      Teachers: [0, 1e3, 940, -260, 0, 431, 480],
      Teko: [0, 1e3, 958, -475, 0, 292, 392],
      Tektur: [3, 1e3, 1e3, -300, 0, 492, 497],
      Telex: [0, 1e3, 945, -260, 0, 464],
      "Tenali Ramakrishna": [0, 750, 661, -512, 0, 264],
      "Tenor Sans": [0, 1e3, 920, -250, 0, 487],
      "Text Me One": [0, 1e3, 952, -269, 0, 446],
      Texturina: [1, 1e3, 1260, -300, 0, 451, 458],
      Thasadith: [0, 1e3, 1005, -295, 0, 395, 428],
      "The Girl Next Door": [4, 1024, 1139, -748, 0, 477],
      "The Nautigal": [4, 1e3, 870, -330, 0, 251, 254],
      Tienne: [1, 2048, 2030, -724, 0, 1048, 1092],
      "TikTok Sans": [0, 1e3, 1e3, -300, 0, 473, 498],
      Tillana: [3, 1e3, 1158, -484, 0, 443, 568],
      "Tilt Neon": [3, 1e3, 990, -272, 0, 445],
      "Tilt Prism": [3, 1e3, 990, -272, 0, 496],
      "Tilt Warp": [3, 1e3, 990, -272, 0, 471],
      "Times New Roman": [1, 2048, 1825, -443, 87, 832, 886],
      Timmana: [0, 750, 668, -554, 0, 301],
      Tinos: [1, 2048, 1825, -443, 87, 832, 886],
      Tiny5: [3, 1024, 896, -256, 0, 438, 438],
      "Tiny5 Duo": [3, 1024, 896, -256, 0, 640, 640],
      "Tiro Bangla": [1, 1e3, 755, -245, 330, 457],
      "Tiro Devanagari Hindi": [1, 1e3, 755, -245, 330, 457],
      "Tiro Devanagari Marathi": [1, 1e3, 755, -245, 330, 457],
      "Tiro Devanagari Sanskrit": [1, 1e3, 755, -245, 330, 457],
      "Tiro Gurmukhi": [1, 1e3, 755, -245, 250, 457],
      "Tiro Kannada": [1, 1e3, 755, -245, 794, 457],
      "Tiro Tamil": [1, 1e3, 755, -245, 436, 457],
      "Tiro Telugu": [1, 1e3, 755, -245, 794, 457],
      Tirra: [0, 2048, 2093, -713, 0, 914, 942],
      "Titan One": [3, 1e3, 970, -175, 0, 544],
      "Titillium Web": [0, 1e3, 1133, -388, 0, 421, 435],
      Tomorrow: [0, 1e3, 1e3, -200, 0, 477, 526],
      Tourney: [3, 2e3, 1800, -400, 0, 1061, 1061],
      "Trade Winds": [3, 1024, 1019, -469, 0, 522],
      "Train One": [3, 1e3, 1160, -288, 0, 538],
      "Trebuchet MS": [0, 2048, 1923, -455, 0, 934, 976],
      Triodion: [3, 1e3, 1126, -511, 0, 422],
      Trirong: [1, 1e3, 1200, -534, 0, 479, 523],
      Trispace: [0, 2e3, 1830, -430, 0, 1229, 1229],
      Trocchi: [1, 2048, 2085, -576, 0, 1024],
      Trochut: [3, 1e3, 967, -210, 0, 355, 411],
      Truculenta: [0, 1e3, 1050, -340, 0, 369, 365],
      Trykker: [1, 2048, 2022, -538, 0, 998],
      "Tsukimi Rounded": [0, 1e3, 1160, -288, 0, 497, 531],
      Tuffy: [0, 2048, 2340, -697, 0, 865, 929],
      "Tulpen One": [3, 2048, 1767, -465, 0, 398],
      "Turret Road": [3, 1e3, 850, -243, 0, 474, 478],
      "Twinkle Star": [4, 1e3, 930, -350, 0, 423],
      Ubuntu: [0, 1e3, 932, -189, 28, 455, 480],
      "Ubuntu Condensed": [0, 1e3, 932, -189, 28, 370],
      "Ubuntu Mono": [2, 1e3, 830, -170, 0, 500, 500],
      "Ubuntu Sans": [0, 1e3, 940, -260, 0, 449, 472],
      "Ubuntu Sans Mono": [2, 1e3, 940, -260, 0, 560, 560],
      Uchen: [1, 1024, 1248, -660, 0, 502],
      Ultra: [1, 2048, 2066, -561, 0, 1295],
      Unbounded: [0, 1e3, 995, -245, 0, 600, 633],
      "Uncial Antiqua": [3, 2048, 2019, -676, 0, 1170],
      Underdog: [3, 1e3, 909, -247, 0, 458],
      "Unica One": [3, 1e3, 917, -265, 0, 429],
      UnifrakturCook: [3, 2048, 2110, -570, 0, 780, 780],
      UnifrakturMaguntia: [3, 2048, 1607, -513, 0, 813],
      Unkempt: [3, 1024, 977, -246, 28, 435, 443],
      Unlock: [3, 1e3, 873, -195, 0, 512],
      Unna: [1, 1e3, 883, -269, 0, 402, 413],
      UoqMunThenKhung: [1, 1e3, 941, -187, 0, 489],
      Updock: [4, 1e3, 900, -350, 0, 267],
      Urbanist: [0, 2e3, 1900, -500, 0, 883, 918],
      VT323: [2, 1e3, 800, -200, 0, 400],
      "Valley Sans": [0, 1e3, 960, -240, 0, 487, 516],
      "Vampiro One": [3, 1e3, 956, -294, 0, 534],
      Varela: [0, 1e3, 1015, -285, 0, 479],
      "Varela Round": [0, 1e3, 918, -286, 0, 478],
      Varta: [0, 2048, 1902, -1068, 0, 853, 877],
      "Vast Shadow": [1, 2048, 1875, -685, 0, 1416],
      Vazirmatn: [0, 2048, 2100, -1100, 0, 919, 928],
      "Vend Sans": [0, 1e3, 1090, -390, 0, 449, 465],
      Verdana: [0, 2048, 2059, -430, 0, 1049, 1170],
      "Vesper Libre": [1, 2048, 2330, -1550, 0, 890, 969],
      "Viaoda Libre": [3, 1e3, 1051, -360, 0, 388],
      Vibes: [3, 1e3, 1105, -680, 0, 366],
      Vibur: [4, 2048, 1960, -792, 184, 742],
      "Victor Mono": [2, 1e3, 1100, -250, 0, 600, 600],
      Vidaloka: [1, 2048, 1927, -560, 0, 889],
      Viga: [0, 1e3, 1015, -329, 0, 452],
      "Vina Sans": [3, 1e3, 1045, -170, 0, 361],
      Voces: [0, 1e3, 1014, -335, 0, 470],
      Volkhov: [1, 1e3, 971, -319, 0, 486, 495],
      Vollkorn: [1, 1e3, 952, -441, 0, 438, 473],
      "Vollkorn SC": [1, 1e3, 952, -441, 0, 547, 564],
      Voltaire: [0, 2048, 2020, -531, 0, 741],
      "Vujahday Script": [4, 1e3, 950, -410, 0, 378],
      "WDXL Lubrifont JP N": [0, 1e3, 945, -235, 0, 353],
      "WDXL Lubrifont SC": [0, 1e3, 945, -235, 0, 353],
      "WDXL Lubrifont TC": [0, 1e3, 945, -235, 0, 353],
      "Waiting for the Sunrise": [4, 1024, 1146, -547, 0, 396],
      Wallpoet: [3, 1e3, 806, -196, 0, 615],
      "Walter Turncoat": [4, 1024, 1078, -323, 29, 504],
      Warnes: [3, 1e3, 994, -310, 0, 616],
      "Water Brush": [4, 1e3, 1e3, -450, 0, 318],
      Waterfall: [4, 1e3, 880, -280, 0, 249],
      Wavefont: [3, 1e3, 1300, -300, 0, 100, 175],
      Wellfleet: [1, 2048, 2020, -540, 0, 1030],
      "Wendy One": [0, 1e3, 819, -236, 0, 475],
      Whisper: [4, 1e3, 880, -400, 0, 305],
      WindSong: [4, 1e3, 890, -515, 0, 474],
      "Winky Rough": [0, 1e3, 1015, -315, 0, 419, 431],
      "Winky Sans": [0, 1e3, 1015, -315, 0, 419, 432],
      "Wire One": [0, 1e3, 890, -210, 0, 232],
      Wittgenstein: [1, 1e3, 1065, -435, 0, 455, 473],
      "Wix Madefor Display": [0, 1e3, 1008, -252, 0, 465, 485],
      "Wix Madefor Text": [0, 1e3, 1008, -252, 0, 467, 482],
      "Work Sans": [0, 1e3, 930, -243, 0, 499, 502],
      Workbench: [2, 1024, 896, -128, 0, 512],
      "Xanh Mono": [2, 1e3, 970, -220, 0, 500],
      Xmind: [0, 2048, 2053, -610, 0, 909, 999],
      Yaldevi: [0, 1e3, 1060, -256, 0, 432, 462],
      "Yanone Kaffeesatz": [0, 1e3, 735, -200, 57, 308, 293],
      Yantramanav: [0, 2048, 1923, -733, 0, 843, 845],
      "Yarndings 12": [3, 1040, 910, -130, 0, 759],
      "Yarndings 12 Charted": [3, 1040, 910, -130, 0, 756],
      "Yarndings 20": [3, 960, 880, -80, 0, 681],
      "Yarndings 20 Charted": [3, 960, 880, -80, 0, 675],
      "Yatra One": [3, 1e3, 991, -487, 0, 497],
      Yellowtail: [4, 2048, 1990, -617, 184, 691],
      "Yeon Sung": [3, 1e3, 800, -200, 250, 471],
      "Yeseva One": [3, 1e3, 915, -240, 0, 512],
      Yesteryear: [4, 2048, 2001, -1004, 0, 688],
      Yomogi: [4, 1e3, 1160, -288, 0, 501],
      "Young Serif": [1, 1e3, 1046, -366, 0, 511],
      Yrsa: [1, 1e3, 728, -272, 218, 396, 404],
      Ysabeau: [0, 1e3, 1054, -289, 0, 419, 427],
      "Ysabeau Infant": [0, 1e3, 1054, -289, 0, 428, 435],
      "Ysabeau Office": [0, 1e3, 1054, -289, 0, 420, 428],
      "Ysabeau SC": [0, 1e3, 1054, -289, 0, 469, 476],
      "Yuji Boku": [1, 1e3, 1160, -288, 0, 512],
      "Yuji Hentaigana Akari": [4, 1e3, 1160, -288, 0, 626],
      "Yuji Hentaigana Akebono": [4, 1e3, 1160, -288, 0, 626],
      "Yuji Mai": [1, 1e3, 1160, -288, 0, 534],
      "Yuji Syuku": [1, 1e3, 1160, -288, 0, 533],
      "Yusei Magic": [0, 1e3, 1160, -288, 0, 498],
      Yuyu: [4, 1e3, 930, -200, 0, 308],
      "Yuyu Short": [4, 1e3, 930, -200, 0, 308],
      "ZCOOL KuaiLe": [0, 1e3, 880, -120, 0, 489],
      "ZCOOL QingKe HuangYou": [0, 1e3, 880, -120, 0, 353],
      "ZCOOL XiaoWei": [0, 1e3, 880, -120, 0, 428],
      Zain: [0, 800, 869, -459, 0, 348, 351],
      "Zalando Sans": [0, 1e3, 964, -250, 0, 468, 488],
      "Zalando Sans Expanded": [0, 1e3, 964, -250, 0, 557, 598],
      "Zalando Sans SemiExpanded": [0, 1e3, 964, -250, 0, 504, 532],
      "Zen Antique": [1, 1e3, 1160, -288, 0, 488],
      "Zen Antique Soft": [1, 1e3, 1160, -288, 0, 488],
      "Zen Dots": [3, 1e3, 930, -270, 0, 625],
      "Zen Kaku Gothic Antique": [0, 1e3, 1160, -288, 0, 442, 447],
      "Zen Kaku Gothic New": [0, 1e3, 1160, -288, 0, 442, 447],
      "Zen Kurenaido": [0, 1e3, 1160, -288, 0, 404],
      "Zen Loop": [3, 1e3, 850, -275, 0, 268],
      "Zen Maru Gothic": [0, 1e3, 1160, -288, 0, 442, 447],
      "Zen Old Mincho": [1, 1e3, 1160, -288, 0, 438, 474],
      "Zen Tokyo Zoo": [3, 1e3, 950, -250, 0, 383],
      Zeyada: [4, 1024, 934, -680, 0, 357],
      "Zhi Mang Xing": [4, 1e3, 880, -120, 0, 311],
      "Zilla Slab": [1, 1e3, 944, -256, 0, 434, 443],
      "Zilla Slab Highlight": [1, 1e3, 944, -256, 0, 434, 441]
    };
  }
});

// quartz/plugins/builtins/fontFallbacks.ts
function localFallbackFor(category) {
  if (category === "serif") return SERIF;
  if (category === "monospace") return MONO;
  return SANS;
}
function overrideValues(font, fallback) {
  const fontRatio = font.xWidthAvg / font.unitsPerEm;
  const fallbackRatio = fallback.xWidthAvg / fallback.unitsPerEm;
  const sizeAdjust = fontRatio && fallbackRatio ? fontRatio / fallbackRatio : 1;
  const em = font.unitsPerEm * sizeAdjust;
  return {
    ascentOverride: percent(font.ascent / em),
    descentOverride: percent(Math.abs(font.descent) / em),
    lineGapOverride: percent(font.lineGap / em),
    sizeAdjust: percent(sizeAdjust)
  };
}
function fontFace(family, weight, locals, o) {
  return [
    "@font-face {",
    `  font-family: ${quote(family)};`,
    `  src: ${locals.map((l) => `local(${quote(l)})`).join(", ")};`,
    `  font-weight: ${weight};`,
    `  ascent-override: ${o.ascentOverride};`,
    `  descent-override: ${o.descentOverride};`,
    `  line-gap-override: ${o.lineGapOverride};`,
    `  size-adjust: ${o.sizeAdjust};`,
    "}"
  ].join("\n");
}
function fallbackFontFor(family, load = loadCapsizeMetrics) {
  const font = load(family);
  if (!font) return void 0;
  const local = localFallbackFor(font.category);
  const fallback = load(local.metricsFamily);
  if (!fallback) return void 0;
  const fallbackFamily = `${font.familyName} Fallback`;
  const fontBold = load(family, "700");
  const fallbackBold = fontBold ? load(local.metricsFamily, "700") : void 0;
  const bold = fontBold && fallbackBold ? overrideValues(fontBold, fallbackBold) : overrideValues(font, fallback);
  const css = [
    fontFace(fallbackFamily, "100 549", local.regular, overrideValues(font, fallback)),
    fontFace(fallbackFamily, "550 900", local.bold, bold)
  ].join("\n");
  return { family: font.familyName, fallbackFamily, generic: local.generic, css };
}
function splitFamilies(value) {
  return value.split(/,(?=(?:[^"']*["'][^"']*["'])*[^"']*$)/).map((f) => f.trim()).filter(Boolean);
}
function withFallback(value, fallbacks) {
  const families = splitFamilies(value);
  const first = families[0];
  if (!first) return value;
  const fallback = fallbacks.get(unquote(first).toLowerCase());
  if (!fallback) return value;
  const rest = families.slice(1);
  if (rest.some((f) => unquote(f) === fallback.fallbackFamily)) return value;
  return [
    quote(unquote(first)),
    quote(fallback.fallbackFamily),
    ...rest.length > 0 ? rest : [fallback.generic]
  ].join(", ");
}
function fallbackFonts(families, load = loadCapsizeMetrics) {
  const result = /* @__PURE__ */ new Map();
  for (const family of families) {
    const key = family.trim().toLowerCase();
    if (!key || result.has(key)) continue;
    const fallback = fallbackFontFor(family.trim(), load);
    if (fallback) result.set(key, fallback);
  }
  return result;
}
var EXTRA_METRICS, byLowerCaseName, loadCapsizeMetrics, SANS, SERIF, MONO, percent, quote, unquote;
var init_fontFallbacks = __esm({
  "quartz/plugins/builtins/fontFallbacks.ts"() {
    "use strict";
    init_fontMetrics();
    init_fontMetrics_generated();
    EXTRA_METRICS = {
      "Source Sans Pro": [0, 1e3, 984, -273, 0, 418, 443]
    };
    loadCapsizeMetrics = /* @__PURE__ */ __name((family, variant) => {
      byLowerCaseName ??= new Map(
        Object.entries({ ...FONT_METRICS, ...EXTRA_METRICS }).map(([name, row]) => [
          name.toLowerCase(),
          [name, row]
        ])
      );
      const entry = byLowerCaseName.get(family.trim().replace(/\s+/g, " ").toLowerCase());
      if (!entry) return void 0;
      const [familyName, [category, unitsPerEm, ascent, descent, lineGap, xWidthAvg, bold]] = entry;
      if (variant === "700" && bold === void 0) return void 0;
      return {
        familyName,
        category: CATEGORIES[category],
        unitsPerEm,
        ascent,
        descent,
        lineGap,
        xWidthAvg: variant === "700" ? bold : xWidthAvg
      };
    }, "loadCapsizeMetrics");
    SANS = {
      metricsFamily: "Arial",
      generic: "sans-serif",
      regular: ["Arial", "ArialMT", "Liberation Sans", "LiberationSans", "Arimo"],
      bold: [
        "Arial Bold",
        "Arial-BoldMT",
        "Liberation Sans Bold",
        "LiberationSans-Bold",
        "Arimo Bold",
        "Arimo-Bold"
      ]
    };
    SERIF = {
      metricsFamily: "Times New Roman",
      generic: "serif",
      regular: ["Times New Roman", "TimesNewRomanPSMT", "Liberation Serif", "LiberationSerif", "Tinos"],
      bold: [
        "Times New Roman Bold",
        "TimesNewRomanPS-BoldMT",
        "Liberation Serif Bold",
        "LiberationSerif-Bold",
        "Tinos Bold",
        "Tinos-Bold"
      ]
    };
    MONO = {
      metricsFamily: "Courier New",
      generic: "monospace",
      regular: ["Courier New", "CourierNewPSMT", "Liberation Mono", "LiberationMono", "Cousine"],
      bold: [
        "Courier New Bold",
        "CourierNewPS-BoldMT",
        "Liberation Mono Bold",
        "LiberationMono-Bold",
        "Cousine Bold",
        "Cousine-Bold"
      ]
    };
    __name(localFallbackFor, "localFallbackFor");
    percent = /* @__PURE__ */ __name((value) => `${parseFloat((value * 100).toFixed(4))}%`, "percent");
    __name(overrideValues, "overrideValues");
    quote = /* @__PURE__ */ __name((name) => `"${name.replace(/["\\]/g, "")}"`, "quote");
    __name(fontFace, "fontFace");
    __name(fallbackFontFor, "fallbackFontFor");
    __name(splitFamilies, "splitFamilies");
    unquote = /* @__PURE__ */ __name((name) => name.replace(/^["']|["']$/g, "").trim(), "unquote");
    __name(withFallback, "withFallback");
    __name(fallbackFonts, "fallbackFonts");
  }
});

// quartz/plugins/builtins/fonts.ts
import fs5 from "node:fs/promises";
import path6 from "node:path";
import { createRequire } from "node:module";
import { h } from "preact";
function fontOriginOf(options5, theme) {
  if (options5.fontOrigin) return options5.fontOrigin;
  if (theme?.fontOrigin === "local") return "local";
  if (theme?.cdnCaching === false) return "selfHosted";
  return "googleFonts";
}
function readFontRegistry() {
  const registry = globalThis.__quartzFonts;
  if (registry && typeof registry === "object" && "themeName" in registry && "fonts" in registry) {
    return registry;
  }
  return void 0;
}
function readConfiguredTypography(ctx) {
  const typography = ctx?.cfg?.configuration?.theme?.typography;
  if (typeof typography !== "object" || typography === null) return {};
  const result = {};
  for (const role of ["title", "header", "body", "code"]) {
    const spec = typography[role];
    if (isFontSpecification(spec)) result[role] = spec;
  }
  return result;
}
function resolveFontSpecs(options5, typography) {
  return {
    title: options5.title ?? typography.title,
    header: options5.header ?? typography.header ?? QUARTZ_DEFAULT_HEADER,
    body: options5.body ?? typography.body ?? QUARTZ_DEFAULT_BODY,
    code: options5.code ?? typography.code ?? QUARTZ_DEFAULT_CODE,
    interface: options5.interface,
    headings: HEADING_LEVELS.map((l) => options5[l]).filter(
      (spec) => spec !== void 0
    )
  };
}
function mergeInto(map, role, spec) {
  const { name, weights, includeItalic } = typeof spec === "string" ? { name: spec } : spec;
  const resolvedWeights = weights ?? DEFAULT_WEIGHTS[role];
  const italic = includeItalic ?? DEFAULT_ITALIC[role];
  const existing = map.get(name);
  if (existing) {
    for (const w of resolvedWeights) existing.weights.add(w);
    if (italic) existing.italic = true;
  } else {
    map.set(name, { name, weights: new Set(resolvedWeights), italic });
  }
}
function formatMerged(entry) {
  const weights = [...entry.weights].sort((a, b) => a - b);
  const defaultWeight = weights.length === 1 && weights[0] === 400;
  if (entry.italic) {
    if (defaultWeight) return `${entry.name}:ital@0;1`;
    const tuples = [...weights.map((w) => `0,${w}`), ...weights.map((w) => `1,${w}`)];
    return `${entry.name}:ital,wght@${tuples.join(";")}`;
  }
  return defaultWeight ? entry.name : `${entry.name}:wght@${weights.join(";")}`;
}
function googleFontHref(fonts) {
  const merged = /* @__PURE__ */ new Map();
  mergeInto(merged, "header", fonts.header);
  mergeInto(merged, "body", fonts.body);
  mergeInto(merged, "code", fonts.code);
  if (fonts.title) mergeInto(merged, "title", fonts.title);
  if (fonts.interface) mergeInto(merged, "interface", fonts.interface);
  for (const spec of fonts.headings) mergeInto(merged, "header", spec);
  const params = [...merged.values()].map(formatMerged).map((f) => `family=${encodeURIComponent(f)}`).join("&");
  return `https://fonts.googleapis.com/css2?${params}&display=swap`;
}
function processGoogleFonts(stylesheet) {
  const fontFiles = [];
  const processedStylesheet = stylesheet.replace(
    fontUrlPattern,
    (match2, url, filename, format) => {
      const extension = fontMime[format] ?? format;
      fontFiles.push({ url, filename, extension });
      return match2.replace(url, `${filename}.${extension}`);
    }
  );
  return { processedStylesheet, fontFiles };
}
function validate(options5) {
  let metadata;
  try {
    metadata = createRequire(import.meta.url)("google-font-metadata").APIv1;
  } catch {
    return;
  }
  const check = /* @__PURE__ */ __name((role, spec, fontRole) => {
    if (!spec || !metadata) return;
    const name = fontName(spec);
    const entry = metadata[name.toLowerCase().replace(/\s+/g, "-")];
    if (!entry) {
      console.warn(`[fonts] ${role}: "${name}" is not a recognized Google Font.`);
      return;
    }
    const weights = typeof spec === "object" && spec.weights ? spec.weights : DEFAULT_WEIGHTS[fontRole];
    for (const w of weights)
      if (!entry.weights.includes(w))
        console.warn(`[fonts] ${role}: "${name}" does not support weight ${w}.`);
  }, "check");
  check("title", options5.title, "title");
  check("header", options5.header, "header");
  check("body", options5.body, "body");
  check("code", options5.code, "code");
  check("interface", options5.interface, "interface");
  for (const level of HEADING_LEVELS) check(level, options5[level], "header");
}
function resolveFonts(options5, typography) {
  const registry = options5.useThemeFonts !== false ? readFontRegistry() : void 0;
  const theme = registry?.fonts ?? {};
  const pick = /* @__PURE__ */ __name((spec, ...fallbacks) => spec !== void 0 ? fontName(spec) : fallbacks.find((f) => f !== void 0) ?? OBSIDIAN_SANS_STACK, "pick");
  const body = pick(
    options5.body,
    theme["--font-text"],
    typography.body && fontName(typography.body),
    QUARTZ_DEFAULT_BODY
  );
  const header = pick(
    options5.header,
    theme["--font-text"],
    typography.header && fontName(typography.header),
    QUARTZ_DEFAULT_HEADER
  );
  const code = pick(
    options5.code,
    theme["--font-monospace"],
    typography.code && fontName(typography.code),
    QUARTZ_DEFAULT_CODE,
    OBSIDIAN_MONO_STACK
  );
  const iface = pick(options5.interface, theme["--font-interface"], OBSIDIAN_SANS_STACK);
  const title = pick(options5.title, typography.title && fontName(typography.title), header);
  const heading = /* @__PURE__ */ __name((level) => options5[level] !== void 0 ? fontName(options5[level]) : theme[`--${level}-font`] ?? (options5.header !== void 0 ? fontName(options5.header) : theme["--font-text"] ?? header), "heading");
  return {
    title,
    body,
    header,
    code,
    interface: iface,
    h1: heading("h1"),
    h2: heading("h2"),
    h3: heading("h3"),
    h4: heading("h4"),
    h5: heading("h5"),
    h6: heading("h6")
  };
}
function buildLayeredCSS(fonts, options5, themeActive) {
  const obsidianVars = [
    ["--font-text", fonts.body, "body"],
    ["--font-interface", fonts.interface, "interface"],
    ["--font-monospace", fonts.code, "code"],
    ...HEADING_LEVELS.map(
      (l) => [`--${l}-font`, fonts[l], l]
    )
  ];
  return [
    "@layer quartz-fonts {",
    "  :root {",
    `    --titleFont: ${fonts.title};`,
    `    --bodyFont: ${fonts.body};`,
    `    --headerFont: ${fonts.header};`,
    `    --codeFont: ${fonts.code};`,
    ...obsidianVars.filter(([, , key]) => !themeActive || isExplicit(options5, key)).map(([name, value]) => `    ${name}: ${value};`),
    "  }",
    "}"
  ].join("\n");
}
function buildUnlayeredCSS(fonts, options5, themeActive) {
  const rules = HEADING_LEVELS.filter((l) => !themeActive || isExplicit(options5, l)).map(
    (l) => `${l} { font-family: ${fonts[l]}; }`
  );
  const overrides = OBSIDIAN_OVERRIDES.filter(([, key]) => options5[key] !== void 0).map(
    ([name, key]) => `  ${name}: ${fonts[key]};`
  );
  if (overrides.length > 0) rules.push(["html body {", ...overrides, "}"].join("\n"));
  return rules.join("\n");
}
function withFallbackFonts(fonts, specs, origin, load) {
  if (origin === "local") return { fonts, fallbackCss: "" };
  const loaded = [
    specs.header,
    specs.body,
    specs.code,
    specs.title,
    specs.interface,
    ...specs.headings
  ].filter((spec) => spec !== void 0).map(fontName);
  const fallbacks = fallbackFonts(loaded, load);
  if (fallbacks.size === 0) return { fonts, fallbackCss: "" };
  const adjusted = Object.fromEntries(
    Object.entries(fonts).map(([role, value]) => [role, withFallback(value, fallbacks)])
  );
  const fallbackCss = [...fallbacks.values()].map((f) => f.css).join("\n");
  return { fonts: adjusted, fallbackCss };
}
var HEADING_LEVELS, SELF_HOSTED_STYLESHEET, QUARTZ_DEFAULT_HEADER, QUARTZ_DEFAULT_BODY, QUARTZ_DEFAULT_CODE, OBSIDIAN_SANS_STACK, OBSIDIAN_MONO_STACK, DEFAULT_WEIGHTS, DEFAULT_ITALIC, fontsDefaults, themeOf, isFontSpecification, fontName, fontMime, fontUrlPattern, isExplicit, OBSIDIAN_OVERRIDES, Fonts;
var init_fonts = __esm({
  "quartz/plugins/builtins/fonts.ts"() {
    "use strict";
    init_offline();
    init_path();
    init_fontFallbacks();
    HEADING_LEVELS = ["h1", "h2", "h3", "h4", "h5", "h6"];
    SELF_HOSTED_STYLESHEET = "static/fonts/quartz-fonts.css";
    QUARTZ_DEFAULT_HEADER = "Schibsted Grotesk";
    QUARTZ_DEFAULT_BODY = "Source Sans Pro";
    QUARTZ_DEFAULT_CODE = "IBM Plex Mono";
    OBSIDIAN_SANS_STACK = 'ui-sans-serif, -apple-system, BlinkMacSystemFont, system-ui, "Segoe UI", Roboto, "Inter", "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", sans-serif';
    OBSIDIAN_MONO_STACK = 'ui-monospace, SFMono-Regular, "Cascadia Mono", "Roboto Mono", "DejaVu Sans Mono", "Liberation Mono", Menlo, Monaco, "Consolas", "Source Code Pro", monospace';
    DEFAULT_WEIGHTS = {
      title: [400, 700],
      header: [400, 700],
      body: [400, 600],
      code: [400, 600],
      interface: [400, 600]
    };
    DEFAULT_ITALIC = {
      title: false,
      header: false,
      body: true,
      code: false,
      interface: false
    };
    fontsDefaults = {
      title: void 0,
      body: void 0,
      header: void 0,
      code: void 0,
      interface: void 0,
      h1: void 0,
      h2: void 0,
      h3: void 0,
      h4: void 0,
      h5: void 0,
      h6: void 0,
      useThemeFonts: true,
      // unset: follows configuration.theme (see fontOriginOf)
      fontOrigin: void 0
    };
    themeOf = /* @__PURE__ */ __name((ctx) => ctx?.cfg?.configuration?.theme, "themeOf");
    __name(fontOriginOf, "fontOriginOf");
    __name(readFontRegistry, "readFontRegistry");
    isFontSpecification = /* @__PURE__ */ __name((value) => typeof value === "string" && value.trim().length > 0 || typeof value === "object" && value !== null && typeof value.name === "string", "isFontSpecification");
    __name(readConfiguredTypography, "readConfiguredTypography");
    __name(resolveFontSpecs, "resolveFontSpecs");
    fontName = /* @__PURE__ */ __name((spec) => typeof spec === "string" ? spec : spec.name, "fontName");
    __name(mergeInto, "mergeInto");
    __name(formatMerged, "formatMerged");
    __name(googleFontHref, "googleFontHref");
    fontMime = {
      truetype: "ttf",
      woff: "woff",
      woff2: "woff2",
      opentype: "otf"
    };
    fontUrlPattern = /url\((https:\/\/fonts.gstatic.com\/.+(?:\/|(?:kit=))(.+?)[.&].+?)\)\sformat\('(\w+?)'\);/g;
    __name(processGoogleFonts, "processGoogleFonts");
    __name(validate, "validate");
    __name(resolveFonts, "resolveFonts");
    isExplicit = /* @__PURE__ */ __name((options5, key) => options5[key] !== void 0 || HEADING_LEVELS.includes(key) && options5.header !== void 0, "isExplicit");
    __name(buildLayeredCSS, "buildLayeredCSS");
    OBSIDIAN_OVERRIDES = [
      ["--font-text-override", "body"],
      ["--font-interface-override", "interface"],
      ["--font-monospace-override", "code"]
    ];
    __name(buildUnlayeredCSS, "buildUnlayeredCSS");
    __name(withFallbackFonts, "withFallbackFonts");
    Fonts = /* @__PURE__ */ __name((userOpts) => {
      const options5 = { ...fontsDefaults, ...userOpts };
      const originFor = /* @__PURE__ */ __name((ctx) => {
        const origin = fontOriginOf(options5, themeOf(ctx));
        return origin === "googleFonts" && isOffline(ctx.argv) ? "selfHosted" : origin;
      }, "originFor");
      if (options5.fontOrigin === void 0 || options5.fontOrigin === "googleFonts") validate(options5);
      return {
        name: "Fonts",
        externalResources(ctx) {
          const typography = readConfiguredTypography(ctx);
          const origin = originFor(ctx);
          const { fonts, fallbackCss } = withFallbackFonts(
            resolveFonts(options5, typography),
            resolveFontSpecs(options5, typography),
            origin
          );
          const themeActive = options5.useThemeFonts !== false && readFontRegistry() !== void 0;
          const css = [
            { content: buildLayeredCSS(fonts, options5, themeActive), inline: true }
          ];
          const unlayered = buildUnlayeredCSS(fonts, options5, themeActive);
          if (unlayered) css.push({ content: unlayered, inline: true });
          if (fallbackCss) css.push({ content: fallbackCss, inline: true });
          let additionalHead = [];
          if (origin === "googleFonts") {
            const href = googleFontHref(resolveFontSpecs(options5, typography));
            additionalHead = [
              h("link", { rel: "preconnect", href: "https://fonts.googleapis.com" }),
              h("link", {
                rel: "preconnect",
                href: "https://fonts.gstatic.com",
                crossOrigin: "anonymous"
              }),
              h("link", { rel: "stylesheet", href })
            ];
          } else if (origin === "selfHosted") {
            additionalHead = [
              (fileData) => h("link", {
                rel: "stylesheet",
                href: `${pathToRoot(fileData?.slug ?? "index")}/${SELF_HOSTED_STYLESHEET}`
              })
            ];
          }
          return { css, js: [], additionalHead };
        },
        async emit(ctx) {
          if (originFor(ctx) !== "selfHosted") return [];
          const href = googleFontHref(resolveFontSpecs(options5, readConfiguredTypography(ctx)));
          const res = await fetch(href);
          if (!res.ok)
            throw new Error(`[fonts] Failed to fetch Google Fonts CSS: ${res.status} ${res.statusText}`);
          const { processedStylesheet, fontFiles } = processGoogleFonts(await res.text());
          const fontsDir = path6.join(ctx.argv.output, "static", "fonts");
          await fs5.mkdir(fontsDir, { recursive: true });
          const written = [];
          for (const file of fontFiles) {
            const r = await fetch(file.url);
            if (!r.ok)
              throw new Error(
                `[fonts] Failed to fetch font file: ${file.url} (${r.status} ${r.statusText})`
              );
            const out = path6.join(fontsDir, `${file.filename}.${file.extension}`);
            await fs5.writeFile(out, Buffer.from(await r.arrayBuffer()));
            written.push(out);
          }
          const cssPath = path6.join(fontsDir, "quartz-fonts.css");
          await fs5.writeFile(cssPath, processedStylesheet);
          written.push(cssPath);
          return written;
        }
      };
    }, "Fonts");
  }
});

// quartz/plugins/builtins/index.ts
function officialPluginName(source) {
  if (typeof source === "object" && source !== null) {
    return officialPluginName(source.repo);
  }
  const npm2 = source.match(/^@quartz-community\/([a-z0-9-]+)(?:@.*)?$/);
  if (npm2) return npm2[1];
  const github = source.match(
    /^(?:github:|git\+https:\/\/github\.com\/|https:\/\/github\.com\/)quartz-community\/([a-z0-9-]+?)(?:\.git)?(?:#.*)?$/
  );
  return github?.[1];
}
function absorbingBuiltin(entry) {
  const name = officialPluginName(entry.source);
  if (!name) return void 0;
  return BUILTINS.find((b) => b.absorbs.includes(name));
}
function overlaps(a, b) {
  if (!b) return false;
  for (const [kind, names] of Object.entries(a)) {
    const other = b[kind] ?? [];
    const normalized = new Set(other.map((n) => n.replace(/^\/+/, "")));
    if ((names ?? []).some((n) => normalized.has(n.replace(/^\/+/, "")))) return true;
  }
  return false;
}
function shortName(entry, nameOf) {
  return officialPluginName(entry.source) ?? nameOf(entry).replace(/^@[^/]+\//, "");
}
function planBuiltins(input) {
  const notices = [];
  const absorbedEntries = /* @__PURE__ */ new Set();
  const builtins = [];
  for (const spec of BUILTINS) {
    const raw = input.configuration[spec.configKey];
    const configured = typeof raw === "boolean" ? { enabled: raw } : raw && typeof raw === "object" ? raw : {};
    const { enabled: explicitEnabled, order: configuredOrder, ...configuredOptions } = configured;
    for (const key of Object.keys(configuredOptions)) {
      if (!(key in spec.defaults)) {
        notices.push(
          `configuration.${spec.configKey}.${key} is not a known option (known: enabled, order, ${Object.keys(spec.defaults).join(", ")}).`
        );
      }
    }
    let options5 = { ...spec.defaults };
    let order = spec.order;
    let enabled = explicitEnabled !== false;
    let note = explicitEnabled === false ? "disabled in configuration" : void 0;
    let absorbed;
    let replacedBy;
    const legacy = input.entries.filter((e) => absorbingBuiltin(e) === spec);
    for (const entry of legacy) absorbedEntries.add(entry);
    const legacyEntry = legacy.find((e) => e.enabled) ?? legacy[0];
    if (legacyEntry) {
      absorbed = legacyEntry;
      const name = shortName(legacyEntry, input.nameOf);
      if (legacyEntry.enabled) {
        options5 = { ...options5, ...spec.absorbedDefaults, ...legacyEntry.options };
        if (legacyEntry.order !== void 0) order = legacyEntry.order;
        notices.push(
          `"${name}" is built into Quartz now: its entry in quartz.config.yaml is applied to configuration.${spec.configKey} (run \`npx quartz plugin doctor --fix\` to move it).`
        );
      } else if (explicitEnabled === void 0) {
        enabled = false;
        note = `disabled because "${name}" is disabled in quartz.config.yaml`;
        notices.push(
          `"${name}" is built into Quartz now and disabled in quartz.config.yaml, so configuration.${spec.configKey} is off (run \`npx quartz plugin doctor --fix\` to move this setting).`
        );
      }
    }
    for (const donor of spec.optionDonors ?? []) {
      const entry = input.entries.find(
        (e) => e.enabled && shortName(e, input.nameOf) === donor.plugin
      );
      for (const key of donor.keys) {
        const value = entry?.options?.[key];
        if (value !== void 0 && configuredOptions[key] === void 0) options5[key] = value;
      }
    }
    options5 = { ...options5, ...configuredOptions };
    if (typeof configuredOrder === "number") order = configuredOrder;
    if (enabled && explicitEnabled !== true) {
      const provider = input.entries.find(
        (e) => e.enabled && !absorbedEntries.has(e) && !legacy.includes(e) && overlaps(spec.replacedBy, input.providesOf(e))
      );
      if (provider) {
        enabled = false;
        replacedBy = input.nameOf(provider);
        note = `replaced by plugin "${replacedBy}"`;
      }
    }
    builtins.push({ spec, enabled, options: options5, order, note, replacedBy, absorbed });
  }
  return { builtins, absorbedEntries, notices };
}
function instantiateBuiltins(plan, category) {
  return plan.builtins.filter((b) => b.enabled && b.spec.category === category).filter((b) => !(b.spec.id === "drafts" && b.options.publish === true)).map((b) => {
    const instance = b.spec.create(b.options);
    registerPluginOrigin(instance, {
      name: instance.name,
      displayName: `configuration.${b.spec.configKey}`,
      source: "built-in",
      category: b.spec.category,
      builtin: true
    });
    return {
      order: b.order,
      instance,
      names: [instance.name, b.spec.configKey, ...b.spec.absorbs]
    };
  });
}
var BUILTINS;
var init_builtins = __esm({
  "quartz/plugins/builtins/index.ts"() {
    "use strict";
    init_contentIndex();
    init_drafts();
    init_frontmatter();
    init_links();
    init_fonts();
    init_diagnostics();
    init_contentIndex();
    BUILTINS = [
      {
        id: "frontmatter",
        configKey: "frontmatter",
        category: "transformer",
        order: 0,
        defaults: frontmatterDefaults,
        absorbs: [],
        optionDonors: [{ plugin: "note-properties", keys: ["delimiters", "language"] }],
        replacedBy: { data: ["frontmatter"] },
        capabilities: { provides: { data: ["frontmatter", "aliases", "frontmatterLinks"] } },
        create: /* @__PURE__ */ __name((o) => Frontmatter(o), "create")
      },
      {
        id: "links",
        configKey: "links",
        category: "transformer",
        order: 60,
        defaults: linksDefaults,
        absorbs: ["crawl-links"],
        absorbedDefaults: legacyCrawlLinksDefaults,
        replacedBy: { data: ["links"] },
        capabilities: {
          provides: { data: ["links"], dom: [".internal", ".external", ".broken"] },
          requires: { data: ["slug"] }
        },
        create: /* @__PURE__ */ __name((o) => Links(o), "create")
      },
      {
        id: "drafts",
        configKey: "drafts",
        category: "filter",
        order: 50,
        defaults: { publish: false },
        absorbs: ["remove-draft"],
        replacedBy: {},
        capabilities: {
          provides: {},
          requires: {
            data: [
              {
                name: "frontmatter",
                reason: "frontmatter is not parsed, so pages marked `draft: true` ARE PUBLISHED"
              }
            ]
          }
        },
        create: /* @__PURE__ */ __name((o) => Drafts(o), "create")
      },
      {
        id: "contentIndex",
        configKey: "contentIndex",
        category: "emitter",
        order: 50,
        defaults: contentIndexDefaults,
        absorbs: ["content-index"],
        replacedBy: { files: ["static/contentIndex.json"] },
        capabilities: {
          provides: { files: ["static/contentIndex.json", "sitemap.xml"] }
        },
        create: /* @__PURE__ */ __name((o) => ContentIndex(o), "create")
      },
      {
        id: "fonts",
        configKey: "fonts",
        // An emitter: it provides the CSS/head links (externalResources) and, for
        // `fontOrigin: "selfHosted"`, writes the downloaded font files.
        category: "emitter",
        order: 60,
        defaults: fontsDefaults,
        absorbs: ["quartz-fonts", "fonts"],
        replacedBy: { files: ["static/fonts/quartz-fonts.css"] },
        capabilities: { provides: { files: ["static/fonts/quartz-fonts.css"] } },
        create: /* @__PURE__ */ __name((o) => Fonts(o), "create")
      }
    ];
    __name(officialPluginName, "officialPluginName");
    __name(absorbingBuiltin, "absorbingBuiltin");
    __name(overlaps, "overlaps");
    __name(shortName, "shortName");
    __name(planBuiltins, "planBuiltins");
    __name(instantiateBuiltins, "instantiateBuiltins");
  }
});

// quartz/util/trace.ts
import { styleText as styleText5 } from "util";
import process2 from "process";
import esbuild from "esbuild";
import { isMainThread as isMainThread3 } from "workerpool";
function firstPluginFrame(err) {
  if (!(err instanceof Error) || !err.stack) return void 0;
  const frames = err.stack.split("\n").slice(1).map((line) => line.trim()).filter((line) => line.startsWith("at "));
  const frame = frames.find((l) => pluginFrame.test(l)) ?? frames.find((l) => !l.includes("node_modules"));
  if (!frame) return void 0;
  const location = frame.match(/\(([^)]+)\)$/)?.[1] ?? frame.slice(3);
  return location.replace(/^file:\/\//, "");
}
function describePluginError(info) {
  const { origin } = info;
  const lines = [];
  const what = origin.builtin ? `Quartz built-in ${styleText5("bold", origin.displayName)}` : `plugin ${styleText5("bold", origin.displayName)}${origin.version ? `@${origin.version}` : ""}`;
  const component = info.component ? ` (component ${info.component})` : "";
  const target = info.file ? ` ${styleText5("cyan", info.file)}` : "";
  lines.push(` The error came from ${what}${component} while ${STAGE_LABEL[info.stage]}${target}.`);
  if (!origin.builtin && origin.source !== origin.displayName) {
    lines.push(styleText5("gray", `   source: ${origin.source}`));
  }
  const problems = knownProblemsFor(origin);
  if (problems.length > 0) {
    lines.push("");
    lines.push(` Known problems with ${origin.displayName} (reported before the build started):`);
    for (const p of problems.slice(0, 5)) lines.push(styleText5("yellow", `   \u2022 ${p}`));
  }
  lines.push("");
  if (origin.builtin) {
    lines.push(
      styleText5(
        "gray",
        ` This is likely a Quartz bug: https://github.com/jackyzha0/quartz/issues \u2014 include the output of \`npx quartz info\`.`
      )
    );
  } else {
    lines.push(
      styleText5(
        "gray",
        ` To check whether it's the plugin: disable it (\`npx quartz plugin disable ${origin.displayName}\`) and build again.`
      )
    );
    lines.push(
      styleText5(
        "gray",
        ` Report it${origin.issues ? ` at ${origin.issues}` : " to the plugin's author"} \u2014 include the output of \`npx quartz info\`.`
      )
    );
  }
  return lines;
}
function trace(msg, err) {
  let stack = err.stack ?? "";
  const info = pluginErrorInfo(err);
  const lines = [];
  lines.push("");
  lines.push(
    "\n" + styleText5(["bgRed", "black", "bold"], " ERROR ") + "\n\n" + styleText5("red", ` ${msg}`) + (err.message.length > 0 ? `: ${err.message}` : "")
  );
  const contentError = isContentError(err);
  if (contentError) {
    lines.push("");
    lines.push(
      styleText5("gray", " This is a problem in the file's content: fix it and build again.")
    );
  } else if (info) {
    lines.push("");
    lines.push(...describePluginError(info));
  }
  lines.push("");
  let reachedEndOfLegibleTrace = contentError;
  for (const line of stack.split("\n").slice(1)) {
    if (reachedEndOfLegibleTrace) {
      break;
    }
    if (!line.includes("node_modules") || pluginFrame.test(line)) {
      lines.push(` ${line}`);
      if (rootFile.test(line)) {
        reachedEndOfLegibleTrace = true;
      }
    }
  }
  const traceMsg = lines.join("\n");
  if (!isMainThread3) {
    throw new Error(traceMsg);
  } else {
    console.error(traceMsg);
    exitBuild(1);
  }
}
function exitBuild(code) {
  void esbuild.stop();
  process2.exit(code);
}
var rootFile, pluginFrame, STAGE_LABEL;
var init_trace = __esm({
  "quartz/util/trace.ts"() {
    "use strict";
    init_pluginErrors();
    init_diagnostics();
    rootFile = /.*at file:/;
    pluginFrame = /node_modules[\\/]@quartz-community[\\/]|[\\/]\.quartz[\\/]plugins[\\/]/;
    STAGE_LABEL = {
      textTransform: "transforming the raw text of",
      markdown: "transforming the Markdown of",
      html: "transforming the HTML of",
      filter: "deciding whether to publish",
      emit: "emitting files",
      render: "rendering",
      config: "loading the configuration"
    };
    __name(firstPluginFrame, "firstPluginFrame");
    __name(describePluginError, "describePluginError");
    __name(trace, "trace");
    __name(exitBuild, "exitBuild");
  }
});

// quartz/cli/compat.js
import fs6 from "node:fs";
import path7 from "node:path";
import semver from "semver";
function readQuartzVersion(root = process.cwd()) {
  try {
    const pkg = JSON.parse(fs6.readFileSync(path7.join(root, "package.json"), "utf8"));
    if (pkg?.name === QUARTZ_PACKAGE && typeof pkg.version === "string") return pkg.version;
  } catch {
  }
  return void 0;
}
function checkQuartzRequirement(range, version) {
  if (range === void 0 || range === null || range === "") {
    return { status: "none", range: void 0, version };
  }
  if (typeof range !== "string" || semver.validRange(range) === null) {
    return { status: "invalid", range: String(range), version };
  }
  if (!version || semver.valid(version) === null) return { status: "unknown", range, version };
  const ok = semver.satisfies(version, range, { includePrerelease: true });
  return { status: ok ? "ok" : "incompatible", range, version };
}
function describeRequirementProblem(pluginName, result, pluginVersion) {
  const label = pluginVersion ? `${pluginName}@${pluginVersion}` : pluginName;
  if (result.status === "invalid") {
    return {
      message: `${label} declares quartzVersion "${result.range}", which is not a valid semver range (ignored).`,
      hint: `Plugin authors: use e.g. ">=5.1.0" in package.json \u2192 quartz.quartzVersion.`
    };
  }
  if (result.status !== "incompatible") return void 0;
  const min = semver.minVersion(result.range);
  const newer = min && semver.gt(min, result.version);
  return {
    message: `${label} requires Quartz ${result.range}, but this is Quartz ${result.version}.`,
    hint: newer ? `Update Quartz (npx quartz upgrade), or use an older version of ${pluginName} that supports ${result.version}.` : `${pluginName} does not support this Quartz version yet \u2014 check for a newer release of the plugin.`
  };
}
function incompatiblePluginsFailBuild(env = process.env) {
  if (env.QUARTZ_ALLOW_INCOMPATIBLE_PLUGINS === "1") return false;
  return isCI(env);
}
function brokenPluginsFailBuild(env = process.env) {
  if (env.QUARTZ_ALLOW_BROKEN_PLUGINS === "1") return false;
  return isCI(env);
}
function isCI(env = process.env) {
  const ci = env.CI;
  return ci !== void 0 && ci !== "" && ci !== "0" && ci.toLowerCase() !== "false";
}
function describeDeprecation(pluginName, deprecated) {
  if (typeof deprecated !== "string" || deprecated.trim() === "") return void 0;
  return {
    message: `${pluginName} is deprecated: ${deprecated.trim()}`,
    hint: `Remove it when you have switched: npx quartz plugin remove ${pluginName}`
  };
}
var QUARTZ_PACKAGE;
var init_compat = __esm({
  "quartz/cli/compat.js"() {
    "use strict";
    QUARTZ_PACKAGE = "@jackyzha0/quartz";
    __name(readQuartzVersion, "readQuartzVersion");
    __name(checkQuartzRequirement, "checkQuartzRequirement");
    __name(describeRequirementProblem, "describeRequirementProblem");
    __name(incompatiblePluginsFailBuild, "incompatiblePluginsFailBuild");
    __name(brokenPluginsFailBuild, "brokenPluginsFailBuild");
    __name(isCI, "isCI");
    __name(describeDeprecation, "describeDeprecation");
  }
});

// quartz/cli/plugin-validation.js
function levenshtein(a, b) {
  if (a === b) return 0;
  if (a.length === 0) return b.length;
  if (b.length === 0) return a.length;
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      }
    }
  }
  return d[a.length][b.length];
}
function suggestClosest(input, candidates) {
  const lower = String(input).toLowerCase();
  let best = null;
  let bestDistance = Infinity;
  for (const candidate of candidates) {
    if (candidate === input) continue;
    const candLower = candidate.toLowerCase();
    if (candLower === lower) return candidate;
    const distance = levenshtein(lower, candLower);
    const threshold = Math.max(1, Math.floor(Math.max(lower.length, candLower.length) / 3));
    if (distance <= threshold && distance < bestDistance) {
      best = candidate;
      bestDistance = distance;
    } else if (bestDistance === Infinity && lower.length >= 4 && (candLower.startsWith(lower) || lower.startsWith(candLower))) {
      best = candidate;
      bestDistance = threshold + 1;
    }
  }
  return best;
}
function describeType(value) {
  if (value === null) return "null";
  if (Array.isArray(value)) return "array";
  return typeof value;
}
function isPlainObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
function optionsSchemaOf(manifest) {
  const declared = manifest.configSchema ?? manifest.optionSchema;
  if (!isPlainObject(declared)) return null;
  if (isPlainObject(declared.properties) || declared.type === "object") return declared;
  const properties = {};
  for (const [key, prop] of Object.entries(declared)) {
    if (!isPlainObject(prop)) continue;
    properties[key] = prop.type === "enum" && Array.isArray(prop.values) ? { ...prop, type: void 0, enum: prop.values } : prop;
  }
  return { type: "object", properties };
}
function validatePluginOptions(options5, manifest, prefix = "") {
  const issues = [];
  if (!isPlainObject(options5) || !manifest) return issues;
  const defaults = isPlainObject(manifest.defaultOptions) ? manifest.defaultOptions : {};
  const schema = optionsSchemaOf(manifest);
  const schemaProps = schema && isPlainObject(schema.properties) ? schema.properties : {};
  const known = /* @__PURE__ */ new Set([...Object.keys(defaults), ...Object.keys(schemaProps)]);
  if (known.size === 0) return issues;
  for (const [key, value] of Object.entries(options5)) {
    const path18 = prefix ? `${prefix}.${key}` : key;
    if (!known.has(key)) {
      const suggestion = suggestClosest(key, known);
      if (suggestion) {
        issues.push({
          severity: "warning",
          path: path18,
          suggestion,
          message: `unknown option "${path18}" \u2014 did you mean "${prefix ? `${prefix}.` : ""}${suggestion}"?`
        });
      } else if (schema && schema.additionalProperties === false) {
        issues.push({
          severity: "warning",
          path: path18,
          message: `unknown option "${path18}" (known options: ${[...known].join(", ")})`
        });
      } else {
        issues.push({
          severity: "info",
          path: path18,
          message: `option "${path18}" is not one of the plugin's documented defaults (${[...known].join(", ")})`
        });
      }
      continue;
    }
    if (value === null || value === void 0) continue;
    const prop = schemaProps[key];
    if (isPlainObject(prop) && Array.isArray(prop.enum) && !prop.enum.includes(value)) {
      const suggestion = typeof value === "string" ? suggestClosest(value, prop.enum.map(String)) : null;
      issues.push({
        severity: "warning",
        path: path18,
        ...suggestion && { suggestion },
        message: `option "${path18}" must be one of ${prop.enum.map((v) => JSON.stringify(v)).join(", ")}, got ${JSON.stringify(value)}` + (suggestion ? ` \u2014 did you mean ${JSON.stringify(suggestion)}?` : "")
      });
      continue;
    }
    const expected = isPlainObject(prop) && typeof prop.type === "string" ? prop.type === "integer" ? "number" : prop.type : key in defaults && defaults[key] !== null && defaults[key] !== void 0 ? describeType(defaults[key]) : null;
    const actual = describeType(value);
    const matchesDefault = key in defaults && defaults[key] !== null && defaults[key] !== void 0 && describeType(defaults[key]) === actual;
    if (expected && expected !== actual && !matchesDefault) {
      const shown = key in defaults ? ` (default: ${JSON.stringify(defaults[key])})` : "";
      issues.push({
        severity: "warning",
        path: path18,
        message: `option "${path18}" should be ${expected === "array" || expected === "object" ? "an" : "a"} ${expected}${shown}, got ${actual} ${JSON.stringify(value)}`
      });
      continue;
    }
    if (isPlainObject(value) && isPlainObject(defaults[key]) && Object.keys(defaults[key]).length) {
      const nested = validatePluginOptions(value, { defaultOptions: defaults[key] }, path18);
      issues.push(...nested.filter((issue) => issue.severity === "warning"));
    }
  }
  return issues;
}
function validatePluginEntry(entry) {
  const issues = [];
  if (!isPlainObject(entry)) {
    issues.push({ severity: "error", message: "plugin entry must be a mapping with a `source`" });
    return issues;
  }
  for (const key of Object.keys(entry)) {
    if (PLUGIN_ENTRY_KEYS.includes(key)) continue;
    const suggestion = suggestClosest(key, PLUGIN_ENTRY_KEYS);
    issues.push({
      severity: "warning",
      ...suggestion && { suggestion },
      message: suggestion ? `unknown key "${key}" \u2014 did you mean "${suggestion}"? (it is ignored as written)` : `unknown key "${key}" is ignored (allowed: ${PLUGIN_ENTRY_KEYS.join(", ")})`
    });
  }
  if (entry.source === void 0 || entry.source === null || entry.source === "") {
    issues.push({ severity: "error", message: "missing `source`" });
  } else if (isPlainObject(entry.source)) {
    if (typeof entry.source.repo !== "string") {
      issues.push({ severity: "error", message: "object `source` needs a `repo` string" });
    }
    for (const key of Object.keys(entry.source)) {
      if (SOURCE_OBJECT_KEYS.includes(key)) continue;
      const suggestion = suggestClosest(key, SOURCE_OBJECT_KEYS);
      issues.push({
        severity: "warning",
        ...suggestion && { suggestion },
        message: suggestion ? `unknown source key "${key}" \u2014 did you mean "${suggestion}"?` : `unknown source key "${key}" (allowed: ${SOURCE_OBJECT_KEYS.join(", ")})`
      });
    }
  } else if (typeof entry.source !== "string") {
    issues.push({ severity: "error", message: "`source` must be a string or a { repo, \u2026 } object" });
  }
  if (!("enabled" in entry)) {
    issues.push({
      severity: "warning",
      message: "no `enabled` field \u2014 the plugin is treated as disabled. Add `enabled: true`"
    });
  } else if (typeof entry.enabled !== "boolean") {
    issues.push({
      severity: "warning",
      message: `\`enabled\` should be true or false, got ${JSON.stringify(entry.enabled)} (treated as ${entry.enabled ? "enabled" : "disabled"})`
    });
  }
  if ("options" in entry && entry.options !== null && !isPlainObject(entry.options)) {
    issues.push({ severity: "error", message: "`options` must be a mapping of option names" });
  }
  if ("order" in entry && typeof entry.order !== "number") {
    issues.push({
      severity: "warning",
      message: `\`order\` should be a number, got ${JSON.stringify(entry.order)}`
    });
  }
  if ("layout" in entry && entry.layout !== null) {
    if (!isPlainObject(entry.layout)) {
      issues.push({ severity: "error", message: "`layout` must be a mapping" });
    } else {
      for (const key of Object.keys(entry.layout)) {
        if (LAYOUT_KEYS.includes(key)) continue;
        const suggestion = suggestClosest(key, LAYOUT_KEYS);
        issues.push({
          severity: "warning",
          ...suggestion && { suggestion },
          message: suggestion ? `unknown layout key "${key}" \u2014 did you mean "${suggestion}"?` : `unknown layout key "${key}" (allowed: ${LAYOUT_KEYS.join(", ")})`
        });
      }
      const { position, display } = entry.layout;
      if (position !== void 0 && !LAYOUT_POSITIONS.includes(position)) {
        const suggestion = suggestClosest(String(position), LAYOUT_POSITIONS);
        issues.push({
          severity: "warning",
          ...suggestion && { suggestion },
          message: `layout.position ${JSON.stringify(position)} is not a known slot (${LAYOUT_POSITIONS.join(", ")})` + (suggestion ? ` \u2014 did you mean "${suggestion}"?` : "")
        });
      }
      if (display !== void 0 && !LAYOUT_DISPLAYS.includes(display)) {
        const suggestion = suggestClosest(String(display), LAYOUT_DISPLAYS);
        issues.push({
          severity: "warning",
          ...suggestion && { suggestion },
          message: `layout.display ${JSON.stringify(display)} is not valid (${LAYOUT_DISPLAYS.join(", ")})` + (suggestion ? ` \u2014 did you mean "${suggestion}"?` : "")
        });
      }
    }
  }
  return issues;
}
var PLUGIN_ENTRY_KEYS, SOURCE_OBJECT_KEYS, LAYOUT_KEYS, LAYOUT_POSITIONS, LAYOUT_DISPLAYS;
var init_plugin_validation = __esm({
  "quartz/cli/plugin-validation.js"() {
    "use strict";
    PLUGIN_ENTRY_KEYS = [
      "source",
      "enabled",
      "options",
      "order",
      "before",
      "after",
      "layout"
    ];
    SOURCE_OBJECT_KEYS = ["repo", "subdir", "ref", "name"];
    LAYOUT_KEYS = ["position", "priority", "display", "condition", "group", "groupOptions"];
    LAYOUT_POSITIONS = ["header", "beforeBody", "left", "right", "afterBody", "footer"];
    LAYOUT_DISPLAYS = ["all", "mobile-only", "desktop-only"];
    __name(levenshtein, "levenshtein");
    __name(suggestClosest, "suggestClosest");
    __name(describeType, "describeType");
    __name(isPlainObject, "isPlainObject");
    __name(optionsSchemaOf, "optionsSchemaOf");
    __name(validatePluginOptions, "validatePluginOptions");
    __name(validatePluginEntry, "validatePluginEntry");
  }
});

// quartz/plugins/loader/option-validation.ts
import { styleText as styleText6 } from "util";
function collectPluginConfigWarnings(entries, manifestFor, nameOf) {
  const warnings = [];
  for (const entry of entries) {
    let plugin;
    try {
      plugin = nameOf(entry);
    } catch {
      plugin = String(entry?.source ?? "plugin");
    }
    for (const issue of validatePluginEntry(entry)) {
      warnings.push({ plugin, message: issue.message });
    }
    if (!entry?.enabled) continue;
    for (const issue of validatePluginOptions(entry.options, manifestFor(entry))) {
      if (issue.severity === "warning") warnings.push({ plugin, message: issue.message });
    }
  }
  return warnings;
}
function printPluginConfigWarnings(warnings) {
  for (const { plugin, message } of warnings) {
    recordDiagnostic({
      severity: "warning",
      area: "config",
      plugin,
      message: `quartz.config.yaml: ${plugin}: ${message}`
    });
  }
  if (process.env.QUARTZ_CONFIG_QUIET === "1") return;
  for (const { plugin, message } of warnings) {
    console.warn(
      styleText6("yellow", `\u26A0`) + ` quartz.config.yaml: ${styleText6("cyan", plugin)}: ${message}`
    );
  }
  if (warnings.length > 0) {
    console.warn(
      styleText6("gray", `  Run 'npx quartz plugin doctor' for a full check of your plugin setup.`)
    );
  }
}
var init_option_validation = __esm({
  "quartz/plugins/loader/option-validation.ts"() {
    "use strict";
    init_diagnostics();
    init_plugin_validation();
    __name(collectPluginConfigWarnings, "collectPluginConfigWarnings");
    __name(printPluginConfigWarnings, "printPluginConfigWarnings");
  }
});

// quartz/plugins/loader/plugin-order.ts
function normalizePluginName(name) {
  const bare = name.trim().replace(/^@[^/]+\//, "");
  return bare.toLowerCase().replace(/[^a-z0-9]/g, "");
}
function constraintList(value, field, label) {
  if (value === void 0 || value === null) return [];
  const list = Array.isArray(value) ? value : [value];
  for (const v of list) {
    if (typeof v !== "string" || v.trim() === "") {
      throw new PluginOrderError(
        `plugin "${label}": "${field}" must be a plugin name or a list of plugin names`
      );
    }
  }
  return list;
}
function orderPlugins(items, known) {
  const indexed = items.map((item, index) => ({ ...item, index }));
  const byName = /* @__PURE__ */ new Map();
  for (const item of indexed) {
    for (const name of item.names) {
      const key = normalizePluginName(name);
      if (!byName.has(key)) byName.set(key, item);
    }
  }
  const later = /* @__PURE__ */ new Map();
  const addEdge = /* @__PURE__ */ __name((first, second, why) => {
    if (first === second) {
      throw new PluginOrderError(`plugin "${first.label}": ${why} names the plugin itself`);
    }
    if (first.order > second.order) {
      throw new PluginOrderError(
        `plugin "${second.label}" (order ${second.order}) ${why}, but "${first.label}" has order ${first.order}, so it runs later. Give "${second.label}" an order above ${first.order}, or "${first.label}" one below ${second.order}.`
      );
    }
    if (!later.has(first.index)) later.set(first.index, /* @__PURE__ */ new Set());
    later.get(first.index).add(second.index);
  }, "addEdge");
  for (const item of indexed) {
    for (const [field, names] of [
      ["after", item.after ?? []],
      ["before", item.before ?? []]
    ]) {
      for (const name of names) {
        const key = normalizePluginName(name);
        const other = byName.get(key);
        if (!other) {
          if (!known.has(key)) {
            throw new PluginOrderError(
              `plugin "${item.label}": ${field}: "${name}" is not a plugin in this config`
            );
          }
          continue;
        }
        if (field === "after") addEdge(other, item, `must run after "${other.label}"`);
        else {
          if (item.order > other.order) {
            throw new PluginOrderError(
              `plugin "${item.label}" (order ${item.order}) must run before "${other.label}", but "${other.label}" has order ${other.order}, so it runs earlier. Give "${item.label}" an order below ${other.order}, or "${other.label}" one above ${item.order}.`
            );
          }
          addEdge(item, other, `must run before "${other.label}"`);
        }
      }
    }
  }
  const sorted = [...indexed].sort((a, b) => a.order - b.order || a.index - b.index);
  if (later.size === 0) return sorted.map((i) => i.instance);
  const result = [];
  let start = 0;
  while (start < sorted.length) {
    let end = start;
    while (end < sorted.length && sorted[end].order === sorted[start].order) end++;
    const group = sorted.slice(start, end);
    const inGroup = new Set(group.map((g) => g.index));
    const indegree = new Map(group.map((g) => [g.index, 0]));
    for (const g of group) {
      for (const next of later.get(g.index) ?? []) {
        if (inGroup.has(next)) indegree.set(next, indegree.get(next) + 1);
      }
    }
    const remaining = [...group];
    while (remaining.length > 0) {
      const pos = remaining.findIndex((g) => indegree.get(g.index) === 0);
      if (pos === -1) {
        throw new PluginOrderError(
          `"before"/"after" form a cycle among plugins with order ${group[0].order}: ${remaining.map((g) => g.label).join(", ")}`
        );
      }
      const [next] = remaining.splice(pos, 1);
      result.push(next);
      for (const n of later.get(next.index) ?? []) {
        if (inGroup.has(n)) indegree.set(n, indegree.get(n) - 1);
      }
    }
    start = end;
  }
  return result.map((i) => i.instance);
}
var PluginOrderError;
var init_plugin_order = __esm({
  "quartz/plugins/loader/plugin-order.ts"() {
    "use strict";
    PluginOrderError = class extends Error {
      static {
        __name(this, "PluginOrderError");
      }
      constructor(message) {
        super(message);
        this.name = "PluginOrderError";
        this.stack = `${this.name}: ${message}`;
      }
    };
    __name(normalizePluginName, "normalizePluginName");
    __name(constraintList, "constraintList");
    __name(orderPlugins, "orderPlugins");
  }
});

// quartz/plugins/loader/config-extends.ts
import fs7 from "fs";
import path8 from "path";
import { createHash } from "crypto";
import { isMainThread as isMainThread4 } from "worker_threads";
import YAML from "yaml";
function isPlainObject2(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function deepMerge(base, overlay) {
  if (overlay === void 0) return base;
  if (!isPlainObject2(base) || !isPlainObject2(overlay)) return overlay;
  const result = { ...base };
  for (const [key, value] of Object.entries(overlay)) {
    if (value === null) {
      delete result[key];
    } else {
      result[key] = deepMerge(base[key], value);
    }
  }
  return result;
}
function pluginMatchKey(source) {
  if (typeof source === "object" && source !== null) {
    if (source.name) return source.name;
    const repoKey = pluginMatchKey(source.repo);
    const subdir = normalizeSubdir(source.subdir);
    return subdir ? `${repoKey}/${subdir}` : repoKey;
  }
  let s = String(source).trim();
  s = s.replace(/^git\+/i, "").replace(/^github:/i, "");
  s = s.split("#")[0];
  s = s.replace(/\.git$/i, "").replace(/[\\/]+$/, "");
  s = s.replace(/(.)@[^/]*$/, "$1");
  return s.slice(Math.max(s.lastIndexOf("/"), s.lastIndexOf("\\")) + 1);
}
function normalizeSubdir(subdir) {
  if (typeof subdir !== "string") return "";
  return subdir.replace(/\\/g, "/").split("/").filter((part) => part !== "" && part !== ".").join("/");
}
function mergePluginEntry(base, overlay) {
  const merged = { ...base };
  for (const [key, value] of Object.entries(overlay)) {
    if (value === void 0) continue;
    if (key === "options" || key === "layout") {
      const next = value === null ? void 0 : deepMerge(merged[key], value);
      if (next === void 0) delete merged[key];
      else merged[key] = next;
    } else if (value === null) {
      delete merged[key];
    } else {
      merged[key] = value;
    }
  }
  return merged;
}
function pluginList(value, where) {
  if (value === void 0 || value === null) return [];
  if (!Array.isArray(value)) {
    throw new ConfigExtendsError(
      `"plugins" in ${where} must be a list of plugin entries (- source: \u2026), not ${typeof value === "object" ? "an object" : JSON.stringify(value)}`
    );
  }
  return value;
}
function mergeQuartzConfigs(base, overlay) {
  const { extends: _extends, plugins: overlayPlugins, ...rest } = overlay;
  const merged = deepMerge(
    { ...base, plugins: void 0 },
    { ...rest, plugins: void 0 }
  );
  const plugins = pluginList(base.plugins, "the base config").map((entry) => ({ ...entry }));
  const listed = /* @__PURE__ */ new Set();
  for (const entry of pluginList(overlayPlugins, "the extending config")) {
    if (!entry || entry.source === void 0) {
      throw new ConfigExtendsError(`a plugin entry without "source" cannot be merged`);
    }
    const key = pluginMatchKey(entry.source);
    const index = listed.has(key) ? -1 : plugins.findIndex((p) => pluginMatchKey(p.source) === key);
    listed.add(key);
    if (index === -1) {
      plugins.push({ ...entry });
    } else {
      plugins[index] = mergePluginEntry(plugins[index], entry);
    }
  }
  merged.plugins = plugins;
  merged.configuration = merged.configuration ?? {};
  return merged;
}
function remoteCacheFile(url, cacheDir) {
  return path8.join(cacheDir, createHash("sha256").update(url).digest("hex").slice(0, 32) + ".yaml");
}
function fetchRemoteConfig(url, opts = {}) {
  const cacheDir = opts.cacheDir ?? path8.join(process.cwd(), REMOTE_CACHE_DIR);
  const key = `${cacheDir}\0${url}`;
  let pending = fetched.get(key);
  if (!pending) {
    pending = fetchUncached(url, cacheDir, opts);
    fetched.set(key, pending);
    pending.catch(() => fetched.delete(key));
  }
  return pending;
}
async function fetchUncached(url, cacheDir, opts) {
  const cacheFile = remoteCacheFile(url, cacheDir);
  const cached = /* @__PURE__ */ __name(() => {
    try {
      return fs7.readFileSync(cacheFile, "utf-8");
    } catch {
      return void 0;
    }
  }, "cached");
  const offline = opts.offline ?? (process.env.QUARTZ_EXTENDS_OFFLINE === "1" || !isMainThread4);
  if (offline) {
    const copy2 = cached();
    if (copy2 !== void 0) return copy2;
    throw new ConfigExtendsError(
      `"extends: ${url}": no cached copy in ${cacheDir} (offline build). Build once online first.`
    );
  }
  const warn2 = opts.warn ?? ((m) => console.warn(`\u26A0 ${m}`));
  let failure;
  try {
    const res = await (opts.fetchImpl ?? fetch)(url, {
      signal: AbortSignal.timeout(opts.timeoutMs ?? REMOTE_TIMEOUT_MS),
      headers: { accept: "application/yaml, application/json, text/plain, */*" }
    });
    if (res.url && !isHttps(res.url)) {
      throw new ConfigExtendsError(`"extends: ${url}" redirected to ${res.url}, which is not https`);
    }
    if (!res.ok) {
      failure = `HTTP ${res.status}`;
    } else {
      const text = await res.text();
      if (Buffer.byteLength(text) > REMOTE_MAX_BYTES) {
        throw new ConfigExtendsError(`"extends: ${url}" is larger than 1 MB`);
      }
      fs7.mkdirSync(cacheDir, { recursive: true });
      fs7.writeFileSync(cacheFile, text);
      return text;
    }
  } catch (err) {
    if (err instanceof ConfigExtendsError) throw err;
    failure = err instanceof Error ? err.message : String(err);
  }
  const copy = cached();
  if (copy !== void 0) {
    warn2(`"extends: ${url}" could not be fetched (${failure}); using the cached copy.`);
    return copy;
  }
  throw new ConfigExtendsError(`"extends: ${url}" could not be fetched: ${failure}`);
}
function parseConfigFile(file, raw) {
  const data = file.endsWith(".json") ? JSON.parse(raw) : YAML.parse(raw);
  if (data === null || data === void 0) return {};
  if (!isPlainObject2(data)) {
    throw new ConfigExtendsError(`${file} does not contain a configuration object`);
  }
  return data;
}
function extendsTargets(value, file) {
  const list = Array.isArray(value) ? value : [value];
  for (const item of list) {
    if (typeof item !== "string" || item.trim() === "") {
      throw new ConfigExtendsError(
        `${file}: "extends" must be "${DEFAULT_EXTENDS}", a path to another config file, an https:// URL, or a list of them`
      );
    }
  }
  return list;
}
function normalizeUrl(url) {
  try {
    return new URL(url).href;
  } catch {
    throw new ConfigExtendsError(`"extends: ${url}" is not a valid URL`);
  }
}
function resolveTarget(target, from, quartzRoot) {
  if (target === DEFAULT_EXTENDS) return path8.join(quartzRoot, DEFAULT_CONFIG_FILE);
  const resolved = isUrl(target) ? normalizeUrl(target) : isUrl(from) ? new URL(target, from).href : path8.resolve(path8.dirname(from), target);
  if (isUrl(resolved) && !isHttps(resolved)) {
    throw new ConfigExtendsError(
      `${from}: "extends: ${target}" \u2014 only https:// URLs can be extended`
    );
  }
  return resolved;
}
function assertNoReservedKeys(data, file) {
  const visit3 = /* @__PURE__ */ __name((value, at) => {
    if (Array.isArray(value)) {
      value.forEach((item, i) => visit3(item, [...at, String(i)]));
      return;
    }
    if (!isPlainObject2(value)) return;
    for (const [key, child] of Object.entries(value)) {
      if (key.startsWith(RESERVED_KEY_PREFIX) && !(at.length === 0 && key === "$schema")) {
        throw new ConfigExtendsError(
          `${file}: "${[...at, key].join(".")}" \u2014 keys starting with "${RESERVED_KEY_PREFIX}" are reserved in configs that use "extends"`
        );
      }
      visit3(child, [...at, key]);
    }
  }, "visit");
  visit3(data, []);
}
async function resolveExtends(data, file, options5 = {}) {
  const targets = data.extends === void 0 || data.extends === null ? [] : data.extends;
  if (Array.isArray(targets) && targets.length === 0) {
    const { extends: _drop, ...rest2 } = data;
    return "extends" in data ? rest2 : data;
  }
  const layers = await extendsLayers(data, file, options5);
  const [first, ...rest] = layers;
  let merged = first.data;
  pluginList(merged.plugins, first.file);
  for (const layer of rest) {
    merged = mergeQuartzConfigs(merged, layer.data);
  }
  return merged;
}
async function extendsLayers(data, file, options5) {
  const readFile = options5.readFile ?? ((f) => fs7.readFileSync(f, "utf-8"));
  const fetchRemote = options5.fetchRemote ?? ((url) => fetchRemoteConfig(url));
  const quartzRoot = options5.quartzRoot ?? process.cwd();
  const layers = [];
  const applied = /* @__PURE__ */ new Set();
  const visit3 = /* @__PURE__ */ __name(async (node, nodeFile, chain) => {
    const self = isUrl(nodeFile) ? nodeFile : path8.resolve(nodeFile);
    const here = [...chain, self];
    const raw = node.extends;
    const targets = raw === void 0 || raw === null ? [] : extendsTargets(raw, nodeFile);
    for (const target of targets) {
      const targetFile = resolveTarget(target, nodeFile, quartzRoot);
      if (here.includes(targetFile)) {
        throw new ConfigExtendsError(
          `"extends" cycle: ${[...here, targetFile].map((f) => isUrl(f) ? f : path8.basename(f)).join(" \u2192 ")}`
        );
      }
      if (applied.has(targetFile)) continue;
      let text;
      if (isUrl(targetFile)) {
        text = await fetchRemote(targetFile);
      } else {
        try {
          text = readFile(targetFile);
        } catch {
          throw new ConfigExtendsError(
            `${nodeFile}: "extends: ${target}" \u2014 ${targetFile} not found`
          );
        }
      }
      const parsePath = isUrl(targetFile) ? new URL(targetFile).pathname : targetFile;
      let parsed;
      try {
        parsed = parseConfigFile(parsePath, text);
      } catch (err) {
        throw new ConfigExtendsError(
          `"extends: ${target}": ${targetFile} is not a valid config (${err instanceof Error ? err.message : String(err)})`
        );
      }
      await visit3(parsed, targetFile, here);
    }
    const { extends: _drop, ...own } = node;
    assertNoReservedKeys(own, nodeFile);
    layers.push({ file: chain.length === 0 ? "" : self, data: own });
    applied.add(self);
  }, "visit");
  await visit3(data, file, []);
  return layers;
}
var DEFAULT_EXTENDS, DEFAULT_CONFIG_FILE, ConfigExtendsError, REMOTE_CACHE_DIR, REMOTE_TIMEOUT_MS, REMOTE_MAX_BYTES, isUrl, isHttps, fetched, RESERVED_KEY_PREFIX;
var init_config_extends = __esm({
  "quartz/plugins/loader/config-extends.ts"() {
    "use strict";
    DEFAULT_EXTENDS = "default";
    DEFAULT_CONFIG_FILE = "quartz.config.default.yaml";
    ConfigExtendsError = class extends Error {
      static {
        __name(this, "ConfigExtendsError");
      }
      constructor(message) {
        super(message);
        this.name = "ConfigExtendsError";
        this.stack = `${this.name}: ${message}`;
      }
    };
    __name(isPlainObject2, "isPlainObject");
    __name(deepMerge, "deepMerge");
    __name(pluginMatchKey, "pluginMatchKey");
    __name(normalizeSubdir, "normalizeSubdir");
    __name(mergePluginEntry, "mergePluginEntry");
    __name(pluginList, "pluginList");
    __name(mergeQuartzConfigs, "mergeQuartzConfigs");
    REMOTE_CACHE_DIR = path8.join(".quartz-cache", "extends");
    REMOTE_TIMEOUT_MS = 1e4;
    REMOTE_MAX_BYTES = 1024 * 1024;
    isUrl = /* @__PURE__ */ __name((s) => /^[a-z][a-z0-9+.-]*:\/\//i.test(s), "isUrl");
    isHttps = /* @__PURE__ */ __name((s) => /^https:\/\//i.test(s), "isHttps");
    __name(remoteCacheFile, "remoteCacheFile");
    fetched = /* @__PURE__ */ new Map();
    __name(fetchRemoteConfig, "fetchRemoteConfig");
    __name(fetchUncached, "fetchUncached");
    __name(parseConfigFile, "parseConfigFile");
    __name(extendsTargets, "extendsTargets");
    __name(normalizeUrl, "normalizeUrl");
    __name(resolveTarget, "resolveTarget");
    RESERVED_KEY_PREFIX = "$";
    __name(assertNoReservedKeys, "assertNoReservedKeys");
    __name(resolveExtends, "resolveExtends");
    __name(extendsLayers, "extendsLayers");
  }
});

// quartz/plugins/loader/conditions.ts
function hasBacklinks(props) {
  const slug = props.fileData.slug;
  if (!slug) return false;
  const target = simplifySlug(slug);
  return (props.allFiles ?? []).some((file) => {
    const f = file;
    return f.unlisted !== true && Array.isArray(f.links) && f.links.includes(target);
  });
}
function getCondition(name) {
  const direct = customConditions.get(name) ?? builtinConditions[name];
  if (direct) return direct;
  if (name.startsWith(NEGATION_PREFIX)) {
    const inner = getCondition(name.slice(NEGATION_PREFIX.length));
    if (inner) return (props) => !inner(props);
  }
  return void 0;
}
function getAllConditionNames() {
  return [...Object.keys(builtinConditions), ...customConditions.keys()];
}
var builtinConditions, customConditions, NEGATION_PREFIX;
var init_conditions = __esm({
  "quartz/plugins/loader/conditions.ts"() {
    "use strict";
    init_path();
    builtinConditions = {
      "is-index": /* @__PURE__ */ __name((props) => props.fileData.slug === "index", "is-index"),
      "not-index": /* @__PURE__ */ __name((props) => props.fileData.slug !== "index", "not-index"),
      // A folder's index page: `folder/index.md` or a generated folder page, not the root index.
      // Tag pages aren't folders: `tags/` belongs to them (the all-tags page `tags/index`, and
      // `tags/<tag>` pages), so nothing under it is a folder index.
      "is-folder-index": /* @__PURE__ */ __name((props) => {
        const slug = props.fileData.slug;
        return typeof slug === "string" && slug.endsWith("/index") && !slug.startsWith("tags/");
      }, "is-folder-index"),
      "has-tags": /* @__PURE__ */ __name((props) => {
        const tags = props.fileData.frontmatter?.tags;
        return Array.isArray(tags) && tags.length > 0;
      }, "has-tags"),
      // Backlinks are not stored on fileData; they are derived at render time from
      // every other file's `links` (same rule as the backlinks plugin: unlisted
      // pages don't count, and links are compared against the simplified slug).
      "has-backlinks": /* @__PURE__ */ __name((props) => hasBacklinks(props), "has-backlinks"),
      "has-toc": /* @__PURE__ */ __name((props) => {
        const toc = props.fileData.toc;
        return Array.isArray(toc) && toc.length > 0;
      }, "has-toc")
    };
    __name(hasBacklinks, "hasBacklinks");
    customConditions = /* @__PURE__ */ new Map();
    NEGATION_PREFIX = "not-";
    __name(getCondition, "getCondition");
    __name(getAllConditionNames, "getAllConditionNames");
  }
});

// quartz/components/Header.tsx
import { jsx } from "preact/jsx-runtime";
var Header, Header_default;
var init_Header = __esm({
  "quartz/components/Header.tsx"() {
    "use strict";
    Header = /* @__PURE__ */ __name(({ children }) => {
      return children.length > 0 ? /* @__PURE__ */ jsx("header", { children }) : null;
    }, "Header");
    Header.css = `
header {
  display: flex;
  flex-direction: row;
  align-items: center;
  margin: 2rem 0;
  gap: 1.5rem;
}

header h1 {
  margin: 0;
  flex: auto;
}
`;
    Header_default = /* @__PURE__ */ __name((() => Header), "default");
  }
});

// quartz/components/frames/DefaultFrame.tsx
import { Fragment, jsx as jsx2, jsxs } from "preact/jsx-runtime";
var Header2, DefaultFrame;
var init_DefaultFrame = __esm({
  "quartz/components/frames/DefaultFrame.tsx"() {
    "use strict";
    init_Header();
    Header2 = Header_default();
    DefaultFrame = {
      name: "default",
      slots: ["header", "beforeBody", "left", "right", "afterBody", "footer"],
      render({
        componentData,
        header,
        beforeBody,
        pageBody: Content,
        afterBody,
        left,
        right,
        footer,
        sidebars
      }) {
        return /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsx2("aside", { class: "left sidebar", "data-sidebar-mode": sidebars?.left ?? "fit", children: left.map((BodyComponent) => /* @__PURE__ */ jsx2(BodyComponent, { ...componentData })) }),
          /* @__PURE__ */ jsxs("main", { class: "center", children: [
            /* @__PURE__ */ jsxs("div", { class: "page-header", children: [
              /* @__PURE__ */ jsx2(Header2, { ...componentData, children: header.map((HeaderComponent) => /* @__PURE__ */ jsx2(HeaderComponent, { ...componentData })) }),
              /* @__PURE__ */ jsx2("div", { class: "popover-hint", children: beforeBody.map((BodyComponent) => /* @__PURE__ */ jsx2(BodyComponent, { ...componentData })) })
            ] }),
            /* @__PURE__ */ jsx2(Content, { ...componentData }),
            /* @__PURE__ */ jsx2("hr", {}),
            /* @__PURE__ */ jsx2("div", { class: "page-footer", children: afterBody.map((BodyComponent) => /* @__PURE__ */ jsx2(BodyComponent, { ...componentData })) })
          ] }),
          /* @__PURE__ */ jsx2("aside", { class: "right sidebar", "data-sidebar-mode": sidebars?.right ?? "fit", children: right.map((BodyComponent) => /* @__PURE__ */ jsx2(BodyComponent, { ...componentData })) }),
          footer.map((FooterComponent) => /* @__PURE__ */ jsx2(FooterComponent, { ...componentData }))
        ] });
      }
    };
  }
});

// quartz/components/frames/FullWidthFrame.tsx
import { Fragment as Fragment2, jsx as jsx3, jsxs as jsxs2 } from "preact/jsx-runtime";
var Header3, FullWidthFrame;
var init_FullWidthFrame = __esm({
  "quartz/components/frames/FullWidthFrame.tsx"() {
    "use strict";
    init_Header();
    Header3 = Header_default();
    FullWidthFrame = {
      name: "full-width",
      slots: ["header", "beforeBody", "afterBody", "footer"],
      render({
        componentData,
        header,
        beforeBody,
        pageBody: Content,
        afterBody,
        footer
      }) {
        return /* @__PURE__ */ jsxs2(Fragment2, { children: [
          /* @__PURE__ */ jsxs2("main", { class: "center full-width", children: [
            /* @__PURE__ */ jsxs2("div", { class: "page-header", children: [
              /* @__PURE__ */ jsx3(Header3, { ...componentData, children: header.map((HeaderComponent) => /* @__PURE__ */ jsx3(HeaderComponent, { ...componentData })) }),
              /* @__PURE__ */ jsx3("div", { class: "popover-hint", children: beforeBody.map((BodyComponent) => /* @__PURE__ */ jsx3(BodyComponent, { ...componentData })) })
            ] }),
            /* @__PURE__ */ jsx3(Content, { ...componentData }),
            /* @__PURE__ */ jsx3("hr", {}),
            /* @__PURE__ */ jsx3("div", { class: "page-footer", children: afterBody.map((BodyComponent) => /* @__PURE__ */ jsx3(BodyComponent, { ...componentData })) })
          ] }),
          footer.map((FooterComponent) => /* @__PURE__ */ jsx3(FooterComponent, { ...componentData }))
        ] });
      }
    };
  }
});

// quartz/components/frames/MinimalFrame.tsx
import { Fragment as Fragment3, jsx as jsx4, jsxs as jsxs3 } from "preact/jsx-runtime";
var MinimalFrame;
var init_MinimalFrame = __esm({
  "quartz/components/frames/MinimalFrame.tsx"() {
    "use strict";
    MinimalFrame = {
      name: "minimal",
      slots: ["footer"],
      render({ componentData, pageBody: Content, footer }) {
        return /* @__PURE__ */ jsxs3(Fragment3, { children: [
          /* @__PURE__ */ jsx4("main", { class: "center minimal", children: /* @__PURE__ */ jsx4(Content, { ...componentData }) }),
          footer.map((FooterComponent) => /* @__PURE__ */ jsx4(FooterComponent, { ...componentData }))
        ] });
      }
    };
  }
});

// quartz/components/frames/index.ts
function resolveFrame(name) {
  if (!name || name === "default") {
    return DefaultFrame;
  }
  const registered = frameRegistry.get(name);
  if (registered) {
    return registered.frame;
  }
  const frame = builtinFrames[name];
  if (!frame) {
    if (warnedUnknownFrames.has(name)) return DefaultFrame;
    warnedUnknownFrames.add(name);
    const allFrameNames = [...Object.keys(builtinFrames), ...[...frameRegistry.getAll().keys()]];
    console.warn(
      `Unknown page frame "${name}", falling back to "default". Available frames: ${allFrameNames.join(", ")}`
    );
    return DefaultFrame;
  }
  return frame;
}
var builtinFrames, warnedUnknownFrames;
var init_frames = __esm({
  "quartz/components/frames/index.ts"() {
    "use strict";
    init_DefaultFrame();
    init_FullWidthFrame();
    init_MinimalFrame();
    init_registry2();
    init_DefaultFrame();
    init_FullWidthFrame();
    init_MinimalFrame();
    init_registry2();
    builtinFrames = {
      default: DefaultFrame,
      "full-width": FullWidthFrame,
      minimal: MinimalFrame
    };
    warnedUnknownFrames = /* @__PURE__ */ new Set();
    __name(resolveFrame, "resolveFrame");
  }
});

// quartz/plugins/loader/layoutReport.ts
import { isMainThread as isMainThread5 } from "node:worker_threads";
import { styleText as styleText7 } from "util";
function isLayoutSlot(value) {
  return typeof value === "string" && LAYOUT_SLOTS.includes(value);
}
function emptyLayoutReport() {
  return {
    defaults: [],
    byPageType: {},
    tsOverrides: { defaults: [], byPageType: {} },
    warnings: []
  };
}
function suggest(value, candidates) {
  const v = value.toLowerCase();
  let best;
  let bestDist = Infinity;
  for (const c of candidates) {
    const d = levenshtein2(v, c.toLowerCase());
    if (d < bestDist) {
      bestDist = d;
      best = c;
    }
  }
  return bestDist <= Math.max(2, Math.floor(value.length / 3)) ? best : void 0;
}
function levenshtein2(a, b) {
  const dp = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const tmp = dp[j];
      dp[j] = Math.min(dp[j] + 1, dp[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = tmp;
    }
  }
  return dp[b.length];
}
function setLayoutReport(report) {
  lastReport = report;
}
function printLayoutWarnings(warnings) {
  for (const w of warnings) {
    recordDiagnostic({ severity: "warning", area: "layout", message: w.replace(/^Layout:\s*/, "") });
  }
  if (!isMainThread5 || process.env.QUARTZ_CONFIG_QUIET === "1") return;
  for (const w of warnings) {
    if (printedWarnings2.has(w)) continue;
    printedWarnings2.add(w);
    console.warn(styleText7("yellow", "\u26A0") + ` Layout: ${w}`);
  }
}
var LAYOUT_SLOTS, LayoutDiagnostics, lastReport, printedWarnings2;
var init_layoutReport = __esm({
  "quartz/plugins/loader/layoutReport.ts"() {
    "use strict";
    init_diagnostics();
    init_frames();
    LAYOUT_SLOTS = [
      "header",
      "beforeBody",
      "afterBody",
      "left",
      "right",
      "footer"
    ];
    __name(isLayoutSlot, "isLayoutSlot");
    __name(emptyLayoutReport, "emptyLayoutReport");
    LayoutDiagnostics = class {
      static {
        __name(this, "LayoutDiagnostics");
      }
      placements = [];
      warnings = [];
      warn(message) {
        if (!this.warnings.includes(message)) this.warnings.push(message);
      }
      place(p) {
        this.placements.push(p);
      }
    };
    __name(suggest, "suggest");
    __name(levenshtein2, "levenshtein");
    lastReport = emptyLayoutReport();
    printedWarnings2 = /* @__PURE__ */ new Set();
    __name(setLayoutReport, "setLayoutReport");
    __name(printLayoutWarnings, "printLayoutWarnings");
  }
});

// quartz/util/resources.tsx
import { randomUUID } from "crypto";
import { jsx as jsx5 } from "preact/jsx-runtime";
function JSResourceToScriptElement(resource, preserve) {
  const scriptType = resource.moduleType ?? "application/javascript";
  const spaPreserve = preserve ?? resource.spaPreserve;
  if (resource.contentType === "external") {
    return /* @__PURE__ */ jsx5(
      "script",
      {
        src: resource.src,
        type: scriptType,
        defer: resource.defer,
        "data-persist": spaPreserve
      },
      resource.src
    );
  } else {
    const content = resource.script;
    return /* @__PURE__ */ jsx5(
      "script",
      {
        type: scriptType,
        "data-persist": spaPreserve,
        dangerouslySetInnerHTML: { __html: content }
      },
      randomUUID()
    );
  }
}
function CSSResourceToStyleElement(resource, preserve) {
  const spaPreserve = preserve ?? resource.spaPreserve;
  if (resource.inline ?? false) {
    return /* @__PURE__ */ jsx5("style", { dangerouslySetInnerHTML: { __html: resource.content } });
  } else {
    return /* @__PURE__ */ jsx5(
      "link",
      {
        href: resource.content,
        rel: "stylesheet",
        type: "text/css",
        "data-persist": spaPreserve
      },
      resource.content
    );
  }
}
function normalizeResource(resource) {
  if (!resource) return [];
  if (Array.isArray(resource)) return resource;
  return [resource];
}
function concatenateResources(...resources) {
  return resources.filter((resource) => resource !== void 0).flat();
}
var init_resources = __esm({
  "quartz/util/resources.tsx"() {
    "use strict";
    __name(JSResourceToScriptElement, "JSResourceToScriptElement");
    __name(CSSResourceToStyleElement, "CSSResourceToStyleElement");
    __name(normalizeResource, "normalizeResource");
    __name(concatenateResources, "concatenateResources");
  }
});

// quartz/util/lang.ts
import { capitalize, classNames } from "@quartz-community/utils";
var init_lang = __esm({
  "quartz/util/lang.ts"() {
    "use strict";
  }
});

// quartz/components/Flex.tsx
import { jsx as jsx6 } from "preact/jsx-runtime";
var Flex_default;
var init_Flex = __esm({
  "quartz/components/Flex.tsx"() {
    "use strict";
    init_resources();
    init_lang();
    Flex_default = /* @__PURE__ */ __name(((config2) => {
      const Flex = /* @__PURE__ */ __name((props) => {
        const direction = config2.direction ?? "row";
        const wrap = config2.wrap ?? "nowrap";
        const gap = config2.gap ?? "1rem";
        return /* @__PURE__ */ jsx6(
          "div",
          {
            class: classNames(props.displayClass, "flex-component"),
            style: `flex-direction: ${direction}; flex-wrap: ${wrap}; gap: ${gap};`,
            children: config2.components.map((c) => {
              const grow = c.grow ? 1 : 0;
              const shrink = c.shrink ?? true ? 1 : 0;
              const basis = c.basis ?? "auto";
              const order = c.order ?? 0;
              const align = c.align ?? "center";
              const justify = c.justify ?? "center";
              return /* @__PURE__ */ jsx6(
                "div",
                {
                  style: `flex-grow: ${grow}; flex-shrink: ${shrink}; flex-basis: ${basis}; order: ${order}; align-self: ${align}; justify-self: ${justify};`,
                  children: /* @__PURE__ */ jsx6(c.Component, { ...props })
                }
              );
            })
          }
        );
      }, "Flex");
      Flex.afterDOMLoaded = concatenateResources(
        ...config2.components.map((c) => c.Component.afterDOMLoaded)
      );
      Flex.beforeDOMLoaded = concatenateResources(
        ...config2.components.map((c) => c.Component.beforeDOMLoaded)
      );
      Flex.css = concatenateResources(...config2.components.map((c) => c.Component.css));
      return Flex;
    }), "default");
  }
});

// quartz/components/MobileOnly.tsx
import { jsx as jsx7 } from "preact/jsx-runtime";
var MobileOnly_default;
var init_MobileOnly = __esm({
  "quartz/components/MobileOnly.tsx"() {
    "use strict";
    MobileOnly_default = /* @__PURE__ */ __name(((component) => {
      const Component = component;
      const MobileOnly = /* @__PURE__ */ __name((props) => {
        return /* @__PURE__ */ jsx7("div", { class: "mobile-only", children: /* @__PURE__ */ jsx7(Component, { ...props }) });
      }, "MobileOnly");
      MobileOnly.displayName = component.displayName;
      MobileOnly.afterDOMLoaded = component?.afterDOMLoaded;
      MobileOnly.beforeDOMLoaded = component?.beforeDOMLoaded;
      MobileOnly.css = component?.css;
      return MobileOnly;
    }), "default");
  }
});

// quartz/components/DesktopOnly.tsx
import { jsx as jsx8 } from "preact/jsx-runtime";
var DesktopOnly_default;
var init_DesktopOnly = __esm({
  "quartz/components/DesktopOnly.tsx"() {
    "use strict";
    DesktopOnly_default = /* @__PURE__ */ __name(((component) => {
      const Component = component;
      const DesktopOnly = /* @__PURE__ */ __name((props) => {
        return /* @__PURE__ */ jsx8("div", { class: "desktop-only", children: /* @__PURE__ */ jsx8(Component, { ...props }) });
      }, "DesktopOnly");
      DesktopOnly.displayName = component.displayName;
      DesktopOnly.afterDOMLoaded = component?.afterDOMLoaded;
      DesktopOnly.beforeDOMLoaded = component?.beforeDOMLoaded;
      DesktopOnly.css = component?.css;
      return DesktopOnly;
    }), "default");
  }
});

// quartz/components/ConditionalRender.tsx
import { jsx as jsx9 } from "preact/jsx-runtime";
var ConditionalRender_default;
var init_ConditionalRender = __esm({
  "quartz/components/ConditionalRender.tsx"() {
    "use strict";
    ConditionalRender_default = /* @__PURE__ */ __name(((config2) => {
      const ConditionalRender = /* @__PURE__ */ __name((props) => {
        if (config2.condition(props)) {
          return /* @__PURE__ */ jsx9(config2.component, { ...props });
        }
        return null;
      }, "ConditionalRender");
      ConditionalRender.afterDOMLoaded = config2.component.afterDOMLoaded;
      ConditionalRender.beforeDOMLoaded = config2.component.beforeDOMLoaded;
      ConditionalRender.css = config2.component.css;
      return ConditionalRender;
    }), "default");
  }
});

// quartz/plugins/transformers/index.ts
var init_transformers = __esm({
  "quartz/plugins/transformers/index.ts"() {
    "use strict";
  }
});

// quartz/plugins/filters/index.ts
var init_filters = __esm({
  "quartz/plugins/filters/index.ts"() {
    "use strict";
  }
});

// quartz/util/glob.ts
import path9 from "path";
import { globby } from "globby";
function toPosixPath(fp) {
  return fp.split(path9.sep).join("/");
}
async function glob(pattern, cwd, ignorePatterns) {
  const fps = (await globby(pattern, {
    cwd,
    ignore: ignorePatterns,
    gitignore: true
  })).map(toPosixPath);
  return sortPaths(fps);
}
function sortPaths(paths) {
  return paths.sort((a, b) => a < b ? -1 : a > b ? 1 : 0);
}
var init_glob = __esm({
  "quartz/util/glob.ts"() {
    "use strict";
    __name(toPosixPath, "toPosixPath");
    __name(glob, "glob");
    __name(sortPaths, "sortPaths");
  }
});

// quartz/plugins/emitters/assets.ts
import path10 from "path";
import fs8 from "fs";
import { visit as visit2 } from "unist-util-visit";
function getPageTypeExtensions(ctx) {
  const extensions = /* @__PURE__ */ new Set();
  const pageTypes = ctx.cfg.plugins.pageTypes ?? [];
  for (const pt of pageTypes) {
    if (pt.fileExtensions) {
      for (const ext of pt.fileExtensions) {
        extensions.add(ext);
      }
    }
  }
  return extensions;
}
function normalizeAssetPath(raw) {
  return path10.posix.normalize(raw.split("?")[0].split("#")[0]).replace(/^\.\//, "");
}
function decode(value) {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}
function extractAssetReferences(content) {
  const assets = /* @__PURE__ */ new Set();
  for (const [tree, file] of content) {
    const location = file.data.slug ?? file.data.relativePath ?? "";
    const baseDir = path10.posix.dirname(location) === "." ? "" : path10.posix.dirname(location);
    const add = /* @__PURE__ */ __name((raw) => {
      if (/^[a-z][a-z0-9+.-]*:/i.test(raw) || raw.startsWith("//") || raw.startsWith("#")) return;
      let ref = decode(raw.split("?")[0].split("#")[0]);
      if (!ref) return;
      ref = ref.startsWith("/") ? ref.slice(1) : path10.posix.join(baseDir, ref);
      ref = path10.posix.normalize(ref).replace(/^\.\//, "");
      if (ref && !ref.startsWith("..")) assets.add(ref);
    }, "add");
    visit2(tree, "element", (node) => {
      for (const attr of URL_ATTRIBUTES) {
        const value = node.properties?.[attr];
        if (typeof value === "string") add(value);
      }
      const srcset = node.properties?.srcSet ?? node.properties?.srcset;
      for (const candidate of Array.isArray(srcset) ? srcset : typeof srcset === "string" ? srcset.split(",") : []) {
        const url = String(candidate).trim().split(/\s+/)[0];
        if (url) add(url);
      }
    });
  }
  return assets;
}
function isReferenced(references, fp) {
  return references.has(normalizeAssetPath(fp)) || references.has(slugifyFilePath(fp));
}
async function unreadableSource(err, src, fp) {
  if (err?.code === "ENOENT") return err;
  try {
    await fs8.promises.access(src, fs8.constants.R_OK);
    return err;
  } catch {
    return unreadableFileError(err, fp) ?? err;
  }
}
var URL_ATTRIBUTES, filesToCopy, copyFile, Assets;
var init_assets = __esm({
  "quartz/plugins/emitters/assets.ts"() {
    "use strict";
    init_path();
    init_glob();
    init_pluginErrors();
    __name(getPageTypeExtensions, "getPageTypeExtensions");
    __name(normalizeAssetPath, "normalizeAssetPath");
    URL_ATTRIBUTES = ["src", "href", "data", "poster"];
    __name(decode, "decode");
    __name(extractAssetReferences, "extractAssetReferences");
    __name(isReferenced, "isReferenced");
    filesToCopy = /* @__PURE__ */ __name(async (argv, cfg, excludeExtensions) => {
      const excludePatterns = ["**/*.md", ...cfg.configuration.ignorePatterns];
      for (const ext of excludeExtensions) {
        excludePatterns.push(`**/*${ext}`);
      }
      return await glob("**", argv.directory, excludePatterns);
    }, "filesToCopy");
    copyFile = /* @__PURE__ */ __name(async (argv, fp) => {
      const src = joinSegments(argv.directory, fp);
      const name = slugifyFilePath(fp);
      const dest = joinSegments(argv.output, name);
      const dir = path10.dirname(dest);
      await fs8.promises.mkdir(dir, { recursive: true });
      try {
        await fs8.promises.copyFile(src, dest);
      } catch (err) {
        throw await unreadableSource(err, src, fp);
      }
      return dest;
    }, "copyFile");
    __name(unreadableSource, "unreadableSource");
    Assets = /* @__PURE__ */ __name(() => {
      return {
        name: "Assets",
        async *emit(ctx, content) {
          const cfg = ctx.cfg.configuration;
          const publishAssets = cfg.publishAssets ?? "all";
          const excludeExtensions = getPageTypeExtensions(ctx);
          const allCandidates = await filesToCopy(ctx.argv, ctx.cfg, excludeExtensions);
          if (publishAssets === "referenced") {
            const referencedAssets = extractAssetReferences(content);
            for (const fp of allCandidates) {
              if (isReferenced(referencedAssets, fp)) {
                yield copyFile(ctx.argv, fp);
              }
            }
          } else {
            for (const fp of allCandidates) {
              yield copyFile(ctx.argv, fp);
            }
          }
        },
        async *partialEmit(ctx, content, _resources, changeEvents) {
          const cfg = ctx.cfg.configuration;
          const publishAssets = cfg.publishAssets ?? "all";
          const excludeExtensions = getPageTypeExtensions(ctx);
          const markdownChanged = changeEvents.some((e) => path10.extname(e.path) === ".md");
          if (publishAssets === "referenced" && markdownChanged) {
            const referencedAssets2 = extractAssetReferences(content);
            const allCandidates = await filesToCopy(ctx.argv, ctx.cfg, excludeExtensions);
            for (const fp of allCandidates) {
              const dest = joinSegments(ctx.argv.output, slugifyFilePath(fp));
              if (isReferenced(referencedAssets2, fp)) {
                yield copyFile(ctx.argv, fp);
              } else {
                await fs8.promises.rm(dest, { force: true });
              }
            }
            return;
          }
          const referencedAssets = publishAssets === "referenced" ? extractAssetReferences(content) : null;
          for (const changeEvent of changeEvents) {
            const ext = path10.extname(changeEvent.path);
            if (excludeExtensions.has(ext)) continue;
            if (ext === ".md") {
              continue;
            }
            if (publishAssets === "referenced" && !isReferenced(referencedAssets, changeEvent.path)) {
              continue;
            }
            if (changeEvent.type === "add" || changeEvent.type === "change") {
              try {
                yield copyFile(ctx.argv, changeEvent.path);
              } catch (err) {
                if (err.code !== "ENOENT") throw err;
              }
            } else if (changeEvent.type === "delete") {
              const name = slugifyFilePath(changeEvent.path);
              const dest = joinSegments(ctx.argv.output, name);
              await fs8.promises.rm(dest, { force: true });
            }
          }
        }
      };
    }, "Assets");
  }
});

// quartz/plugins/emitters/static.ts
import fs9 from "fs";
import { dirname } from "path";
var Static;
var init_static = __esm({
  "quartz/plugins/emitters/static.ts"() {
    "use strict";
    init_path();
    init_glob();
    Static = /* @__PURE__ */ __name(() => ({
      name: "Static",
      async *emit({ argv, cfg }) {
        const staticPath = joinSegments(QUARTZ, "static");
        const fps = await glob("**", staticPath, cfg.configuration.ignorePatterns);
        const outputStaticPath = joinSegments(argv.output, "static");
        await fs9.promises.mkdir(outputStaticPath, { recursive: true });
        for (const fp of fps) {
          const src = joinSegments(staticPath, fp);
          const dest = joinSegments(outputStaticPath, fp);
          await fs9.promises.mkdir(dirname(dest), { recursive: true });
          await fs9.promises.copyFile(src, dest);
          yield dest;
        }
      },
      async *partialEmit() {
      }
    }), "Static");
  }
});

// quartz/plugins/emitters/staticAssets.ts
import fs10 from "fs";
import path11 from "path";
function normalizeAssetTarget(to) {
  if (typeof to !== "string") return void 0;
  const trimmed = to.replace(/^\/+|\/+$/g, "");
  if (!trimmed || trimmed.includes("\\")) return void 0;
  const parts = trimmed.split("/");
  if (parts.some((p) => p === "" || p === "." || p === "..")) return void 0;
  return parts.join("/");
}
async function* walk(dir) {
  for (const entry of await fs10.promises.readdir(dir, { withFileTypes: true })) {
    const full = path11.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else if (entry.isFile()) yield full;
  }
}
async function* emitStaticAssets(ctx, assets) {
  const claimed = /* @__PURE__ */ new Map();
  for (const asset of assets ?? []) {
    const target = normalizeAssetTarget(asset?.to);
    if (!target) {
      warn({
        area: "assets",
        message: `A plugin asset has an invalid target ${JSON.stringify(asset?.to)} (must be a relative path below static/plugins/).`
      });
      continue;
    }
    const previous = claimed.get(target);
    if (previous !== void 0) {
      if (previous !== asset.from) {
        warn({
          area: "assets",
          message: `Two plugin assets are copied to static/plugins/${target} (${previous} and ${asset.from}); keeping the first.`
        });
      }
      continue;
    }
    claimed.set(target, asset.from);
    let stat;
    try {
      stat = await fs10.promises.stat(asset.from);
    } catch {
      warn({
        area: "assets",
        message: `Plugin asset ${asset.from} (for static/plugins/${target}) does not exist.`,
        hint: "Reinstall the plugin, or report it to the plugin's author."
      });
      continue;
    }
    const destRoot = joinSegments(ctx.argv.output, PLUGIN_ASSET_DIR, target);
    const files = stat.isDirectory() ? walk(asset.from) : single(asset.from);
    for await (const file of files) {
      const dest = stat.isDirectory() ? path11.join(destRoot, path11.relative(asset.from, file)) : destRoot;
      await fs10.promises.mkdir(path11.dirname(dest), { recursive: true });
      await fs10.promises.copyFile(file, dest);
      yield dest;
    }
  }
}
async function* single(file) {
  yield file;
}
var PLUGIN_ASSET_DIR;
var init_staticAssets = __esm({
  "quartz/plugins/emitters/staticAssets.ts"() {
    "use strict";
    init_path();
    init_diagnostics();
    PLUGIN_ASSET_DIR = "static/plugins";
    __name(normalizeAssetTarget, "normalizeAssetTarget");
    __name(walk, "walk");
    __name(emitStaticAssets, "emitStaticAssets");
    __name(single, "single");
  }
});

// quartz/components/scripts/spa.inline.ts
var spa_inline_default;
var init_spa_inline = __esm({
  "quartz/components/scripts/spa.inline.ts"() {
    spa_inline_default = "";
  }
});

// quartz/components/scripts/popover.inline.ts
var popover_inline_default;
var init_popover_inline = __esm({
  "quartz/components/scripts/popover.inline.ts"() {
    popover_inline_default = "";
  }
});

// quartz/components/scripts/prefetch.inline.ts
var prefetch_inline_default;
var init_prefetch_inline = __esm({
  "quartz/components/scripts/prefetch.inline.ts"() {
    prefetch_inline_default = "";
  }
});

// quartz/styles/base.scss
var base_default;
var init_base = __esm({
  "quartz/styles/base.scss"() {
    base_default = "";
  }
});

// quartz/styles/custom.scss
var custom_default;
var init_custom = __esm({
  "quartz/styles/custom.scss"() {
    custom_default = "";
  }
});

// quartz/components/styles/popover.scss
var popover_default;
var init_popover = __esm({
  "quartz/components/styles/popover.scss"() {
    popover_default = "";
  }
});

// quartz/util/theme.ts
function getFontSpecificationName(spec) {
  if (typeof spec === "string") {
    return spec;
  }
  return spec.name;
}
function formatFontSpecification(type, spec) {
  if (typeof spec === "string") {
    spec = { name: spec };
  }
  const defaultIncludeWeights = type === "header" ? [400, 700] : [400, 600];
  const defaultIncludeItalic = type === "body";
  const weights = spec.weights ?? defaultIncludeWeights;
  const italic = spec.includeItalic ?? defaultIncludeItalic;
  const features = [];
  if (italic) {
    features.push("ital");
  }
  if (weights.length > 1) {
    const weightSpec = italic ? weights.flatMap((w) => [`0,${w}`, `1,${w}`]).sort().join(";") : weights.join(";");
    features.push(`wght@${weightSpec}`);
  }
  if (features.length > 0) {
    return `${spec.name}:${features.join(",")}`;
  }
  return spec.name;
}
function googleFontHref2(theme) {
  const { header, body, code } = theme.typography;
  const headerFont = formatFontSpecification("header", header);
  const bodyFont = formatFontSpecification("body", body);
  const codeFont = formatFontSpecification("code", code);
  return `https://fonts.googleapis.com/css2?family=${headerFont}&family=${bodyFont}&family=${codeFont}&display=swap`;
}
function googleFontSubsetHref(theme, text) {
  const title = theme.typography.title || theme.typography.header;
  const titleFont = formatFontSpecification("title", title);
  return `https://fonts.googleapis.com/css2?family=${titleFont}&text=${encodeURIComponent(text)}&display=swap`;
}
async function processGoogleFonts2(stylesheet, baseUrl) {
  const fontSourceRegex = /url\((https:\/\/fonts.gstatic.com\/.+(?:\/|(?:kit=))(.+?)[.&].+?)\)\sformat\('(\w+?)'\);/g;
  const fontFiles = [];
  let processedStylesheet = stylesheet;
  let match2;
  while ((match2 = fontSourceRegex.exec(stylesheet)) !== null) {
    const url = match2[1];
    const filename = match2[2];
    const extension = fontMimeMap[match2[3].toLowerCase()];
    const staticUrl = `https://${baseUrl}/static/fonts/${filename}.${extension}`;
    processedStylesheet = processedStylesheet.replace(url, staticUrl);
    fontFiles.push({ url, filename, extension });
  }
  return { processedStylesheet, fontFiles };
}
function hexToHsl(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result) return { h: 0, s: 0, l: 0 };
  const r = parseInt(result[1], 16) / 255;
  const g = parseInt(result[2], 16) / 255;
  const b = parseInt(result[3], 16) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min) return { h: 0, s: 0, l: Math.round(l * 100) };
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h4 = 0;
  switch (max) {
    case r:
      h4 = ((g - b) / d + (g < b ? 6 : 0)) / 6;
      break;
    case g:
      h4 = ((b - r) / d + 2) / 6;
      break;
    case b:
      h4 = ((r - g) / d + 4) / 6;
      break;
  }
  return { h: Math.round(h4 * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
}
function joinStyles(theme, ...stylesheet) {
  return `
${stylesheet.join("\n\n")}

:root {
  --light: ${theme.colors.lightMode.light};
  --lightgray: ${theme.colors.lightMode.lightgray};
  --gray: ${theme.colors.lightMode.gray};
  --darkgray: ${theme.colors.lightMode.darkgray};
  --dark: ${theme.colors.lightMode.dark};
  --secondary: ${theme.colors.lightMode.secondary};
  --tertiary: ${theme.colors.lightMode.tertiary};
  --highlight: ${theme.colors.lightMode.highlight};
  --textHighlight: ${theme.colors.lightMode.textHighlight};

  --titleFont: "${getFontSpecificationName(theme.typography.title || theme.typography.header)}", ${DEFAULT_SANS_SERIF};
  --headerFont: "${getFontSpecificationName(theme.typography.header)}", ${DEFAULT_SANS_SERIF};
  --bodyFont: "${getFontSpecificationName(theme.typography.body)}", ${DEFAULT_SANS_SERIF};
  --codeFont: "${getFontSpecificationName(theme.typography.code)}", ${DEFAULT_MONO};
}

:root[saved-theme="dark"] {
  --light: ${theme.colors.darkMode.light};
  --lightgray: ${theme.colors.darkMode.lightgray};
  --gray: ${theme.colors.darkMode.gray};
  --darkgray: ${theme.colors.darkMode.darkgray};
  --dark: ${theme.colors.darkMode.dark};
  --secondary: ${theme.colors.darkMode.secondary};
  --tertiary: ${theme.colors.darkMode.tertiary};
  --highlight: ${theme.colors.darkMode.highlight};
  --textHighlight: ${theme.colors.darkMode.textHighlight};
}

:root {
  /* Surface colors */
  --background-primary: var(--light);
  --background-primary-alt: var(--light);
  --background-secondary: var(--lightgray);
  --background-secondary-alt: var(--lightgray);
  --background-modifier-border: var(--lightgray);
  --background-modifier-border-hover: var(--gray);
  --background-modifier-border-focus: var(--secondary);

  /* Text colors */
  --text-normal: var(--darkgray);
  --text-muted: var(--gray);
  --text-faint: var(--gray);
  --text-accent: var(--secondary);
  --text-accent-hover: var(--tertiary);
  --text-on-accent: var(--light);
  --text-on-accent-inverted: var(--dark);
  --text-highlight-bg: var(--textHighlight);

  /* Interactive */
  --interactive-normal: var(--light);
  --interactive-hover: var(--lightgray);
  --interactive-accent: var(--secondary);
  --interactive-accent-hover: var(--tertiary);

  /* Base scale */
  --color-base-00: var(--light);
  --color-base-05: var(--light);
  --color-base-10: var(--light);
  --color-base-20: var(--lightgray);
  --color-base-25: var(--lightgray);
  --color-base-30: var(--lightgray);
  --color-base-35: var(--lightgray);
  --color-base-40: var(--gray);
  --color-base-50: var(--gray);
  --color-base-60: var(--gray);
  --color-base-70: var(--darkgray);
  --color-base-100: var(--dark);

  /* Font aliases */
  --font-text: var(--bodyFont);
  --font-monospace: var(--codeFont);
  --font-interface: var(--bodyFont);

  /* Nav/sidebar */
  --nav-item-color: var(--darkgray);
  --nav-item-color-hover: var(--dark);
  --nav-item-color-active: var(--secondary);
  --nav-item-background-hover: var(--lightgray);
  --nav-item-background-active: var(--highlight);

  /* Tags */
  --tag-background: var(--highlight);
  --tag-color: var(--secondary);
  --tag-background-hover: var(--lightgray);

  /* Misc */
  --icon-color: var(--darkgray);
  --icon-color-hover: var(--dark);
  --icon-color-active: var(--secondary);
  --divider-color: var(--lightgray);
  --link-color: var(--secondary);
  --link-color-hover: var(--tertiary);

  /* Accent HSL (computed from secondary) */
  --accent-h: ${hexToHsl(theme.colors.lightMode.secondary).h};
  --accent-s: ${hexToHsl(theme.colors.lightMode.secondary).s}%;
  --accent-l: ${hexToHsl(theme.colors.lightMode.secondary).l}%;
}

:root[saved-theme="dark"] {
  /* Surface colors */
  --background-primary: var(--light);
  --background-primary-alt: var(--light);
  --background-secondary: var(--lightgray);
  --background-secondary-alt: var(--lightgray);
  --background-modifier-border: var(--lightgray);
  --background-modifier-border-hover: var(--gray);
  --background-modifier-border-focus: var(--secondary);

  /* Text colors */
  --text-normal: var(--darkgray);
  --text-muted: var(--gray);
  --text-faint: var(--gray);
  --text-accent: var(--secondary);
  --text-accent-hover: var(--tertiary);
  --text-on-accent: var(--light);
  --text-on-accent-inverted: var(--dark);
  --text-highlight-bg: var(--textHighlight);

  /* Interactive */
  --interactive-normal: var(--light);
  --interactive-hover: var(--lightgray);
  --interactive-accent: var(--secondary);
  --interactive-accent-hover: var(--tertiary);

  /* Base scale */
  --color-base-00: var(--light);
  --color-base-05: var(--light);
  --color-base-10: var(--light);
  --color-base-20: var(--lightgray);
  --color-base-25: var(--lightgray);
  --color-base-30: var(--lightgray);
  --color-base-35: var(--lightgray);
  --color-base-40: var(--gray);
  --color-base-50: var(--gray);
  --color-base-60: var(--gray);
  --color-base-70: var(--darkgray);
  --color-base-100: var(--dark);

  /* Font aliases */
  --font-text: var(--bodyFont);
  --font-monospace: var(--codeFont);
  --font-interface: var(--bodyFont);

  /* Nav/sidebar */
  --nav-item-color: var(--darkgray);
  --nav-item-color-hover: var(--dark);
  --nav-item-color-active: var(--secondary);
  --nav-item-background-hover: var(--lightgray);
  --nav-item-background-active: var(--highlight);

  /* Tags */
  --tag-background: var(--highlight);
  --tag-color: var(--secondary);
  --tag-background-hover: var(--lightgray);

  /* Misc */
  --icon-color: var(--darkgray);
  --icon-color-hover: var(--dark);
  --icon-color-active: var(--secondary);
  --divider-color: var(--lightgray);
  --link-color: var(--secondary);
  --link-color-hover: var(--tertiary);

  /* Accent HSL (computed from secondary) */
  --accent-h: ${hexToHsl(theme.colors.darkMode.secondary).h};
  --accent-s: ${hexToHsl(theme.colors.darkMode.secondary).s}%;
  --accent-l: ${hexToHsl(theme.colors.darkMode.secondary).l}%;
}
`;
}
var DEFAULT_SANS_SERIF, DEFAULT_MONO, fontMimeMap;
var init_theme = __esm({
  "quartz/util/theme.ts"() {
    "use strict";
    DEFAULT_SANS_SERIF = 'system-ui, "Segoe UI", Roboto, Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"';
    DEFAULT_MONO = "ui-monospace, SFMono-Regular, SF Mono, Menlo, monospace";
    __name(getFontSpecificationName, "getFontSpecificationName");
    __name(formatFontSpecification, "formatFontSpecification");
    __name(googleFontHref2, "googleFontHref");
    __name(googleFontSubsetHref, "googleFontSubsetHref");
    fontMimeMap = {
      truetype: "ttf",
      woff: "woff",
      woff2: "woff2",
      opentype: "otf"
    };
    __name(processGoogleFonts2, "processGoogleFonts");
    __name(hexToHsl, "hexToHsl");
    __name(joinStyles, "joinStyles");
  }
});

// quartz/plugins/emitters/helpers.ts
import path12 from "path";
import fs11 from "fs";
var ensuredDirs, write2;
var init_helpers = __esm({
  "quartz/plugins/emitters/helpers.ts"() {
    "use strict";
    init_path();
    ensuredDirs = /* @__PURE__ */ new Map();
    write2 = /* @__PURE__ */ __name(async ({ ctx, slug, ext, content }) => {
      const pathToPage = joinSegments(ctx.argv.output, slug + ext);
      const dir = path12.dirname(pathToPage);
      let ensured = ensuredDirs.get(dir);
      if (!ensured) {
        ensured = fs11.promises.mkdir(dir, { recursive: true });
        ensuredDirs.set(dir, ensured);
      }
      await ensured;
      await fs11.promises.writeFile(pathToPage, content);
      return pathToPage;
    }, "write");
  }
});

// quartz/util/componentCss.ts
import { Features, transform } from "lightningcss";
function isolateComponentCss(css, owner = "") {
  const name = owner ? `component ${owner}` : "a component";
  const parse = /* @__PURE__ */ __name((errorRecovery) => transform({ filename: "component.css", code: Buffer.from(css), errorRecovery }), "parse");
  try {
    return parse(false).code.toString();
  } catch (err) {
    const loc = err.loc;
    recordDiagnostic({
      severity: "warning",
      area: "css",
      message: `The CSS of ${name} has a syntax error (${err.message}${loc ? ` at line ${loc.line}, column ${loc.column}` : ""}); the rules that parse are kept.`
    });
    try {
      return parse(true).code.toString();
    } catch {
      return "";
    }
  }
}
function componentStylesheet(chunks2, ownerOf = () => void 0, targets) {
  const isolated = chunks2.map((c) => isolateComponentCss(c, ownerOf(c)));
  const wrapped = `@layer quartz-base {
${isolated.join("\n")}
}`;
  return transform({
    filename: "component.css",
    code: Buffer.from(wrapped),
    minify: true,
    targets,
    include: Features.MediaQueries
  }).code.toString();
}
var init_componentCss = __esm({
  "quartz/util/componentCss.ts"() {
    "use strict";
    init_diagnostics();
    __name(isolateComponentCss, "isolateComponentCss");
    __name(componentStylesheet, "componentStylesheet");
  }
});

// quartz/util/icons.ts
import { Fragment as Fragment4, h as h2, options as options3 } from "preact";
import { render } from "preact-render-to-string";
function drawingMarkup(drawing) {
  if (typeof drawing === "string") return drawing.trim() || void 0;
  if (drawing === null || drawing === void 0 || typeof drawing !== "object") return void 0;
  const markup = render(h2("svg", null, h2(Fragment4, null, drawing)));
  const inner = markup.replace(/^<svg>/, "").replace(/<\/svg>$/, "");
  return inner.trim() || void 0;
}
function collectIcons(components) {
  const icons = /* @__PURE__ */ new Map();
  const owners = /* @__PURE__ */ new Map();
  for (const component of components) {
    const owner = component.displayName ?? component.name ?? "a component";
    for (const [name, drawing] of Object.entries(component.icons ?? {})) {
      if (!NAME.test(name)) {
        recordDiagnostic({
          severity: "warning",
          area: "icons",
          message: `${owner} declares an icon named "${name}"; icon names start with a letter and hold only letters, digits, "_" and "-". It stays inline.`
        });
        continue;
      }
      const markup = drawingMarkup(drawing);
      if (!markup) continue;
      const known = icons.get(name);
      if (known === void 0) {
        icons.set(name, markup);
        owners.set(name, owner);
      } else if (known !== markup) {
        recordDiagnostic({
          severity: "warning",
          area: "icons",
          message: `The icon "${name}" is declared by ${owners.get(name)} and, with another drawing, by ${owner}; the first is used. Prefix icon names with the plugin's name.`
        });
      }
    }
  }
  return icons;
}
function iconSpriteSvg(icons) {
  const symbols = [...icons.keys()].sort().map((name) => `<symbol id="${name}" overflow="visible">${icons.get(name)}</symbol>`);
  return `<svg xmlns="http://www.w3.org/2000/svg">${symbols.join("")}</svg>`;
}
function iconSpriteHref(ctx, slug) {
  const sprite = ctx.iconSprite;
  if (!sprite) return void 0;
  const baseDir = slug === "404" ? new URL(`https://${ctx.cfg.configuration.baseUrl ?? "example.com"}`).pathname : pathToRoot(slug);
  return joinSegments(baseDir, sprite.file);
}
function renderWithIconSprite(sprite, href, render5) {
  const { value: html, used } = withIconSprite(sprite, href, render5);
  return used ? html : html.replace(preloadLink, "");
}
function withIconSprite(sprite, href, fn) {
  if (!sprite || !href) return { value: fn(), used: false };
  let names = namesCache.get(sprite);
  if (!names) {
    names = new Set(sprite.names);
    namesCache.set(sprite, names);
  }
  const outer = active2;
  const current = { href, names, used: false };
  active2 = current;
  try {
    const value = fn();
    return { value, used: current.used };
  } finally {
    active2 = outer;
  }
}
var NAME, ICON_SPRITE_PRELOAD_ATTR, preloadLink, active2, namesCache, previousVnodeHook2;
var init_icons = __esm({
  "quartz/util/icons.ts"() {
    "use strict";
    init_diagnostics();
    init_path();
    NAME = /^[A-Za-z][\w-]*$/;
    __name(drawingMarkup, "drawingMarkup");
    __name(collectIcons, "collectIcons");
    __name(iconSpriteSvg, "iconSpriteSvg");
    __name(iconSpriteHref, "iconSpriteHref");
    ICON_SPRITE_PRELOAD_ATTR = "data-icon-sprite";
    preloadLink = new RegExp(`<link [^>]*${ICON_SPRITE_PRELOAD_ATTR}[^>]*>`);
    __name(renderWithIconSprite, "renderWithIconSprite");
    namesCache = /* @__PURE__ */ new WeakMap();
    previousVnodeHook2 = options3.vnode;
    options3.vnode = (vnode) => {
      if (active2 && vnode.type === "svg") {
        const props = vnode.props;
        const name = props["data-icon"];
        if (typeof name === "string" && active2.names.has(name)) {
          const children = Array.isArray(props.children) ? props.children.flat(Infinity) : [props.children];
          const titles = children.filter(
            (child) => typeof child === "object" && child !== null && child.type === "title"
          );
          props.children = [...titles, h2("use", { href: `${active2.href}#${name}` })];
          active2.used = true;
        }
      }
      previousVnodeHook2?.(vnode);
    };
    __name(withIconSprite, "withIconSprite");
  }
});

// quartz/plugins/emitters/componentResources.ts
import { createHash as createHash2 } from "crypto";
import { Features as Features2, transform as transform2 } from "lightningcss";
import { transform as transpile } from "esbuild";
function hashContent(content) {
  return createHash2("sha256").update(content).digest("hex").slice(0, 8);
}
function getComponentResources(ctx) {
  const allComponents = /* @__PURE__ */ new Set();
  for (const emitter of ctx.cfg.plugins.emitters) {
    const components = emitter.getQuartzComponents?.(ctx) ?? [];
    for (const component of components) {
      allComponents.add(component);
    }
  }
  for (const component of componentRegistry.getAllComponents()) {
    allComponents.add(component);
  }
  const componentResources = {
    css: /* @__PURE__ */ new Set(),
    beforeDOMLoaded: /* @__PURE__ */ new Set(),
    afterDOMLoaded: /* @__PURE__ */ new Set()
  };
  const cssOwners = /* @__PURE__ */ new Map();
  for (const component of allComponents) {
    const { css, beforeDOMLoaded, afterDOMLoaded } = component;
    for (const c of normalizeResource(css)) {
      componentResources.css.add(c);
      if (!cssOwners.has(c)) cssOwners.set(c, component.displayName ?? component.name ?? "");
    }
    for (const b of normalizeResource(beforeDOMLoaded)) componentResources.beforeDOMLoaded.add(b);
    for (const a of normalizeResource(afterDOMLoaded)) componentResources.afterDOMLoaded.add(a);
  }
  return {
    css: [...componentResources.css],
    beforeDOMLoaded: [...componentResources.beforeDOMLoaded],
    afterDOMLoaded: [...componentResources.afterDOMLoaded],
    componentCssStrings: new Set(componentResources.css),
    cssOwners,
    icons: collectIcons(allComponents)
  };
}
async function joinScripts(scripts, classic = false) {
  const script = scripts.map((script2) => `(function () {${script2}})();`).join("\n");
  const res = await transpile(script, {
    minify: true,
    ...classic ? { format: "iife" } : {}
  });
  return res.code;
}
function addGlobalPageResources(ctx, componentResources) {
  const cfg = ctx.cfg.configuration;
  const offline = isOffline(ctx.argv);
  if (cfg.enablePopovers && !offline) {
    componentResources.afterDOMLoaded.push(popover_inline_default);
    componentResources.css.push(popover_default);
  }
  const js = /* @__PURE__ */ __name((value) => JSON.stringify(String(value)).replace(/</g, "\\u003c"), "js");
  const analytics = offline ? void 0 : cfg.analytics;
  if (analytics?.provider === "google") {
    componentResources.afterDOMLoaded.push(`
      const tagId = ${js(analytics.tagId)};
      const gtagScript = document.createElement('script');
      gtagScript.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(tagId);
      gtagScript.defer = true;
      gtagScript.onload = () => {
        window.dataLayer = window.dataLayer || [];
        function gtag() {
          dataLayer.push(arguments);
        }
        gtag('js', new Date());
        gtag('config', tagId, { send_page_view: false });
        gtag('event', 'page_view', { page_title: document.title, page_location: location.href });
        document.addEventListener('nav', () => {
          gtag('event', 'page_view', { page_title: document.title, page_location: location.href });
        });
      };

      document.head.appendChild(gtagScript);
    `);
  } else if (analytics?.provider === "plausible") {
    componentResources.afterDOMLoaded.push(`
      const plausibleScript = document.createElement('script');
      plausibleScript.src = ${js(analytics.host ?? "https://plausible.io")} + '/js/script.manual.js';
      plausibleScript.setAttribute('data-domain', location.hostname);
      plausibleScript.defer = true;
      plausibleScript.onload = () => {
        window.plausible = window.plausible || function () { (window.plausible.q = window.plausible.q || []).push(arguments); };
        plausible('pageview');
        document.addEventListener('nav', () => {
          plausible('pageview');
        });
      };

      document.head.appendChild(plausibleScript);
    `);
  } else if (analytics?.provider === "umami") {
    componentResources.afterDOMLoaded.push(`
      const umamiScript = document.createElement("script");
      umamiScript.src = ${js(analytics.host ?? "https://analytics.umami.is")} + "/" + ${js(analytics.script ?? "script.js")};
      umamiScript.setAttribute("data-website-id", ${js(analytics.websiteId)});
      umamiScript.setAttribute("data-auto-track", "true");
      umamiScript.defer = true;

      document.head.appendChild(umamiScript);
    `);
  } else if (analytics?.provider === "goatcounter") {
    componentResources.afterDOMLoaded.push(`
      window.goatcounter = { no_onload: true };

      const endpoint = "https://" + ${js(analytics.websiteId)} + "." + ${js(analytics.host ?? "goatcounter.com")} + "/count";
      // Both routers emit an initial nav. Register before loading count.js so
      // cached scripts cannot count it twice, and slow scripts cannot miss it.
      let goatcounterLoaded = false;
      let pendingPageviews = [];
      document.addEventListener('nav', () => {
        const pageview = { path: location.pathname, title: document.title };
        if (goatcounterLoaded) {
          goatcounter.count(pageview);
        } else {
          pendingPageviews.push(pageview);
        }
      });

      const goatcounterScript = document.createElement('script');
      goatcounterScript.src = ${js(analytics.scriptSrc ?? "https://gc.zgo.at/count.js")};
      goatcounterScript.defer = true;
      goatcounterScript.setAttribute('data-goatcounter', endpoint);
      goatcounterScript.onload = () => {
        window.goatcounter.endpoint = endpoint;
        goatcounterLoaded = true;
        pendingPageviews.forEach((pageview) => goatcounter.count(pageview));
        pendingPageviews = [];
      };

      document.head.appendChild(goatcounterScript);
    `);
  } else if (analytics?.provider === "posthog") {
    const options5 = [
      `api_host: ${js(analytics.apiHost ?? analytics.host ?? "https://app.posthog.com")},`,
      analytics.uiHost ? `ui_host: ${js(analytics.uiHost)},` : "",
      analytics.personProfiles ? `person_profiles: ${js(analytics.personProfiles)},` : ""
    ].join("\n        ");
    componentResources.afterDOMLoaded.push(`
      !function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.async=!0,p.src=s.api_host+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],u.toString=function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e},u.people.toString=function(){return u.toString(1)+".people (stub)"},o="capture identify alias people.set people.set_once set_config register register_once unregister opt_out_capturing has_opted_out_capturing opt_in_capturing reset isFeatureEnabled onFeatureFlags getFeatureFlag getFeatureFlagPayload reloadFeatureFlags group updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures getActiveMatchingSurveys getSurveys onSessionId".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);
      window.posthog.init(${js(analytics.apiKey)}, {
        ${options5}
        capture_pageview: false,
      });
      document.addEventListener('nav', () => {
        window.posthog.capture('$pageview', { path: location.pathname });
      });
    `);
  } else if (analytics?.provider === "tinylytics") {
    componentResources.afterDOMLoaded.push(`
      // Counts the first page when it loads and each later page itself (it watches
      // history.pushState and Back/Forward), so no nav listener here.
      const tinylyticsScript = document.createElement('script');
      tinylyticsScript.src = 'https://tinylytics.app/js/script.js';
      tinylyticsScript.setAttribute('data-site', ${js(analytics.siteId)});
      tinylyticsScript.defer = true;

      document.head.appendChild(tinylyticsScript);
    `);
  } else if (analytics?.provider === "cabin") {
    componentResources.afterDOMLoaded.push(`
      const cabinScript = document.createElement("script")
      cabinScript.src = ${js(analytics.host ?? "https://scripts.withcabin.com")} + "/hello.js"
      cabinScript.defer = true
      document.head.appendChild(cabinScript)
    `);
  } else if (analytics?.provider === "clarity") {
    componentResources.afterDOMLoaded.push(`
      (function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
      t=l.createElement(r);t.defer=1;t.src="https://www.clarity.ms/tag/"+i;
      y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
      })(window, document, "clarity", "script", ${js(analytics.projectId)});
    `);
  } else if (analytics?.provider === "matomo") {
    componentResources.afterDOMLoaded.push(`
      const _paq = window._paq = window._paq || [];

      // Every page view, the first one included: both routers dispatch a nav when the page
      // loads, so a trackPageView here as well counted the first page twice.
      // https://developer.matomo.org/guides/spa-tracking
      document.addEventListener("nav", () => {
        _paq.push(['setCustomUrl', location.href]);
        _paq.push(['setDocumentTitle', document.title]);
        _paq.push(['trackPageView']);
      });

      _paq.push(['enableLinkTracking']);
      (function() {
        const u = "//" + ${js(analytics.host)} + "/";
        _paq.push(['setTrackerUrl', u + 'matomo.php']);
        _paq.push(['setSiteId', ${js(analytics.siteId)}]);
        const d = document, g = d.createElement('script'), s = d.getElementsByTagName('script')[0];
        g.type = 'text/javascript'; g.async = true; g.src = u + 'matomo.js'; s.parentNode.insertBefore(g, s);
      })();
    `);
  } else if (analytics?.provider === "vercel") {
    componentResources.beforeDOMLoaded.push(`
      window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
    `);
    componentResources.afterDOMLoaded.push(`
      const vercelInsightsScript = document.createElement("script")
      vercelInsightsScript.src = "/_vercel/insights/script.js"
      vercelInsightsScript.defer = true
      document.head.appendChild(vercelInsightsScript)
    `);
  } else if (analytics?.provider === "rybbit") {
    componentResources.afterDOMLoaded.push(`
      const rybbitScript = document.createElement("script");
      rybbitScript.src = ${js(analytics.host ?? "https://app.rybbit.io")} + "/api/script.js";
      rybbitScript.setAttribute("data-site-id", ${js(analytics.siteId)});
      rybbitScript.async = true;
      rybbitScript.defer = true;

      document.head.appendChild(rybbitScript);
    `);
  }
  const prefetch = cfg.prefetch === false ? "off" : cfg.prefetch ?? "viewport";
  if (prefetch !== "off" && !offline) {
    componentResources.afterDOMLoaded.push(
      `window.__quartzPrefetchMode = ${js(prefetch)};
window.__quartzSpa = ${cfg.enableSPA ? "true" : "false"};
` + prefetch_inline_default
    );
  }
  if (cfg.enableSPA && !offline) {
    componentResources.afterDOMLoaded.push(spa_inline_default);
  } else {
    componentResources.afterDOMLoaded.push(`
      window.spaNavigate = (url, _) => window.location.assign(url)
      window.addCleanup = () => {}
      const event = new CustomEvent("nav", { detail: { url: document.body.dataset.slug } })
      document.dispatchEvent(event)
    `);
    if (offline) componentResources.afterDOMLoaded.push(offlineLinksScript);
  }
}
var ComponentResources;
var init_componentResources = __esm({
  "quartz/plugins/emitters/componentResources.ts"() {
    "use strict";
    init_path();
    init_staticAssets();
    init_spa_inline();
    init_popover_inline();
    init_prefetch_inline();
    init_base();
    init_custom();
    init_popover();
    init_resources();
    init_registry();
    init_theme();
    init_helpers();
    init_componentCss();
    init_icons();
    init_offline();
    __name(hashContent, "hashContent");
    __name(getComponentResources, "getComponentResources");
    __name(joinScripts, "joinScripts");
    __name(addGlobalPageResources, "addGlobalPageResources");
    ComponentResources = /* @__PURE__ */ __name(() => {
      return {
        name: "ComponentResources",
        async *emit(ctx, _content, resources) {
          const cfg = ctx.cfg.configuration;
          const componentResources = getComponentResources(ctx);
          let googleFontsStyleSheet = "";
          const fontsPluginOn = ctx.cfg.plugins.emitters.some((e) => e.name === "Fonts");
          if (cfg.theme.fontOrigin === "local" || fontsPluginOn) {
          } else if (cfg.theme.fontOrigin === "googleFonts" && !cfg.theme.cdnCaching) {
            const theme = ctx.cfg.configuration.theme;
            const response = await fetch(googleFontHref2(theme));
            googleFontsStyleSheet = await response.text();
            if (theme.typography.title) {
              const title = ctx.cfg.configuration.pageTitle;
              const response2 = await fetch(googleFontSubsetHref(theme, title));
              googleFontsStyleSheet += `
${await response2.text()}`;
            }
            if (!cfg.baseUrl) {
              throw new Error(
                "baseUrl must be defined when using Google Fonts without cfg.theme.cdnCaching"
              );
            }
            const { processedStylesheet, fontFiles } = await processGoogleFonts2(
              googleFontsStyleSheet,
              cfg.baseUrl
            );
            googleFontsStyleSheet = processedStylesheet;
            for (const fontFile of fontFiles) {
              const res = await fetch(fontFile.url);
              if (!res.ok) {
                throw new Error(`Failed to fetch font ${fontFile.filename}`);
              }
              const buf = await res.arrayBuffer();
              yield write2({
                ctx,
                slug: joinSegments("static", "fonts", fontFile.filename),
                ext: `.${fontFile.extension}`,
                content: Buffer.from(buf)
              });
            }
          }
          addGlobalPageResources(ctx, componentResources);
          const useHashing = !ctx.argv.serve;
          const globalCss = componentResources.css.filter(
            (c) => !componentResources.componentCssStrings.has(c)
          );
          const quartzBase = joinStyles(
            ctx.cfg.configuration.theme,
            googleFontsStyleSheet,
            ...globalCss,
            base_default
          );
          const stylesheet = `@layer quartz-base {
${quartzBase}
}
${custom_default}`;
          const prescript = await joinScripts(componentResources.beforeDOMLoaded);
          let postscript;
          if (!useHashing || isOffline(ctx.argv)) {
            postscript = await joinScripts(componentResources.afterDOMLoaded, isOffline(ctx.argv));
          } else {
            const scripts = componentResources.afterDOMLoaded;
            const scriptFilenames = [];
            for (let i = 0; i < scripts.length; i++) {
              const hash = hashContent(scripts[i]);
              const slug = `static/scripts/script-${i}-${hash}`;
              const filename = `${slug}.js`;
              scriptFilenames.push(filename);
              yield write2({
                ctx,
                slug,
                ext: ".js",
                content: scripts[i]
              });
            }
            const componentImports = scriptFilenames.slice(0, -1).map((f) => `import("./${f}")`).join(",\n  ");
            const spaImport = `await import("./${scriptFilenames[scriptFilenames.length - 1]}");`;
            postscript = [`await Promise.all([
  ${componentImports}
]);`, spaImport].filter(Boolean).join("\n");
          }
          const lightningTargets = {
            safari: 15 << 16 | 6 << 8,
            // 15.6
            ios_saf: 15 << 16 | 6 << 8,
            // 15.6
            edge: 115 << 16,
            firefox: 102 << 16,
            chrome: 109 << 16
          };
          const cssContent = transform2({
            filename: "index.css",
            code: Buffer.from(stylesheet),
            minify: true,
            targets: lightningTargets,
            include: Features2.MediaQueries
          }).code.toString();
          const cssStringToFilename = /* @__PURE__ */ new Map();
          const componentCss = [...componentResources.componentCssStrings];
          if (componentCss.length > 0) {
            const minified = componentStylesheet(
              componentCss,
              (c) => componentResources.cssOwners.get(c),
              lightningTargets
            );
            const hash = hashContent(minified);
            const slug = `component-${hash}`;
            const filename = `${slug}.css`;
            for (const cssString of componentCss) cssStringToFilename.set(cssString, filename);
            yield write2({
              ctx,
              slug,
              ext: ".css",
              content: minified
            });
          }
          ctx.componentCssMap = cssStringToFilename;
          const extractedInlineResources = /* @__PURE__ */ new Map();
          for (const cssResource of resources.css) {
            if (!(cssResource.inline ?? false)) continue;
            let output;
            try {
              output = transform2({
                filename: "plugin-resource.css",
                code: Buffer.from(cssResource.content),
                minify: true,
                targets: lightningTargets,
                include: Features2.MediaQueries
              }).code.toString();
            } catch {
              output = cssResource.content;
            }
            const hash = hashContent(output);
            const slug = `static/resource-style-${hash}`;
            const filename = `${slug}.css`;
            extractedInlineResources.set(cssResource.content, filename);
            yield write2({
              ctx,
              slug,
              ext: ".css",
              content: output
            });
          }
          for (const jsResource of resources.js) {
            if (jsResource.contentType !== "inline") continue;
            if (isOffline(ctx.argv) && jsResource.moduleType === "module") continue;
            const minified = await joinScripts([jsResource.script]);
            const hash = hashContent(minified);
            const loadTimePrefix = jsResource.loadTime === "beforeDOMReady" ? "before" : "after";
            const slug = `static/resource-${loadTimePrefix}-${hash}`;
            const filename = `${slug}.js`;
            extractedInlineResources.set(jsResource.script, filename);
            yield write2({
              ctx,
              slug,
              ext: ".js",
              content: minified
            });
          }
          ctx.extractedInlineResources = extractedInlineResources;
          yield* emitStaticAssets(ctx, resources.assets);
          const cssHash = useHashing ? hashContent(cssContent) : null;
          const prescriptHash = useHashing ? hashContent(prescript) : null;
          const postscriptHash = useHashing ? hashContent(postscript) : null;
          const cssSlug = cssHash ? `index-${cssHash}` : "index";
          const prescriptSlug = prescriptHash ? `prescript-${prescriptHash}` : "prescript";
          const postscriptSlug = postscriptHash ? `postscript-${postscriptHash}` : "postscript";
          ctx.hashedResourceNames = {
            "index.css": `${cssSlug}.css`,
            "prescript.js": `${prescriptSlug}.js`,
            "postscript.js": `${postscriptSlug}.js`
          };
          ctx.iconSprite = void 0;
          if (componentResources.icons.size > 0 && !isOffline(ctx.argv)) {
            const sprite = iconSpriteSvg(componentResources.icons);
            const spriteSlug = useHashing ? `static/icons-${hashContent(sprite)}` : "static/icons";
            ctx.iconSprite = { file: `${spriteSlug}.svg`, names: [...componentResources.icons.keys()] };
            yield write2({ ctx, slug: spriteSlug, ext: ".svg", content: sprite });
          }
          yield write2({
            ctx,
            slug: cssSlug,
            ext: ".css",
            content: cssContent
          });
          yield write2({
            ctx,
            slug: prescriptSlug,
            ext: ".js",
            content: prescript
          });
          yield write2({
            ctx,
            slug: postscriptSlug,
            ext: ".js",
            content: postscript
          });
        },
        async *partialEmit() {
        }
      };
    }, "ComponentResources");
  }
});

// quartz/plugins/emitters/slugRedirects.ts
function unstrippedSlug(fp) {
  const options5 = getSlugOptions2();
  setSlugOptions({ ...options5, stripDiacritics: false });
  try {
    return slugifyFilePath(fp);
  } finally {
    setSlugOptions(options5);
  }
}
function strippedAddressMoves(content, live) {
  const moves = /* @__PURE__ */ new Map();
  const add = /* @__PURE__ */ __name((from, to) => {
    if (from === to || live.has(from) || moves.has(from)) return;
    moves.set(from, to);
  }, "add");
  for (const [, file] of content) {
    const { slug, relativePath } = file.data;
    if (!slug || !relativePath) continue;
    const old = unstrippedSlug(relativePath);
    const now = slugifyFilePath(relativePath);
    if (now === slug) add(old, slug);
    const oldParts = old.split("/");
    const nowParts = now.split("/");
    if (oldParts.length === nowParts.length) {
      for (let i = 1; i < oldParts.length; i++) {
        add(
          [...oldParts.slice(0, i), "index"].join("/"),
          [...nowParts.slice(0, i), "index"].join("/")
        );
      }
    }
    for (const alias of file.data.frontmatter?.aliases ?? []) {
      if (typeof alias !== "string") continue;
      const fp = alias.endsWith(".md") ? alias : `${alias}.md`;
      add(unstrippedSlug(fp), slug);
    }
  }
  return moves;
}
function redirectHtml(to, url) {
  return `<!DOCTYPE html>
<html lang="en-us">
<head>
<title>${to}</title>
<link rel="canonical" href="${url}">
<meta name="robots" content="noindex">
<meta charset="utf-8">
<script>location.replace(${JSON.stringify(url).replace(/</g, "\\u003c")} + location.hash)</script>
<meta http-equiv="refresh" content="0; url=${url}">
</head>
</html>
`;
}
async function* emitMoves(ctx, content) {
  if (!getSlugOptions2().stripDiacritics) return;
  const live = /* @__PURE__ */ new Set();
  for (const [, file] of content) {
    if (file.data.slug) live.add(file.data.slug);
    for (const alias of file.data.aliases ?? []) live.add(alias);
  }
  for (const [from, to] of strippedAddressMoves(content, live)) {
    const url = resolveRelative(from, simplifySlug(to));
    yield write2({ ctx, slug: from, ext: ".html", content: redirectHtml(simplifySlug(to), url) });
  }
}
var SlugRedirects;
var init_slugRedirects = __esm({
  "quartz/plugins/emitters/slugRedirects.ts"() {
    "use strict";
    init_path();
    init_helpers();
    __name(unstrippedSlug, "unstrippedSlug");
    __name(strippedAddressMoves, "strippedAddressMoves");
    __name(redirectHtml, "redirectHtml");
    __name(emitMoves, "emitMoves");
    SlugRedirects = /* @__PURE__ */ __name(() => ({
      name: "SlugRedirects",
      emit: /* @__PURE__ */ __name((ctx, content) => emitMoves(ctx, content), "emit"),
      partialEmit: /* @__PURE__ */ __name((ctx, content) => emitMoves(ctx, content), "partialEmit")
    }), "SlugRedirects");
  }
});

// quartz/plugins/emitters/index.ts
var init_emitters = __esm({
  "quartz/plugins/emitters/index.ts"() {
    "use strict";
    init_assets();
    init_static();
    init_componentResources();
    init_slugRedirects();
  }
});

// quartz/plugins/types.ts
var init_types = __esm({
  "quartz/plugins/types.ts"() {
    "use strict";
  }
});

// quartz/plugins/config.ts
function isLoadedPlugin(plugin) {
  return typeof plugin === "object" && plugin !== null && "plugin" in plugin && "manifest" in plugin && "type" in plugin && typeof plugin.plugin === "function";
}
function getPluginInstance(plugin, options5) {
  if (isLoadedPlugin(plugin)) {
    const factory = plugin.plugin;
    return factory(options5);
  }
  return plugin;
}
var init_config = __esm({
  "quartz/plugins/config.ts"() {
    "use strict";
    __name(isLoadedPlugin, "isLoadedPlugin");
    __name(getPluginInstance, "getPluginInstance");
  }
});

// quartz/plugins/pageTypes/matchers.ts
var match;
var init_matchers = __esm({
  "quartz/plugins/pageTypes/matchers.ts"() {
    "use strict";
    match = {
      ext: /* @__PURE__ */ __name((extension) => {
        const normalized = extension.startsWith(".") ? extension : `.${extension}`;
        return ({ slug }) => slug.endsWith(normalized) || !slug.includes(".");
      }, "ext"),
      slugPrefix: /* @__PURE__ */ __name((prefix) => {
        return ({ slug }) => slug.startsWith(prefix);
      }, "slugPrefix"),
      frontmatter: /* @__PURE__ */ __name((key, predicate) => {
        return ({ fileData }) => {
          const fm = fileData.frontmatter;
          return fm ? predicate(fm[key]) : false;
        };
      }, "frontmatter"),
      and: /* @__PURE__ */ __name((...matchers) => {
        return (args) => matchers.every((m) => m(args));
      }, "and"),
      or: /* @__PURE__ */ __name((...matchers) => {
        return (args) => matchers.some((m) => m(args));
      }, "or"),
      not: /* @__PURE__ */ __name((matcher) => {
        return (args) => !matcher(args);
      }, "not"),
      all: /* @__PURE__ */ __name(() => {
        return () => true;
      }, "all"),
      none: /* @__PURE__ */ __name(() => {
        return () => false;
      }, "none")
    };
  }
});

// quartz/util/basePath.ts
function siteBasePath(argv, baseUrl) {
  if (argv.serve) {
    const dir = (argv.baseDir ?? "").replace(/\/+$/, "");
    return dir === "" || dir.startsWith("/") ? dir : `/${dir}`;
  }
  if (!baseUrl) return "";
  return new URL(`https://${baseUrl}`).pathname.replace(/\/$/, "");
}
var init_basePath = __esm({
  "quartz/util/basePath.ts"() {
    "use strict";
    __name(siteBasePath, "siteBasePath");
  }
});

// quartz/components/pages/404.tsx
import { jsx as jsx10, jsxs as jsxs4 } from "preact/jsx-runtime";
var NotFound, __default;
var init__ = __esm({
  "quartz/components/pages/404.tsx"() {
    "use strict";
    init_basePath();
    init_i18n();
    NotFound = /* @__PURE__ */ __name(({ cfg, ctx }) => {
      const url = new URL(`https://${cfg.baseUrl ?? "example.com"}`);
      const baseDir = ctx.argv.serve ? `${siteBasePath(ctx.argv)}/` : url.pathname;
      return /* @__PURE__ */ jsxs4("article", { class: "popover-hint", children: [
        /* @__PURE__ */ jsx10("h1", { children: "404" }),
        /* @__PURE__ */ jsx10("p", { children: i18n(cfg.locale).pages.error.notFound }),
        /* @__PURE__ */ jsx10("a", { href: baseDir, children: i18n(cfg.locale).pages.error.home }),
        /* @__PURE__ */ jsx10(
          "script",
          {
            dangerouslySetInnerHTML: {
              __html: `
          if (typeof fetchData !== "undefined") {
            fetchData.then(function(index) {
              var basePath = document.body.dataset.basepath || "";
              if (basePath.length > 1 && basePath.endsWith("/")) {
                basePath = basePath.slice(0, -1);
              }
              var pathname = window.location.pathname;
              var hasBasePrefix = basePath.length > 1 && pathname.startsWith(basePath);
              if (hasBasePrefix) {
                pathname = pathname.slice(basePath.length);
              }
              if (pathname.startsWith("/")) {
                pathname = pathname.slice(1);
              }
              if (pathname.endsWith("/")) {
                pathname = pathname.slice(0, -1);
              }
              if (pathname.endsWith(".html")) {
                pathname = pathname.slice(0, -5);
              }
              if (pathname.endsWith("/index")) {
                pathname = pathname.slice(0, -6);
              }
              var lowered = pathname.toLowerCase();
              if (lowered !== pathname && index[lowered] != null) {
                var prefix = hasBasePrefix ? basePath : "";
                var target = prefix + (prefix.endsWith("/") ? "" : "/") + lowered;
                window.location.replace(target);
              }
            });
          }
          `
            }
          }
        )
      ] });
    }, "NotFound");
    __default = /* @__PURE__ */ __name((() => NotFound), "default");
  }
});

// quartz/components/Head.tsx
var Head_exports = {};
__export(Head_exports, {
  default: () => Head_default
});
import { Fragment as Fragment5, jsx as jsx11, jsxs as jsxs5 } from "preact/jsx-runtime";
var Head_default;
var init_Head = __esm({
  "quartz/components/Head.tsx"() {
    "use strict";
    init_i18n();
    init_path();
    init_resources();
    init_theme();
    init_escape();
    init_dates();
    init_icons();
    Head_default = /* @__PURE__ */ __name((() => {
      const Head = /* @__PURE__ */ __name(({
        cfg,
        fileData,
        externalResources,
        ctx
      }) => {
        const titleSuffix = cfg.pageTitleSuffix ?? "";
        const title = (fileData.frontmatter?.title ?? i18n(cfg.locale).propertyDefaults.title) + titleSuffix;
        const generated = fileData.description?.trim();
        const description = fileData.frontmatter?.socialDescription ?? fileData.frontmatter?.description ?? (generated ? unescapeHTML(generated) : void 0);
        const { css, js, additionalHead } = externalResources;
        const url = new URL(`https://${cfg.baseUrl ?? "example.com"}`);
        const path18 = url.pathname;
        const baseDir = fileData.slug === "404" ? path18 : pathToRoot(fileData.slug);
        const iconPath = joinSegments(baseDir, "static/icon.png");
        const isNotFound = fileData.slug === "404";
        const pageUrl = isNotFound ? url.toString() : joinSegments(url.toString(), encodeURI(simplifySlug(fileData.slug)));
        const isArticle = !isNotFound && fileData.relativePath !== void 0 && fileData.slug !== "index" && !fileData.slug.endsWith("/index") && !fileData.slug.startsWith("tags/");
        const published = isArticle ? realDate(fileData, "published")?.toISOString() : void 0;
        const modified = isArticle ? realDate(fileData, "modified")?.toISOString() : void 0;
        const usesCustomOgImage = ctx.cfg.plugins.emitters.some((e) => e.name === "CustomOgImages");
        const fontsPluginOn = ctx.cfg.plugins.emitters.some((e) => e.name === "Fonts");
        const ogImageDefaultPath = `https://${cfg.baseUrl}/static/og-image.png`;
        const coreStylesheet = css[0]?.content;
        const iconSprite = iconSpriteHref(ctx, fileData.slug);
        const coreScript = js.find(
          (r) => r.loadTime === "beforeDOMReady" && r.contentType === "external"
        );
        return /* @__PURE__ */ jsxs5("head", { children: [
          /* @__PURE__ */ jsx11("title", { children: title }),
          /* @__PURE__ */ jsx11("meta", { charSet: "utf-8" }),
          coreStylesheet && /* @__PURE__ */ jsx11("link", { rel: "preload", href: coreStylesheet, as: "style" }),
          coreScript && coreScript.contentType === "external" && /* @__PURE__ */ jsx11("link", { rel: "preload", href: coreScript.src, as: "script" }),
          iconSprite && // without it, the icons appear a round trip after the page on a first visit; removed
          // from a page without icons (renderWithIconSprite)
          /* @__PURE__ */ jsx11(
            "link",
            {
              rel: "preload",
              href: iconSprite,
              as: "image",
              type: "image/svg+xml",
              ...{ [ICON_SPRITE_PRELOAD_ATTR]: "" }
            }
          ),
          cfg.theme.cdnCaching && cfg.theme.fontOrigin === "googleFonts" && !fontsPluginOn && /* @__PURE__ */ jsxs5(Fragment5, { children: [
            /* @__PURE__ */ jsx11("link", { rel: "preconnect", href: "https://fonts.googleapis.com" }),
            /* @__PURE__ */ jsx11("link", { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" }),
            /* @__PURE__ */ jsx11("link", { rel: "stylesheet", href: googleFontHref2(cfg.theme) }),
            cfg.theme.typography.title && /* @__PURE__ */ jsx11("link", { rel: "stylesheet", href: googleFontSubsetHref(cfg.theme, cfg.pageTitle) })
          ] }),
          /* @__PURE__ */ jsx11("meta", { name: "viewport", content: "width=device-width, initial-scale=1.0" }),
          /* @__PURE__ */ jsx11("meta", { property: "og:site_name", content: cfg.pageTitle }),
          /* @__PURE__ */ jsx11("meta", { property: "og:title", content: title }),
          /* @__PURE__ */ jsx11("meta", { property: "og:type", content: isArticle ? "article" : "website" }),
          published && /* @__PURE__ */ jsx11("meta", { property: "article:published_time", content: published }),
          modified && /* @__PURE__ */ jsx11("meta", { property: "article:modified_time", content: modified }),
          /* @__PURE__ */ jsx11("meta", { name: "twitter:card", content: "summary_large_image" }),
          /* @__PURE__ */ jsx11("meta", { name: "twitter:title", content: title }),
          description && /* @__PURE__ */ jsx11("meta", { name: "twitter:description", content: description }),
          description && /* @__PURE__ */ jsx11("meta", { property: "og:description", content: description }),
          /* @__PURE__ */ jsx11("meta", { property: "og:image:alt", content: description || title }),
          !usesCustomOgImage && /* @__PURE__ */ jsxs5(Fragment5, { children: [
            /* @__PURE__ */ jsx11("meta", { property: "og:image", content: ogImageDefaultPath }),
            /* @__PURE__ */ jsx11("meta", { property: "og:image:url", content: ogImageDefaultPath }),
            /* @__PURE__ */ jsx11("meta", { name: "twitter:image", content: ogImageDefaultPath }),
            /* @__PURE__ */ jsx11(
              "meta",
              {
                property: "og:image:type",
                content: `image/${getFileExtension(ogImageDefaultPath) ?? "png"}`
              }
            )
          ] }),
          cfg.baseUrl && /* @__PURE__ */ jsxs5(Fragment5, { children: [
            /* @__PURE__ */ jsx11("meta", { property: "twitter:domain", content: cfg.baseUrl }),
            /* @__PURE__ */ jsx11("meta", { property: "og:url", content: pageUrl }),
            /* @__PURE__ */ jsx11("meta", { property: "twitter:url", content: pageUrl }),
            !isNotFound && /* @__PURE__ */ jsx11("link", { rel: "canonical", href: pageUrl })
          ] }),
          /* @__PURE__ */ jsx11("link", { rel: "icon", href: iconPath }),
          description && /* @__PURE__ */ jsx11("meta", { name: "description", content: description }),
          /* @__PURE__ */ jsx11("meta", { name: "generator", content: "Quartz" }),
          css.map((resource) => CSSResourceToStyleElement(resource, true)),
          js.filter((resource) => resource.loadTime === "beforeDOMReady").map((res) => JSResourceToScriptElement(res, true)),
          additionalHead.map((resource) => {
            if (typeof resource === "function") {
              return resource(fileData);
            } else {
              return resource;
            }
          })
        ] });
      }, "Head");
      return Head;
    }), "default");
  }
});

// quartz/components/Spacer.tsx
import { jsx as jsx12 } from "preact/jsx-runtime";
var init_Spacer = __esm({
  "quartz/components/Spacer.tsx"() {
    "use strict";
    init_lang();
  }
});

// quartz/components/external.ts
var init_external = __esm({
  "quartz/components/external.ts"() {
    "use strict";
    init_registry();
  }
});

// quartz/components/index.ts
var init_components = __esm({
  "quartz/components/index.ts"() {
    "use strict";
    init__();
    init_Head();
    init_Spacer();
    init_DesktopOnly();
    init_MobileOnly();
    init_Flex();
    init_ConditionalRender();
    init_registry();
    init_external();
  }
});

// quartz/plugins/vfile.ts
import { VFile } from "vfile";
function defaultProcessedContent(vfileData) {
  const root = { type: "root", children: [] };
  const vfile = new VFile("");
  vfile.data = vfileData;
  return [root, vfile];
}
var init_vfile = __esm({
  "quartz/plugins/vfile.ts"() {
    "use strict";
    __name(defaultProcessedContent, "defaultProcessedContent");
  }
});

// quartz/plugins/pageTypes/404.ts
var NotFoundPageType;
var init__2 = __esm({
  "quartz/plugins/pageTypes/404.ts"() {
    "use strict";
    init_matchers();
    init_components();
    init_vfile();
    init_i18n();
    NotFoundPageType = /* @__PURE__ */ __name(() => ({
      name: "404",
      priority: -1,
      match: match.none(),
      generate({ cfg }) {
        const notFound = i18n(cfg.locale).pages.error.title;
        const slug = "404";
        const [, vfile] = defaultProcessedContent({
          slug,
          text: notFound,
          description: notFound,
          frontmatter: { title: notFound, tags: [] },
          unlisted: true
        });
        return [
          {
            slug,
            title: notFound,
            data: vfile.data
          }
        ];
      },
      layout: "404",
      frame: "minimal",
      body: __default
    }), "NotFoundPageType");
  }
});

// quartz/components/Body.tsx
import { jsx as jsx13 } from "preact/jsx-runtime";
var Body, Body_default;
var init_Body = __esm({
  "quartz/components/Body.tsx"() {
    "use strict";
    Body = /* @__PURE__ */ __name(({ children }) => {
      return /* @__PURE__ */ jsx13("div", { id: "quartz-body", children });
    }, "Body");
    Body_default = /* @__PURE__ */ __name((() => Body), "default");
  }
});

// quartz/util/clone.ts
import rfdc from "rfdc";
var clone;
var init_clone = __esm({
  "quartz/util/clone.ts"() {
    "use strict";
    clone = rfdc();
  }
});

// quartz/components/transcludeScope.ts
function forEachElement(node, fn) {
  for (const child of node.children) {
    if (child.type !== "element") continue;
    fn(child);
    if (!OPAQUE.has(child.tagName)) forEachElement(child, fn);
  }
}
function createIdScopes() {
  const used = /* @__PURE__ */ new Map();
  return (target) => {
    const base = (target.split("/").pop() ?? target).toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-+|-+$/g, "") || "transclude";
    const count = (used.get(base) ?? 0) + 1;
    used.set(base, count);
    return count === 1 ? `${base}--` : `${base}-${count}--`;
  };
}
function scopeTranscludedIds(el, prefix, sourceHref) {
  const ids = /* @__PURE__ */ new Set();
  forEachElement(el, (node) => {
    const id = node.properties?.id;
    if (typeof id === "string" && id) ids.add(id);
  });
  const pageHref = typeof sourceHref === "string" ? sourceHref.split("#")[0] : void 0;
  const scoped = /* @__PURE__ */ __name((id) => ids.has(id) ? `${prefix}${id}` : id, "scoped");
  forEachElement(el, (node) => {
    const props = node.properties;
    if (!props) return;
    if (typeof props.id === "string" && ids.has(props.id)) props.id = `${prefix}${props.id}`;
    const href = props.href;
    if (typeof href === "string" && href.startsWith("#") && href.length > 1) {
      let target = href.slice(1);
      try {
        target = decodeURIComponent(target);
      } catch {
      }
      if (ids.has(target)) props.href = `#${prefix}${target}`;
      else if (pageHref) props.href = `${pageHref}${href}`;
    }
    const record = props;
    for (const name of ID_LIST_PROPERTIES) {
      const value = record[name];
      if (Array.isArray(value)) record[name] = value.map((token) => scoped(String(token)));
      else if (typeof value === "string") record[name] = value.split(/\s+/).map(scoped).join(" ");
    }
  });
}
function blockOf(node) {
  if (node.type !== "element" || node.tagName !== "div") return node;
  const classes = [].concat(node.properties?.className ?? []);
  if (!classes.some((c) => /^el-[a-z0-9]+$/.test(String(c)))) return node;
  const inner = node.children.filter((c) => c.type === "element");
  return inner.length === 1 ? inner[0] : node;
}
function isFootnotesSection(node) {
  node = blockOf(node);
  if (node.type !== "element" || node.tagName !== "section") return false;
  const props = node.properties ?? {};
  const classes = props.className ?? [];
  return props.dataFootnotes !== void 0 || classes.includes("footnotes");
}
function sliceWithFootnotes(pageChildren, start, end) {
  const slice = pageChildren.slice(start, end).filter((node) => !isFootnotesSection(node));
  const section = pageChildren.find(isFootnotesSection);
  if (!section) return slice;
  const referenced = /* @__PURE__ */ new Set();
  const collect = /* @__PURE__ */ __name((node) => forEachElement(node, (child) => {
    const href = child.properties?.href;
    if (child.properties?.dataFootnoteRef !== void 0 && typeof href === "string")
      referenced.add(href.replace(/^#/, ""));
  }), "collect");
  for (const node of slice) if (node.type === "element") collect(node);
  if (referenced.size === 0) return slice;
  const copy = structuredClone(section);
  const keep = /* @__PURE__ */ __name((list) => {
    list.children = list.children.filter(
      (item) => item.type !== "element" || item.tagName !== "li" || referenced.has(String(item.properties?.id ?? ""))
    );
  }, "keep");
  forEachElement(copy, (node) => {
    if (node.tagName === "ol") keep(node);
  });
  return [...slice, copy];
}
var ID_LIST_PROPERTIES, OPAQUE;
var init_transcludeScope = __esm({
  "quartz/components/transcludeScope.ts"() {
    "use strict";
    ID_LIST_PROPERTIES = [
      "ariaDescribedBy",
      "ariaLabelledBy",
      "ariaControls",
      "ariaOwns",
      "ariaDetails",
      "ariaFlowTo",
      "htmlFor",
      "headers"
    ];
    OPAQUE = /* @__PURE__ */ new Set(["svg", "math"]);
    __name(forEachElement, "forEachElement");
    __name(createIdScopes, "createIdScopes");
    __name(scopeTranscludedIds, "scopeTranscludedIds");
    __name(blockOf, "blockOf");
    __name(isFootnotesSection, "isFootnotesSection");
    __name(sliceWithFootnotes, "sliceWithFootnotes");
  }
});

// quartz/util/offlineAssets.ts
import path13 from "path";
var OFFLINE_ASSETS_DIR, OFFLINE_ASSETS_SCRIPT, CACHE_DIR;
var init_offlineAssets = __esm({
  "quartz/util/offlineAssets.ts"() {
    "use strict";
    init_diagnostics();
    OFFLINE_ASSETS_DIR = "static/offline";
    OFFLINE_ASSETS_SCRIPT = `${OFFLINE_ASSETS_DIR}/assets.js`;
    CACHE_DIR = path13.join(".quartz-cache", "offline-assets");
  }
});

// quartz/components/renderPage.tsx
import { render as render2 } from "preact-render-to-string";
import { styleText as styleText8 } from "util";
import { jsx as jsx14, jsxs as jsxs6 } from "preact/jsx-runtime";
function headingHasId(heading, id) {
  if (heading.properties?.id === id) return true;
  const hasAlias = /* @__PURE__ */ __name((el) => el.children.some(
    (child) => child.type === "element" && (child.properties?.id === id && [].concat(child.properties?.className ?? []).includes("heading-alias") || hasAlias(child))
  ), "hasAlias");
  return hasAlias(heading);
}
function slugOptionsScript() {
  const options5 = getSlugOptions2();
  if (!options5.stripDiacritics) return "";
  return `;globalThis[Symbol.for("@quartz-community/utils/slugOptions")] = ${JSON.stringify(options5)}`;
}
function pageResources(baseDir, staticResources, ctx) {
  const hashedNames = ctx?.hashedResourceNames;
  const cssFile = hashedNames?.["index.css"] ?? "index.css";
  const prescriptFile = hashedNames?.["prescript.js"] ?? "prescript.js";
  const postscriptFile = hashedNames?.["postscript.js"] ?? "postscript.js";
  const componentCssResources = [];
  if (ctx?.componentCssMap) {
    const seen = /* @__PURE__ */ new Set();
    for (const filename of ctx.componentCssMap.values()) {
      if (seen.has(filename)) continue;
      seen.add(filename);
      componentCssResources.push({ content: joinSegments(baseDir, filename) });
    }
  }
  const extracted = ctx?.extractedInlineResources;
  const resolvedCss = staticResources.css.map((resource) => {
    if (!(resource.inline ?? false) || !extracted) return resource;
    const filename = extracted.get(resource.content);
    if (!filename) return resource;
    return { content: joinSegments(baseDir, filename) };
  });
  const resolvedJs = staticResources.js.map((resource) => {
    if (resource.contentType !== "inline" || !extracted) return resource;
    const filename = extracted.get(resource.script);
    if (!filename) return resource;
    return {
      src: joinSegments(baseDir, filename),
      loadTime: resource.loadTime,
      contentType: "external",
      moduleType: resource.moduleType,
      spaPreserve: resource.spaPreserve
    };
  });
  const contentIndexPath = joinSegments(baseDir, "static/contentIndex.json");
  const offlineIndexPath = joinSegments(baseDir, "static/contentIndex.js");
  const fetchData = isOffline(ctx?.argv) ? `const fetchData = new Promise((resolve) => {const s = document.createElement("script"); s.src = "${offlineIndexPath}";s.onload = () => resolve(window.${OFFLINE_CONTENT_INDEX_GLOBAL} ?? {});s.onerror = () => { console.warn("[Quartz] Could not load ${offlineIndexPath}; is configuration.contentIndex disabled?"); resolve({}) };document.head.appendChild(s) });` : `const fetchData = fetch("${contentIndexPath}").then(r => { if (!r.ok) throw new Error("HTTP " + r.status); return r.json() }).catch(e => { console.warn("[Quartz] Could not load ${contentIndexPath} (" + e.message + "); is configuration.contentIndex disabled?"); return {} });`;
  const contentIndexScript = fetchData + // Absolute URL of static/ (plugin assets live in static/plugins/<to>). Resolved once on the
  // first page, so it stays valid across SPA navigations.
  `window.quartzStaticUrl = new URL(${JSON.stringify(joinSegments(baseDir, "static") + "/")}, location.href).href` + slugOptionsScript();
  const resources = {
    css: [
      {
        content: joinSegments(baseDir, cssFile)
      },
      ...componentCssResources,
      ...resolvedCss
    ],
    js: [
      // offline: first, the map of CDN resources scripts load to their local copies
      ...isOffline(ctx?.argv) ? [
        {
          src: joinSegments(baseDir, OFFLINE_ASSETS_SCRIPT),
          loadTime: "beforeDOMReady",
          contentType: "external"
        }
      ] : [],
      {
        src: joinSegments(baseDir, prescriptFile),
        loadTime: "beforeDOMReady",
        contentType: "external"
      },
      {
        loadTime: "beforeDOMReady",
        contentType: "inline",
        spaPreserve: true,
        script: contentIndexScript
      },
      ...resolvedJs
    ],
    additionalHead: staticResources.additionalHead
  };
  resources.js.push({
    src: joinSegments(baseDir, postscriptFile),
    loadTime: "afterDOMReady",
    // offline, a classic script (a browser doesn't load module scripts from disk), deferred:
    // like the module it replaces, it runs after the plugins' module scripts (kept inline
    // offline), so their `nav` listeners are registered before its first `nav`
    ...isOffline(ctx?.argv) ? { defer: true } : { moduleType: "module" },
    contentType: "external"
  });
  return resources;
}
function obsidianEmbed(title, content, link) {
  const embedLink = {
    type: "element",
    tagName: "a",
    properties: {
      href: link.properties.href,
      className: ["markdown-embed-link"],
      ariaLabel: link.children[0]?.value,
      dataNoPopover: true
    },
    children: [structuredClone(MAXIMIZE_ICON)]
  };
  return [
    {
      type: "element",
      tagName: "div",
      properties: { className: ["embed-title", "markdown-embed-title"] },
      children: title ? [{ type: "text", value: title }] : []
    },
    {
      type: "element",
      tagName: "div",
      properties: { className: ["markdown-embed-content"] },
      children: [
        {
          type: "element",
          tagName: "div",
          properties: { className: ["markdown-preview-view", "markdown-rendered"] },
          children: content
        }
      ]
    },
    link,
    embedLink
  ];
}
function renderTranscludes(root, cfg, slug, componentData, visited) {
  const scopeFor = createIdScopes();
  function walk2(node) {
    const children = node.children ?? [];
    for (let i = 0; i < children.length; i++) {
      const child = children[i];
      if (child?.type !== "element") continue;
      const el = child;
      const classNames2 = el.properties?.className ?? [];
      if (el.tagName !== "div" && el.tagName !== "blockquote" || !classNames2.includes("transclude")) {
        walk2(el);
        continue;
      }
      const inner = el.children[0];
      const linkToOriginal = /* @__PURE__ */ __name(() => ({
        type: "element",
        tagName: "a",
        properties: {
          href: inner.properties?.href,
          class: ["internal", "internal-link", "transclude-src"]
        },
        children: [{ type: "text", value: i18n(cfg.locale).components.transcludes.linkToOriginal }]
      }), "linkToOriginal");
      const transcludeTarget = inner.properties["data-slug"] ?? slug;
      if (visited.has(transcludeTarget)) {
        console.warn(
          styleText8(
            "yellow",
            `Warning: Skipping circular transclusion: ${slug} -> ${transcludeTarget}`
          )
        );
        el.children = [
          {
            type: "element",
            tagName: "p",
            properties: { style: "color: var(--secondary);" },
            children: [
              {
                type: "text",
                value: `Circular transclusion detected: ${transcludeTarget}`
              }
            ]
          }
        ];
        continue;
      }
      visited.add(transcludeTarget);
      let page = componentData.allFiles.find((f) => f.slug === transcludeTarget);
      if (!page) {
        const dotIdx = transcludeTarget.lastIndexOf(".");
        const slashIdx = transcludeTarget.lastIndexOf("/");
        if (dotIdx > slashIdx + 1) {
          const stripped = transcludeTarget.slice(0, dotIdx);
          page = componentData.allFiles.findLast((f) => f.slug === stripped);
        }
      }
      if (!page) {
        visited.delete(transcludeTarget);
        continue;
      }
      let blockRef = el.properties.dataBlock;
      if (blockRef?.startsWith("#^")) {
        blockRef = blockRef.slice("#^".length).toLowerCase();
        let blockNode = page.blocks?.[blockRef];
        if (blockNode) {
          if (blockNode.tagName === "li") {
            blockNode = {
              type: "element",
              tagName: "ul",
              properties: {},
              children: [blockNode]
            };
          }
          el.children = obsidianEmbed(
            "",
            [normalizeHastElement(blockNode, slug, transcludeTarget)],
            linkToOriginal()
          );
        }
      } else if (blockRef?.startsWith("#") && page.htmlAst) {
        blockRef = blockRef.slice(1);
        let startIdx = void 0;
        let startDepth = void 0;
        let endIdx = void 0;
        for (const [i2, child2] of page.htmlAst.children.entries()) {
          const htmlEl = blockOf(child2);
          if (!(htmlEl.type === "element" && htmlEl.tagName.match(headerRegex))) continue;
          const depth = Number(htmlEl.tagName.substring(1));
          if (startIdx === void 0 || startDepth === void 0) {
            if (headingHasId(htmlEl, blockRef)) {
              startIdx = i2;
              startDepth = depth;
            }
          } else if (depth <= startDepth) {
            endIdx = i2;
            break;
          }
        }
        if (startIdx === void 0) {
          visited.delete(transcludeTarget);
          continue;
        }
        el.children = obsidianEmbed(
          "",
          sliceWithFootnotes(page.htmlAst.children, startIdx, endIdx).map(
            (c) => normalizeHastElement(c, slug, transcludeTarget)
          ),
          linkToOriginal()
        );
      } else if (page.htmlAst) {
        el.children = obsidianEmbed(
          page.frontmatter?.title ?? i18n(cfg.locale).components.transcludes.transcludeOf({
            targetSlug: page.slug
          }),
          page.htmlAst.children.map(
            (c) => normalizeHastElement(c, slug, transcludeTarget)
          ),
          linkToOriginal()
        );
      }
      walk2(el);
      scopeTranscludedIds(el, scopeFor(transcludeTarget), inner.properties?.href);
      visited.delete(transcludeTarget);
    }
  }
  __name(walk2, "walk");
  walk2(root);
}
function transformPageContent(cfg, slug, componentData, transforms) {
  const { before, treeTransforms, after } = Array.isArray(transforms) ? { before: [], treeTransforms: transforms, after: [] } : transforms ?? { before: [], treeTransforms: [], after: [] };
  const root = clone(componentData.tree);
  for (const transform3 of before) transform3(root, slug, componentData);
  const visited = /* @__PURE__ */ new Set([slug]);
  renderTranscludes(root, cfg, slug, componentData, visited);
  for (const transform3 of treeTransforms) transform3(root, slug, componentData);
  for (const transform3 of after) transform3(root, slug, componentData);
  return root;
}
function renderPage(cfg, slug, componentData, components, pageResources2, transforms) {
  const root = transformPageContent(cfg, slug, componentData, transforms);
  componentData.tree = root;
  const {
    head: Head,
    header,
    beforeBody,
    pageBody: Content,
    afterBody,
    left,
    right,
    footer,
    frame: frameName,
    sidebars
  } = components;
  const Body2 = Body_default();
  const frame = resolveFrame(frameName);
  const lang = componentData.fileData.frontmatter?.lang ?? cfg.locale?.split("-")[0] ?? "en";
  const direction = i18n(cfg.locale).direction ?? "ltr";
  const basePath = siteBasePath(componentData.ctx.argv, cfg.baseUrl);
  const doc = /* @__PURE__ */ jsxs6("html", { lang, dir: direction, children: [
    /* @__PURE__ */ jsx14(Head, { ...componentData }),
    /* @__PURE__ */ jsxs6("body", { "data-slug": slug, "data-basepath": basePath, children: [
      frame.css && /* @__PURE__ */ jsx14("style", { dangerouslySetInnerHTML: { __html: frame.css } }),
      /* @__PURE__ */ jsx14("div", { id: "quartz-root", class: "page", "data-frame": frame.name, children: /* @__PURE__ */ jsx14(Body2, { ...componentData, children: [
        frame.render({
          componentData,
          head: Head,
          header,
          beforeBody,
          pageBody: Content,
          afterBody,
          left,
          right,
          footer,
          sidebars: { left: sidebars?.left ?? "fit", right: sidebars?.right ?? "fit" }
        })
      ] }) })
    ] }),
    pageResources2.js.filter((resource) => resource.loadTime === "afterDOMReady").map((res) => JSResourceToScriptElement(res, true))
  ] });
  const ctx = componentData.ctx;
  const html = renderWithIconSprite(
    ctx.iconSprite,
    iconSpriteHref(ctx, slug),
    () => isOffline(ctx.argv) ? withOfflineLinks(true, slug, pageSlugs(ctx), () => render2(doc)) : render2(doc)
  );
  return "<!DOCTYPE html>\n" + html;
}
var headerRegex, MAXIMIZE_ICON;
var init_renderPage = __esm({
  "quartz/components/renderPage.tsx"() {
    "use strict";
    init_Body();
    init_basePath();
    init_resources();
    init_path();
    init_clone();
    init_i18n();
    init_frames();
    init_transcludeScope();
    init_icons();
    init_offline();
    init_offlineAssets();
    headerRegex = new RegExp(/h[1-6]/);
    __name(headingHasId, "headingHasId");
    __name(slugOptionsScript, "slugOptionsScript");
    __name(pageResources, "pageResources");
    MAXIMIZE_ICON = {
      type: "element",
      tagName: "svg",
      properties: {
        xmlns: "http://www.w3.org/2000/svg",
        width: "24",
        height: "24",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        className: ["svg-icon", "lucide-maximize-2"]
      },
      children: ["M15 3h6v6", "m21 3-7 7", "m3 21 7-7", "M9 21H3v-6"].map((d) => ({
        type: "element",
        tagName: "path",
        properties: { d },
        children: []
      }))
    };
    __name(obsidianEmbed, "obsidianEmbed");
    __name(renderTranscludes, "renderTranscludes");
    __name(transformPageContent, "transformPageContent");
    __name(renderPage, "renderPage");
  }
});

// quartz/util/fileTrie.ts
var FileTrieNode;
var init_fileTrie = __esm({
  "quartz/util/fileTrie.ts"() {
    "use strict";
    init_path();
    FileTrieNode = class _FileTrieNode {
      static {
        __name(this, "FileTrieNode");
      }
      isFolder;
      children;
      slugSegments;
      // prefer showing the file path segment over the slug segment
      // so that folders that dont have index files can be shown as is
      // without dashes in the slug
      fileSegmentHint;
      displayNameOverride;
      data;
      constructor(segments, data) {
        this.children = [];
        this.slugSegments = segments;
        this.data = data ?? null;
        this.isFolder = false;
        this.displayNameOverride = void 0;
      }
      get displayName() {
        const nonIndexTitle = this.data?.title === "index" ? void 0 : this.data?.title;
        return this.displayNameOverride ?? nonIndexTitle ?? this.fileSegmentHint ?? this.slugSegment ?? "";
      }
      set displayName(name) {
        this.displayNameOverride = name;
      }
      get slug() {
        const path18 = joinSegments(...this.slugSegments);
        if (this.isFolder) {
          return joinSegments(path18, "index");
        }
        return path18;
      }
      get slugSegment() {
        return this.slugSegments[this.slugSegments.length - 1];
      }
      makeChild(path18, file) {
        const fullPath = [...this.slugSegments, path18[0]];
        const child = new _FileTrieNode(fullPath, file);
        this.children.push(child);
        return child;
      }
      insert(path18, file) {
        if (path18.length === 0) {
          throw new Error("path is empty");
        }
        this.isFolder = true;
        const segment = path18[0];
        if (path18.length === 1) {
          if (segment === "index") {
            this.data = file;
          } else {
            this.makeChild(path18, file);
          }
        } else if (path18.length > 1) {
          const child = this.children.find((c) => c.slugSegment === segment) ?? this.makeChild(path18, void 0);
          const fileParts = file.filePath.split("/");
          child.fileSegmentHint = fileParts.at(-path18.length);
          child.insert(path18.slice(1), file);
        }
      }
      // Add new file to trie
      /**
       * Add a page at `position` (its slug by default). The build passes the page's slugified file
       * path, so a note with a permalink stays in its folder for navigation (explorer, folder pages,
       * breadcrumbs) while `data.slug` — what links point at — is its permalink.
       */
      add(file, position = file.slug) {
        this.insert(position.split("/"), file);
      }
      findNode(path18) {
        if (path18.length === 0 || path18.length === 1 && path18[0] === "index") {
          return this;
        }
        return this.children.find((c) => c.slugSegment === path18[0])?.findNode(path18.slice(1));
      }
      ancestryChain(path18) {
        if (path18.length === 0 || path18.length === 1 && path18[0] === "index") {
          return [this];
        }
        const child = this.children.find((c) => c.slugSegment === path18[0]);
        if (!child) {
          return void 0;
        }
        const childPath = child.ancestryChain(path18.slice(1));
        if (!childPath) {
          return void 0;
        }
        return [this, ...childPath];
      }
      /**
       * Filter trie nodes. Behaves similar to `Array.prototype.filter()`, but modifies tree in place
       */
      filter(filterFn) {
        this.children = this.children.filter(filterFn);
        this.children.forEach((child) => child.filter(filterFn));
      }
      /**
       * Map over trie nodes. Behaves similar to `Array.prototype.map()`, but modifies tree in place
       */
      map(mapFn) {
        mapFn(this);
        this.children.forEach((child) => child.map(mapFn));
      }
      /**
       * Sort trie nodes according to sort/compare function
       */
      sort(sortFn) {
        this.children = this.children.sort(sortFn);
        this.children.forEach((e) => e.sort(sortFn));
      }
      static fromEntries(entries) {
        const trie = new _FileTrieNode([]);
        entries.forEach(([, entry]) => trie.add(entry));
        return trie;
      }
      /**
       * Get all entries in the trie
       * in the a flat array including the full path and the node
       */
      entries() {
        const traverse = /* @__PURE__ */ __name((node) => {
          const result = [[node.slug, node]];
          return result.concat(...node.children.map(traverse));
        }, "traverse");
        return traverse(this);
      }
      /**
       * Get all folder paths in the trie
       * @returns array containing folder state for trie
       */
      getFolderPaths() {
        return this.entries().filter(([_, node]) => node.isFolder).map(([path18, _]) => path18);
      }
    };
  }
});

// quartz/util/ctx.ts
function copyFileData(data) {
  return Object.defineProperties({}, Object.getOwnPropertyDescriptors(data));
}
function trieFromAllFiles(allFiles) {
  const trie = new FileTrieNode([]);
  allFiles.forEach((file) => {
    if (file.frontmatter) {
      trie.add(
        Object.assign(copyFileData(file), {
          slug: file.slug,
          title: file.frontmatter.title,
          filePath: file.filePath
        }),
        // placed by file path (permalinked notes stay in their folder), linked by slug
        file.relativePath ? slugifyFilePath(file.relativePath) : file.slug
      );
    }
  });
  return trie;
}
function workerCtx(ctx) {
  const fields = {
    buildId: ctx.buildId,
    argv: ctx.argv,
    allSlugs: ctx.allSlugs,
    allFiles: ctx.allFiles,
    permalinks: ctx.permalinks ?? {},
    aliases: ctx.aliases ?? {},
    incremental: ctx.incremental
  };
  return { ...fields, virtualPages: [] };
}
var init_ctx = __esm({
  "quartz/util/ctx.ts"() {
    "use strict";
    init_fileTrie();
    init_path();
    __name(copyFileData, "copyFileData");
    __name(trieFromAllFiles, "trieFromAllFiles");
    __name(workerCtx, "workerCtx");
  }
});

// quartz/util/jsx.tsx
import { toJsxRuntime } from "hast-util-to-jsx-runtime";
import { Fragment as Fragment6, jsx as jsx15, jsxs as jsxs7 } from "preact/jsx-runtime";
import { h as h3 } from "preact";
import { jsx as jsx16 } from "preact/jsx-runtime";
function childrenToString(children) {
  if (typeof children === "string") return children;
  if (Array.isArray(children)) return children.map(childrenToString).join("");
  return String(children ?? "");
}
function htmlToJsx(fp, tree) {
  try {
    return toJsxRuntime(tree, {
      Fragment: Fragment6,
      jsx: jsx15,
      jsxs: jsxs7,
      elementAttributeNameCase: "html",
      components: customComponents
    });
  } catch (e) {
    trace(`Failed to parse Markdown in \`${fp}\` into JSX`, e);
  }
}
var customComponents;
var init_jsx = __esm({
  "quartz/util/jsx.tsx"() {
    "use strict";
    init_trace();
    __name(childrenToString, "childrenToString");
    customComponents = {
      table: /* @__PURE__ */ __name((props) => /* @__PURE__ */ jsx16("div", { class: "table-container", children: /* @__PURE__ */ jsx16("table", { ...props }) }), "table"),
      style: /* @__PURE__ */ __name(({ children, ...rest }) => h3("style", { ...rest, dangerouslySetInnerHTML: { __html: childrenToString(children) } }), "style"),
      script: /* @__PURE__ */ __name(({ children, ...rest }) => h3("script", { ...rest, dangerouslySetInnerHTML: { __html: childrenToString(children) } }), "script")
    };
    __name(htmlToJsx, "htmlToJsx");
  }
});

// quartz/util/perf.ts
import pretty from "pretty-time";
import { styleText as styleText9 } from "util";
var PerfTimer;
var init_perf = __esm({
  "quartz/util/perf.ts"() {
    "use strict";
    PerfTimer = class {
      static {
        __name(this, "PerfTimer");
      }
      evts;
      constructor() {
        this.evts = {};
        this.addEvent("start");
      }
      addEvent(evtName) {
        this.evts[evtName] = process.hrtime();
      }
      timeSince(evtName) {
        return styleText9("yellow", pretty(process.hrtime(this.evts[evtName ?? "start"])));
      }
    };
  }
});

// quartz/processors/filter.ts
function publishes(ctx, plugin, item) {
  try {
    return plugin.shouldPublish(ctx, item);
  } catch (err) {
    const file = item[1].data.relativePath ?? item[1].data.slug;
    trace(
      `Failed to filter \`${file}\``,
      attributeError(err, { origin: originOf(plugin), stage: "filter", file })
    );
    return false;
  }
}
function rejectingFilter(ctx, item) {
  for (const plugin of ctx.cfg.plugins?.filters ?? []) {
    if (publishes(ctx, plugin, item)) continue;
    const slug = item[1].data.slug;
    if (slug) recordFiltered(slug, plugin.name);
    if (ctx.argv?.verbose) console.log(`[filter:${plugin.name}] ${slug}`);
    return plugin.name;
  }
  return void 0;
}
var init_filter = __esm({
  "quartz/processors/filter.ts"() {
    "use strict";
    init_perf();
    init_pluginErrors();
    init_diagnostics();
    init_trace();
    __name(publishes, "publishes");
    __name(rejectingFilter, "rejectingFilter");
  }
});

// quartz/cli/build-threads.js
import path14 from "path";
import esbuild2 from "esbuild";
import workerpool from "workerpool";
function renderThreadCount(pages, requested, cpus) {
  const threads = Math.min(
    requested ?? Math.min(cpus, DEFAULT_MAX_THREADS),
    cpus,
    Math.floor(pages / PAGES_PER_RENDER_THREAD)
  );
  return threads > 1 ? threads : 0;
}
async function transpileWorkerScript(quartzDir = "quartz") {
  return esbuild2.build({
    entryPoints: [path14.join(quartzDir, "worker.ts")],
    outfile: path14.join(quartzDir, ".quartz-cache", "transpiled-worker.mjs"),
    bundle: true,
    keepNames: true,
    platform: "node",
    format: "esm",
    packages: "external",
    sourcemap: true,
    sourcesContent: false,
    plugins: [
      {
        name: "css-and-scripts-as-text",
        setup(build) {
          build.onLoad({ filter: /\.scss$/ }, (_) => ({
            contents: "",
            loader: "text"
          }));
          build.onLoad({ filter: /\.inline\.(ts|js)$/ }, (_) => ({
            contents: "",
            loader: "text"
          }));
        }
      }
    ]
  });
}
function startWorkerPool(threads) {
  return workerpool.pool("./quartz/bootstrap-worker.mjs", {
    minWorkers: "max",
    maxWorkers: threads,
    workerType: "thread",
    // a larger young generation: rendering allocates heavily, and V8's default made the worker
    // spend much of its time in scavenges
    workerThreadOpts: { resourceLimits: { maxYoungGenerationSizeMb: 64 } }
  });
}
function takePrestartedPool() {
  const started = globalThis[PRESTARTED];
  globalThis[PRESTARTED] = void 0;
  return started;
}
var DEFAULT_MAX_THREADS, PAGES_PER_RENDER_THREAD, PRESTARTED;
var init_build_threads = __esm({
  "quartz/cli/build-threads.js"() {
    "use strict";
    DEFAULT_MAX_THREADS = 8;
    PAGES_PER_RENDER_THREAD = 150;
    __name(renderThreadCount, "renderThreadCount");
    __name(transpileWorkerScript, "transpileWorkerScript");
    __name(startWorkerPool, "startWorkerPool");
    PRESTARTED = /* @__PURE__ */ Symbol.for("quartz.prestartedWorkerPool");
    __name(takePrestartedPool, "takePrestartedPool");
  }
});

// quartz/util/workerPool.ts
import os from "os";
function renderThreads(ctx, pages, cpus = os.availableParallelism()) {
  return renderThreadCount(pages, ctx.argv.concurrency, cpus);
}
async function buildPool(threads) {
  const prestarted = takePrestartedPool();
  if (prestarted) {
    if (!pool && prestarted.threads >= threads) {
      pool = prestarted.pool;
      poolSize = prestarted.threads;
    } else {
      await prestarted.pool.terminate();
    }
  }
  if (pool && poolSize >= threads) return pool;
  await pool?.terminate();
  await transpileWorkerScript();
  const started = startWorkerPool(threads);
  pool = started;
  poolSize = threads;
  return started;
}
var pool, poolSize;
var init_workerPool = __esm({
  "quartz/util/workerPool.ts"() {
    "use strict";
    init_build_threads();
    __name(renderThreads, "renderThreads");
    poolSize = 0;
    __name(buildPool, "buildPool");
  }
});

// quartz/plugins/pageTypes/parallelRender.ts
import v8 from "v8";
import { render as render3 } from "preact-render-to-string";
import { fromHtml } from "hast-util-from-html";
import { toHtml as toHtml2 } from "hast-util-to-html";
function withoutLazy(data) {
  const { htmlAst: _h, blocks: _b, ...rest } = data;
  return rest;
}
function useRenderWorkers(ctx, pages) {
  return renderThreads(ctx, pages) > 0;
}
function* chunks(arr, n) {
  for (let i = 0; i < arr.length; i += n) yield arr.slice(i, i + n);
}
function encodeSite(ctx, content, virtualEntries) {
  let encoded = contentUnits.get(content);
  if (!encoded) {
    const parts2 = content.map(([tree, file]) => {
      const d = file.data;
      return v8.serialize({ tree, htmlAst: d.htmlAst, blocks: d.blocks });
    });
    encoded = { parts: parts2, length: content.length };
    contentUnits.set(content, encoded);
  }
  const parts = [
    ...encoded.parts,
    ...virtualEntries.map((ve) => {
      const d = ve.vfile.data;
      return v8.serialize({
        tree: ve.tree,
        htmlAst: d.htmlAst,
        blocks: d.blocks
      });
    })
  ];
  const units = [];
  let offset = 0;
  for (const part of parts) {
    units.push([offset, part.length]);
    offset += part.length;
  }
  const virtualIndex = new Map(virtualEntries.map((ve, i) => [ve.vfile.data, i]));
  const { virtualPages: _vp, ...ctxRest } = workerCtx(ctx);
  const index = {
    ctx: {
      ...ctxRest,
      removedPages: ctx.removedPages,
      hashedResourceNames: ctx.hashedResourceNames,
      componentCssMap: ctx.componentCssMap,
      extractedInlineResources: ctx.extractedInlineResources,
      iconSprite: ctx.iconSprite
    },
    ctxVirtualPages: ctx.virtualPages.flatMap(([, vfile]) => {
      const i = virtualIndex.get(vfile.data);
      return i === void 0 ? [] : [i];
    }),
    content: content.map(([, file]) => withoutLazy(file.data)),
    virtual: virtualEntries.map((ve) => ({
      data: withoutLazy(ve.vfile.data),
      vpSlug: ve.vpSlug,
      fileBacked: ve.fileBacked,
      pageType: ve.pageType,
      renderedBody: ve.layout.pageBody === RenderedBody
    })),
    units
  };
  const head = v8.serialize(index);
  const shared = new SharedArrayBuffer(8 + head.length + offset);
  const view = new Uint8Array(shared);
  new DataView(shared).setFloat64(0, head.length);
  view.set(head, 8);
  let at = 8 + head.length;
  for (const part of parts) {
    view.set(part, at);
    at += part.length;
  }
  return { shared, siteKey: `${ctx.buildId}:${++siteCounter}` };
}
async function renderVirtualBodiesInWorkers(ctx, content, virtualEntries) {
  const { shared, siteKey } = encodeSite(ctx, content, virtualEntries);
  const threads = renderThreads(ctx, content.length + virtualEntries.length);
  const pool2 = await buildPool(threads);
  const indices = virtualEntries.map((_, i) => i);
  const size = Math.max(1, Math.ceil(indices.length / (threads * 3)));
  const results = await Promise.all(
    Array.from(
      chunks(indices, size),
      (chunk) => pool2.exec("renderVirtualBodies", [shared, siteKey, chunk])
    )
  );
  const prerendered = /* @__PURE__ */ new Map();
  for (const [i, body] of results.flat()) {
    prerendered.set(virtualEntries[i], body);
  }
  return prerendered;
}
function pageJobs(ctx, content, virtualEntries, entriesToEmit, pageTypes) {
  const cfg = ctx.cfg.configuration;
  const jobs = [];
  content.forEach(([, file], index) => {
    const slug = file.data.slug;
    const pt = pageTypes.find((pt2) => pt2.match({ slug, fileData: file.data, cfg }));
    if (pt) jobs.push({ virtual: false, index, pageType: pt.name });
  });
  const toEmit = new Set(entriesToEmit);
  virtualEntries.forEach((ve, index) => {
    if (toEmit.has(ve)) jobs.push({ virtual: true, index, pageType: ve.pageType ?? "" });
  });
  return jobs;
}
async function* renderPagesInWorkers(ctx, content, virtualEntries, entriesToEmit, pageTypes) {
  const jobs = pageJobs(ctx, content, virtualEntries, entriesToEmit, pageTypes);
  const { shared, siteKey } = encodeSite(ctx, content, virtualEntries);
  const threads = renderThreads(ctx, jobs.length);
  const pool2 = await buildPool(threads);
  {
    const size = Math.max(1, Math.ceil(jobs.length / (threads * 4)));
    const pending = Array.from(
      chunks(jobs, size),
      (chunk) => pool2.exec("renderPages", [shared, siteKey, chunk])
    );
    for (const result of pending) {
      for (const file of await result) yield file;
    }
  }
}
async function loadSite(cfg, shared, key) {
  const { getStaticResourcesFromPlugins: getStaticResourcesFromPlugins2 } = await Promise.resolve().then(() => (init_plugins(), plugins_exports));
  const headLength = new DataView(shared).getFloat64(0);
  const index = v8.deserialize(Buffer.from(shared, 8, headLength));
  const base = 8 + headLength;
  const decoded = /* @__PURE__ */ new Map();
  const unit = /* @__PURE__ */ __name((i) => {
    let u = decoded.get(i);
    if (!u) {
      const [offset, length] = index.units[i];
      u = v8.deserialize(Buffer.from(shared, base + offset, length));
      decoded.set(i, u);
    }
    return u;
  }, "unit");
  const lazy = /* @__PURE__ */ __name((data, i) => {
    const virtual = i - index.content.length;
    for (const k of LAZY_KEYS) {
      let own;
      Object.defineProperty(data, k, {
        enumerable: true,
        configurable: true,
        get: /* @__PURE__ */ __name(() => {
          if (virtual >= 0) virtualReads?.add(virtual);
          return own ? own.value : unit(i)[k];
        }, "get"),
        set: /* @__PURE__ */ __name((value) => {
          own = { value };
        }, "set")
      });
    }
    return data;
  }, "lazy");
  const contentData = index.content.map((d, i) => lazy(d, i));
  const virtualData = index.virtual.map((v, i) => lazy(v.data, index.content.length + i));
  const { hashedResourceNames, componentCssMap, extractedInlineResources, iconSprite, ...rest } = index.ctx;
  const ctx = { ...rest, cfg, virtualPages: [] };
  ctx.virtualPages = index.ctxVirtualPages.map((i) => {
    const item = [void 0, { data: virtualData[i] }];
    Object.defineProperty(item, 0, {
      enumerable: true,
      get: /* @__PURE__ */ __name(() => {
        virtualReads?.add(i);
        return unit(index.content.length + i).tree;
      }, "get")
    });
    return item;
  });
  const resources = getStaticResourcesFromPlugins2(ctx);
  Object.assign(ctx, { hashedResourceNames, componentCssMap, extractedInlineResources, iconSprite });
  const pageTypes = [...getPageTypes(ctx)].sort((a, b) => (b.priority ?? 0) - (a.priority ?? 0));
  const byName = new Map(pageTypes.map((pt) => [pt.name, pt]));
  const dispatcher = cfg.plugins.emitters.find((e) => e.name === "PageTypeDispatcher");
  const opts = (dispatcher && dispatcherOptions.get(dispatcher)) ?? { defaults: {}, byPageType: {} };
  const layouts = /* @__PURE__ */ new Map();
  const layout2 = /* @__PURE__ */ __name((name, renderedBody) => {
    let l = layouts.get(name);
    if (!l) {
      l = resolveLayout(byName.get(name), opts.defaults, opts.byPageType);
      layouts.set(name, l);
    }
    return renderedBody ? { ...l, pageBody: RenderedBody } : l;
  }, "layout");
  const virtualEntries = index.virtual.map((v, i) => ({
    tree: void 0,
    vfile: { data: virtualData[i] },
    vpSlug: v.vpSlug,
    fileBacked: v.fileBacked
  }));
  ctx.trie = virtualEntries.some((ve) => ve.fileBacked) ? folderTrie(contentData, virtualEntries) : trieFromAllFiles(contentData);
  site = {
    key,
    ctx,
    contentData,
    virtual: index.virtual,
    unit,
    forget: /* @__PURE__ */ __name((i) => void decoded.delete(i), "forget"),
    allFiles: [...contentData, ...virtualData],
    resources,
    treeTransforms: collectTreeTransforms(ctx, pageTypes),
    layout: layout2,
    serializeBodies: (cfg.plugins.transformers ?? []).some((t) => t.virtualPageHtmlPlugins)
  };
  return site;
}
async function renderPages(cfg, shared, key, jobs) {
  const s = site?.key === key ? site : await loadSite(cfg, shared, key);
  const written = [];
  for (const job of jobs) {
    if (job.virtual) {
      const v = s.virtual[job.index];
      written.push(
        await emitPage(
          s.ctx,
          v.vpSlug,
          s.unit(s.contentData.length + job.index).tree,
          s.allFiles[s.contentData.length + job.index],
          s.allFiles,
          s.layout(job.pageType, v.renderedBody),
          s.resources,
          s.treeTransforms
        )
      );
      s.forget(s.contentData.length + job.index);
    } else {
      const data = s.contentData[job.index];
      const tree = s.unit(job.index).tree;
      written.push(
        await emitPage(
          s.ctx,
          data.slug,
          tree,
          data,
          s.allFiles,
          s.layout(job.pageType, false),
          s.resources,
          s.treeTransforms
        )
      );
      s.forget(job.index);
    }
  }
  return written;
}
async function renderVirtualBodies(cfg, shared, key, indices) {
  const s = site?.key === key ? site : await loadSite(cfg, shared, key);
  const cfgData = s.ctx.cfg.configuration;
  return indices.map((i) => {
    const v = s.virtual[i];
    const reads = /* @__PURE__ */ new Set();
    virtualReads = reads;
    let htmlAst;
    let html;
    let failed = false;
    try {
      const Body2 = s.layout(v.pageType ?? "", false).pageBody;
      const componentData = {
        ctx: s.ctx,
        fileData: s.allFiles[s.contentData.length + i],
        externalResources: pageResources(pathToRoot(v.vpSlug), s.resources, s.ctx),
        cfg: cfgData,
        children: [],
        tree: s.unit(s.contentData.length + i).tree,
        allFiles: s.allFiles
      };
      htmlAst = fromHtml(render3(Body2(componentData)), { fragment: true });
      if (v.fileBacked && s.serializeBodies) html = toHtml2(htmlAst, { allowDangerousHtml: true });
    } catch {
      failed = true;
    } finally {
      virtualReads = void 0;
    }
    return [i, { htmlAst, html, failed, readsEarlier: [...reads].some((j) => j < i) }];
  });
}
var LAZY_KEYS, siteCounter, contentUnits, virtualReads, site;
var init_parallelRender = __esm({
  "quartz/plugins/pageTypes/parallelRender.ts"() {
    "use strict";
    init_path();
    init_ctx();
    init_workerPool();
    init_renderPage();
    init_dispatcher();
    LAZY_KEYS = ["htmlAst", "blocks"];
    __name(withoutLazy, "withoutLazy");
    __name(useRenderWorkers, "useRenderWorkers");
    __name(chunks, "chunks");
    siteCounter = 0;
    contentUnits = /* @__PURE__ */ new WeakMap();
    __name(encodeSite, "encodeSite");
    __name(renderVirtualBodiesInWorkers, "renderVirtualBodiesInWorkers");
    __name(pageJobs, "pageJobs");
    __name(renderPagesInWorkers, "renderPagesInWorkers");
    __name(loadSite, "loadSite");
    __name(renderPages, "renderPages");
    __name(renderVirtualBodies, "renderVirtualBodies");
  }
});

// quartz/plugins/pageTypes/dispatcher.ts
import { render as render4 } from "preact-render-to-string";
import { fromHtml as fromHtml2 } from "hast-util-from-html";
import { toHtml as toHtml3 } from "hast-util-to-html";
import { unified } from "unified";
import fs12 from "fs";
import path15 from "path";
function getPageTypes(ctx) {
  return ctx.cfg.plugins.pageTypes ?? [];
}
function resolveLayout(pageType, sharedDefaults, byPageType) {
  const overrides = byPageType[pageType.layout] ?? {};
  const frame = overrides.frame ?? pageType.frame ?? "default";
  return {
    head: overrides.head ?? sharedDefaults.head,
    header: overrides.header ?? sharedDefaults.header ?? [],
    beforeBody: overrides.beforeBody ?? sharedDefaults.beforeBody ?? [],
    pageBody: pageType.body(void 0),
    afterBody: overrides.afterBody ?? sharedDefaults.afterBody ?? [],
    left: overrides.left ?? sharedDefaults.left ?? [],
    right: overrides.right ?? sharedDefaults.right ?? [],
    footer: overrides.footer ?? sharedDefaults.footer ?? [],
    frame,
    // layout.sidebars, with a page type's override merged per side
    sidebars: { ...sharedDefaults.sidebars, ...overrides.sidebars }
  };
}
function collectComponents(pageTypes, sharedDefaults, byPageType) {
  const seen = /* @__PURE__ */ new Set();
  for (const pt of pageTypes) {
    const layout2 = resolveLayout(pt, sharedDefaults, byPageType);
    const all = [
      layout2.head,
      ...layout2.header,
      ...layout2.beforeBody,
      layout2.pageBody,
      ...layout2.afterBody,
      ...layout2.left,
      ...layout2.right,
      ...layout2.footer
    ];
    for (const c of all) {
      if (c) seen.add(c);
    }
  }
  return [...seen];
}
function collectTreeTransforms(ctx, pageTypes) {
  const render5 = (ctx.cfg.plugins?.transformers ?? []).flatMap(
    (transformer) => transformer.renderTransforms ? [transformer.renderTransforms(ctx)] : []
  );
  return {
    before: render5.flatMap((transforms) => transforms.before ?? []),
    treeTransforms: pageTypes.flatMap((pt) => pt.treeTransforms?.(ctx) ?? []),
    after: render5.flatMap((transforms) => transforms.after ?? [])
  };
}
async function emitPage(ctx, slug, tree, fileData, allFiles, layout2, resources, treeTransforms) {
  const cfg = ctx.cfg.configuration;
  const baseDir = slug === "404" ? ctx.argv.serve ? `${siteBasePath(ctx.argv)}/` : new URL(`https://${cfg.baseUrl ?? "example.com"}`).pathname : pathToRoot(slug);
  const externalResources = pageResources(baseDir, resources, ctx);
  const componentData = {
    ctx,
    fileData,
    externalResources,
    cfg,
    children: [],
    tree,
    allFiles
  };
  return write2({
    ctx,
    content: renderPage(cfg, slug, componentData, layout2, externalResources, treeTransforms),
    slug,
    ext: ".html"
  });
}
function pageOutputPath(outputDir, sourcePath, fileSlug) {
  const slug = fileSlug ?? slugifyFilePath(sourcePath);
  return joinSegments(outputDir, `${slug}.html`);
}
async function removeStalePageOutput(outputDir, sourcePath, currentSlugs, fileSlug) {
  const slug = fileSlug ?? slugifyFilePath(sourcePath);
  if (currentSlugs.has(slug)) return;
  const outputPath = pageOutputPath(outputDir, sourcePath, slug);
  await fs12.promises.rm(outputPath, { force: true });
  return outputPath;
}
async function generateVirtualPages(pageTypes, content, ctx, defaults, byPageType) {
  const cfg = ctx.cfg.configuration;
  const virtualEntries = [];
  let references;
  for (const pt of pageTypes) {
    if (!pt.generate) continue;
    const virtualPages = await pt.generate({ content, cfg, ctx });
    const layout2 = resolveLayout(pt, defaults, byPageType);
    const fileBacked = (pt.fileExtensions?.length ?? 0) > 0;
    for (const vp of virtualPages) {
      const vpSlug = vp.slug.endsWith("/index") ? applySlugOptions(vp.slug) : vp.slug;
      const vpRelativePath = vpSlug + ".md";
      const [tree, vfile] = defaultProcessedContent({
        slug: vpSlug,
        relativePath: vpRelativePath,
        frontmatter: { title: vp.title, tags: [] },
        ...vp.data
      });
      if (fileBacked) {
        references ??= referencesByTarget(content);
        vfile.data.referencedBy = references.get(simplifySlug(vpSlug)) ?? [];
        if (rejectingFilter(ctx, [tree, vfile]) !== void 0) continue;
      }
      if (vpSlug !== "404") {
        ctx.virtualPages.push([tree, vfile]);
      }
      virtualEntries.push({ tree, vfile, layout: layout2, vpSlug, fileBacked, pageType: pt.name });
    }
  }
  return virtualEntries;
}
function referencesByTarget(content) {
  const references = /* @__PURE__ */ new Map();
  for (const [, file] of content) {
    const slug = file.data.slug;
    if (!slug) continue;
    for (const target of new Set(file.data.links ?? [])) {
      const from = references.get(target);
      if (from) from.push(slug);
      else references.set(target, [slug]);
    }
  }
  return references;
}
function folderTrie(allFiles, virtualEntries) {
  const fileBacked = virtualEntries.filter((ve) => ve.fileBacked).map(
    (ve) => Object.assign(copyFileData(ve.vfile.data), {
      filePath: ve.vfile.data.filePath ?? ve.vfile.data.relativePath
    })
  );
  return trieFromAllFiles([...allFiles, ...fileBacked]);
}
function needsProcessing(ve, ctx) {
  return ve.fileBacked === true && (ctx.cfg.plugins?.transformers ?? []).some((t) => t.virtualPageHtmlPlugins);
}
function lazyHtmlAst(data, compute) {
  let value;
  Object.defineProperty(data, "htmlAst", {
    enumerable: true,
    configurable: true,
    get: /* @__PURE__ */ __name(() => (value ??= { htmlAst: compute() }).htmlAst, "get"),
    set: /* @__PURE__ */ __name((htmlAst) => {
      value = { htmlAst };
    }, "set")
  });
}
function processVirtualPageHtml(ve, ctx, content, bodyHtml) {
  if (!ve.fileBacked) return true;
  const transformers = (ctx.cfg.plugins?.transformers ?? []).filter((t) => t.virtualPageHtmlPlugins);
  if (transformers.length === 0) return true;
  const htmlAst = ve.vfile.data.htmlAst;
  if (!htmlAst) return false;
  const before = bodyHtml ?? toHtml3(htmlAst, { allowDangerousHtml: true });
  for (const transformer of transformers) {
    try {
      const processor = unified().use(transformer.virtualPageHtmlPlugins(ctx, content));
      ve.vfile.data.htmlAst = processor.runSync(ve.vfile.data.htmlAst, ve.vfile);
    } catch (err) {
      const file = ve.vfile.data.relativePath ?? ve.vpSlug;
      trace(
        `Failed to process the HTML of \`${file}\``,
        attributeError(err, { origin: originOf(transformer), stage: "html", file })
      );
      return false;
    }
  }
  const processed = ve.vfile.data.htmlAst;
  if (toHtml3(processed, { allowDangerousHtml: true }) !== before) {
    ve.tree = processed;
    ve.layout = { ...ve.layout, pageBody: RenderedBody };
    const item = ctx.virtualPages.find(([, vfile]) => vfile === ve.vfile);
    if (item) item[0] = processed;
  }
  return true;
}
function populateVirtualPageHtmlAst(virtualEntries, ctx, allFiles, resources, content, prerendered) {
  const cfg = ctx.cfg.configuration;
  const failed = /* @__PURE__ */ new Set();
  for (const ve of virtualEntries) {
    const body = prerendered?.get(ve);
    if (body && !body.readsEarlier) {
      if (!body.failed) ve.vfile.data.htmlAst = body.htmlAst;
      if (!processVirtualPageHtml(ve, ctx, content, body.html)) {
        failed.add(ve);
        ve.vfile.data.htmlAst = void 0;
      }
      continue;
    }
    const BodyComponent = ve.layout.pageBody;
    const renderBody = /* @__PURE__ */ __name(() => {
      const externalResources = pageResources(pathToRoot(ve.vpSlug), resources, ctx);
      const componentData = {
        ctx,
        fileData: ve.vfile.data,
        externalResources,
        cfg,
        children: [],
        tree: ve.tree,
        allFiles
      };
      try {
        const htmlString = render4(BodyComponent(componentData));
        return fromHtml2(htmlString, { fragment: true });
      } catch {
        return void 0;
      }
    }, "renderBody");
    if (!needsProcessing(ve, ctx)) {
      lazyHtmlAst(ve.vfile.data, renderBody);
      continue;
    }
    ve.vfile.data.htmlAst = renderBody();
    if (!processVirtualPageHtml(ve, ctx, content)) {
      failed.add(ve);
      ve.vfile.data.htmlAst = void 0;
    }
  }
  if (failed.size === 0) return virtualEntries;
  const failedData = new Set([...failed].map((ve) => ve.vfile.data));
  ctx.virtualPages = ctx.virtualPages.filter(([, vfile]) => !failedData.has(vfile.data));
  return virtualEntries.filter((ve) => !failed.has(ve));
}
function markLinksToUnpublishedPages(ctx, content, virtualEntries) {
  const changed = /* @__PURE__ */ new Set();
  if (ctx.removedPages) {
    const generated = new Set(virtualEntries.map((ve) => ve.vpSlug));
    markUnpublishedLinks(content, ctx.removedPages, generated, changed);
  }
  return changed;
}
var dispatcherOptions, RenderedBody, PageTypeDispatcher;
var init_dispatcher = __esm({
  "quartz/plugins/pageTypes/dispatcher.ts"() {
    "use strict";
    init_renderPage();
    init_path();
    init_vfile();
    init_basePath();
    init_helpers();
    init_ctx();
    init_jsx();
    init_trace();
    init_pluginErrors();
    init_filter();
    init_links();
    init_parallelRender();
    __name(getPageTypes, "getPageTypes");
    __name(resolveLayout, "resolveLayout");
    __name(collectComponents, "collectComponents");
    dispatcherOptions = /* @__PURE__ */ new WeakMap();
    __name(collectTreeTransforms, "collectTreeTransforms");
    __name(emitPage, "emitPage");
    __name(pageOutputPath, "pageOutputPath");
    __name(removeStalePageOutput, "removeStalePageOutput");
    __name(generateVirtualPages, "generateVirtualPages");
    __name(referencesByTarget, "referencesByTarget");
    __name(folderTrie, "folderTrie");
    RenderedBody = /* @__PURE__ */ __name(({ fileData, tree }) => htmlToJsx(fileData.filePath ?? fileData.relativePath ?? fileData.slug, tree), "RenderedBody");
    __name(needsProcessing, "needsProcessing");
    __name(lazyHtmlAst, "lazyHtmlAst");
    __name(processVirtualPageHtml, "processVirtualPageHtml");
    __name(populateVirtualPageHtmlAst, "populateVirtualPageHtmlAst");
    __name(markLinksToUnpublishedPages, "markLinksToUnpublishedPages");
    PageTypeDispatcher = /* @__PURE__ */ __name((userOpts) => {
      const defaults = userOpts?.defaults ?? {};
      const byPageType = userOpts?.byPageType ?? {};
      const instance = {
        name: "PageTypeDispatcher",
        getQuartzComponents(ctx) {
          const pageTypes = getPageTypes(ctx);
          return collectComponents(pageTypes, defaults, byPageType);
        },
        async *emit(ctx, content, resources) {
          const pageTypes = [...getPageTypes(ctx)].sort((a, b) => (b.priority ?? 0) - (a.priority ?? 0));
          const cfg = ctx.cfg.configuration;
          const allFiles = content.map((c) => c[1].data);
          const treeTransforms = collectTreeTransforms(ctx, pageTypes);
          ctx.trie ??= trieFromAllFiles(allFiles);
          const virtualEntries = await generateVirtualPages(
            pageTypes,
            content,
            ctx,
            defaults,
            byPageType
          );
          markLinksToUnpublishedPages(ctx, content, virtualEntries);
          if (virtualEntries.some((ve) => ve.fileBacked)) {
            ctx.trie = folderTrie(allFiles, virtualEntries);
          }
          const allFilesWithVirtual = [...allFiles, ...virtualEntries.map((ve) => ve.vfile.data)];
          const prerendered = virtualEntries.length >= 8 && useRenderWorkers(ctx, content.length + virtualEntries.length) ? await renderVirtualBodiesInWorkers(ctx, content, virtualEntries) : void 0;
          const entriesToEmit = populateVirtualPageHtmlAst(
            virtualEntries,
            ctx,
            allFilesWithVirtual,
            resources,
            content,
            prerendered
          );
          if (useRenderWorkers(ctx, content.length + entriesToEmit.length)) {
            yield* renderPagesInWorkers(ctx, content, virtualEntries, entriesToEmit, pageTypes);
            return;
          }
          for (const [tree, file] of content) {
            const slug = file.data.slug;
            const fileData = file.data;
            for (const pt of pageTypes) {
              if (pt.match({ slug, fileData, cfg })) {
                const layout2 = resolveLayout(pt, defaults, byPageType);
                yield emitPage(
                  ctx,
                  slug,
                  tree,
                  fileData,
                  allFilesWithVirtual,
                  layout2,
                  resources,
                  treeTransforms
                );
                break;
              }
            }
          }
          for (const ve of entriesToEmit) {
            yield emitPage(
              ctx,
              ve.vpSlug,
              ve.tree,
              ve.vfile.data,
              allFilesWithVirtual,
              ve.layout,
              resources,
              treeTransforms
            );
          }
        },
        async *partialEmit(ctx, content, resources, changeEvents) {
          const pageTypes = [...getPageTypes(ctx)].sort((a, b) => (b.priority ?? 0) - (a.priority ?? 0));
          const cfg = ctx.cfg.configuration;
          const allFiles = content.map((c) => c[1].data);
          const treeTransforms = collectTreeTransforms(ctx, pageTypes);
          ctx.trie = trieFromAllFiles(allFiles);
          const currentSlugs = new Set(
            allFiles.flatMap((file) => file.slug ? [file.slug] : [])
          );
          const changedSlugs = /* @__PURE__ */ new Set();
          for (const changeEvent of changeEvents) {
            if (path15.extname(changeEvent.path).toLowerCase() !== ".md") continue;
            const slug = changeEvent.file?.data.slug ?? slugifyFilePath(changeEvent.path);
            if (currentSlugs.has(slug)) {
              changedSlugs.add(slug);
            } else {
              await removeStalePageOutput(ctx.argv.output, changeEvent.path, currentSlugs, slug);
            }
          }
          const virtualEntries = await generateVirtualPages(
            pageTypes,
            content,
            ctx,
            defaults,
            byPageType
          );
          ctx.trie = folderTrie(allFiles, virtualEntries);
          for (const slug of markLinksToUnpublishedPages(ctx, content, virtualEntries)) {
            changedSlugs.add(slug);
          }
          const allFilesWithVirtual = [...allFiles, ...virtualEntries.map((ve) => ve.vfile.data)];
          const entriesToEmit = populateVirtualPageHtmlAst(
            virtualEntries,
            ctx,
            allFilesWithVirtual,
            resources,
            content
          );
          for (const [tree, file] of content) {
            const slug = file.data.slug;
            if (!changedSlugs.has(slug)) continue;
            const fileData = file.data;
            for (const pt of pageTypes) {
              if (pt.match({ slug, fileData, cfg })) {
                const layout2 = resolveLayout(pt, defaults, byPageType);
                yield emitPage(
                  ctx,
                  slug,
                  tree,
                  fileData,
                  allFilesWithVirtual,
                  layout2,
                  resources,
                  treeTransforms
                );
                break;
              }
            }
          }
          for (const ve of entriesToEmit) {
            yield emitPage(
              ctx,
              ve.vpSlug,
              ve.tree,
              ve.vfile.data,
              allFilesWithVirtual,
              ve.layout,
              resources,
              treeTransforms
            );
          }
        }
      };
      dispatcherOptions.set(instance, { defaults, byPageType });
      return instance;
    }, "PageTypeDispatcher");
  }
});

// quartz/plugins/pageTypes/index.ts
var pageTypes_exports = {};
__export(pageTypes_exports, {
  NotFoundPageType: () => NotFoundPageType,
  PageTypeDispatcher: () => PageTypeDispatcher,
  match: () => match
});
var init_pageTypes = __esm({
  "quartz/plugins/pageTypes/index.ts"() {
    "use strict";
    init_matchers();
    init__2();
    init_dispatcher();
  }
});

// quartz/plugins/loader/index.ts
var loader_exports = {};
__export(loader_exports, {
  MINIMUM_QUARTZ_VERSION: () => MINIMUM_QUARTZ_VERSION,
  instantiatePlugin: () => instantiatePlugin,
  resolvePlugins: () => resolvePlugins,
  satisfiesVersion: () => satisfiesVersion
});
import { styleText as styleText10 } from "util";
function satisfiesVersion(required, current) {
  const result = checkQuartzRequirement(required, current);
  return result.status !== "incompatible";
}
async function tryImportPlugin(packageName) {
  try {
    const module = await import(packageName);
    const manifest = module.manifest ?? null;
    return { module, manifest };
  } catch (error) {
    throw new Error(
      `Failed to import package: ${error instanceof Error ? error.message : String(error)}`
    );
  }
}
function detectPluginType(module) {
  if (!module || typeof module !== "object") return null;
  const mod = module;
  if (typeof mod.default === "function") {
    return null;
  }
  const hasPageTypeProps = ["match", "body", "layout"].every((key) => key in mod);
  const hasTransformerProps = [
    "textTransform",
    "markdownPlugins",
    "htmlPlugins",
    "virtualPageHtmlPlugins",
    "renderTransforms"
  ].some((key) => key in mod && (typeof mod[key] === "function" || mod[key] === void 0));
  const hasFilterProps = ["shouldPublish"].some(
    (key) => key in mod && typeof mod[key] === "function"
  );
  const hasEmitterProps = ["emit"].some((key) => key in mod && typeof mod[key] === "function");
  if (hasPageTypeProps) return "pageType";
  if (hasEmitterProps) return "emitter";
  if (hasFilterProps) return "filter";
  if (hasTransformerProps) return "transformer";
  return null;
}
function extractPluginFactory(module, type) {
  if (!module || typeof module !== "object") return null;
  const mod = module;
  const factory = mod.default ?? mod[type] ?? mod.plugin ?? null;
  if (typeof factory === "function") {
    return factory;
  }
  return null;
}
function isGitSource(source) {
  return isLocalSource(source) || source.startsWith("github:") || source.startsWith("git+") || source.startsWith("https://github.com/") || source.startsWith("https://gitlab.com/") || source.startsWith("https://bitbucket.org/");
}
async function resolveSinglePlugin(specifier, options5) {
  let packageName;
  let manifest = {};
  let pluginSource = "npm";
  if (typeof specifier === "string") {
    packageName = specifier;
    if (isGitSource(specifier)) {
      pluginSource = "git";
    }
  } else if ("name" in specifier) {
    packageName = specifier.name;
    if (isGitSource(specifier.name)) {
      pluginSource = "git";
    }
  } else if ("plugin" in specifier) {
    const rawType = specifier.manifest?.category ?? "transformer";
    const type = Array.isArray(rawType) ? rawType[0] : rawType;
    return {
      plugin: {
        plugin: specifier.plugin,
        manifest: {
          name: specifier.manifest?.name ?? "inline-plugin",
          displayName: specifier.manifest?.displayName ?? "Inline Plugin",
          description: specifier.manifest?.description ?? "Inline plugin instance",
          version: specifier.manifest?.version ?? "1.0.0",
          category: rawType,
          ...specifier.manifest
        },
        type,
        source: "inline"
      },
      error: null
    };
  } else {
    return {
      plugin: null,
      error: {
        plugin: "unknown",
        message: "Invalid plugin specifier format",
        type: "invalid-manifest"
      }
    };
  }
  if (pluginSource === "git") {
    try {
      const gitSpec = parsePluginSource(packageName);
      await installPlugin(gitSpec, { verbose: options5.verbose });
      const entryPoint = getPluginEntryPoint(gitSpec.name);
      const module = await import(toFileUrl(entryPoint));
      const importedManifest = module.manifest ?? null;
      validatePluginExternals(gitSpec.name, entryPoint, { verbose: options5.verbose });
      manifest = importedManifest ?? {};
      const categoryOrCategories = manifest.category ?? detectPluginType(module);
      if (!categoryOrCategories) {
        return {
          plugin: null,
          error: {
            plugin: packageName,
            message: "Could not detect plugin type from Git source",
            type: "invalid-manifest"
          }
        };
      }
      const processingCategories = ["transformer", "filter", "emitter", "pageType"];
      const detectedType = Array.isArray(categoryOrCategories) ? categoryOrCategories[0] : categoryOrCategories;
      const processingType = Array.isArray(categoryOrCategories) ? categoryOrCategories.find(
        (c) => processingCategories.includes(c)
      ) : processingCategories.includes(categoryOrCategories) ? categoryOrCategories : void 0;
      if (!processingType) {
        const fullManifest2 = {
          name: manifest.name ?? gitSpec.name,
          displayName: manifest.displayName ?? gitSpec.name,
          description: manifest.description ?? "No description provided",
          version: manifest.version ?? "1.0.0",
          author: manifest.author,
          homepage: manifest.homepage,
          keywords: manifest.keywords,
          category: manifest.category ?? detectedType,
          quartzVersion: manifest.quartzVersion,
          configSchema: manifest.configSchema
        };
        if (options5.verbose) {
          console.log(
            styleText10("green", `\u2713`) + ` Loaded ${detectedType} plugin: ${styleText10("cyan", fullManifest2.displayName)}@${fullManifest2.version} ${styleText10("gray", `(from ${gitSpec.repo})`)}`
          );
        }
        return { plugin: null, error: null };
      }
      const factory = extractPluginFactory(module, processingType);
      if (!factory) {
        return {
          plugin: null,
          error: {
            plugin: packageName,
            message: "Could not find plugin factory in Git source",
            type: "invalid-manifest"
          }
        };
      }
      const fullManifest = {
        name: manifest.name ?? gitSpec.name,
        displayName: manifest.displayName ?? gitSpec.name,
        description: manifest.description ?? "No description provided",
        version: manifest.version ?? "1.0.0",
        author: manifest.author,
        homepage: manifest.homepage,
        keywords: manifest.keywords,
        category: manifest.category ?? detectedType,
        quartzVersion: manifest.quartzVersion,
        configSchema: manifest.configSchema
      };
      const loadedPlugin = {
        plugin: factory,
        manifest: fullManifest,
        type: detectedType,
        source: gitSpec.local ? `local:${gitSpec.repo}` : `${gitSpec.repo}#${gitSpec.ref}`
      };
      if (options5.verbose) {
        console.log(
          styleText10("green", `\u2713`) + ` Loaded ${detectedType} plugin: ${styleText10("cyan", fullManifest.displayName)}@${fullManifest.version} ${styleText10("gray", `(from ${gitSpec.repo})`)}`
        );
      }
      return { plugin: loadedPlugin, error: null };
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : String(error);
      return {
        plugin: null,
        error: {
          plugin: packageName,
          message: `Failed to load Git plugin: ${errorMessage}`,
          type: "import-error"
        }
      };
    }
  }
  try {
    const { module: importedModule, manifest: importedManifest } = await tryImportPlugin(packageName);
    manifest = importedManifest ?? {};
    if (manifest.components && Object.keys(manifest.components).length > 0) {
      const { loadComponentsFromPackage: loadComponentsFromPackage2 } = await Promise.resolve().then(() => (init_componentLoader(), componentLoader_exports));
      await loadComponentsFromPackage2(packageName, manifest);
    }
    const categoryOrCategories = manifest.category ?? detectPluginType(importedModule);
    if (!categoryOrCategories) {
      return {
        plugin: null,
        error: {
          plugin: packageName,
          message: `Could not detect plugin type. Ensure the plugin exports a valid factory function or has a 'category' field in its manifest.`,
          type: "invalid-manifest"
        }
      };
    }
    const processingCategories = ["transformer", "filter", "emitter", "pageType"];
    const detectedType = Array.isArray(categoryOrCategories) ? categoryOrCategories[0] : categoryOrCategories;
    const processingType = Array.isArray(categoryOrCategories) ? categoryOrCategories.find(
      (c) => processingCategories.includes(c)
    ) : processingCategories.includes(categoryOrCategories) ? categoryOrCategories : void 0;
    if (manifest.quartzVersion && !satisfiesVersion(manifest.quartzVersion, options5.quartzVersion)) {
      return {
        plugin: null,
        error: {
          plugin: packageName,
          message: `Plugin requires Quartz ${manifest.quartzVersion} but current version is ${options5.quartzVersion}`,
          type: "version-mismatch"
        }
      };
    }
    if (!processingType) {
      const fullManifest2 = {
        name: manifest.name ?? packageName,
        displayName: manifest.displayName ?? packageName,
        description: manifest.description ?? "No description provided",
        version: manifest.version ?? "1.0.0",
        author: manifest.author,
        homepage: manifest.homepage,
        keywords: manifest.keywords,
        category: manifest.category ?? detectedType,
        quartzVersion: manifest.quartzVersion,
        configSchema: manifest.configSchema
      };
      if (options5.verbose) {
        console.log(
          styleText10("green", `\u2713`) + ` Loaded ${detectedType} plugin: ${styleText10("cyan", fullManifest2.displayName)}@${fullManifest2.version}`
        );
      }
      return { plugin: null, error: null };
    }
    const factory = extractPluginFactory(importedModule, processingType);
    if (!factory) {
      return {
        plugin: null,
        error: {
          plugin: packageName,
          message: `Could not find plugin factory in module. Expected 'export default' or '${processingType}' export.`,
          type: "invalid-manifest"
        }
      };
    }
    const fullManifest = {
      name: manifest.name ?? packageName,
      displayName: manifest.displayName ?? packageName,
      description: manifest.description ?? "No description provided",
      version: manifest.version ?? "1.0.0",
      author: manifest.author,
      homepage: manifest.homepage,
      keywords: manifest.keywords,
      category: manifest.category ?? detectedType,
      quartzVersion: manifest.quartzVersion,
      configSchema: manifest.configSchema
    };
    const loadedPlugin = {
      plugin: factory,
      manifest: fullManifest,
      type: detectedType,
      source: packageName
    };
    if (options5.verbose) {
      console.log(
        styleText10("green", `\u2713`) + ` Loaded ${detectedType} plugin: ${styleText10("cyan", fullManifest.displayName)}@${fullManifest.version}`
      );
    }
    return { plugin: loadedPlugin, error: null };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    if (errorMessage.includes("Cannot find module") || errorMessage.includes("MODULE_NOT_FOUND")) {
      return {
        plugin: null,
        error: {
          plugin: packageName,
          message: `Plugin package not found. Run 'npm install ${packageName}' to install it.`,
          type: "not-found"
        }
      };
    }
    return {
      plugin: null,
      error: {
        plugin: packageName,
        message: errorMessage,
        type: "import-error"
      }
    };
  }
}
async function resolvePlugins(specifiers, options5) {
  const plugins = [];
  const errors = [];
  if (options5.verbose) {
    console.log(styleText10("cyan", `Resolving ${specifiers.length} external plugin(s)...`));
  }
  for (const specifier of specifiers) {
    const { plugin, error } = await resolveSinglePlugin(specifier, options5);
    if (plugin) {
      plugins.push(plugin);
    } else if (error) {
      errors.push(error);
      console.error(
        styleText10("red", `\u2717`) + ` Failed to load plugin: ${styleText10("yellow", error.plugin)}
  ${error.message}`
      );
    }
  }
  if (options5.verbose && plugins.length > 0) {
    const byType = plugins.reduce(
      (acc, p) => {
        acc[p.type] = (acc[p.type] || 0) + 1;
        return acc;
      },
      {}
    );
    console.log(
      styleText10("cyan", `External plugins loaded:`) + ` ${byType.transformer ?? 0} transformers, ${byType.filter ?? 0} filters, ${byType.emitter ?? 0} emitters, ${byType.pageType ?? 0} pageTypes`
    );
  }
  return { plugins, errors };
}
function instantiatePlugin(loadedPlugin, options5) {
  const factory = loadedPlugin.plugin;
  return factory(options5);
}
var MINIMUM_QUARTZ_VERSION;
var init_loader = __esm({
  "quartz/plugins/loader/index.ts"() {
    "use strict";
    init_compat();
    init_gitLoader();
    MINIMUM_QUARTZ_VERSION = "4.5.0";
    __name(satisfiesVersion, "satisfiesVersion");
    __name(tryImportPlugin, "tryImportPlugin");
    __name(detectPluginType, "detectPluginType");
    __name(extractPluginFactory, "extractPluginFactory");
    __name(isGitSource, "isGitSource");
    __name(resolveSinglePlugin, "resolveSinglePlugin");
    __name(resolvePlugins, "resolvePlugins");
    __name(instantiatePlugin, "instantiatePlugin");
  }
});

// quartz/plugins/index.ts
var plugins_exports = {};
__export(plugins_exports, {
  Assets: () => Assets,
  ComponentResources: () => ComponentResources,
  PageTypes: () => pageTypes_exports,
  PluginLoader: () => loader_exports,
  SlugRedirects: () => SlugRedirects,
  Static: () => Static,
  getPluginInstance: () => getPluginInstance,
  getStaticResourcesFromPlugins: () => getStaticResourcesFromPlugins,
  isLoadedPlugin: () => isLoadedPlugin
});
function getStaticResourcesFromPlugins(ctx) {
  const staticResources = {
    css: [],
    js: [],
    additionalHead: []
  };
  for (const transformer of [...ctx.cfg.plugins.transformers, ...ctx.cfg.plugins.emitters]) {
    const res = transformer.externalResources ? transformer.externalResources(ctx) : {};
    if (res?.js) {
      staticResources.js.push(...res.js);
    }
    if (res?.css) {
      staticResources.css.push(...res.css);
    }
    if (res?.additionalHead) {
      staticResources.additionalHead.push(...res.additionalHead);
    }
    if (res?.assets) {
      ;
      (staticResources.assets ??= []).push(...res.assets);
    }
  }
  if (ctx.argv.serve) {
    const wsHost = ctx.argv.remoteDevHost || "localhost";
    staticResources.js.push({
      loadTime: "afterDOMReady",
      contentType: "inline",
      script: `
        // the dev server speaks plain ws unless it sits behind a TLS proxy,
        // so follow the page instead of assuming
        const wsProtocol = window.location.protocol === "https:" ? "wss:" : "ws:"
        const socket = new WebSocket(\`\${wsProtocol}//${wsHost}:${ctx.argv.wsPort}\`)
        // reload(true) ensures resources like images and scripts are fetched again in firefox
        socket.addEventListener('message', () => document.location.reload(true))
      `
    });
  }
  return staticResources;
}
var init_plugins = __esm({
  "quartz/plugins/index.ts"() {
    "use strict";
    init_transformers();
    init_filters();
    init_emitters();
    init_types();
    init_config();
    init_pageTypes();
    init_loader();
    __name(getStaticResourcesFromPlugins, "getStaticResourcesFromPlugins");
  }
});

// quartz/plugins/loader/config-loader.ts
import fs13 from "fs";
import path16 from "path";
import YAML2 from "yaml";
import { styleText as styleText11 } from "util";
import { fileURLToPath } from "node:url";
function resolveConfigPath() {
  if (process.env.QUARTZ_CONFIG_PATH) return path16.resolve(process.env.QUARTZ_CONFIG_PATH);
  if (fs13.existsSync(CONFIG_YAML_PATH)) return CONFIG_YAML_PATH;
  if (fs13.existsSync(LEGACY_PLUGINS_JSON_PATH)) return LEGACY_PLUGINS_JSON_PATH;
  if (fs13.existsSync(DEFAULT_CONFIG_YAML_PATH)) return DEFAULT_CONFIG_YAML_PATH;
  if (fs13.existsSync(LEGACY_DEFAULT_PLUGINS_JSON_PATH)) return LEGACY_DEFAULT_PLUGINS_JSON_PATH;
  return CONFIG_YAML_PATH;
}
async function readPluginsJson() {
  const configPath = resolveConfigPath();
  if (!fs13.existsSync(configPath)) {
    return null;
  }
  const raw = fs13.readFileSync(configPath, "utf-8");
  const data = configPath.endsWith(".yaml") || configPath.endsWith(".yml") ? YAML2.parse(raw) : JSON.parse(raw);
  return data && typeof data === "object" && "extends" in data ? resolveExtends(data, configPath) : data;
}
function extractPluginName(source) {
  if (typeof source === "object" && source !== null) {
    if (source.name) return source.name;
    return extractPluginName(source.repo);
  }
  if (isLocalSource(source)) {
    return path16.basename(source.replace(/[\/]+$/, ""));
  }
  if (source.startsWith("github:")) {
    const withoutPrefix = source.replace("github:", "");
    const [repoPath] = withoutPrefix.split("#");
    const parts = repoPath.split("/");
    return parts[parts.length - 1];
  }
  if (source.startsWith("git+") || source.startsWith("https://")) {
    const url = source.replace("git+", "");
    const match2 = url.match(/\/([^/]+?)(?:\.git)?(?:#|$)/);
    return match2?.[1] ?? source;
  }
  return source;
}
function formatSourceDisplay(source) {
  if (typeof source === "string") return source;
  const parts = [source.repo];
  if (source.subdir) parts.push(`(subdir: ${source.subdir})`);
  if (source.ref) parts.push(`(ref: ${source.ref})`);
  return parts.join(" ");
}
function sourceKey(source) {
  if (typeof source === "string") return source;
  return JSON.stringify(source);
}
function sameStage(a, b) {
  if (!a.category || !b?.category) return true;
  const stagesOfB = [b.category].flat();
  return [a.category].flat().some((c) => stagesOfB.includes(c) && ORDERED_STAGES.includes(c));
}
function validateDependencies(entries, manifests, builtins = []) {
  const errors = [];
  const warnings = [];
  const sourceToEntry = /* @__PURE__ */ new Map();
  const nameToSource = /* @__PURE__ */ new Map();
  for (const entry of entries) {
    sourceToEntry.set(sourceKey(entry.source), entry);
    nameToSource.set(extractPluginName(entry.source), sourceKey(entry.source));
  }
  for (const entry of entries) {
    if (!entry.enabled) continue;
    const manifest = manifests.get(sourceKey(entry.source));
    if (!manifest?.dependencies?.length) continue;
    const pluginName = manifest.displayName || extractPluginName(entry.source);
    const pluginOrder = entry.order ?? manifest.defaultOrder ?? 50;
    for (const dep of manifest.dependencies) {
      const depEntry = sourceToEntry.get(dep);
      const depName = extractPluginName(dep);
      const builtin = depEntry ? void 0 : builtins.find((b) => b.spec === absorbingBuiltin({ source: dep }));
      if (builtin) {
        if (!builtin.enabled) {
          warnings.push(
            `Plugin "${pluginName}" depends on "${depName}", which is built into Quartz now as configuration.${builtin.spec.configKey} and is disabled. "${pluginName}" may not function correctly.`
          );
        } else if (pluginOrder < builtin.order && [manifest.category].flat().includes(builtin.spec.category)) {
          errors.push(
            `Plugin "${pluginName}" (order: ${pluginOrder}) depends on "${depName}" (built in as configuration.${builtin.spec.configKey}, order: ${builtin.order}), but "${pluginName}" is configured to run first. Increase "${pluginName}"'s order above ${builtin.order}.`
          );
        }
        continue;
      }
      if (!depEntry) {
        errors.push(
          `Plugin "${pluginName}" requires "${depName}". Run: npx quartz plugin add ${dep}`
        );
        continue;
      }
      if (!depEntry.enabled) {
        warnings.push(
          `Plugin "${pluginName}" depends on "${depName}" which is disabled. "${pluginName}" may not function correctly.`
        );
        continue;
      }
      const depManifest = manifests.get(dep);
      const depOrder = depEntry.order ?? depManifest?.defaultOrder ?? 50;
      if (pluginOrder < depOrder && sameStage(manifest, depManifest)) {
        errors.push(
          `Plugin "${pluginName}" (order: ${pluginOrder}) depends on "${depName}" (order: ${depOrder}), but "${pluginName}" is configured to run first. Either increase "${pluginName}"'s order above ${depOrder} or decrease "${depName}"'s order below ${pluginOrder}.`
        );
      }
    }
  }
  const graph = /* @__PURE__ */ new Map();
  for (const entry of entries) {
    const manifest = manifests.get(sourceKey(entry.source));
    if (manifest?.dependencies?.length) {
      graph.set(sourceKey(entry.source), manifest.dependencies);
    }
  }
  const visited = /* @__PURE__ */ new Set();
  const inStack = /* @__PURE__ */ new Set();
  function detectCycle(node, pathSoFar) {
    if (inStack.has(node)) {
      const cycleStart = pathSoFar.indexOf(node);
      return pathSoFar.slice(cycleStart).concat(node);
    }
    if (visited.has(node)) return null;
    visited.add(node);
    inStack.add(node);
    for (const dep of graph.get(node) ?? []) {
      const cycle = detectCycle(dep, [...pathSoFar, node]);
      if (cycle) return cycle;
    }
    inStack.delete(node);
    return null;
  }
  __name(detectCycle, "detectCycle");
  for (const node of graph.keys()) {
    const cycle = detectCycle(node, []);
    if (cycle) {
      const names = cycle.map(extractPluginName);
      errors.push(`Circular dependency detected: ${names.join(" \u2192 ")}`);
      break;
    }
  }
  return { errors, warnings };
}
async function importPluginModule(spec) {
  return spec.npmPackage && !isPinnedNpm(spec) ? await import(spec.name) : await import(toFileUrl(getPluginEntryPoint(spec.name)));
}
function isPinnedNpm(spec) {
  return !!spec.npmPackage && isPinnedNpmPluginInstalled(npmPackageName(spec.name), PLUGINS_DIR);
}
async function resolvePluginManifest(source) {
  try {
    const module = await importPluginModule(parsePluginSource(source));
    return module.manifest ?? null;
  } catch {
    return null;
  }
}
async function readManifestFromPackageJson(source) {
  try {
    const gitSpec = parsePluginSource(source);
    let pkgPath;
    if (gitSpec.npmPackage && !isPinnedNpm(gitSpec)) {
      pkgPath = fileURLToPath(import.meta.resolve(`${gitSpec.name}/package.json`));
    } else {
      const pluginDir = path16.join(process.cwd(), ".quartz", "plugins", gitSpec.name);
      pkgPath = path16.join(pluginDir, "package.json");
    }
    if (!fs13.existsSync(pkgPath)) return null;
    const pkg = JSON.parse(fs13.readFileSync(pkgPath, "utf-8"));
    if (!pkg.quartz) return null;
    const q = pkg.quartz;
    return {
      name: q.name ?? gitSpec.name,
      displayName: q.displayName ?? q.name ?? gitSpec.name,
      description: q.description ?? pkg.description ?? "No description",
      // the package version is the real one; quartz.version is often a stale copy
      version: pkg.version ?? q.version ?? "1.0.0",
      author: q.author ?? pkg.author,
      homepage: q.homepage ?? pkg.homepage,
      issues: issuesUrl(pkg),
      category: q.category,
      quartzVersion: q.quartzVersion,
      deprecated: q.deprecated,
      dependencies: q.dependencies,
      capabilities: q.capabilities,
      defaultOrder: q.defaultOrder,
      defaultEnabled: q.defaultEnabled,
      defaultOptions: q.defaultOptions,
      // first-party plugins (and Quartz Syncer) call it optionSchema
      configSchema: q.configSchema ?? q.optionSchema,
      components: q.components,
      frames: q.frames
    };
  } catch {
    return null;
  }
}
function issuesUrl(pkg) {
  const bugs = typeof pkg.bugs === "string" ? pkg.bugs : pkg.bugs?.url;
  if (bugs) return bugs;
  const repo = typeof pkg.repository === "string" ? pkg.repository : pkg.repository?.url;
  const match2 = repo?.match(/github\.com[/:]([^/]+\/[^/#.]+)/) ?? repo?.match(/^github:([^/]+\/[^/#]+)/);
  return match2 ? `https://github.com/${match2[1].replace(/\.git$/, "")}/issues` : void 0;
}
async function getManifest(source) {
  return await readManifestFromPackageJson(source) ?? await resolvePluginManifest(source);
}
async function loadQuartzConfig(configOverrides) {
  const json = await readPluginsJson();
  if (!json) {
    const oldConfig = await init_quartz().then(() => quartz_exports);
    setSlugOptions(oldConfig.default?.configuration?.slugs);
    return oldConfig.default;
  }
  const configuration = {
    ...json.configuration,
    ...configOverrides
  };
  setSlugOptions(configuration.slugs);
  const pluginEntries = json.plugins.filter((e) => !absorbingBuiltin(e));
  const enabledEntries = pluginEntries.filter((e) => e.enabled);
  const manifests = /* @__PURE__ */ new Map();
  const loadFailures = [];
  const pluginLoadFailed = /* @__PURE__ */ __name((entry, manifest, what, err) => {
    const name = manifest?.name ?? extractPluginName(entry.source);
    const label = manifest?.version ? `${name}@${manifest.version}` : name;
    const detail = err === void 0 ? "" : `: ${err instanceof Error ? err.message : String(err)}`;
    const frame = firstPluginFrame(err);
    reportError({
      area: "plugins",
      plugin: name,
      message: `${label} ${what}${detail}`,
      hint: [
        frame && `at ${frame}`,
        `source: ${formatSourceDisplay(entry.source)}`,
        `Try \`npx quartz plugin doctor\`, update or disable it (\`npx quartz plugin disable ${name}\`); report it${manifest?.issues ? ` at ${manifest.issues}` : " to the plugin's author"} with the output of \`npx quartz info\`.`
      ].filter(Boolean).join("\n")
    });
    if (!loadFailures.includes(name)) loadFailures.push(name);
  }, "pluginLoadFailed");
  const allNativeDeps = /* @__PURE__ */ new Map();
  for (const entry of enabledEntries) {
    try {
      const gitSpec = parsePluginSource(entry.source);
      if (gitSpec.npmPackage) {
        const name = npmPackageName(gitSpec.name);
        if (isHostDependency(name)) {
          removeNpmPlugin(name, PLUGINS_DIR);
          continue;
        }
        const installed = ensureNpmPlugin(name, {
          lockEntry: readNpmLockEntry(name, currentLockfilePath()),
          pluginsDir: PLUGINS_DIR
        });
        if (installed) linkPeerDependencies(npmPluginDir(name, PLUGINS_DIR));
        continue;
      }
      const result = await installPlugin(gitSpec, { verbose: false });
      if (result.nativeDeps.size > 0) {
        allNativeDeps.set(gitSpec.name, result.nativeDeps);
      }
    } catch (err) {
      pluginLoadFailed(entry, void 0, "could not be installed", err);
    }
  }
  if (allNativeDeps.size > 0) {
    installNativeDeps(allNativeDeps, { verbose: false });
  }
  for (const entry of enabledEntries) {
    try {
      const manifest = await getManifest(entry.source);
      if (manifest) {
        manifests.set(sourceKey(entry.source), manifest);
      }
    } catch (err) {
      pluginLoadFailed(entry, void 0, "has an unreadable manifest (package.json \u2192 quartz)", err);
    }
  }
  const quartzVersion = readQuartzVersion();
  const incompatible = [];
  for (const entry of enabledEntries) {
    const manifest = manifests.get(sourceKey(entry.source));
    if (!manifest) continue;
    const name = manifest.name ?? extractPluginName(entry.source);
    const requirement = checkQuartzRequirement(manifest.quartzVersion, quartzVersion);
    const problem = describeRequirementProblem(name, requirement, manifest.version);
    if (problem) warn({ area: "versions", plugin: name, ...problem });
    if (requirement.status === "incompatible") incompatible.push(name);
    const deprecation = describeDeprecation(name, manifest.deprecated);
    if (deprecation) warn({ area: "plugins", plugin: name, ...deprecation });
  }
  if (incompatible.length > 0 && incompatiblePluginsFailBuild() && process.env.QUARTZ_CONFIG_QUIET !== "1") {
    throw new Error(
      `${incompatible.length} enabled plugin${incompatible.length === 1 ? " does" : "s do"} not support Quartz ${quartzVersion}: ${incompatible.join(", ")} (see above). Builds in CI fail on this; locally it is a warning. Set QUARTZ_ALLOW_INCOMPATIBLE_PLUGINS=1 to build anyway.`
    );
  }
  const builtinPlan = planBuiltins({
    configuration,
    entries: json.plugins,
    nameOf: /* @__PURE__ */ __name((entry) => manifests.get(sourceKey(entry.source))?.name ?? extractPluginName(entry.source), "nameOf"),
    providesOf: /* @__PURE__ */ __name((entry) => parseCapabilities(manifests.get(sourceKey(entry.source))?.capabilities, "").capabilities?.provides, "providesOf")
  });
  activeBuiltinPlan = builtinPlan;
  printBuiltinNotices(builtinPlan);
  for (const b of builtinPlan.builtins) {
    ;
    configuration[b.spec.configKey] = {
      ...b.options,
      enabled: b.enabled,
      order: b.order
    };
  }
  const capabilityReport = await validatePluginCapabilities({
    entries: pluginEntries,
    nameOf: /* @__PURE__ */ __name((entry) => extractPluginName(entry.source), "nameOf"),
    manifestFor: /* @__PURE__ */ __name((entry) => manifests.get(sourceKey(entry.source)) ?? getManifest(entry.source), "manifestFor"),
    configuration,
    // set by `quartz build --offline` (cli/handlers.js) before the build loads its configuration
    offline: process.env.QUARTZ_OFFLINE_BUILD === "1",
    builtins: builtinCapabilityPlugins(builtinPlan)
  });
  printCapabilityWarnings(capabilityReport);
  printPluginConfigWarnings(
    collectPluginConfigWarnings(
      pluginEntries,
      (entry) => manifests.get(sourceKey(entry.source)),
      (entry) => extractPluginName(entry.source)
    )
  );
  const validation = validateDependencies(pluginEntries, manifests, builtinPlan.builtins);
  for (const warning of validation.warnings) {
    console.warn(styleText11("yellow", `\u26A0`) + ` ${warning}`);
  }
  if (validation.errors.length > 0) {
    for (const error of validation.errors) {
      console.error(styleText11("red", `\u2717`) + ` ${error}`);
    }
    throw new Error(
      `Plugin dependency validation failed with ${validation.errors.length} error(s). See above for details.`
    );
  }
  const transformers = [];
  const filters = [];
  const emitters = [];
  const pageTypes = [];
  for (const entry of enabledEntries) {
    const manifest = manifests.get(sourceKey(entry.source));
    const category = manifest?.category;
    const processingCategories = ["transformer", "filter", "emitter", "pageType"];
    const categoryMap = {
      transformer: transformers,
      filter: filters,
      emitter: emitters,
      pageType: pageTypes
    };
    const categories = Array.isArray(category) ? category : category ? [category] : [];
    const matchedProcessing = categories.filter(
      (c) => processingCategories.includes(c)
    );
    if (matchedProcessing.length > 0) {
      for (const cat of matchedProcessing) {
        categoryMap[cat].push({ entry, manifest });
      }
    } else {
      const gitSpec = parsePluginSource(entry.source);
      const isComponentOnly = categories.length > 0 && categories.every((c) => c === "component");
      if (categories.length > 0 || manifest?.components) {
        registerPluginOrigin(
          {},
          {
            name: manifest?.name ?? extractPluginName(entry.source),
            displayName: manifest?.name ?? extractPluginName(entry.source),
            source: formatSourceDisplay(entry.source),
            version: manifest?.version,
            category: "component",
            issues: manifest?.issues,
            quartzVersion: manifest?.quartzVersion
          }
        );
      }
      if (isComponentOnly) {
        try {
          const module = await importPluginModule(gitSpec);
          if (typeof module.init === "function") {
            const initOverrides = componentRegistry.getOptionOverrides(gitSpec.name);
            const options5 = { ...manifest?.defaultOptions, ...entry.options, ...initOverrides };
            await module.init(Object.keys(options5).length > 0 ? options5 : void 0);
          }
        } catch (err) {
          pluginLoadFailed(entry, manifest, "failed to load its entry module", err);
        }
        if (manifest?.components && Object.keys(manifest.components).length > 0) {
          await loadComponentsFromPackage(gitSpec.name, manifest);
        }
        if (manifest?.frames && Object.keys(manifest.frames).length > 0) {
          await loadFramesFromPackage(gitSpec.name, manifest);
        }
      } else {
        try {
          const module = await importPluginModule(gitSpec);
          const detected = detectCategoryFromModule(module);
          if (detected) {
            categoryMap[detected].push({ entry, manifest });
          } else if (manifest?.components && Object.keys(manifest.components).length > 0) {
            await loadComponentsFromPackage(gitSpec.name, manifest);
            if (manifest?.frames && Object.keys(manifest.frames).length > 0) {
              await loadFramesFromPackage(gitSpec.name, manifest);
            }
          } else {
            pluginLoadFailed(
              entry,
              manifest,
              "was skipped: its category could not be determined (set quartz.category in its package.json)"
            );
          }
        } catch (err) {
          const hasComponents = manifest?.components && Object.keys(manifest.components).length > 0;
          const hasFrames = manifest?.frames && Object.keys(manifest.frames).length > 0;
          if (hasComponents) {
            await loadComponentsFromPackage(gitSpec.name, manifest);
          }
          if (hasFrames) {
            await loadFramesFromPackage(gitSpec.name, manifest);
          }
          pluginLoadFailed(
            entry,
            manifest,
            hasComponents || hasFrames ? "failed to load its entry module (only its components/frames were loaded)" : "was skipped: its entry module failed to load",
            err
          );
        }
      }
    }
  }
  const sortByOrder = /* @__PURE__ */ __name((a, b) => {
    const orderA = a.entry.order ?? a.manifest?.defaultOrder ?? 50;
    const orderB = b.entry.order ?? b.manifest?.defaultOrder ?? 50;
    return orderA - orderB;
  }, "sortByOrder");
  transformers.sort(sortByOrder);
  filters.sort(sortByOrder);
  emitters.sort(sortByOrder);
  pageTypes.sort(sortByOrder);
  const instantiate = /* @__PURE__ */ __name(async (items, expectedCategory) => {
    const instances = [];
    for (const { entry, manifest } of items) {
      try {
        const spec = parsePluginSource(entry.source);
        const module = await importPluginModule(spec);
        const pluginName = spec.name;
        if (manifest?.components && Object.keys(manifest.components).length > 0) {
          await loadComponentsFromPackage(pluginName, manifest);
        }
        if (manifest?.frames && Object.keys(manifest.frames).length > 0) {
          await loadFramesFromPackage(pluginName, manifest);
        }
        const factory = findFactory(module, expectedCategory);
        if (!factory) {
          pluginLoadFailed(
            entry,
            manifest,
            `was skipped: no ${expectedCategory} factory found (export a default function, a "plugin" named export, or a single function)`
          );
          continue;
        }
        const pluginOverrides = componentRegistry.getOptionOverrides(spec.name);
        const options5 = { ...manifest?.defaultOptions, ...entry.options, ...pluginOverrides };
        const instance = await factory(Object.keys(options5).length > 0 ? options5 : void 0);
        if (!instance || typeof instance !== "object") {
          pluginLoadFailed(
            entry,
            manifest,
            "was skipped: its factory did not return a plugin instance"
          );
          continue;
        }
        if (!validateCategory(instance, expectedCategory)) {
          pluginLoadFailed(
            entry,
            manifest,
            `was skipped: it declares category "${expectedCategory}" but its instance lacks the required methods`
          );
          continue;
        }
        if (expectedCategory === "pageType" && typeof instance.body === "function") {
          instance.body = attributeComponentExport(instance.body, {
            plugin: shortPluginName(extractPluginName(entry.source)),
            component: typeof instance.name === "string" ? instance.name : "Body"
          });
        }
        registerPluginOrigin(instance, {
          name: typeof instance.name === "string" ? instance.name : extractPluginName(entry.source),
          displayName: manifest?.name ?? extractPluginName(entry.source),
          source: formatSourceDisplay(entry.source),
          version: manifest?.version,
          category: expectedCategory,
          issues: manifest?.issues,
          quartzVersion: manifest?.quartzVersion
        });
        const label = extractPluginName(entry.source);
        instances.push({
          order: entry.order ?? manifest?.defaultOrder ?? 50,
          instance,
          label,
          names: [
            label,
            manifest?.name,
            typeof instance.name === "string" ? instance.name : ""
          ].filter((n) => typeof n === "string" && n !== ""),
          before: constraintList(entry.before, "before", label),
          after: constraintList(entry.after, "after", label)
        });
      } catch (err) {
        pluginLoadFailed(entry, manifest, "was skipped: it failed to initialise", err);
      }
    }
    return instances;
  }, "instantiate");
  const builtinPlugins = await Promise.resolve().then(() => (init_plugins(), plugins_exports));
  const builtinEmitters = [
    builtinPlugins.ComponentResources(),
    builtinPlugins.Assets(),
    builtinPlugins.Static(),
    builtinPlugins.SlugRedirects()
  ];
  const builtinPageTypes = [builtinPlugins.PageTypes.NotFoundPageType()];
  const knownPluginNames = new Set(
    [
      ...json.plugins.map((e) => extractPluginName(e.source)),
      ...builtinPlan.builtins.flatMap((b) => [b.spec.configKey, ...b.spec.absorbs]),
      "Frontmatter",
      "Links",
      "Drafts",
      "ContentIndex",
      "Fonts"
    ].map(normalizePluginName)
  );
  const withBuiltins = /* @__PURE__ */ __name((builtins, instances) => orderPlugins(
    [
      ...builtins.map(({ order, instance, names }) => {
        const name = instance.name;
        return { order, instance, label: name, names: names ?? [name] };
      }),
      ...instances
    ],
    knownPluginNames
  ), "withBuiltins");
  const plugins = {
    transformers: withBuiltins(
      instantiateBuiltins(builtinPlan, "transformer"),
      await instantiate(transformers, "transformer")
    ),
    filters: withBuiltins(
      instantiateBuiltins(builtinPlan, "filter"),
      await instantiate(filters, "filter")
    ),
    emitters: [
      ...builtinEmitters,
      ...withBuiltins(
        instantiateBuiltins(builtinPlan, "emitter"),
        await instantiate(emitters, "emitter")
      )
    ],
    pageTypes: [
      ...orderPlugins(await instantiate(pageTypes, "pageType"), knownPluginNames),
      ...builtinPageTypes
    ]
  };
  const layout2 = await loadQuartzLayout();
  activeLayout = layout2;
  plugins.emitters.push(
    builtinPlugins.PageTypes.PageTypeDispatcher({
      defaults: layout2.defaults,
      byPageType: layout2.byPageType
    })
  );
  if (loadFailures.length > 0 && brokenPluginsFailBuild() && process.env.QUARTZ_CONFIG_QUIET !== "1") {
    throw new Error(
      `${loadFailures.length} enabled plugin${loadFailures.length === 1 ? "" : "s"} could not be loaded: ${loadFailures.join(", ")} (see above). Builds in CI fail on this; locally the build continues without them. Set QUARTZ_ALLOW_BROKEN_PLUGINS=1 to build anyway.`
    );
  }
  return {
    configuration,
    plugins
  };
}
function printBuiltinNotices(plan) {
  for (const notice of plan.notices) {
    if (printedBuiltinNotices.has(notice)) continue;
    printedBuiltinNotices.add(notice);
    warn({ area: "config", message: notice });
  }
}
function builtinCapabilityPlugins(plan) {
  const enabled = [];
  const available = [];
  for (const b of plan.builtins) {
    const plugin = {
      name: b.enabled ? `built-in ${b.spec.id}` : `configuration.${b.spec.configKey}`,
      aliases: [...b.spec.absorbs, `quartz:${b.spec.id}`],
      capabilities: b.spec.capabilities
    };
    (b.enabled ? enabled : available).push(plugin);
  }
  return { enabled, available };
}
function validateCategory(instance, expected) {
  switch (expected) {
    case "pageType":
      return "match" in instance && "body" in instance && "layout" in instance;
    case "emitter":
      return "emit" in instance;
    case "filter":
      return "shouldPublish" in instance;
    case "transformer":
      return "textTransform" in instance || "markdownPlugins" in instance || "htmlPlugins" in instance || "virtualPageHtmlPlugins" in instance || "renderTransforms" in instance;
  }
}
function findFactory(module, expectedCategory) {
  if (typeof module.default === "function") {
    return module.default;
  }
  if (typeof module.plugin === "function") {
    return module.plugin;
  }
  const exportedFunctions = Object.entries(module).filter(
    ([key, value]) => typeof value === "function" && !key.startsWith("__")
  );
  if (exportedFunctions.length === 1) {
    return exportedFunctions[0][1];
  }
  if (exportedFunctions.length > 1 && expectedCategory) {
    for (const [, fn] of exportedFunctions) {
      try {
        const instance = fn();
        if (instance && typeof instance === "object" && validateCategory(instance, expectedCategory)) {
          return fn;
        }
      } catch {
      }
    }
  }
  return null;
}
function detectCategoryFromModule(module) {
  if (!module || typeof module !== "object") return null;
  const mod = module;
  const factory = findFactory(mod);
  if (factory && "quartzCategory" in factory) {
    const cat = factory.quartzCategory;
    if (cat === "transformer" || cat === "filter" || cat === "emitter" || cat === "pageType") {
      return cat;
    }
  }
  if (typeof factory === "function") {
    try {
      const instance = factory();
      if (instance instanceof Promise) {
        instance.catch(() => {
        });
        return null;
      }
      if (instance && typeof instance === "object") {
        if ("match" in instance && "body" in instance && "layout" in instance) return "pageType";
        if ("emit" in instance) return "emitter";
        if ("shouldPublish" in instance) return "filter";
        if ("textTransform" in instance || "markdownPlugins" in instance || "htmlPlugins" in instance || "virtualPageHtmlPlugins" in instance || "renderTransforms" in instance)
          return "transformer";
      }
    } catch {
    }
  }
  return null;
}
function replaceContents(target, source) {
  const t = target;
  for (const key of Object.keys(t)) delete t[key];
  Object.assign(t, source);
}
function layoutNameAliases(pluginName) {
  const slash = pluginName.indexOf("/");
  if (pluginName.startsWith("@") && slash > 0) {
    return [pluginName, pluginName.slice(slash + 1)];
  }
  return [pluginName];
}
function parseSidebars(raw, where, warn2) {
  if (raw === void 0 || raw === null) return {};
  if (typeof raw !== "object" || Array.isArray(raw)) {
    warn2(`${where}: expected { left, right } with fit, scroll or static \u2014 ignored.`);
    return {};
  }
  const modes = {};
  for (const [side, value] of Object.entries(raw)) {
    if (side !== "left" && side !== "right") {
      warn2(`${where}: unknown sidebar "${side}" \u2014 use left or right.`);
      continue;
    }
    if (!SIDEBAR_MODES.includes(value)) {
      const hint = suggest(String(value), [...SIDEBAR_MODES]);
      warn2(
        `${where}.${side}: unknown mode ${JSON.stringify(value)}${hint ? ` (did you mean "${hint}"?)` : ""} \u2014 using fit. Modes: ${SIDEBAR_MODES.join(", ")}.`
      );
      continue;
    }
    modes[side] = value;
  }
  return modes;
}
function buildQuartzLayout(json, head, layoutOverrides) {
  const report = emptyLayoutReport();
  const warn2 = /* @__PURE__ */ __name((w) => {
    if (!report.warnings.includes(w)) report.warnings.push(w);
  }, "warn");
  const allEntries = Array.isArray(json.plugins) ? json.plugins : [];
  const enabledEntries = allEntries.filter((e) => e.enabled);
  const layoutConfig = json.layout ?? {};
  const defaultDiag = new LayoutDiagnostics();
  const defaultLayout = buildLayoutForEntries(enabledEntries, layoutConfig, defaultDiag);
  report.defaults = defaultDiag.placements;
  defaultDiag.warnings.forEach(warn2);
  const defaultSidebars = parseSidebars(layoutConfig.sidebars, "layout.sidebars", warn2);
  if (Object.keys(defaultSidebars).length > 0) defaultLayout.sidebars = defaultSidebars;
  const knownPluginNames = allEntries.flatMap((e) => layoutNameAliases(extractPluginName(e.source)));
  const enabledPluginNames = new Set(
    enabledEntries.flatMap((e) => layoutNameAliases(extractPluginName(e.source)))
  );
  const excludedBy = /* @__PURE__ */ __name((exclude, pluginName) => layoutNameAliases(pluginName).some((alias) => exclude.includes(alias)), "excludedBy");
  const byPageType = {};
  for (const [pageType, rawOverride] of Object.entries(layoutConfig.byPageType ?? {})) {
    const override = rawOverride ?? {};
    for (const key of Object.keys(override)) {
      if (!PAGE_TYPE_OVERRIDE_KEYS.includes(key)) {
        const hint = suggest(key, PAGE_TYPE_OVERRIDE_KEYS);
        warn2(
          `byPageType.${pageType}: unknown key "${key}"${hint ? ` (did you mean "${hint}"?)` : ""} \u2014 ignored. Supported: ${PAGE_TYPE_OVERRIDE_KEYS.join(", ")}.`
        );
      }
    }
    const exclude = Array.isArray(override.exclude) ? override.exclude : [];
    for (const name of exclude) {
      if (!knownPluginNames.includes(name)) {
        const hint = suggest(name, knownPluginNames);
        warn2(
          `byPageType.${pageType}.exclude: no plugin named "${name}"${hint ? ` (did you mean "${hint}"?)` : ""} \u2014 nothing excluded.`
        );
      }
    }
    const filteredEntries = enabledEntries.filter(
      (e) => !excludedBy(exclude, extractPluginName(e.source))
    );
    const ptDiag = new LayoutDiagnostics();
    const ptLayout = buildLayoutForEntries(filteredEntries, layoutConfig, ptDiag);
    ptDiag.warnings.forEach(warn2);
    const customized = /* @__PURE__ */ new Set();
    for (const p of report.defaults) {
      if (excludedBy(exclude, p.plugin)) customized.add(p.slot);
    }
    const cleared = [];
    for (const [pos, components] of Object.entries(override.positions ?? {})) {
      if (!isLayoutSlot(pos)) {
        const hint = suggest(pos, LAYOUT_SLOTS);
        warn2(
          `byPageType.${pageType}.positions: unknown position "${pos}"${hint ? ` (did you mean "${hint}"?)` : ""} \u2014 ignored. Valid positions: ${LAYOUT_SLOTS.join(", ")}.`
        );
        continue;
      }
      if (Array.isArray(components) && components.length === 0) {
        ;
        ptLayout[pos] = [];
        cleared.push(pos);
        customized.add(pos);
      } else {
        warn2(
          `byPageType.${pageType}.positions.${pos}: only an empty list ([]) is supported (clears the slot) \u2014 ignored. To move a component on this page type, use exclude plus the plugin's layout block.`
        );
      }
    }
    const entry = {};
    for (const slot of customized) {
      ;
      entry[slot] = ptLayout[slot];
    }
    if (override.template) {
      if (!BUILTIN_FRAME_NAMES.includes(override.template) && !frameRegistry.has(override.template)) {
        const available = [...BUILTIN_FRAME_NAMES, ...frameRegistry.getAll().keys()];
        warn2(
          `byPageType.${pageType}.template: unknown frame "${override.template}" \u2014 pages will use "default". Available: ${available.join(", ")}.`
        );
      }
      entry.frame = override.template;
    }
    if (override.sidebars !== void 0) {
      entry.sidebars = {
        ...defaultSidebars,
        ...parseSidebars(override.sidebars, `byPageType.${pageType}.sidebars`, warn2)
      };
    }
    byPageType[pageType] = entry;
    report.byPageType[pageType] = {
      exclude: exclude.filter((n) => enabledPluginNames.has(n)),
      cleared,
      template: override.template,
      customizedSlots: LAYOUT_SLOTS.filter((s) => customized.has(s)),
      placements: ptDiag.placements.filter((p) => !cleared.includes(p.slot))
    };
  }
  defaultLayout.head = head;
  defaultLayout.header = defaultLayout.header ?? [];
  defaultLayout.footer = defaultLayout.footer ?? [];
  const tsDefaults = layoutOverrides?.defaults ?? {};
  report.tsOverrides.defaults = Object.keys(tsDefaults);
  const mergedDefaults = { ...defaultLayout, ...tsDefaults };
  const mergedByPageType = { ...byPageType };
  for (const [pageType, overrideLayout] of Object.entries(layoutOverrides?.byPageType ?? {})) {
    mergedByPageType[pageType] = { ...mergedByPageType[pageType], ...overrideLayout };
    report.tsOverrides.byPageType[pageType] = Object.keys(overrideLayout ?? {});
  }
  return { layout: { defaults: mergedDefaults, byPageType: mergedByPageType }, report };
}
async function loadQuartzLayout(layoutOverrides) {
  const json = await readPluginsJson();
  if (!json) {
    const oldLayout = await init_quartz().then(() => quartz_exports);
    return oldLayout.layout;
  }
  const HeadModule = await Promise.resolve().then(() => (init_Head(), Head_exports));
  const head = HeadModule.default();
  const { layout: layout2, report } = buildQuartzLayout(json, head, layoutOverrides);
  setLayoutReport(report);
  printLayoutWarnings(report.warnings);
  if (layoutOverrides && activeLayout) {
    replaceContents(activeLayout.defaults, layout2.defaults);
    replaceContents(activeLayout.byPageType, layout2.byPageType);
    return activeLayout;
  }
  return layout2;
}
function lookupRegisteredComponent(entry) {
  const name = extractPluginName(entry.source);
  const pascalName = name.split("-").map((s) => s.charAt(0).toUpperCase() + s.slice(1)).join("");
  return componentRegistry.get(name) ?? componentRegistry.get(`${formatSourceDisplay(entry.source)}/${name}`) ?? componentRegistry.get(pascalName);
}
function instantiateRegistered(reg, name, entry) {
  if (typeof reg.component === "function" && !("displayName" in reg.component)) {
    const tsOverrides = componentRegistry.getOptionOverrides(name);
    const opts = { ...entry.options, ...tsOverrides };
    const optsArg = Object.keys(opts).length > 0 ? opts : void 0;
    return componentRegistry.instantiate(reg.component, optsArg);
  }
  return reg.component;
}
function buildLayoutForEntries(entries, layoutConfig, diag = new LayoutDiagnostics()) {
  const positions = {
    header: [],
    left: [],
    right: [],
    beforeBody: [],
    afterBody: [],
    footer: []
  };
  const placedPlugins = /* @__PURE__ */ new Set();
  let seq = 0;
  for (const entry of entries) {
    if (!entry.enabled) continue;
    const name = extractPluginName(entry.source);
    const layout2 = entry.layout ?? void 0;
    const reg = lookupRegisteredComponent(entry);
    if (!reg) {
      if (layout2) {
        diag.warn(
          `plugin "${name}" has a layout block but no component is registered for it \u2014 not placed. (Does the plugin provide a component, and did it load?)`
        );
      }
      continue;
    }
    const manifest = reg.manifest;
    const fromConfig = layout2?.position !== void 0 && layout2?.position !== null;
    const position = fromConfig ? layout2.position : manifest?.defaultPosition;
    if (position === void 0 || position === null) {
      if (layout2) {
        diag.warn(
          `plugin "${name}": layout block has no position and the plugin declares no defaultPosition \u2014 not placed. Add layout.position (${LAYOUT_SLOTS.join(", ")}).`
        );
      }
      continue;
    }
    if (!isLayoutSlot(position)) {
      const hint = suggest(String(position), LAYOUT_SLOTS);
      diag.warn(
        fromConfig ? `plugin "${name}": unknown layout position "${position}"${hint ? ` (did you mean "${hint}"?)` : ""} \u2014 not placed. Valid positions: ${LAYOUT_SLOTS.join(", ")}.` : `plugin "${name}" declares unsupported defaultPosition "${position}" \u2014 not placed. Set layout.position in quartz.config.yaml to show it.`
      );
      continue;
    }
    let priority = layout2?.priority ?? manifest?.defaultPriority ?? 50;
    if (typeof priority !== "number" || Number.isNaN(priority)) {
      diag.warn(`plugin "${name}": layout priority "${priority}" is not a number \u2014 using 50.`);
      priority = 50;
    }
    if (placedPlugins.has(name)) {
      diag.warn(
        `plugin "${name}" is listed more than once in quartz.config.yaml: each entry renders its own instance of its component.`
      );
    }
    placedPlugins.add(name);
    let component = instantiateRegistered(reg, name, entry);
    const placement = {
      plugin: name,
      component: component.displayName ?? reg.manifest?.displayName,
      slot: position,
      priority,
      origin: layout2 ? "config" : "manifest"
    };
    const display = layout2?.display;
    if (display === "mobile-only" || display === "desktop-only") {
      component = applyDisplayWrapper(component, display);
      placement.display = display;
    } else if (display !== void 0 && display !== null && display !== "all") {
      diag.warn(
        `plugin "${name}": unknown display "${display}" \u2014 ignored (shown everywhere). Valid: all, mobile-only, desktop-only.`
      );
    }
    if (layout2?.condition) {
      placement.condition = layout2.condition;
      const wrapped = applyConditionWrapper(component, layout2.condition);
      if (wrapped === component) {
        placement.conditionUnknown = true;
        const known = getAllConditionNames();
        const hint = suggest(layout2.condition, known);
        diag.warn(
          `plugin "${name}": unknown condition "${layout2.condition}"${hint ? ` (did you mean "${hint}"?)` : ""} \u2014 component will always render. Known conditions: ${known.join(", ")}.`
        );
      }
      component = wrapped;
    }
    if (layout2?.group) placement.group = layout2.group;
    positions[position].push({
      component,
      priority,
      group: layout2?.group,
      groupOptions: layout2?.groupOptions,
      placement,
      rank: layout2 ? 0 : 1,
      seq: seq++
    });
  }
  const result = {};
  for (const [position, items] of Object.entries(positions)) {
    items.sort((a, b) => a.priority - b.priority || a.rank - b.rank || a.seq - b.seq);
    for (const item of items) diag.place(item.placement);
    const resolved = resolveGroups(items, layoutConfig.groups ?? {});
    result[position] = resolved;
  }
  return result;
}
function resolveGroups(items, groups) {
  const groupedComponents = /* @__PURE__ */ new Map();
  const groupPriority = /* @__PURE__ */ new Map();
  for (const item of items) {
    if (item.group) {
      if (!groupedComponents.has(item.group)) {
        groupedComponents.set(item.group, []);
        const groupConfig = groups[item.group];
        groupPriority.set(item.group, groupConfig?.priority ?? item.priority);
      }
      const groupMembers = groupedComponents.get(item.group);
      if (groupMembers) {
        groupMembers.push({
          component: item.component,
          groupOptions: item.groupOptions
        });
      }
    }
  }
  const entries = [];
  const processedGroups = /* @__PURE__ */ new Set();
  for (const item of items) {
    if (item.group) {
      if (processedGroups.has(item.group)) continue;
      processedGroups.add(item.group);
      const members = groupedComponents.get(item.group);
      if (!members) continue;
      const groupConfig = groups[item.group] ?? {};
      const flexComponents = members.map((m) => ({
        Component: m.component,
        grow: m.groupOptions?.grow,
        shrink: m.groupOptions?.shrink,
        basis: m.groupOptions?.basis,
        order: m.groupOptions?.order,
        align: m.groupOptions?.align,
        justify: m.groupOptions?.justify
      }));
      const flexComponent = Flex_default({
        components: flexComponents,
        direction: groupConfig.direction ?? "row",
        wrap: groupConfig.wrap,
        gap: groupConfig.gap ?? "1rem"
      });
      entries.push({ priority: groupPriority.get(item.group) ?? 50, component: flexComponent });
    } else {
      entries.push({ priority: item.priority, component: item.component });
    }
  }
  entries.sort((a, b) => a.priority - b.priority);
  return entries.map((e) => e.component);
}
function applyDisplayWrapper(component, display) {
  if (display === "mobile-only") {
    return MobileOnly_default(component);
  } else {
    return DesktopOnly_default(component);
  }
}
function applyConditionWrapper(component, conditionName) {
  const predicate = getCondition(conditionName);
  if (!predicate) return component;
  return ConditionalRender_default({
    component,
    condition: predicate
  });
}
var CONFIG_YAML_PATH, DEFAULT_CONFIG_YAML_PATH, LEGACY_PLUGINS_JSON_PATH, LEGACY_DEFAULT_PLUGINS_JSON_PATH, ORDERED_STAGES, PLUGINS_DIR, activeBuiltinPlan, printedBuiltinNotices, activeLayout, BUILTIN_FRAME_NAMES, PAGE_TYPE_OVERRIDE_KEYS;
var init_config_loader = __esm({
  "quartz/plugins/loader/config-loader.ts"() {
    "use strict";
    init_cfg();
    init_gitLoader();
    init_componentLoader();
    init_attribution();
    init_frameLoader();
    init_capabilities();
    init_builtins();
    init_diagnostics();
    init_trace();
    init_lockfile_path();
    init_npm_plugins();
    init_compat();
    init_option_validation();
    init_registry();
    init_registry2();
    init_plugin_order();
    init_config_extends();
    init_path();
    init_conditions();
    init_layoutReport();
    init_Flex();
    init_MobileOnly();
    init_DesktopOnly();
    init_ConditionalRender();
    CONFIG_YAML_PATH = path16.join(process.cwd(), "quartz.config.yaml");
    DEFAULT_CONFIG_YAML_PATH = path16.join(process.cwd(), "quartz.config.default.yaml");
    LEGACY_PLUGINS_JSON_PATH = path16.join(process.cwd(), "quartz.plugins.json");
    LEGACY_DEFAULT_PLUGINS_JSON_PATH = path16.join(process.cwd(), "quartz.plugins.default.json");
    __name(resolveConfigPath, "resolveConfigPath");
    __name(readPluginsJson, "readPluginsJson");
    __name(extractPluginName, "extractPluginName");
    __name(formatSourceDisplay, "formatSourceDisplay");
    __name(sourceKey, "sourceKey");
    ORDERED_STAGES = ["transformer", "filter", "emitter", "pageType"];
    __name(sameStage, "sameStage");
    __name(validateDependencies, "validateDependencies");
    __name(importPluginModule, "importPluginModule");
    PLUGINS_DIR = path16.join(process.cwd(), ".quartz", "plugins");
    __name(isPinnedNpm, "isPinnedNpm");
    __name(resolvePluginManifest, "resolvePluginManifest");
    __name(readManifestFromPackageJson, "readManifestFromPackageJson");
    __name(issuesUrl, "issuesUrl");
    __name(getManifest, "getManifest");
    __name(loadQuartzConfig, "loadQuartzConfig");
    printedBuiltinNotices = globalThis[/* @__PURE__ */ Symbol.for("quartz.printedBuiltinNotices")] ??= /* @__PURE__ */ new Set();
    __name(printBuiltinNotices, "printBuiltinNotices");
    __name(builtinCapabilityPlugins, "builtinCapabilityPlugins");
    __name(validateCategory, "validateCategory");
    __name(findFactory, "findFactory");
    __name(detectCategoryFromModule, "detectCategoryFromModule");
    __name(replaceContents, "replaceContents");
    BUILTIN_FRAME_NAMES = ["default", "full-width", "minimal"];
    __name(layoutNameAliases, "layoutNameAliases");
    PAGE_TYPE_OVERRIDE_KEYS = ["exclude", "positions", "template", "sidebars"];
    __name(parseSidebars, "parseSidebars");
    __name(buildQuartzLayout, "buildQuartzLayout");
    __name(loadQuartzLayout, "loadQuartzLayout");
    __name(lookupRegisteredComponent, "lookupRegisteredComponent");
    __name(instantiateRegistered, "instantiateRegistered");
    __name(buildLayoutForEntries, "buildLayoutForEntries");
    __name(resolveGroups, "resolveGroups");
    __name(applyDisplayWrapper, "applyDisplayWrapper");
    __name(applyConditionWrapper, "applyConditionWrapper");
  }
});

// quartz.ts
var quartz_exports = {};
__export(quartz_exports, {
  default: () => quartz_default,
  layout: () => layout
});
var config, quartz_default, layout;
var init_quartz = __esm({
  async "quartz.ts"() {
    "use strict";
    init_config_loader();
    config = await loadQuartzConfig();
    quartz_default = config;
    layout = await loadQuartzLayout();
  }
});

// quartz/worker.ts
await init_quartz();
import sourceMapSupport from "source-map-support";

// quartz/processors/parse.ts
init_perf();
init_permalinks();
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified as unified2 } from "unified";
import { read } from "to-vfile";
import path17 from "path";
init_workerPool();
init_build_threads();

// quartz/util/log.ts
import truncate from "ansi-truncate";

// quartz/processors/parse.ts
init_trace();
init_ctx();
init_pluginErrors();
function createMdProcessor(ctx) {
  const transformers = ctx.cfg.plugins.transformers;
  return unified2().use(remarkParse).use(
    transformers.flatMap(
      (plugin) => attributePluggables(plugin.markdownPlugins?.(ctx) ?? [], originOf(plugin), "markdown")
    )
  );
}
__name(createMdProcessor, "createMdProcessor");
function createHtmlProcessor(ctx) {
  const transformers = ctx.cfg.plugins.transformers;
  return unified2().use(remarkRehype, { allowDangerousHtml: true }).use(
    transformers.flatMap(
      (plugin) => attributePluggables(plugin.htmlPlugins?.(ctx) ?? [], originOf(plugin), "html")
    )
  );
}
__name(createHtmlProcessor, "createHtmlProcessor");
async function readContentFile(fp) {
  try {
    return await read(fp);
  } catch (err) {
    throw unreadableFileError(err, path17.basename(fp)) ?? err;
  }
}
__name(readContentFile, "readContentFile");
function createFileParser(ctx, fps) {
  const { argv, cfg } = ctx;
  return async (processor) => {
    const res = [];
    for (const fp of fps) {
      try {
        const perf = new PerfTimer();
        const file = await readContentFile(fp);
        file.value = file.value.toString().trim();
        for (const plugin of cfg.plugins.transformers.filter((p) => p.textTransform)) {
          try {
            file.value = plugin.textTransform(ctx, file.value.toString());
          } catch (err) {
            throw attributeError(err, {
              origin: originOf(plugin),
              stage: "textTransform",
              file: fp
            });
          }
        }
        file.data.filePath = file.path;
        file.data.relativePath = path17.posix.relative(argv.directory, file.path);
        file.data.slug = slugForFile(file.data.relativePath, ctx.permalinks);
        const ast = processor.parse(file);
        const newAst = await processor.run(ast, file);
        res.push([newAst, file]);
        if (argv.verbose) {
          console.log(`[markdown] ${fp} -> ${file.data.slug} (${perf.timeSince()})`);
        }
      } catch (err) {
        trace(`
Failed to process markdown \`${fp}\``, err);
      }
    }
    return res;
  };
}
__name(createFileParser, "createFileParser");
function createMarkdownParser(ctx, mdContent) {
  return async (processor) => {
    const res = [];
    for (const [ast, file] of mdContent) {
      try {
        const perf = new PerfTimer();
        const newAst = await processor.run(ast, file);
        res.push([newAst, file]);
        if (ctx.argv.verbose) {
          console.log(`[html] ${file.data.slug} (${perf.timeSince()})`);
        }
      } catch (err) {
        trace(`
Failed to process html \`${file.data.filePath}\``, err);
      }
    }
    return res;
  };
}
__name(createMarkdownParser, "createMarkdownParser");

// quartz/util/sourcemap.ts
import fs14 from "fs";
import { fileURLToPath as fileURLToPath2 } from "url";
var options4 = {
  // source map hack to get around query param
  // import cache busting
  retrieveSourceMap(source) {
    if (source.includes(".quartz-cache")) {
      let realSource = fileURLToPath2(source.split("?", 2)[0] + ".map");
      return {
        map: fs14.readFileSync(realSource, "utf8")
      };
    } else {
      return null;
    }
  }
};

// quartz/worker.ts
init_parallelRender();
sourceMapSupport.install(options4);
async function parseMarkdown(partialCtx, fps) {
  const ctx = {
    ...partialCtx,
    cfg: quartz_default
  };
  return await createFileParser(ctx, fps)(createMdProcessor(ctx));
}
__name(parseMarkdown, "parseMarkdown");
function processHtml(partialCtx, mds) {
  const ctx = {
    ...partialCtx,
    cfg: quartz_default
  };
  return createMarkdownParser(ctx, mds)(createHtmlProcessor(ctx));
}
__name(processHtml, "processHtml");
function renderPages2(shared, key, jobs) {
  return renderPages(quartz_default, shared, key, jobs);
}
__name(renderPages2, "renderPages");
function renderVirtualBodies2(shared, key, indices) {
  return renderVirtualBodies(quartz_default, shared, key, indices);
}
__name(renderVirtualBodies2, "renderVirtualBodies");
export {
  parseMarkdown,
  processHtml,
  renderPages2 as renderPages,
  renderVirtualBodies2 as renderVirtualBodies
};
//# sourceMappingURL=transpiled-worker.mjs.map
