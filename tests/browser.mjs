import { chromium, webkit } from "playwright";
import assert from "node:assert/strict";
const base = process.env.BASE || "http://127.0.0.1:4391";
for (const engine of [chromium, webkit]) {
  const b = await engine.launch();
  const page = await b.newPage();
  page.setDefaultTimeout(15000);
  try {
    const issues = [];
    page.on("pageerror", (e) => issues.push(e.message));
    page.on("response", (r) => {
      if (r.status() >= 400) issues.push([r.url(), r.status()]);
    });
    const visit = async (path) => {
      const r = await page.goto(base + path, { waitUntil: "load" });
      assert.equal(r.status(), 200, path);
      await page.evaluate(() => document.fonts.ready);
    };
    await visit("/docs/getting-started");
    const paths = await page.locator("nav a").evaluateAll((a) => a.map((x) => x.pathname));
    assert.equal(paths.length, 13);
    await page.setViewportSize({ width: 320, height: 824 });
    const menu = page.getByRole("button", { name: "Documentation" });
    assert.equal(await menu.count(), 1, "Provide the full documentation menu on phones");
    await menu.click();
    await page.locator("nav a").last().click();
    await page.waitForURL("**/docs/format");
    await page.setViewportSize({ width: 1280, height: 824 });
    let count = 0;
    const anchors = {},
      links = [];
    for (const path of ["/", ...paths]) {
      console.log(engine.name(), path);
      await visit(path);
      assert.equal(await page.locator("main h1").count(), 1);
      const data = await page.evaluate(() => ({
        ids: [...document.querySelectorAll("[id]")].map((x) => x.id),
        links: [...document.links]
          .filter((x) => x.origin === location.origin)
          .map((x) => x.pathname + x.hash),
        bad: document.body.innerText.includes("↗"),
      }));
      anchors[path] = data.ids;
      links.push(...data.links);
      assert(!data.bad);
      for (const width of [320, 390, 881, 1440]) {
        await page.setViewportSize({ width, height: 850 });
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - innerWidth,
        );
        if (overflow > 1) issues.push([width, path, overflow]);
      }
      for (const video of await page.locator("main video").all()) {
        count++;
        const result = await video.evaluate(async (v) => {
          const details = v.closest("details");
          if (details) details.open = true;
          v.textTracks[0].mode = "showing";
          return Promise.race([
            (async () => {
              try {
                await v.play();
                for (
                  let tick = 0;
                  tick < 60 && (!v.currentTime || !v.textTracks[0].cues?.length);
                  tick++
                )
                  await new Promise((r) => setTimeout(r, 60));
                v.pause();
                return [v.currentSrc, v.videoWidth, v.textTracks[0]?.cues?.length, v.currentTime];
              } catch (e) {
                return [v.src, e.message];
              }
            })(),
            new Promise((r) => setTimeout(() => r([v.src, "timeout"]), 5000)),
          ]);
        });
        if (
          (!result[0].startsWith("https://agengit-media.") && !result[0].includes("/vhs/")) ||
          !result[1] ||
          !result[2] ||
          !result[3]
        )
          issues.push(result);
      }
    }
    assert.equal(count, 30);
    for (const l of new Set(links)) {
      const [path, id] = l.split("#");
      if (!anchors[path] || (id && !anchors[path].includes(id))) issues.push(l);
    }
    await visit("/docs/getting-started");
    await page.evaluate(() => {
      Object.defineProperty(navigator, "clipboard", {
        value: { writeText: async (text) => (document.body.dataset.copied = text) },
      });
    });
    await page.locator(".copy").first().click();
    assert.equal(
      await page.locator("body").getAttribute("data-copied"),
      "brew install matt-riley/tools/agit",
    );
    await visit("/");
    await page.evaluate(() => {
      document.querySelectorAll("[data-time]")[0].click();
      document.querySelectorAll("[data-time]")[2].click();
    });
    await page.waitForFunction(() => document.querySelector("video").currentTime >= 16.6);
    await page.waitForSelector('[data-time="16.6"][aria-pressed=true]');
    await page.locator("video").evaluate((v) => v.pause());
    await page.locator("#size").click();
    assert.equal(await page.locator("#size").getAttribute("aria-expanded"), "false");
    await page.locator('[data-time="4.6"]').click();
    await page.waitForFunction(() => document.querySelector("video").currentTime < 7);
    await visit("/docs/commands/setup");
    await page.locator("details summary").first().click();
    await page
      .locator("video")
      .first()
      .evaluate((v) => v.play());
    await page.locator("details summary").first().click();
    await page.waitForTimeout(100);
    assert.equal(
      await page
        .locator("video")
        .first()
        .evaluate((v) => v.paused),
      true,
      "Closing the demo should pause narration",
    );
    console.log(engine.name(), paths.length + 1, count, JSON.stringify(issues).slice(0, 850));
    if (issues.length) process.exitCode = 1;
  } finally {
    await b.close();
  }
}
