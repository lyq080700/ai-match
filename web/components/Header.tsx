'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ThemeToggle } from '@/components/ThemeToggle';
import { cn } from '@/lib/utils';

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled 
          ? 'bg-white/80 dark:bg-slate-900/80 backdrop-blur-md shadow-sm' 
          : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <span className={cn(
              "text-xl font-light transition-colors",
              scrolled ? 'text-slate-800' : isHome ? 'text-white' : 'text-slate-800'
            )}>
              AI Match
            </span>
          </Link>
          
          <nav className="flex items-center gap-6">
            <Link 
              href="/profile" 
              className={cn(
                "text-sm font-medium transition-colors hover:text-slate-600",
                scrolled ? 'text-slate-600 dark:text-slate-300' : isHome ? 'text-white/90' : 'text-slate-600'
              )}
            >
              个人资料
            </Link>
            <Link 
              href="/match" 
              className={cn(
                "text-sm font-medium transition-colors hover:text-slate-600",
                scrolled ? 'text-slate-600 dark:text-slate-300' : isHome ? 'text-white/90' : 'text-slate-600'
              )}
            >
              匹配
            </Link>
            <ThemeToggle />
          </nav>
        </div>
      </div>
    </header>
  );
}
