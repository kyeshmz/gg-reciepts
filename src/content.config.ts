import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const audience = z.object({
  owners: z.boolean(),
  managers: z.boolean(),
  members: z.boolean(),
  org: z.boolean(),
  external: z.boolean(),
});

const recipes = defineCollection({
  loader: glob({ pattern: "**/*.json", base: "./src/content/recipes" }),
  schema: z.object({
    name: z.string(),
    category: z.enum(["public", "internal", "dev", "external"]),
    summary: z.string(),
    whenToUse: z.string(),
    access: z.object({
      contactOwners: audience,
      viewConvos: audience,
      post: audience,
      viewMembers: audience,
      manageMembers: audience.omit({ external: true }),
    }),
    joinPolicy: z.enum(["ask", "open", "invite"]),
    allowExternal: z.boolean(),
    caveat: z.string().optional(),
    notes: z.string().optional(),
  }),
});

export const collections = { recipes };
