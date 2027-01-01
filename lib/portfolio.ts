export const sections = [
  "Projects",
  "About",
  "Disciplines",
  "People",
  "News",
  "Contact",
];
export type Project = {
  id: string;
  title: string;
  image: string;
  location: string;
  category: string;
};
export function classify(p: Project) {
  const discipline = ["Interior", "Masterplan"].includes(p.category)
    ? p.category
    : "Architecture";
  const type =
    p.category === "Interior"
      ? p.id === "95"
        ? "Office"
        : p.id === "83"
          ? "Culture"
          : "Retail"
      : p.category === "Masterplan"
        ? "Retail"
        : p.category;
  return { discipline, type };
}
