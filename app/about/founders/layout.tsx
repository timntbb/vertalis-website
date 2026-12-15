import { sharedOpenGraph } from "@/lib/social-metadata";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Startup and Founder Legal Counsel in Texas | Vertalis",
  description:
    "Explore how Vertalis works with Texas founders on ownership, the first hire and protecting the intellectual property behind a growing company.",
  openGraph: { ...sharedOpenGraph, url: "/about/founders", type: "website" },
  alternates: {
    canonical: "/about/founders",
  },
};

export default function FoundersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
