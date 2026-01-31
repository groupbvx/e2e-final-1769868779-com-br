import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getCategoryBySlug, getArticles } from '@/lib/api';
import { siteConfig } from '@/lib/config';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { ArticleCard } from '@/components/ui/ArticleCard';
import { Pagination } from '@/components/ui/Pagination';
import { SidebarAd } from '@/components/ads/SidebarAd';
import type { Article } from '@/types';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

interface CategoryPageProps {
  params: { slug: string };
  searchParams: { page?: string };
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  try {
    const category = await getCategoryBySlug(params.slug);
    
    return {
      title: category.name,
      description: category.description || `Browse all ${category.name} articles on ${siteConfig.name}.`,
      openGraph: {
        title: `${category.name} | ${siteConfig.name}`,
        description: category.description || `Browse all ${category.name} articles on ${siteConfig.name}.`,
      },
    };
  } catch {
    return {
      title: 'Category',
    };
  }
}

export default async function CategoryPage({ params, searchParams }: CategoryPageProps) {
  let category;
  try {
    category = await getCategoryBySlug(params.slug);
  } catch {
    notFound();
  }

  const currentPage = Number(searchParams.page) || 1;
  
  let articles: Article[] = [];
  let meta = { totalPages: 1 };
  
  try {
    const response = await getArticles(currentPage, 12, params.slug);
    articles = response.data;
    meta = response.meta;
  } catch {
    // Continue with empty articles
  }

  return (
    <div className="container py-8">
      <Breadcrumb
        items={[
          { label: 'Categories', href: '/categoria' },
          { label: category.name },
        ]}
      />

      <header className="mb-12">
        <h1 className="text-4xl font-bold mb-4">{category.name}</h1>
        {category.description && (
          <p className="text-xl text-secondary-600 max-w-2xl">
            {category.description}
          </p>
        )}
      </header>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          {articles.length > 0 ? (
            <>
              <div className="grid md:grid-cols-2 gap-6 mb-12">
                {articles.map((article) => (
                  <ArticleCard key={article.id} article={article} />
                ))}
              </div>
              
              <Pagination
                currentPage={currentPage}
                totalPages={meta.totalPages}
                baseUrl={`/categoria/${params.slug}`}
              />
            </>
          ) : (
            <div className="text-center py-16">
              <p className="text-secondary-500">No articles found in this category yet.</p>
            </div>
          )}
        </div>

        <aside className="lg:col-span-1">
          <SidebarAd />
        </aside>
      </div>
    </div>
  );
}
