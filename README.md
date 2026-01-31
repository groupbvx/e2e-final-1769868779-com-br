# E2E Lifestyle Hub

A modern lifestyle blog built with Next.js 14 App Router.

## Features

- 🚀 Next.js 14 with App Router
- 💅 Tailwind CSS for styling
- 📊 PostHog analytics integration
- 📢 Revive ad server integration
- 🔍 SEO optimized with structured data
- 📱 Fully responsive design
- ♿ Accessibility focused

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Production Build

```bash
npm run build
npm start
```

## Environment Variables

Create a `.env.local` file with the following variables:

```env
NEXT_PUBLIC_SITE_ID=your-site-id
NEXT_PUBLIC_SITE_NAME=Your Site Name
NEXT_PUBLIC_SITE_URL=https://your-domain.com
NEXT_PUBLIC_API_URL=https://api.your-domain.com
NEXT_PUBLIC_POSTHOG_KEY=your-posthog-key
NEXT_PUBLIC_POSTHOG_HOST=https://us.i.posthog.com
NEXT_PUBLIC_REVIVE_URL=https://ads.your-domain.com
NEXT_PUBLIC_REVIVE_ID=1
NEXT_PUBLIC_REVIVE_ZONE_HEADER=1
NEXT_PUBLIC_REVIVE_ZONE_SIDEBAR=2
NEXT_PUBLIC_REVIVE_ZONE_INARTICLE_1=3
NEXT_PUBLIC_REVIVE_ZONE_INARTICLE_2=4
NEXT_PUBLIC_REVIVE_ZONE_STICKY_FOOTER=5
```

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── artigo/[slug]/     # Article detail page
│   ├── categoria/         # Categories pages
│   ├── buscar/            # Search page
│   ├── sobre/             # About page
│   ├── contato/           # Contact page
│   └── ...
├── components/            # React components
│   ├── ads/              # Ad components
│   ├── layout/           # Layout components
│   ├── providers/        # Context providers
│   └── ui/               # UI components
├── lib/                   # Utility functions
│   ├── api.ts            # API client
│   ├── config.ts         # Site configuration
│   └── utils.ts          # Helper functions
└── types/                 # TypeScript types
```

## License

All rights reserved.
