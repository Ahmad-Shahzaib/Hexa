'use client';

import React, { useState } from 'react';
import Image, { ImageProps } from 'next/image';
import { Skeleton } from '@/components/ui/skeleton';

export interface LazyImageProps extends Omit<ImageProps, 'onLoad'> {
  wrapperClassName?: string;
  showSkeleton?: boolean;
}

/**
 * LazyImage Component
 * High-performance progressive image loader with Shadcn skeleton and zero layout shift.
 */
export default function LazyImage({
  src,
  alt,
  fill,
  width,
  height,
  className = '',
  wrapperClassName = '',
  showSkeleton = true,
  priority = false,
  sizes,
  ...rest
}: LazyImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div
      className={`relative overflow-hidden ${
        fill ? 'w-full h-full' : ''
      } ${wrapperClassName}`}
    >
      {/* Background Shadcn Skeleton while loading */}
      {showSkeleton && !isLoaded && (
        <div className="absolute inset-0 z-0 pointer-events-none">
          <Skeleton className="w-full h-full rounded-none" />
        </div>
      )}

      <Image
        src={src}
        alt={alt}
        fill={fill}
        width={width}
        height={height}
        priority={priority}
        loading={priority ? undefined : 'lazy'}
        sizes={sizes || (fill ? '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw' : undefined)}
        onLoad={() => setIsLoaded(true)}
        className={`${className} transition-opacity duration-500 ease-in-out ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
        {...rest}
      />
    </div>
  );
}
