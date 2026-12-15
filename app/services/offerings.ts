import { practices } from "./data";
import copy from "./offerings.json";

const details: Record<string, (typeof copy)[keyof typeof copy]> = copy;
export const offerings = practices.flatMap(practice =>
  practice.matters.map(({ slug, title }) => {
    if (!details[slug]) throw new Error("Missing service copy for " + slug);
    return { ...details[slug], slug, title, practice, href: `/services/${practice.slug}/${slug}` };
  })
);

export function findOffering(practice: string, service: string) {
  return offerings.find(item => item.slug === service && item.practice.slug === practice);
}
