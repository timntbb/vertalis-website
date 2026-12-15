import { sharedOpenGraph } from "@/lib/social-metadata";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Texas LLC Governance and Operating Agreements | Vertalis",
  description:
    "How should owners share control as a company grows? Explore how Vertalis approaches voting rights, decision-making and accountability for Texas LLCs.",
  openGraph: { ...sharedOpenGraph, url: "/about/governance", type: "website" },
  alternates: {
    canonical: "/about/governance",
  },
};

export default function GovernanceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
