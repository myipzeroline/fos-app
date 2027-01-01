import { chromium } from "playwright";
import assert from "node:assert/strict";
import fs from "node:fs";
const baseURL = process.env.BASE_URL || "http://localhost:3000";
const data = JSON.parse(fs.readFileSync("content/site.json"));
const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
  const page = await browser.newPage({ baseURL });
  page.setDefaultTimeout(10000);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("response", (r) => {
    if (r.request().resourceType() === "image" && !r.ok() && r.status() !== 304)
      errors.push(r.status() + " " + r.url());
  });
  const button = (name) => page.getByRole("button", { name, exact: true });
  const go = (path) => page.goto(path, { waitUntil: "domcontentloaded" });
  for (const width of [1440, 820, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    await go("/");
    await button("Dark mode").click();
    await page.waitForSelector("html[data-theme=dark]");
    await page.reload();
    assert.equal(await page.locator("html").getAttribute("data-theme"), "dark");
    await button("Dark mode").click();
    if (width <= 840) await page.locator(".menu").click();
    await page
      .locator("header nav")
      .getByText("Projects", { exact: true })
      .click();
    await page.getByLabel("Search projects").fill("zzzzzz");
    await button("Clear filters").click();
    assert.equal(
      await page.locator(".project-card").count(),
      data.projects.filter((p) => p.listed && p.title).length,
    );
    await button("Interior").click();
    await button("Retail").click();
    assert((await page.locator(".project-card").count()) > 0);
    assert(
      (await page.locator(".caption p").allTextContents()).every((t) =>
        t.startsWith("Interior / Retail"),
      ),
    );
    for (const path of [
      "/",
      "/projects",
      "/projects/121",
      "/about",
      "/disciplines",
      "/people",
      "/people/makakrai",
      "/people/widsara",
      "/news",
      "/contact",
    ]) {
      await go(path);
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        path + " overflow " + width,
      );
      if (process.env.PREVIEW && (width === 1440 || width === 390)) {
        await page.evaluate(() =>
          Promise.race([
            new Promise((resolve) => setTimeout(resolve, 3000)),
            Promise.all(
              [...document.images]
                .filter(
                  (i) =>
                    i.offsetWidth &&
                    i.getBoundingClientRect().top < innerHeight,
                )
                .map((i) => i.decode().catch(() => {})),
            ),
          ]),
        );
        await page.screenshot({
          path:
            process.env.PREVIEW + width + path.replaceAll("/", "-") + ".jpg",
        });
      }
    }
    console.log("PASS", width);
  }
  await go("/people");
  assert.equal(await page.locator(".team > *").count(), 7);
  assert.equal(await page.locator(".team > a").count(), 2);
  await page.locator(".team > a").first().click();
  await page.getByText("← Back to People").click();
  await page.waitForURL("**/people");
  await go("/disciplines");
  await page.locator(".expertise a").last().click();
  await page.waitForURL("**/disciplines#masterplan");
  await go("/contact");
  const form = await page.request.get(
    await page.locator("a[download]").getAttribute("href"),
  );
  assert.equal((await form.body()).subarray(0, 5).toString(), "%PDF-");
  await go("/projects/121");
  await page.locator("summary").click();
  assert(await page.locator("details[open]").count());
  await page
    .getByRole("button", { name: /Enlarge/ })
    .first()
    .click();
  assert(await page.locator("dialog").isVisible());
  assert(
    await page
      .locator("dialog")
      .evaluate((el) => el.scrollHeight <= el.clientHeight + 1),
  );
  await page.keyboard.press("ArrowRight");
  assert.match(await page.locator(".viewer span").innerText(), /^2 /);
  await page.keyboard.press("Escape");
  assert(!(await page.locator("dialog").isVisible()));
  assert.equal((await page.request.get("/projects/99999")).status(), 404);
  assert.equal(
    (
      await page.request.get("/project-detail.php?pjid=76", { maxRedirects: 0 })
    ).status(),
    308,
  );
  assert.deepEqual(errors, []);
  console.log(
    "PASS desktop/mobile layout, navigation, search, filters, gallery, redirects, 404, no JS errors",
  );
} finally {
  await browser.close();
}
