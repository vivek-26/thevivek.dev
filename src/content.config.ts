import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
const loader = (folder: string) =>
  glob({ pattern: "**/*.md", base: "./content/" + folder });
export const collections = {
  jobs: defineCollection({
    loader: loader("jobs"),
    schema: z.object({
      title: z.string(),
      company: z.string(),
      url: z.string(),
      location: z.string(),
      range: z.string(),
      date: z.coerce.date(),
    }),
  }),
  projects: defineCollection({
    loader: loader("projects"),
    schema: z.object({
      title: z.string(),
      tech: z.array(z.string()),
      external: z.string(),
      github: z.string(),
      date: z.coerce.number(),
      isProject: z.boolean().default(false),
    }),
  }),
  posts: defineCollection({
    loader: loader("posts"),
    schema: z.object({
      title: z.string(),
      slug: z.string(),
      tags: z.array(z.string()),
      draft: z.boolean(),
      date: z.coerce.date(),
    }),
  }),
};
