import { readFileSync } from "node:fs";
import path from "node:path";
import YAML from "yaml";
import { z } from "zod";

export const CONTENT_DIR = path.join(process.cwd(), "content");

/** Slug = filename: lowercase, [a-z0-9-] only. */
export const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const httpUrl = z.url({ protocol: /^https?$/ });
// Bare handles/paths for links rendered as https://x.com/<x> and https://t.me/<telegram>
const handle = z.string().regex(/^[^\s/:@][^\s:]*$/, "a handle, not a URL");

/** One language is enough. */
export const L10n = z.union([
  z.string().min(1),
  z
    .object({ en: z.string().min(1).optional(), zh: z.string().min(1).optional() })
    .strict()
    .refine((v) => v.en || v.zh, "needs en or zh"),
]);
export type L10n = z.infer<typeof L10n>;

const label = { en: z.string().min(1), zh: z.string().min(1) };

export const Taxonomy = z
  .object({
    groups: z.array(z.object({ id: z.string().min(1), ...label }).strict()).min(1),
    group_priority: z.array(z.string()).min(1),
    categories: z
      .array(z.object({ id: z.string().min(1), en: z.string().min(1).optional(), zh: z.string().min(1), group: z.string() }).strict())
      .min(1),
    aliases: z.record(z.string(), z.string()).default({}),
  })
  .strict()
  .superRefine((t, ctx) => {
    const groups = new Set(t.groups.map((g) => g.id));
    const cats = new Set(t.categories.map((c) => c.id));
    const issue = (message: string) => ctx.addIssue({ code: "custom", message });
    if (groups.size !== t.groups.length) issue("duplicate group id");
    if (cats.size !== t.categories.length) issue("duplicate category id");
    for (const g of t.group_priority) if (!groups.has(g)) issue(`group_priority: unknown group "${g}"`);
    for (const g of groups) if (!t.group_priority.includes(g)) issue(`group_priority: missing group "${g}"`);
    for (const c of t.categories) if (!groups.has(c.group)) issue(`category "${c.id}": unknown group "${c.group}"`);
    for (const [from, to] of Object.entries(t.aliases)) {
      if (!cats.has(to)) issue(`alias "${from}": unknown target "${to}"`);
      if (cats.has(from)) issue(`alias "${from}" is also a category id`);
    }
  });
export type Taxonomy = z.infer<typeof Taxonomy>;

export const TAXONOMY_FILE = path.join(CONTENT_DIR, "taxonomy.yaml");
/** The taxonomy as read when this module loaded; `pnpm dev` keeps it until restarted (see loadProjects). */
export const TAXONOMY_SOURCE = readFileSync(TAXONOMY_FILE, "utf8");
export const taxonomy: Taxonomy = Taxonomy.parse(YAML.parse(TAXONOMY_SOURCE));
export const CATEGORY_IDS = taxonomy.categories.map((c) => c.id) as [string, ...string[]];
export type GroupId = string;

export const Project = z
  .object({
    name: z.string().min(1),
    aka: z.array(z.string().min(1)).min(1).optional(), // former names: found by search, not shown
    url: httpUrl,
    tagline: L10n, // one sentence
    categories: z.array(z.enum(CATEGORY_IDS)).min(1), // from taxonomy.yaml only
    community: z.boolean().default(false), // shown as "Independent builders"; replaces the old "Community-Driven" category
    links: z
      .object({ x: handle, telegram: handle, discord: z.string().min(1), docs: httpUrl })
      .strict()
      .partial()
      .optional(),
    github: z.string().regex(/^[\w.-]+\/[\w.-]+$/, 'must be "owner/repo"').optional(), // enables the Activity section (collected by the backend)
    contracts: z
      .array(
        z
          .object({
            name: z.string().min(1),
            code_hash: z.string().regex(/^0x[0-9a-f]{64}$/),
            hash_type: z.enum(["type", "data", "data1", "data2"]),
          })
          .strict(),
      )
      .optional(),
    audits: z.array(z.object({ label: z.string().min(1), date: z.string().min(1), url: httpUrl }).strict()).optional(),
    verified: z.iso.date(), // bump when the team confirms the page is current
    listed: z.iso.date().optional(), // when the project joined the directory; drives "Newly listed" on Home
    testnet: z.boolean().default(false), // runs on testnet only: listed on /proofs, not in the directory
  })
  .strict()
  .superRefine((p, ctx) => {
    // A testnet proof is there to be built on, and its page shows the date it was listed instead of "verified".
    if (p.testnet && !p.github) ctx.addIssue({ code: "custom", path: ["github"], message: "required when testnet: true" });
    if (p.testnet && !p.listed) ctx.addIssue({ code: "custom", path: ["listed"], message: "required when testnet: true" });
  });
export type ProjectData = z.infer<typeof Project>;

const storyHandle = z.string().regex(/^[\w.-]+$/, "a handle, not a URL");

/**
 * Builder Story, shared fields: content/stories/<slug>/en.md. A person is called by the name they chose (a handle by
 * default); no real name or photo is expected. zh.md holds only `title` and `dek` (StoryZh) plus the Chinese body.
 */
export const Story = z
  .object({
    title: z.string().min(1), // a line about the story, not the project name
    dek: z.string().min(1), // one sentence under the title
    projects: z.array(z.string().regex(SLUG)).min(1).max(4), // content/projects/<slug>.md, directory or proofs; the first is the primary one
    person: z
      .object({
        name: z.string().min(1),
        avatar: z.string().regex(/^[\w.-]+\.webp$/, "a .webp file next to en.md").optional(), // any image they chose
        links: z.object({ talk: storyHandle, github: storyHandle, x: storyHandle, telegram: storyHandle }).strict().partial().optional(), // talk: Nervos Talk username, for "message them"
      })
      .strict(),
    voice: z.enum(["narrative", "as-told-to"]).default("narrative"),
    author: z.string().min(1), // shown as a name only, no title
    published: z.iso.date(),
    help: z.array(L10n).min(1).max(3).optional(),
    disclosure: L10n.optional(),
    talk: httpUrl.optional(), // the Nervos Talk thread, added after publishing
    corrections: z.array(z.object({ date: z.iso.date(), note: L10n }).strict()).min(1).optional(),
  })
  .strict();
export type StoryData = z.infer<typeof Story>;

export const StoryZh = z.object({ title: z.string().min(1), dek: z.string().min(1) }).strict();
