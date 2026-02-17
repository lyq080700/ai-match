'use client';

import { useState, ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { useResponsiveColumns } from '@/hooks/useResponsive';

interface UserGridProps {
  children: ReactNode;
  layout?: 'grid' | 'masonry' | 'list';
}

export function UserGrid({ children, layout = 'masonry' }: UserGridProps) {
  const columns = useResponsiveColumns();
  const [isListView, setIsListView] = useState(false);

  const childrenArray = Array.isArray(children) ? children : [children];

  if (layout === 'list') {
    return (
      <div className="flex flex-col gap-4">
        <AnimatePresence>
          {childrenArray.map((child, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              {child}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    );
  }

  if (layout === 'grid') {
    return (
      <div 
        className="grid gap-4"
        style={{ 
          gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` 
        }}
      >
        <AnimatePresence>
          {childrenArray.map((child, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.03 }}
            >
              {child}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    );
  }

  // Masonry layout
  const distributedChildren: ReactNode[][] = Array.from(
    { length: columns },
    () => []
  );
  childrenArray.forEach((child, index) => {
    distributedChildren[index % columns].push(child);
  });

  return (
    <div className="flex gap-4">
      {distributedChildren.map((col, colIndex) => (
        <div key={colIndex} className="flex-1 flex flex-col gap-4">
          <AnimatePresence>
            {col.map((child, childIndex) => (
              <motion.div
                key={`${colIndex}-${childIndex}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: childIndex * 0.05 }}
              >
                {child}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}
