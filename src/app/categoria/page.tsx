import { Metadata } from 'next';
import { getCategories } from '@/lib/api';
import { CategoryCard } from '@/components/ui/CategoryCard';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { siteConfig } from '@/lib/config';
import type { Category } from '@/types';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata: Metadata = {
  title: 'Categories',
  description: `Explore all categories on ${siteConfig.name}. Find lifestyle tips, wellness content, and personal growth articles organized by topic.`,
};

export default async function CategoriesPage() {
  let categories: Category[] = [];
  
  try {
    categories = await getCategories();
  } catch {
    // Continue with empty categories
  }

  return (
    <div className="container py-8">
      <Breadcrumb items={[{ label: 'Categories' }]} />

      <header className="mb-12">
        <h1 className="text-4xl font-bold mb-4">Categories</h1>
        <p className="text-xl text-secondary-600 max-w-2xl">
          Browse our content by category. Find exactly what you're looking for in our curated collections.
        </p>
      </header>

      {categories.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-secondary-500">No categories available yet. Check back soon!</p>
        </div>
      )}
    </div>
  );
}
