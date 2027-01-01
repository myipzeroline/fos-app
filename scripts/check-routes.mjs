import fs from "node:fs";
import assert from "node:assert/strict";
const d = JSON.parse(fs.readFileSync("content/site.json"));
const base = process.env.BASE_URL || "http://localhost:3000";
const routes = [
  "",
  "about",
  "people",
  "people/makakrai",
  "people/widsara",
  "disciplines",
  "projects",
  "practice",
  "practice/services",
  "contact",
  "news",
  "press",
  ...d.projects.map((p) => "projects/" + p.id),
  ...d.news.map((p) => "news/" + p.slug),
  ...d.press.map((p) => "press/" + p.slug),
  ...d.practice.people.map((p) => "practice/" + p.slug),
];
for (let i = 0; i < routes.length; i += 8)
  await Promise.all(
    routes
      .slice(i, i + 8)
      .map(async (p) =>
        assert.equal((await fetch(base + "/" + p)).status, 200, p),
      ),
  );
assert.equal((await fetch(base + "/projects/9999")).status, 404);
const r = await fetch(base + "/project-detail.php?pjid=76", {
  redirect: "manual",
});
assert.equal(r.status, 308);
assert(r.headers.get("location").includes("/projects/76"));
console.log(`PASS ${routes.length} routes, 404 and legacy redirect`);
