import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const severity = z.enum(["critical", "high", "medium", "low"]);

const threats = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/threats" }),
  schema: z.object({
    name: z.string(),
    category: z.enum(["malware", "apt", "tool", "campaign", "vulnerability"]),
    aliases: z.array(z.string()).default([]),
    severity,
    firstSeen: z.coerce.date(),
    lastSeen: z.coerce.date(),
    summary: z.string(),
    featured: z.boolean().default(false),
    tags: z.array(z.string()).default([]),
    mitre: z
      .array(
        z.object({
          id: z.string(),
          tactic: z.string(),
          technique: z.string(),
        })
      )
      .default([]),
    iocs: z
      .array(
        z.object({
          type: z.enum(["ip", "domain", "url", "sha256", "md5"]),
          value: z.string(),
        })
      )
      .default([]),
    references: z
      .array(z.object({ title: z.string(), url: z.string().url() }))
      .default([]),
  }),
});

const reports = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/reports" }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    author: z.string(),
    severity,
    summary: z.string(),
    tags: z.array(z.string()).default([]),
    readingTime: z.string().optional(),
    relatedThreats: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { threats, reports };
