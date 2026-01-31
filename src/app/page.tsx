import { Suspense } from 'react';
import { HeroSection } from '@/components/ui/HeroSection';
import { ArticleCard } from '@/components/ui/ArticleCard';
import { CategoryCard } from '@/components/ui/CategoryCard';
import { PageLoading } from '@/components/ui/LoadingSpinner';
import { getRecentArticles, getFeaturedArticles, getCategories } from '@/lib/api';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

async function FeaturedArticles() {
  try {
    const articles = await getFeaturedArticles(3);

    if (!articles.length) return null;

    return (
      <section className="py-16 bg-secondary-50">
        <div className="container">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold">Featured Stories</h2>
            <Link
              href="/categoria"
              className="text-primary hover:text-primary-600 font-medium flex items-center gap-1"
            >
              View All
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </div>
      </section>
    );
  } catch {
    return null;
  }
}

async function RecentArticles() {
  try {
    const articles = await getRecentArticles(6);

    if (!articles.length) return null;

    return (
      <section className="py-16">
        <div className="container">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold">Latest Articles</h2>
            <Link
              href="/categoria"
              className="text-primary hover:text-primary-600 font-medium flex items-center gap-1"
            >
              View All
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </div>
      </section>
    );
  } catch {
    return null;
  }
}

async function CategoriesSection() {
  try {
    const categories = await getCategories();

    if (!categories.length) return null;

    return (
      <section className="py-16 bg-secondary-50">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Explore Categories</h2>
            <p className="text-secondary-600 max-w-2xl mx-auto">
              Dive into our curated topics and find the content that resonates with your lifestyle journey.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.slice(0, 6).map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </div>
      </section>
    );
  } catch {
    return null;
  }
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      
      <Suspense fallback={<PageLoading />}>
        <FeaturedArticles />
      </Suspense>
      
      <Suspense fallback={<PageLoading />}>
        <RecentArticles />
      </Suspense>
      
      <Suspense fallback={<PageLoading />}>
        <CategoriesSection />
      </Suspense>
    </>
  );
}
