"use client";
import { Link2, Check } from "lucide-react";
import { useState } from "react";
import { trackFaq } from "@/lib/analytics";
import s from "./faq.module.css";
export default function Copy({ anchor, label, id }: { anchor: string; label: string; id: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      className={s.copy}
      aria-label={"Copy link to " + label}
      title="Copy question link"
      data-markdown="omit"
      onClick={async () => {
        const url = location.origin + location.pathname + "#" + anchor;
        try {
          await navigator.clipboard.writeText(url);
          setCopied(true);
          trackFaq("faq_copy", id);
          setTimeout(() => setCopied(false), 2000);
        } catch {
          window.prompt("Copy this link", url);
        }
      }}
    >
      {copied ? <Check size={21} /> : <Link2 size={21} />}
      <span role="status" className="sr-only">
        {copied ? "Link copied" : ""}
      </span>
    </button>
  );
}
