#!/usr/bin/env node
// Render every slide in every click state of one deck and fail on layout errors:
// visible elements outside the slide box, and a footer that is pushed off or covered.
// Usage: node scripts/layout-check.mjs <deck-dir> [-o shots-dir]
// Needs Chrome (CHROME env or the same lookup as scripts/shot.sh). No npm dependencies.
import { spawn } from "node:child_process";
import {
  readFileSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  rmSync,
  writeFileSync,
  globSync,
} from "node:fs";
import { tmpdir, homedir } from "node:os";
import { join, resolve, basename } from "node:path";

const args = process.argv.slice(2);
const oi = args.indexOf("-o");
const out = oi >= 0 ? resolve(args.splice(oi, 2)[1]) : "";
const dir = resolve(args[0] ?? "");
if (!args[0] || !existsSync(join(dir, "slides.md"))) {
  console.error("usage: layout-check.mjs <deck-dir> [-o shots-dir]");
  process.exit(2);
}
const chrome =
  process.env.CHROME ||
  [
    ...globSync(
      `${homedir()}/Library/Caches/ms-playwright/chromium_headless_shell-*/*/chrome-headless-shell`,
    ),
    ...globSync(
      `${homedir()}/.cache/ms-playwright/chromium_headless_shell-*/*/chrome-headless-shell`,
    ),
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/google-chrome",
  ].find(existsSync);
if (!chrome) {
  console.error("no Chrome found; set CHROME");
  process.exit(2);
}

const port = Number(process.env.PORT || 3092);
const cdpPort = port + 1;
const kids = [];
const profile = mkdtempSync(join(tmpdir(), "layout-check-"));
const cleanup = () => {
  for (const k of kids) {
    try {
      process.kill(-k.pid);
    } catch {}
  }
  rmSync(profile, { recursive: true, force: true });
};
process.on("exit", cleanup);
process.on("SIGINT", () => process.exit(130));
process.on("SIGTERM", () => process.exit(143));

// A server already on the port would be checked instead of this deck.
const busy = await fetch(`http://localhost:${port}`, {
  signal: AbortSignal.timeout(3000),
}).then(
  () => true,
  (e) => e.name === "TimeoutError",
);
if (busy) {
  console.error(`port ${port} is busy; set PORT`);
  process.exit(2);
}

kids.push(
  spawn("slidev", ["--port", String(port)], {
    cwd: dir,
    detached: true,
    stdio: "ignore",
    env: {
      ...process.env,
      PATH: `${dir}/node_modules/.bin:${process.env.PATH}`,
    },
  }),
  spawn(
    chrome,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-sandbox",
      `--user-data-dir=${profile}`,
      `--remote-debugging-port=${cdpPort}`,
      "--window-size=1280,720",
      "about:blank",
    ],
    { detached: true, stdio: "ignore" },
  ),
);
// The shell wrapper kills these if this process dies without running its exit handler.
if (process.env.LAYOUT_PIDFILE)
  writeFileSync(process.env.LAYOUT_PIDFILE, kids.map((k) => k.pid).join("\n") + "\n", { flag: "a" });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function waitFor(url) {
  for (let i = 0; i < 120; i++) {
    try {
      const r = await fetch(url);
      if (r.ok) return r;
    } catch {}
    await sleep(1000);
  }
  throw new Error(`timeout waiting for ${url}`);
}

await waitFor(`http://localhost:${port}`);
const targets = await (
  await waitFor(`http://localhost:${cdpPort}/json`)
).json();
const ws = new WebSocket(
  targets.find((t) => t.type === "page").webSocketDebuggerUrl,
);
await new Promise((r) => ws.addEventListener("open", r, { once: true }));
let seq = 0;
const pending = new Map();
ws.addEventListener("message", (e) => {
  const m = JSON.parse(e.data);
  if (pending.has(m.id)) (pending.get(m.id)(m), pending.delete(m.id));
});
const send = (method, params = {}) =>
  new Promise((res, rej) => {
    const id = ++seq;
    pending.set(id, (m) =>
      m.error ? rej(new Error(m.error.message)) : res(m.result),
    );
    ws.send(JSON.stringify({ id, method, params }));
  });
const evaluate = async (expression) =>
  (
    await send("Runtime.evaluate", {
      expression,
      awaitPromise: true,
      returnByValue: true,
    })
  ).result.value;

await send("Page.enable");
await send("Emulation.setDeviceMetricsOverride", {
  width: 1280,
  height: 720,
  deviceScaleFactor: 1,
  mobile: false,
});

// Decks without `routerMode: hash` use history routing.
const hash = /^routerMode:\s*hash/m.test(
  readFileSync(join(dir, "slides.md"), "utf8"),
)
  ? "#/"
  : "";

async function open(n, clicks, tries = 3) {
  try {
    await openOnce(n, clicks);
  } catch (e) {
    // Vite can reload the page while it optimises deps on first load.
    if (tries > 1 && /navigated or closed/.test(e.message))
      return open(n, clicks, tries - 1);
    throw e;
  }
}

async function openOnce(n, clicks) {
  await send("Page.navigate", {
    url: `http://localhost:${port}/${hash}${n}?clicks=${clicks}`,
  });
  await sleep(300);
  // Wait for fonts and for animations started by the click to settle.
  await evaluate(
    `new Promise(async r => { for (let i = 0; i < 50 && !window.__slidev__?.nav; i++) await new Promise(s => setTimeout(s, 100)); await document.fonts.ready; await new Promise(s => setTimeout(s, Number(${process.env.SETTLE_MS || 2500}))); await document.fonts.ready; r() })`,
  );
}

// Runs in the page. Returns a list of problems for the current slide and click.
const inspect = String.raw`(() => {
  const slide = document.querySelector('.slidev-page:not([style*="display: none"]) .slidev-layout') || document.querySelector('.slidev-layout')
  if (!slide) return ['no .slidev-layout found']
  const box = slide.getBoundingClientRect()
  const tol = 2
  const shown = (el) => {
    for (let e = el; e && e !== slide; e = e.parentElement) {
      const s = getComputedStyle(e)
      if (s.display === 'none' || s.visibility === 'hidden' || Number(s.opacity) < 0.05) return false
      if (s.overflow !== 'visible' && e !== el) return 'clipped-by:' + e.tagName.toLowerCase()
    }
    return true
  }
  const name = (el) => el.tagName.toLowerCase() + (el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/).slice(0, 2).join('.') : '') + ' «' + (el.textContent || '').trim().slice(0, 40) + '»'
  const problems = []
  for (const el of slide.querySelectorAll('*')) {
    if (el.closest('svg') && el.tagName.toLowerCase() !== 'svg') continue
    const v = shown(el)
    if (v !== true) continue
    const r = el.getBoundingClientRect()
    if (r.width < 1 || r.height < 1) continue
    if (r.left < box.left - tol || r.top < box.top - tol || r.right > box.right + tol || r.bottom > box.bottom + tol) {
      if (!el.children.length || el.tagName.toLowerCase() === 'svg' || el.matches('[class$="-footer"], [class*="pill"]'))
        problems.push('outside slide: ' + name(el))
    }
  }
  for (const f of slide.querySelectorAll('[class$="-footer"]')) {
    if (shown(f) !== true || !f.textContent.trim()) continue
    const r = f.getBoundingClientRect()
    const x = (Math.max(r.left, box.left) + Math.min(r.right, box.right)) / 2
    const y = (Math.max(r.top, box.top) + Math.min(r.bottom, box.bottom)) / 2
    // Skip Slidev's own controls, which float above the slide.
    const hit = document.elementsFromPoint(x, y).find((e) => slide.contains(e))
    if (r.bottom > box.bottom + tol) problems.push('footer pushed off: ' + name(f))
    else if (hit && !(f.contains(hit) || hit.contains(f))) problems.push('footer covered by ' + (hit ? name(hit) : 'nothing'))
  }
  return [...new Set(problems)]
})()`;

const deck = basename(dir);
const stepMs = Number(process.env.STEP_TIMEOUT_MS || 15000);
const deckMs = Number(process.env.DECK_TIMEOUT_MS || 480000);
let where = "start";
// A hang is a finding, never a silent pass.
setTimeout(() => {
  console.log(`${deck} ${where}: tidsavbrudd for hele dekket etter ${deckMs / 1000}s`);
  process.exit(1);
}, deckMs).unref();
const timed = (p, label, ms = stepMs) =>
  Promise.race([
    p,
    new Promise((_, rej) =>
      setTimeout(() => rej(Object.assign(new Error(label), { timeout: true })), ms),
    ),
  ]);
// The first load of a fresh server waits for Vite to optimise deps, and Vite can reload
// the page meanwhile, which leaves an in-flight evaluate hanging. Give it more time and one retry.
const firstMs = Number(process.env.FIRST_LOAD_TIMEOUT_MS || 60000);
if (out) mkdirSync(out, { recursive: true });
let total;
try {
  where = "slide 1 klikk 0";
  for (let tries = 2; ; tries--) {
    try {
      await timed(open(1, 0), where, firstMs);
      total = await timed(evaluate("window.__slidev__.nav.total"), where);
      break;
    } catch (e) {
      if (!e.timeout || tries <= 1) throw e;
    }
  }
} catch (e) {
  if (!e.timeout) throw e;
  console.log(`${deck} slide 1 klikk 0: tidsavbrudd etter ${firstMs / 1000}s`);
  process.exit(1);
}
let failures = 0;
let timeouts = 0;
const timeoutFinding = (n, c) => {
  console.log(`${deck} slide ${n} klikk ${c}: tidsavbrudd etter ${stepMs / 1000}s`);
  failures++;
  // Several hangs in a row: the page is stuck, stop instead of waiting for the deck timeout.
  if (++timeouts >= 3) {
    console.log(`${deck}: ${timeouts} tidsavbrudd på rad, avbryter`);
    process.exit(1);
  }
};
for (let n = 1; n <= total; n++) {
  where = `slide ${n} klikk 0`;
  let clicksTotal = 0;
  try {
    await timed(open(n, 0), where);
    clicksTotal = await timed(evaluate("window.__slidev__.nav.clicksTotal"), where);
  } catch (e) {
    if (!e.timeout) throw e;
    timeoutFinding(n, 0);
    continue;
  }
  for (let c = 0; c <= clicksTotal; c++) {
    where = `slide ${n} klikk ${c}`;
    if (process.env.LAYOUT_DEBUG) console.error(`${deck} ${where}`);
    let problems;
    try {
      if (c > 0) await timed(open(n, c), where);
      problems = await timed(evaluate(inspect), where);
      timeouts = 0;
    } catch (e) {
      if (!e.timeout) throw e;
      timeoutFinding(n, c);
      continue;
    }
    if (out) {
      const { data } = await send("Page.captureScreenshot", { format: "png" });
      writeFileSync(
        join(out, `${deck}-${String(n).padStart(2, "0")}-c${c}.png`),
        Buffer.from(data, "base64"),
      );
    }
    for (const p of problems) {
      console.log(`${deck} slide ${n} click ${c}: ${p}`);
      failures++;
    }
  }
}
console.log(`${deck}: ${total} slides checked, ${failures} problem(s)`);
ws.close();
process.exit(failures ? 1 : 0);
