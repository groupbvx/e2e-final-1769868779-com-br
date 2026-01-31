import Link from 'next/link';
import Image from 'next/image';
import { Clock, User } from 'lucide-react';
import { formatDate, truncate, getReadingTime } from '@/lib/utils';
import type { Article } from '@/types';

interface ArticleCardProps {
  article: Article;
  featured?: boolean;
}

export function ArticleCard({ article, featured = false }: ArticleCardProps) {
  const readingTime = article.readingTime || getReadingTime(article.content || article.excerpt);

  if (featured) {
    return (
      <article className="card group">
        <Link href={`/artigo/${article.slug}`} className="block">
          <div className="relative aspect-[16/9] overflow-hidden">
            {article.featuredImage ? (
              <Image
                src={article.featuredImage}
                alt={article.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 800px"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-primary-400 to-primary-600" />
            )}
            {article.category && (
              <span className="absolute top-4 left-4 px-3 py-1 bg-primary text-white text-sm font-medium rounded-full">
                {article.category.name}
              </span>
            )}
          </div>
          
          <div className="p-6">
            <h2 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors line-clamp-2">
              {article.title}
            </h2>
            
            <p className="text-secondary-600 mb-4 line-clamp-3">
              {truncate(article.excerpt, 160)}
            </p>
            
            <div className="flex items-center gap-4 text-sm text-secondary-500">
              {article.author && (
                <div className="flex items-center gap-1">
                  <User className="w-4 h-4" />
                  <span>{article.author.name}</span>
                </div>
              )}
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span>{readingTime} min read</span>
              </div>
              <span>{formatDate(article.publishedAt)}</span>
            </div>
          </div>
        </Link>
      </article>
    );
  }

  return (
    <article className="card group">
      <Link href={`/artigo/${article.slug}`} className="block">
        <div className="relative aspect-[16/10] overflow-hidden">
          {article.featuredImage ? (
            <Image
              src={article.featuredImage}
              alt={article.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 400px"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-primary-400 to-primary-600" />
          )}
          {article.category && (
            <span className="absolute top-3 left-3 px-2 py-1 bg-primary text-white text-xs font-medium rounded-full">
              {article.category.name}
            </span>
          )}
        </div>
        
        <div className="p-4">
          <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors line-clamp-2">
            {article.title}
          </h3>
          
          <p className="text-secondary-600 text-sm mb-3 line-clamp-2">
            {truncate(article.excerpt, 100)}
          </p>
          
          <div className="flex items-center justify-between text-xs text-secondary-500">
            <span>{formatDate(article.publishedAt)}</span>
            <span>{readingTime} min read</span>
          </div>
        </div>
      </Link>
    </article>
  );
}
