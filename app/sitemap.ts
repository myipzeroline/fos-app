import { routes } from "@/lib/routes";
export default function sitemap() {
  return ["", ...routes].map((p) => ({ url: "https://fos.co.th/" + p }));
}
