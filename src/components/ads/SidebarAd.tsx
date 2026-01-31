'use client';

import { ReviveAd } from './ReviveAd';
import { adsConfig } from '@/lib/config';

export function SidebarAd() {
  return (
    <div className="sticky top-24">
      <div className="p-4 bg-secondary-50 rounded-lg">
        <ReviveAd zoneId={adsConfig.zones.sidebar} />
      </div>
    </div>
  );
}
