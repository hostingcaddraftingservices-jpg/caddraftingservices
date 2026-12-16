import type { Metadata } from "next";
import PageSeo from "@/components/PageSeo";
import ArticleView from "@/components/blog/ArticleView";
import { getContent, getPageExtra, getPost, getPosts, redirectOrNotFound } from "@/lib/cms";
import { absolute, breadcrumbLd, seoMetadata, withAlts } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = async () => (await getPosts()).map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const [post, site] = await Promise.all([getPost(slug), getContent("site")]);
  if (!post) return {};
  return seoMetadata({
    title: post.seo_title || `${post.title} | ${site.name}`,
    description: post.seo_description || post.excerpt,
    path: `/blogs/${slug}`,
    image: post.cover,
    type: "article",
  });
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return redirectOrNotFound(`/blogs/${slug}`);
  const [site, { alts }] = await Promise.all([getContent("site"), getPageExtra(`/blogs/${slug}`)]);
  const data = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.seo_description || post.excerpt,
      image: post.cover ? absolute(post.cover) : undefined,
      datePublished: post.published_at,
      dateModified: post.updated_at,
      mainEntityOfPage: absolute(`/blogs/${slug}`),
      author: { "@type": "Organization", name: site.name },
      publisher: { "@type": "Organization", name: site.name, logo: { "@type": "ImageObject", url: absolute(site.logo) } },
    },
    breadcrumbLd([{ label: "Home", href: "/" }, { label: "Blog", href: "/blogs" }, { label: post.title, href: `/blogs/${slug}` }]),
  ];
  return (
    <PageSeo path={`/blogs/${slug}`} schema={data}>
      <ArticleView post={withAlts(post, alts)} />
    </PageSeo>
  );
}
