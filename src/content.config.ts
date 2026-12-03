import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const projects = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    order: z.number(),
    summary: z.string(),
    tools: z.array(z.string()),
    contribution: z.string(),
    repository: z.url().optional(),
    media: z.object({
      src: z.string(), alt: z.string(), caption: z.string(),
      detailSrc: z.string().optional(), detailAlt: z.string().optional(),
      video: z.string().optional(),
    }).optional(),
  }),
});

export const collections = { projects };
