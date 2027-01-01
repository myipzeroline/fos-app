import assert from "node:assert/strict";
import fs from "node:fs";
const d = JSON.parse(fs.readFileSync("content/site.json"));
const a = JSON.parse(fs.readFileSync("content/recognition.json"));
for (const r of a) {
  assert(d.projects.some((p) => p.id === r.projectId));
  assert(d.news.some((n) => n.slug.startsWith(r.newsPrefix)));
}
const pdf = fs.readFileSync("public/downloads/fos-company-profile.pdf");
assert(pdf.subarray(0, 5).toString() === "%PDF-");
assert(pdf.length > 100000);
const read = (path) =>
  fs.readFileSync(".next/server/app/" + path + ".html", "utf8");
for (const text of ["Project overview", "Design narrative", "Related projects"])
  assert(read("projects/76").includes(text), text);
for (const text of ["Selected Awards", "Clients", "Discuss your next project"])
  assert(read("about").includes(text), text);
for (const page of ["contact", "people"])
  assert(read(page).includes(d.contact.application));
for (const page of ["index", "projects/76"])
  assert(!read(page).includes("Selected Awards"));
assert(!read("projects/76").includes("Discuss your next project"));
console.log(
  "PASS project overview, awards, enquiries, profiles and application links",
);
