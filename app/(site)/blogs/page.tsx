import BlogCta from "@/components/blog/BlogCta";
import BlogExplorer from "@/components/blog/BlogExplorer";
import BlogHero from "@/components/blog/BlogHero";
import PageSeo from "@/components/PageSeo";
import { getPosts } from "@/lib/cms";
import { pageMetadata } from "@/lib/seo";
import { lead, pageTitle } from "@/lib/ui";

export const generateMetadata = () => pageMetadata("/blogs");

export default async function BlogPage() {
  const posts = await getPosts();
  // The article marked as featured in the admin panel comes first.
  const ordered = [...posts.filter((p) => p.featured), ...posts.filter((p) => !p.featured)];
  return (
    <PageSeo path="/blogs">
      <main className="bg-cream">
        <BlogHero image="/images/bim/cad-split.webp">
          <h1 className={pageTitle}>AEC industry insights &amp; BIM innovation</h1>
          <p className={`mt-6 max-w-[520px] text-slate-700 ${lead}`}>
            Stay updated with the latest trends in digital construction, LOD standards, and international CAD/BIM compliance.
          </p>
        </BlogHero>
        <BlogExplorer posts={ordered} />
        <BlogCta />
      </main>
    </PageSeo>
  );
}
