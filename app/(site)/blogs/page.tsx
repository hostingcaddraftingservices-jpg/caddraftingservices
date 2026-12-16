import BlogCta from "@/components/blog/BlogCta";
import BlogExplorer from "@/components/blog/BlogExplorer";
import FeaturedPost from "@/components/blog/FeaturedPost";
import { getPosts } from "@/lib/cms";
import { pageMetadata } from "@/lib/seo";
import { lead, pageTitle } from "@/lib/ui";

export const generateMetadata = () => pageMetadata("/blogs");

export default async function BlogPage() {
  const posts = await getPosts();
  const featured = posts.find((p) => p.featured) ?? posts[0];
  const rest = posts.filter((p) => p !== featured);
  const topics = [...new Set(rest.map((p) => p.topic))];
  return (
      <main className="bg-cream">
        <section className="relative overflow-hidden bg-linear-120 from-cream via-blush to-[#f5cfd1] pt-20 pb-56 text-slate-900">
          <div className="pointer-events-none absolute inset-0 grid-paper-[40px] [--grid-line:#c904280d]" />
          <div className="wrap relative">
            <h1 className={`max-w-[820px] ${pageTitle}`}>AEC industry insights &amp; BIM innovation</h1>
            <p className={`mt-6 max-w-[560px] text-slate-700 ${lead}`}>
              Stay updated with the latest trends in digital construction, LOD standards, and international CAD/BIM
              compliance.
            </p>
          </div>
        </section>

        {featured && <section aria-label="Featured article" className="bg-cream pb-6">
          <div className="wrap -mt-40">
            <FeaturedPost post={featured} />
          </div>
        </section>}

        <BlogExplorer posts={rest} topics={topics} />
        <BlogCta />
      </main>
  );
}
