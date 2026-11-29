import { defineCollection, reference } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string().optional(),
      publishedAt: z.date(),
      image: image().optional(),
    }),
});

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string().optional(),
      publishedAt: z.date(),
      image: image().optional(),
      imageAlt: z.string().optional(),
      blogPost: reference("blog").optional(),
      links: z
        .array(
          z.object({
            title: z.string(),
            url: z.url({ protocol: /^https?$/ }),
          }),
        )
        .default([]),
    }),
});

export const collections = { blog, projects };
