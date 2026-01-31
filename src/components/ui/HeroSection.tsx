import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { siteConfig, ctaConfig } from '@/lib/config';

export function HeroSection() {
  return (
    <section className="gradient-hero py-20 md:py-32">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center text-white">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Welcome to{' '}
            <span className="text-accent">{siteConfig.name}</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-white/80 mb-8 max-w-2xl mx-auto">
            Your destination for lifestyle tips, wellness insights, and personal growth strategies to help you live your best life.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/categoria"
              className="btn bg-white text-primary hover:bg-secondary-100 group"
            >
              {ctaConfig.primary}
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
            
            <Link
              href="/sobre"
              className="btn border-2 border-white/30 text-white hover:bg-white/10"
            >
              {ctaConfig.secondary}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
