'use client';

import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { ReviveAd } from './ReviveAd';
import { adsConfig } from '@/lib/config';

export function StickyFooterAd() {
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    // Show ad after user scrolls a bit
    const handleScroll = () => {
      if (window.scrollY > 300 && !isDismissed) {
        setIsVisible(true);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isDismissed]);

  const handleDismiss = () => {
    setIsVisible(false);
    setIsDismissed(true);
  };

  if (!isVisible || !adsConfig.reviveUrl) {
    return null;
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-secondary-200 shadow-lg">
      <div className="container relative py-2">
        <button
          onClick={handleDismiss}
          className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-secondary-400 hover:text-secondary-600 transition-colors"
          aria-label="Close ad"
        >
          <X className="w-5 h-5" />
        </button>
        <ReviveAd zoneId={adsConfig.zones.stickyFooter} className="mx-auto" />
      </div>
    </div>
  );
}
