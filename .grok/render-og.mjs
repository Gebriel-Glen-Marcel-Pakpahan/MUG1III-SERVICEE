import { chromium } from "playwright";
import { pathToFileURL } from "node:url";

const htmlPath = process.argv[2] || "/workspace/.grok/og-card.html";
const outPath = process.argv[3] || "/workspace/.grok/og-raw.png";
const width = Number(process.argv[4] || 1200);
const height = Number(process.argv[5] || 630);

const browser = await chromium.launch({
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});
try {
  const page = await browser.newPage({
    viewport: { width, height },
    deviceScaleFactor: 1,
  });
  await page.goto(pathToFileURL(htmlPath).href, { waitUntil: "load", timeout: 30000 });
  await page.evaluate(async () => {
    if (document.fonts?.ready) await document.fonts.ready;
  });
  await page.waitForTimeout(250);
  await page.screenshot({ path: outPath, type: "png", omitBackground: false });
  const metrics = await page.evaluate(() => {
    const title = document.querySelector(".title");
    const lockup = document.querySelector(".lockup");
    const card = document.querySelector(".card");
    const tr = (el) => (el ? el.getBoundingClientRect() : null);
    const box = (r) =>
      r
        ? {
            x: Math.round(r.x),
            y: Math.round(r.y),
            w: Math.round(r.width),
            h: Math.round(r.height),
          }
        : null;
    return {
      title: box(tr(title)),
      lockup: box(tr(lockup)),
      card: box(tr(card)),
      titleText: title?.textContent ?? "",
    };
  });
  console.log(JSON.stringify({ outPath, metrics }, null, 2));
} finally {
  await browser.close();
}
