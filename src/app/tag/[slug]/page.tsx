import { Metadata } from 'next';
import { getArticles } from '@/lib/api';
import { siteConfig } from '@/lib/config';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { ArticleCard } from '@/components/ui/ArticleCard';
import { Pagination } from '@/components/ui/Pagination';
import { Tag } from 'lucide-react';
import type { Article } from '@/types';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

interface TagPageProps {
  params: { slug: string };
  searchParams: { page?: string };
}

export async function generateMetadata({ params }: TagPageProps): Promise<Metadata> {
  const tagName = params.slug.replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase());
  
  return {
    title: `${tagName} Articles`,
    description: `Browse all articles tagged with "${tagName}" on ${siteConfig.name}.`,
    openGraph: {
      title: `${tagName} | ${siteConfig.name}`,
      description: `Browse all articles tagged with "${tagName}" on ${siteConfig.name}.`,
    },
  };
}

export default async function TagPage({ params, searchParams }: TagPageProps) {
  const tagName = params.slug.replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase());
  const currentPage = Number(searchParams.page) || 1;
  
  let articles: Article[] = [];
  let meta = { totalPages: 1 };
  
  try {
    const response = await getArticles(currentPage, 12);
    articles = response.data;
    meta = response.meta;
  } catch {
    // Continue with empty articles
  }

  return (
    <div className="container py-8">
      <Breadcrumb items={[{ label: `Tag: ${tagName}` }]} />

      <header className="mb-12">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
            <Tag className="w-5 h-5 text-primary" />
          </div>
          <h1 className="text-4xl font-bold">{tagName}</h1>
        </div>
        <p className="text-xl text-secondary-600">
          Articles tagged with "{tagName}"
        </p>
      </header>

      {articles.length > 0 ? (
        <>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {articles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
          
          <Pagination
            currentPage={currentPage}
            totalPages={meta.totalPages}
            baseUrl={`/tag/${params.slug}`}
          />
        </>
      ) : (
        <div className="text-center py-16">
          <p className="text-secondary-500">No articles found with this tag yet.</p>
        </div>
      )}
    </div>
  );
}
