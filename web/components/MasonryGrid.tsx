'use client';

import { ReactNode, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface MasonryGridProps {
  children: ReactNode;
  columns?: number;
  gap?: number;
}

export function MasonryGrid({ children, columns = 3, gap = 4 }: MasonryGridProps) {
  const childrenArray = useMemo(() => {
    return Array.isArray(children) ? children : [children];
  }, [children]);

  const distributedChildren = useMemo(() => {
    const cols: ReactNode[][] = Array.from({ length: columns }, () => []);
    childrenArray.forEach((child, index) => {
      cols[index % columns].push(child);
    });
    return cols;
  }, [childrenArray, columns]);

  return (
    <div 
      className="flex gap-4"
      style={{ gap: `${gap * 4}px` }}
    >
      {distributedChildren.map((col, colIndex) => (
        <div key={colIndex} className="flex-1 flex flex-col gap-4" style={{ gap: `${gap * 4}px` }}>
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
