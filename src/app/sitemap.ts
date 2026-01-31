import { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/config';
import { getArticles, getCategories } from '@/lib/api';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = siteConfig.url;

  // Static pages
  const staticPages = [
    '',
    '/sobre',
    '/contato',
    '/privacidade',
    '/termos',
    '/buscar',
    '/categoria',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' ? 'daily' as const : 'weekly' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  // Dynamic pages - articles
  let articlePages: MetadataRoute.Sitemap = [];
  try {
    const { data: articles } = await getArticles(1, 100);
    articlePages = articles.map((article) => ({
      url: `${baseUrl}/artigo/${article.slug}`,
      lastModified: new Date(article.updatedAt || article.publishedAt),
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    }));
  } catch {
    // Ignore error
  }

  // Dynamic pages - categories
  let categoryPages: MetadataRoute.Sitemap = [];
  try {
    const categories = await getCategories();
    categoryPages = categories.map((category) => ({
      url: `${baseUrl}/categoria/${category.slug}`,
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 0.8,
    }));
  } catch {
    // Ignore error
  }

  return [...staticPages, ...articlePages, ...categoryPages];
}
