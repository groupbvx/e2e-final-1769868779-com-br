import { apiConfig, siteConfig } from './config';
import type { Article, Category, Page, PaginatedResponse } from '@/types';

const API_BASE = apiConfig.contentBaseUrl;
const SITE_ID = siteConfig.id;

async function fetchApi<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const url = `${API_BASE}/api/sites/${SITE_ID}${endpoint}`;
  
  const res = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
    next: { revalidate: 300 },
  });

  if (!res.ok) {
    throw new Error(`API Error: ${res.status} ${res.statusText}`);
  }

  return res.json();
}

export async function getArticles(
  page = 1,
  perPage = 12,
  categorySlug?: string
): Promise<PaginatedResponse<Article>> {
  const params = new URLSearchParams({
    page: String(page),
    perPage: String(perPage),
  });
  
  if (categorySlug) {
    params.append('category', categorySlug);
  }

  return fetchApi<PaginatedResponse<Article>>(`/articles?${params}`);
}

export async function getArticleBySlug(slug: string): Promise<Article> {
  return fetchApi<Article>(`/articles/${slug}`);
}

export async function getFeaturedArticles(limit = 5): Promise<Article[]> {
  const response = await fetchApi<PaginatedResponse<Article>>(
    `/articles?featured=true&perPage=${limit}`
  );
  return response.data;
}

export async function getRecentArticles(limit = 6): Promise<Article[]> {
  const response = await fetchApi<PaginatedResponse<Article>>(
    `/articles?perPage=${limit}&orderBy=publishedAt&order=desc`
  );
  return response.data;
}

export async function getRelatedArticles(
  articleId: string,
  categorySlug?: string,
  limit = 3
): Promise<Article[]> {
  const params = new URLSearchParams({
    perPage: String(limit),
    exclude: articleId,
  });
  
  if (categorySlug) {
    params.append('category', categorySlug);
  }

  const response = await fetchApi<PaginatedResponse<Article>>(`/articles?${params}`);
  return response.data;
}

export async function getCategories(): Promise<Category[]> {
  const response = await fetchApi<{ data: Category[] }>('/categories');
  return response.data;
}

export async function getCategoryBySlug(slug: string): Promise<Category> {
  return fetchApi<Category>(`/categories/${slug}`);
}

export async function getPageBySlug(slug: string): Promise<Page> {
  return fetchApi<Page>(`/pages/${slug}`);
}

export async function searchArticles(query: string): Promise<Article[]> {
  const response = await fetchApi<PaginatedResponse<Article>>(
    `/articles/search?q=${encodeURIComponent(query)}`
  );
  return response.data;
}

export async function subscribeNewsletter(email: string): Promise<{ success: boolean }> {
  return fetchApi('/newsletter/subscribe', {
    method: 'POST',
    body: JSON.stringify({ email }),
  });
}
