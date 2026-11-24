'use client';

import React, { useState } from 'react';
import Image, { ImageProps } from 'next/image';
import { Skeleton } from '@/components/ui/skeleton';
import { resolveMediaUrl } from '@/lib/api';
import { isDirectImage } from '@/lib/imageHosts';

export interface LazyImageProps extends Omit<ImageProps, 'onLoad'> {
  wrapperClassName?: string;
  showSkeleton?: boolean;
  fallbackSrc?: string;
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
  fallbackSrc = '/assets/hero.webp',
  priority = false,
  sizes,
  ...rest
}: LazyImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  const rawSrc = typeof src === 'string' ? src : '';
  const resolvedSrc = rawSrc ? resolveMediaUrl(rawSrc) : src;
  const finalSrc = hasError ? fallbackSrc : (resolvedSrc || fallbackSrc);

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
        src={finalSrc}
        alt={alt}
        fill={fill}
        width={width}
        height={height}
        priority={priority}
        unoptimized={isDirectImage(finalSrc)}
        loading={priority ? undefined : 'lazy'}
        sizes={sizes || (fill ? '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw' : undefined)}
        onLoad={() => setIsLoaded(true)}
        onError={() => {
          setHasError(true);
          setIsLoaded(true);
        }}
        className={`${className} transition-opacity duration-500 ease-in-out ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
        {...rest}
      />
    </div>
  );
}
