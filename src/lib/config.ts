export const siteConfig = {
  id: process.env.NEXT_PUBLIC_SITE_ID || '',
  name: process.env.NEXT_PUBLIC_SITE_NAME || 'E2E Lifestyle Hub',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://e2e-final-1769868779.com.br',
  description: process.env.NEXT_PUBLIC_SITE_DESCRIPTION || 'Your destination for lifestyle tips, wellness insights, and personal growth',
  keywords: process.env.NEXT_PUBLIC_SITE_KEYWORDS || 'lifestyle tips,wellness blog,personal growth',
  locale: process.env.NEXT_PUBLIC_LOCALE || 'en-US',
};

export const apiConfig = {
  baseUrl: process.env.NEXT_PUBLIC_API_URL || 'https://painel.bvx.my.srv.br',
  contentBaseUrl: process.env.NEXT_PUBLIC_CONTENT_API_BASE_URL || 'https://painel.bvx.my.srv.br',
};

export const analyticsConfig = {
  posthogKey: process.env.NEXT_PUBLIC_POSTHOG_KEY || '',
  posthogHost: process.env.NEXT_PUBLIC_POSTHOG_HOST || 'https://us.i.posthog.com',
};

export const adsConfig = {
  reviveUrl: process.env.NEXT_PUBLIC_REVIVE_URL || 'https://ads.bvx.my.srv.br',
  reviveId: process.env.NEXT_PUBLIC_REVIVE_ID || '1',
  zones: {
    header: process.env.NEXT_PUBLIC_REVIVE_ZONE_HEADER || '1273',
    sidebar: process.env.NEXT_PUBLIC_REVIVE_ZONE_SIDEBAR || '1274',
    inArticle1: process.env.NEXT_PUBLIC_REVIVE_ZONE_INARTICLE_1 || '1275',
    inArticle2: process.env.NEXT_PUBLIC_REVIVE_ZONE_INARTICLE_2 || '1276',
    stickyFooter: process.env.NEXT_PUBLIC_REVIVE_ZONE_STICKY_FOOTER || '1277',
  },
};

export const ctaConfig = {
  primary: 'Start Your Journey',
  secondary: 'Learn More',
  newsletter: 'Get Weekly Inspiration',
};

export const themeConfig = {
  colors: {
    primary: '#8b5cf6',
    secondary: '#64748b',
    accent: '#f59e0b',
  },
  fonts: {
    heading: 'Inter',
    body: 'Inter',
  },
};
