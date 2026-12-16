import type { Metadata } from "next";
import ArticleView from "@/components/blog/ArticleView";
import { getContent, getPost, getPosts, redirectOrNotFound } from "@/lib/cms";
import { absolute, breadcrumbLd, buildMetadata, jsonLd } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = async () => (await getPosts()).map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const [post, site] = await Promise.all([getPost(slug), getContent("site")]);
  if (!post) return {};
  return buildMetadata({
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
  const site = await getContent("site");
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
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(data)} />
      <ArticleView post={post} />
    </>
  );
}
