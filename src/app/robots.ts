import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

// Everything is public and open to search engines and AI search tools.
//
// The named crawlers are listed explicitly so the intent is on record and a
// future change to the "*" rule cannot silently shut one of them out.
// Google-Extended is a control token for Gemini training and grounding rather
// than a separate crawler; allowing it here is how that is expressed.
const allowedCrawlers = [
  "Googlebot",
  "Bingbot",
  "Google-Extended",
  "GPTBot", // OpenAI training
  "OAI-SearchBot", // ChatGPT search results
  "ChatGPT-User", // ChatGPT fetching a page a user asked about
  "ClaudeBot", // Anthropic training
  "Claude-SearchBot", // Claude search results
  "PerplexityBot", // Perplexity search results
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      ...allowedCrawlers.map((userAgent) => ({ userAgent, allow: "/" })),
    ],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
