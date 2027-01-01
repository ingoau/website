import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const projects = defineCollection({
  loader: glob({ base: "./projects", pattern: "**/*.{md,mdx}" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      image: z.union([z.string().startsWith("/"), image()]).optional(),
      section: z.string().trim().min(1).optional(),
      order: z.number().optional(),
      startedDate: z.coerce.date(),
      finishedDate: z.coerce.date().optional(),
    }),
});

export const collections = {
  projects,
};
