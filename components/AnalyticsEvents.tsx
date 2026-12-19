"use client";

import { useEffect } from "react";
import { startAnalytics, trackLink } from "@/lib/analytics";

export default function AnalyticsEvents() {
  useEffect(() => {
    startAnalytics();
    document.addEventListener("click", trackLink, true);
    return () => document.removeEventListener("click", trackLink, true);
  }, []);
  return null;
}
