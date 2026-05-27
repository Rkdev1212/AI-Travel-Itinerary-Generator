/**
 * @fileoverview VoyagePilot AI marketing homepage route.
 */

import type { Metadata } from "next";
import { MarketingHome } from "@/components/marketing/marketing-home";

/** Metadata for the VoyagePilot AI marketing homepage. */
export const metadata: Metadata = {
  description:
    "VoyagePilot AI helps you plan smarter trips with personalized recommendations, budget guardrails, and an itinerary you can actually follow.",
  title: "VoyagePilot AI - Intelligent Travel Planning",
};

/**
 * Marketing homepage route.
 *
 * @returns The marketing homepage layout.
 */
export default function Home() {
  return <MarketingHome />;
}
