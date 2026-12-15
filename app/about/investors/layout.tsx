import { sharedOpenGraph } from "@/lib/social-metadata";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Startup Financing and SAFE Counsel | Vertalis",
  description:
    "Capital strategy counsel for founders raising SAFEs and equity financing while protecting ownership and control through each round.",
  openGraph: { ...sharedOpenGraph, url: "/about/investors", type: "website" },
  alternates: {
    canonical: "/about/investors",
  },
};

export default function InvestorsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
