import "server-only";
import { z } from "zod";
import { cleanContent, cleanHtml, isSafeUrl, readingTime } from "@/lib/cms/clean";
import type { Table } from "@/lib/cms/store";

const text = (max: number) => z.string().trim().max(max, `must be ${max} characters or fewer`);
const slug = z
  .string()
  .trim()
  .min(1, "is required")
  .max(120)
  .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "use lowercase letters, numbers, and hyphens only");
const url = text(1000).refine(isSafeUrl, "must start with / or https://");
const status = z.enum(["draft", "published"]);
const shared = {
  id: z.string().optional(),
  slug,
  title: text(200).min(1, "is required"),
  excerpt: text(400),
  status,
  seo_title: text(200),
  seo_description: text(400),
  focus_keyword: text(100),
};

const post = z
  .object({
    ...shared,
    content: z.string().max(500_000).transform(cleanHtml),
    takeaways: z.array(text(300)).max(12),
    category: text(80),
    topic: text(60).min(1, "is required"),
    cover: url,
    cover_alt: text(200),
    featured: z.boolean(),
    published_at: z.iso.datetime({ offset: true }).nullable(),
  })
  .transform((p) => ({
    ...p,
    minutes: readingTime(p.content),
    // Published without a date means "now"
    published_at: p.published_at ?? (p.status === "published" ? new Date().toISOString() : null),
  }));

const service = z.object({
  ...shared,
  category: text(80),
  parent: text(120),
  image: url,
  design: z.number().int().min(1).max(19),
  sort: z.number().int().min(0).max(9999),
  content: z.record(z.string(), z.unknown()).transform((c) => cleanContent(c) as Record<string, unknown>),
});

const enquiry = z.object({ id: z.string(), status: z.enum(["new", "read", "done"]) });

export const rowSchemas = { posts: post, services: service, enquiries: enquiry } satisfies Record<Table, z.ZodType>;

export const publicEnquiry = z.object({
  name: text(120).min(1, "is required"),
  email: z.email("enter a valid email address").max(200),
  phone: text(40).default(""),
  company: text(160).default(""),
  service: text(160).default(""),
  message: text(5000).min(1, "is required"),
  page: text(300).default(""),
  // A wrong value here must never stop an enquiry.
  source: z.object({ landing: text(300), referrer: text(100), source: text(100), medium: text(100), campaign: text(100), ad: z.boolean() }).partial().optional().catch(undefined),
});
