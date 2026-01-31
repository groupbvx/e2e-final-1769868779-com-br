'use client';

import { useState, useEffect, useCallback } from 'react';
import { Search, Loader2 } from 'lucide-react';
import { searchArticles } from '@/lib/api';
import { ArticleCard } from '@/components/ui/ArticleCard';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { trackEvent } from '@/lib/posthog';
import type { Article } from '@/types';

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Article[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const performSearch = useCallback(async (searchQuery: string) => {
    if (!searchQuery.trim()) {
      setResults([]);
      setHasSearched(false);
      return;
    }

    setIsLoading(true);
    setHasSearched(true);

    try {
      const articles = await searchArticles(searchQuery);
      setResults(articles);
      trackEvent('search', { query: searchQuery, results_count: articles.length });
    } catch (error) {
      console.error('Search error:', error);
      setResults([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const debounceTimer = setTimeout(() => {
      performSearch(query);
    }, 500);

    return () => clearTimeout(debounceTimer);
  }, [query, performSearch]);

  return (
    <div className="container py-8">
      <Breadcrumb items={[{ label: 'Search' }]} />

      <header className="mb-12">
        <h1 className="text-4xl font-bold mb-4">Search</h1>
        <p className="text-xl text-secondary-600 mb-8">
          Find articles, tips, and insights across our entire content library.
        </p>

        <div className="relative max-w-2xl">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles..."
            className="input pl-12 pr-4 py-4 text-lg"
            autoFocus
          />
          {isLoading && (
            <Loader2 className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-primary animate-spin" />
          )}
        </div>
      </header>

      {hasSearched && (
        <div>
          <p className="text-secondary-600 mb-6">
            {isLoading ? (
              'Searching...'
            ) : (
              <>
                Found <strong>{results.length}</strong> {results.length === 1 ? 'result' : 'results'} for "{query}"
              </>
            )}
          </p>

          {results.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {results.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          ) : !isLoading ? (
            <div className="text-center py-16 bg-secondary-50 rounded-xl">
              <Search className="w-12 h-12 text-secondary-400 mx-auto mb-4" />
              <p className="text-secondary-500 mb-2">No results found</p>
              <p className="text-secondary-400 text-sm">
                Try different keywords or browse our categories.
              </p>
            </div>
          ) : null}
        </div>
      )}

      {!hasSearched && (
        <div className="text-center py-16 bg-secondary-50 rounded-xl">
          <Search className="w-12 h-12 text-secondary-400 mx-auto mb-4" />
          <p className="text-secondary-500">
            Start typing to search our articles
          </p>
        </div>
      )}
    </div>
  );
}
