import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { Category } from '@/types';

interface CategoryCardProps {
  category: Category;
}

export function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link
      href={`/categoria/${category.slug}`}
      className="card group p-6 flex flex-col"
    >
      <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
        {category.name}
      </h3>
      
      {category.description && (
        <p className="text-secondary-600 text-sm mb-4 flex-1">
          {category.description}
        </p>
      )}
      
      <div className="flex items-center justify-between mt-auto pt-4 border-t border-secondary-100">
        <span className="text-sm text-secondary-500">
          {category.articlesCount || 0} articles
        </span>
        <ArrowRight className="w-5 h-5 text-primary group-hover:translate-x-1 transition-transform" />
      </div>
    </Link>
  );
}
