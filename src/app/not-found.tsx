import Link from 'next/link';
import { Home, Search } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="container py-16">
      <div className="max-w-2xl mx-auto text-center">
        <div className="text-8xl font-bold gradient-text mb-6">404</div>
        
        <h1 className="text-3xl font-bold mb-4">Page Not Found</h1>
        
        <p className="text-xl text-secondary-600 mb-8">
          Oops! The page you're looking for doesn't exist or has been moved.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/" className="btn-primary">
            <Home className="w-5 h-5 mr-2" />
            Back to Home
          </Link>
          
          <Link href="/buscar" className="btn-secondary">
            <Search className="w-5 h-5 mr-2" />
            Search Articles
          </Link>
        </div>
      </div>
    </div>
  );
}
