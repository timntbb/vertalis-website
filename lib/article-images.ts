import { siteUrl } from "./site";

export const formats = [
  { file: "16x9.png", width: 1200, height: 675 },
  { file: "4x3.png", width: 1200, height: 900 },
  { file: "1x1.png", width: 1200, height: 1200 },
] as const;

export function articleImages(slug: string) {
  return formats.map(({ file }) => `${siteUrl}/article-images/${slug}/${file}`);
}
