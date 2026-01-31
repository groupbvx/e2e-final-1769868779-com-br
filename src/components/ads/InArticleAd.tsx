'use client';

import { ReviveAd } from './ReviveAd';
import { adsConfig } from '@/lib/config';

interface InArticleAdProps {
  position: 1 | 2;
}

export function InArticleAd({ position }: InArticleAdProps) {
  const zoneId = position === 1 
    ? adsConfig.zones.inArticle1 
    : adsConfig.zones.inArticle2;

  return (
    <div className="my-8 py-4 bg-secondary-50 rounded-lg">
      <ReviveAd zoneId={zoneId} className="mx-auto" />
    </div>
  );
}
