import React from 'react';
import { useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Home, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const NotFound: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen gradient-hero flex items-center justify-center px-4">
      <div className="text-center animate-fade-up">
        {/* 404 Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/80 border border-border/50 mb-8">
          <span className="text-sm font-medium text-muted-foreground">Error 404</span>
        </div>

        {/* Title */}
        <h1 className="font-display text-6xl sm:text-8xl font-bold text-foreground mb-4">
          4<span className="text-primary">0</span>4
        </h1>

        {/* Description */}
        <p className="text-xl text-muted-foreground mb-8 max-w-md mx-auto">
          Looks like this page got lost in the blockchain. Let's get you back on track.
        </p>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button variant="wallet" size="lg" asChild>
            <Link to="/">
              <Home className="w-4 h-4" />
              Go Home
            </Link>
          </Button>
          <Button variant="outline" size="lg" onClick={() => window.history.back()}>
            <ArrowLeft className="w-4 h-4" />
            Go Back
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;