// 2026-12: în modul cu culori forțate (Windows High Contrast) starea selectată rămâne distinctă (Highlight).
// Rulare: node tests/forced-colors.test.mjs
import {chromium, INDEX, check, summary} from "./_lib.mjs";
const browser = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || undefined});
async function probe(forced) {
  const ctx = await browser.newContext({viewport: {width: 1280, height: 800}, forcedColors: forced ? "active" : "none"});
  await ctx.route(/^https?:/, r => r.abort());
  const page = await ctx.newPage(); const errs = []; page.on("pageerror", e => errs.push(String(e)));
  await page.goto("file://" + INDEX); await page.waitForTimeout(800); 
  const r = await page.evaluate(([on, off]) => {
    const a = document.querySelector(on), i = document.querySelector(off), ref = document.createElement("div");
    ref.style.cssText = "background:Highlight;forced-color-adjust:none"; document.body.appendChild(ref);
    const hl = getComputedStyle(ref)["backgroundColor"]; ref.remove();
    return a && i ? {on: getComputedStyle(a)["backgroundColor"], off: getComputedStyle(i)["backgroundColor"], hl, fc: matchMedia("(forced-colors: active)").matches} : null;
  }, [".seg button.on", ".seg button:not(.on)"]);
  await ctx.close(); return {r, errs};
}
const f = await probe(true);
check("culori forțate emulate", f.r && f.r.fc, f.r);
check("elementul selectat folosește culoarea de sistem Highlight", f.r && f.r.on === f.r.hl && f.r.on !== f.r.off, f.r);
check("fără erori de pagină", f.errs.length === 0, f.errs);
await browser.close(); summary();
