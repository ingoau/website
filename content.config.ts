import { defineCollection } from "astro:content";
import { glob, file } from "astro/loaders";
import { z } from "astro/zod";

const projects = defineCollection({
  loader: glob({ base: "./projects", pattern: "**/*.{md,mdx}" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    startedDate: z.coerce.date(),
    finishedDate: z.coerce.date().safeParse(undefined),
  }),
});

export const collections = {
  projects,
};
