'use client';

import posthog from 'posthog-js';
import { analyticsConfig } from './config';

export function initPostHog() {
  if (typeof window === 'undefined') return;
  
  if (analyticsConfig.posthogKey) {
    posthog.init(analyticsConfig.posthogKey, {
      api_host: analyticsConfig.posthogHost,
      capture_pageview: true,
      capture_pageleave: true,
      autocapture: true,
    });
  }
}

export function trackEvent(eventName: string, properties?: Record<string, unknown>) {
  if (typeof window === 'undefined') return;
  
  if (analyticsConfig.posthogKey) {
    posthog.capture(eventName, properties);
  }
}

export function identifyUser(userId: string, properties?: Record<string, unknown>) {
  if (typeof window === 'undefined') return;
  
  if (analyticsConfig.posthogKey) {
    posthog.identify(userId, properties);
  }
}

export { posthog };
