import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { formats } from "@/lib/article-images";
import { getInsightPost, insightPosts } from "@/app/insights/data";
import { getDisplayCategoryLabel, getDisplayCategorySlug } from "@/app/insights/categories";
import { articleCard } from "../../card";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return insightPosts.flatMap(({ slug }) => formats.map(({ file }) => ({ slug, file })));
}

export async function GET(_request: Request, context: { params: Promise<{ slug: string; file: string }> }) {
  const { slug, file } = await context.params;
  const post = getInsightPost(slug);
  const format = formats.find(option => option.file === file);
  if (!post || !format) return new Response(null, { status: 404 });

  const category = getDisplayCategorySlug(post);
  const photo = category === "business-disputes" ? "talk-disputes.jpg"
    : category === "formation-ownership" ? "talk-frisco.jpg" : "talk-legal-readiness.jpg";
  const bytes = await readFile(join(process.cwd(), "public/about/tim-nichols", photo));
  const card = articleCard(post.title, getDisplayCategoryLabel(category), bytes.toString("base64"));
  return new ImageResponse(card, { width: format.width, height: format.height });
}
