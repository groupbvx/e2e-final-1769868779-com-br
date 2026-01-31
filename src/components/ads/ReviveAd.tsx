'use client';

import { useEffect, useRef } from 'react';
import { adsConfig } from '@/lib/config';
import { cn } from '@/lib/utils';

interface ReviveAdProps {
  zoneId: string;
  className?: string;
}

export function ReviveAd({ zoneId, className }: ReviveAdProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isLoaded = useRef(false);

  useEffect(() => {
    if (!adsConfig.reviveUrl || !zoneId || isLoaded.current) return;

    const loadAd = () => {
      if (!containerRef.current) return;
      
      isLoaded.current = true;

      // Create Revive ad script
      const script = document.createElement('script');
      script.type = 'text/javascript';
      script.innerHTML = `
        var m3_u = (location.protocol=='https:'?'https:':'http:') + '//${adsConfig.reviveUrl.replace(/^https?:\/\//, '')}/www/delivery/ajs.php';
        var m3_r = Math.floor(Math.random()*99999999999);
        if (!document.MAX_used) document.MAX_used = ',';
        document.write("<scr"+"ipt type='text/javascript' src='"+m3_u);
        document.write("?zoneid=${zoneId}");
        document.write('&amp;cb=' + m3_r);
        if (document.MAX_used != ',') document.write("&amp;exclude=" + document.MAX_used);
        document.write(document.charset ? '&amp;charset='+document.charset : (document.characterSet ? '&amp;charset='+document.characterSet : ''));
        document.write("&amp;loc=" + escape(window.location));
        if (document.referrer) document.write("&amp;referer=" + escape(document.referrer));
        if (document.context) document.write("&context=" + escape(document.context));
        if (document.mmm_fo) document.write("&amp;mmm_fo=1");
        document.write("'><\\/scr"+"ipt>");
      `;

      containerRef.current.appendChild(script);
    };

    // Delay ad loading slightly for better page performance
    const timer = setTimeout(loadAd, 100);

    return () => clearTimeout(timer);
  }, [zoneId]);

  if (!adsConfig.reviveUrl || !zoneId) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      className={cn('ad-container min-h-[90px] flex items-center justify-center', className)}
      data-zone-id={zoneId}
    />
  );
}
