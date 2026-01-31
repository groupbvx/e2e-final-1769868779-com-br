import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Clock, User, Calendar, Tag } from 'lucide-react';
import { getArticleBySlug, getRelatedArticles } from '@/lib/api';
import { siteConfig } from '@/lib/config';
import { formatDate, getReadingTime } from '@/lib/utils';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { ArticleCard } from '@/components/ui/ArticleCard';
import { ShareButtons } from '@/components/ui/ShareButtons';
import { InArticleAd } from '@/components/ads/InArticleAd';
import { SidebarAd } from '@/components/ads/SidebarAd';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

interface ArticlePageProps {
  params: { slug: string };
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  try {
    const article = await getArticleBySlug(params.slug);

    return {
      title: article.title,
      description: article.excerpt,
      openGraph: {
        title: article.title,
        description: article.excerpt,
        type: 'article',
        publishedTime: article.publishedAt,
        modifiedTime: article.updatedAt,
        images: article.featuredImage ? [article.featuredImage] : [],
      },
      twitter: {
        card: 'summary_large_image',
        title: article.title,
        description: article.excerpt,
        images: article.featuredImage ? [article.featuredImage] : [],
      },
    };
  } catch {
    return {
      title: 'Article Not Found',
    };
  }
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  let article;
  try {
    article = await getArticleBySlug(params.slug);
  } catch {
    notFound();
  }

  const readingTime = article.readingTime || getReadingTime(article.content);
  const articleUrl = `${siteConfig.url}/artigo/${article.slug}`;
  
  let relatedArticles: typeof article[] = [];
  try {
    relatedArticles = await getRelatedArticles(article.id, article.category?.slug, 3);
  } catch {
    // Ignore error for related articles
  }

  // Split content for ad insertion
  const contentParts = article.content.split('</p>');
  const midPoint = Math.floor(contentParts.length / 2);
  const firstHalf = contentParts.slice(0, midPoint).join('</p>') + '</p>';
  const secondHalf = contentParts.slice(midPoint).join('</p>');

  const breadcrumbItems = [
    ...(article.category
      ? [{ label: article.category.name, href: `/categoria/${article.category.slug}` }]
      : []),
    { label: article.title },
  ];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    image: article.featuredImage,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt || article.publishedAt,
    author: article.author
      ? {
          '@type': 'Person',
          name: article.author.name,
        }
      : undefined,
    publisher: {
      '@type': 'Organization',
      name: siteConfig.name,
      url: siteConfig.url,
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': articleUrl,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article>
        {/* Hero */}
        {article.featuredImage && (
          <div className="relative h-[40vh] md:h-[50vh] lg:h-[60vh]">
            <Image
              src={article.featuredImage}
              alt={article.title}
              fill
              className="object-cover"
              priority
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          </div>
        )}

        <div className="container py-8">
          <Breadcrumb items={breadcrumbItems} />

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Header */}
              <header className="mb-8">
                {article.category && (
                  <Link
                    href={`/categoria/${article.category.slug}`}
                    className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full mb-4 hover:bg-primary/20 transition-colors"
                  >
                    {article.category.name}
                  </Link>
                )}

                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                  {article.title}
                </h1>

                <p className="text-xl text-secondary-600 mb-6">{article.excerpt}</p>

                <div className="flex flex-wrap items-center gap-4 text-sm text-secondary-500 mb-6">
                  {article.author && (
                    <div className="flex items-center gap-2">
                      {article.author.avatar && (
                        <Image
                          src={article.author.avatar}
                          alt={article.author.name}
                          width={32}
                          height={32}
                          className="rounded-full"
                        />
                      )}
                      <User className="w-4 h-4" />
                      <span>{article.author.name}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span>{formatDate(article.publishedAt)}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{readingTime} min read</span>
                  </div>
                </div>

                <ShareButtons url={articleUrl} title={article.title} />
              </header>

              {/* Content */}
              <div className="article-content">
                <div dangerouslySetInnerHTML={{ __html: firstHalf }} />
                
                <InArticleAd position={1} />
                
                <div dangerouslySetInnerHTML={{ __html: secondHalf }} />
                
                <InArticleAd position={2} />
              </div>

              {/* Tags */}
              {article.tags && article.tags.length > 0 && (
                <div className="mt-8 pt-8 border-t border-secondary-200">
                  <div className="flex items-center gap-2 flex-wrap">
                    <Tag className="w-4 h-4 text-secondary-500" />
                    {article.tags.map((tag) => (
                      <Link
                        key={tag.id}
                        href={`/tag/${tag.slug}`}
                        className="px-3 py-1 bg-secondary-100 text-secondary-600 text-sm rounded-full hover:bg-secondary-200 transition-colors"
                      >
                        {tag.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Share */}
              <div className="mt-8 pt-8 border-t border-secondary-200">
                <ShareButtons url={articleUrl} title={article.title} />
              </div>
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-1">
              <SidebarAd />
            </aside>
          </div>
        </div>
      </article>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <section className="bg-secondary-50 py-16">
          <div className="container">
            <h2 className="text-2xl font-bold mb-8">Related Articles</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedArticles.map((related) => (
                <ArticleCard key={related.id} article={related} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
