import Link from "next/link";
import { offerings } from "@/app/services/offerings";

export default function RelatedOfferings({ kind, slug }: { kind: "insights" | "terms"; slug: string }) {
  return offerings.filter(item => item[kind].includes(slug)).map(item =>
    <Link key={item.href} href={item.href} className="button-secondary">{item.title}</Link>
  );
}
