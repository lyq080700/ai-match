'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface PhotoCardProps {
  src: string;
  alt: string;
  title?: string;
  subtitle?: string;
  likes?: number;
  onClick?: () => void;
  className?: string;
  aspectRatio?: 'square' | 'portrait' | 'landscape';
}

export function PhotoCard({
  src,
  alt,
  title,
  subtitle,
  likes,
  onClick,
  className,
  aspectRatio = 'portrait',
}: PhotoCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  const aspectRatioClass = {
    square: 'aspect-square',
    portrait: 'aspect-[3/4]',
    landscape: 'aspect-video',
  };

  return (
    <motion.div
      className={cn(
        'relative overflow-hidden rounded-xl cursor-pointer group',
        aspectRatioClass[aspectRatio],
        className
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {!isLoaded && (
        <div className="absolute inset-0 bg-gray-200 animate-pulse" />
      )}
      <Image
        src={src}
        alt={alt}
        fill
        className={cn(
          'object-cover transition-opacity duration-500',
          isLoaded ? 'opacity-100' : 'opacity-0'
        )}
        onLoad={() => setIsLoaded(true)}
        sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
      />
      
      {/* Gradient overlay */}
      <div 
        className={cn(
          'absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent transition-opacity duration-300',
          isHovered ? 'opacity-100' : 'opacity-0'
        )}
      />
      
      {/* Info overlay */}
      <motion.div
        className="absolute inset-x-0 bottom-0 p-4 text-white"
        initial={{ opacity: 0, y: 10 }}
        animate={{ 
          opacity: isHovered ? 1 : 0, 
          y: isHovered ? 0 : 10 
        }}
        transition={{ duration: 0.2 }}
      >
        {title && (
          <h3 className="font-medium text-sm truncate">{title}</h3>
        )}
        {subtitle && (
          <p className="text-white/70 text-xs mt-1 truncate">{subtitle}</p>
        )}
        {likes !== undefined && (
          <div className="flex items-center gap-1 mt-2 text-white/80 text-xs">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
            </svg>
            <span>{likes}</span>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
