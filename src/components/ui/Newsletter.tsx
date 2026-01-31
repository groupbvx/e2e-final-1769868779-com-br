'use client';

import { useState } from 'react';
import { Mail, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { subscribeNewsletter } from '@/lib/api';
import { ctaConfig } from '@/lib/config';
import { trackEvent } from '@/lib/posthog';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email) return;

    setStatus('loading');
    
    try {
      await subscribeNewsletter(email);
      setStatus('success');
      setMessage('Thanks for subscribing! Check your inbox for confirmation.');
      setEmail('');
      trackEvent('newsletter_subscribe', { email_domain: email.split('@')[1] });
    } catch (error) {
      setStatus('error');
      setMessage('Something went wrong. Please try again.');
    }
  };

  return (
    <div className="max-w-2xl mx-auto text-center">
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
        <Mail className="w-8 h-8 text-primary" />
      </div>
      
      <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
        {ctaConfig.newsletter}
      </h2>
      
      <p className="text-secondary-400 mb-8">
        Join our community and get the latest lifestyle tips, wellness insights, and personal growth strategies delivered to your inbox.
      </p>

      {status === 'success' ? (
        <div className="flex items-center justify-center gap-2 text-green-400">
          <CheckCircle className="w-5 h-5" />
          <span>{message}</span>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full px-4 py-3 rounded-lg bg-secondary-800 border border-secondary-700 text-white placeholder-secondary-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              required
            />
          </div>
          
          <button
            type="submit"
            disabled={status === 'loading'}
            className="btn-primary whitespace-nowrap disabled:opacity-50"
          >
            {status === 'loading' ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              'Subscribe'
            )}
          </button>
        </form>
      )}

      {status === 'error' && (
        <div className="flex items-center justify-center gap-2 text-red-400 mt-4">
          <AlertCircle className="w-5 h-5" />
          <span>{message}</span>
        </div>
      )}
    </div>
  );
}
