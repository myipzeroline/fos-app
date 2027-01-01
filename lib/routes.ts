import data from "@/content/site.json";
import { people } from "@/content/studio.json";
export const routes = [
  "projects",
  "about",
  "disciplines",
  "people",
  "practice",
  "practice/services",
  "contact",
  "news",
  "press",
  ...people.filter((p) => p.profile).map((p) => "people/" + p.slug),
  ...data.projects.map((p) => "projects/" + p.id),
  ...data.practice.people.map((p) => "practice/" + p.slug),
  ...data.news.map((p) => "news/" + p.slug),
  ...data.press.map((p) => "press/" + p.slug),
];
