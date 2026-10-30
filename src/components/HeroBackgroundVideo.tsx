'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { resolveMediaUrl } from '@/lib/api';

interface HeroBackgroundVideoProps {
  videoSrc?: string;
  posterSrc?: string;
  isArabic?: boolean;
  initialMode?: 'video' | 'static';
  bgMode?: 'video' | 'static';
  autoplay?: boolean;
  loop?: boolean;
  muted?: boolean;
}

export default function HeroBackgroundVideo({
  videoSrc,
  posterSrc,
  isArabic = true,
  initialMode = 'video',
  bgMode = 'video',
  autoplay = true,
  loop = true,
  muted = true,
}: HeroBackgroundVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [mode, setMode] = useState<'video' | 'static'>(bgMode || initialMode);
  const [isPlaying, setIsPlaying] = useState<boolean>(autoplay);
  const [isReducedMotion, setIsReducedMotion] = useState<boolean>(false);

  // Synchronize mode when CMS configuration changes
  useEffect(() => {
    if (bgMode) {
      setMode(bgMode);
      if (bgMode === 'static') {
        setIsPlaying(false);
        if (videoRef.current) videoRef.current.pause();
      } else if (!isReducedMotion) {
        setIsPlaying(true);
        if (videoRef.current) {
          videoRef.current.play().catch(() => {});
        }
      }
    }
  }, [bgMode, isReducedMotion]);

  // Handle system prefers-reduced-motion accessibility
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setIsReducedMotion(mediaQuery.matches);
    if (mediaQuery.matches) {
      setIsPlaying(false);
      if (videoRef.current) videoRef.current.pause();
    }

    const handleChange = (e: MediaQueryListEvent) => {
      setIsReducedMotion(e.matches);
      if (e.matches) {
        setIsPlaying(false);
        if (videoRef.current) videoRef.current.pause();
      } else if (mode === 'video') {
        setIsPlaying(true);
        if (videoRef.current) {
          videoRef.current.play().catch(() => {});
        }
      }
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [mode]);

  // Resolve media URLs with full CMS uploads and local asset support
  const resolvedVideo = resolveMediaUrl(videoSrc) || '/assets/videos/hex-facility-modern.mp4';
  const resolvedPoster = resolveMediaUrl(posterSrc) || '/assets/hex-facility-reference.png';

  return (
    <div className="absolute inset-0 z-0 overflow-hidden select-none pointer-events-none">
      {/* 1. Static Image Presentation: Full 100% opacity, crisp, and high-res */}
      <Image
        src={resolvedPoster}
        alt="HEX Industrial Facility and Ventilation Systems"
        fill
        priority
        sizes="100vw"
        className={`object-cover object-center scale-105 transition-opacity duration-700 ${
          mode === 'static' || !isPlaying || isReducedMotion
            ? 'opacity-100 dark:opacity-85'
            : 'opacity-30 dark:opacity-20'
        }`}
      />

      {/* 2. Modern Daylight Factory Video: Only active when mode is 'video' */}
      {mode === 'video' && (
        <video
          ref={videoRef}
          src={resolvedVideo}
          poster={resolvedPoster}
          autoPlay={!isReducedMotion && autoplay}
          muted={muted}
          loop={loop}
          playsInline
          className={`absolute inset-0 w-full h-full object-cover object-center scale-105 transition-opacity duration-700 ${
            isPlaying && !isReducedMotion
              ? 'opacity-90 sm:opacity-95 dark:opacity-70'
              : 'opacity-0'
          }`}
        />
      )}

      {/* 3. Soft Contrast Scrim (Smooth gradient behind text, fully open on facility side) */}
      <div
        className={`absolute inset-0 ${
          isArabic
            ? 'bg-gradient-to-l from-white/85 via-white/45 to-transparent dark:from-[#090d16]/90 dark:via-[#090d16]/60 dark:to-[#090d16]/20'
            : 'bg-gradient-to-r from-white/85 via-white/45 to-transparent dark:from-[#090d16]/90 dark:via-[#090d16]/60 dark:to-[#090d16]/20'
        }`}
      />

      {/* Soft Bottom Edge Blend */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-surface-container-lowest via-surface-container-lowest/30 to-transparent" />

      {/* Subtle Warm Brand Glows */}
      <div className="absolute -top-32 right-1/4 w-[360px] h-[360px] sm:w-[500px] sm:h-[500px] bg-primary/8 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/2 left-10 w-[260px] h-[260px] sm:w-[400px] sm:h-[400px] bg-secondary/10 rounded-full blur-[120px] pointer-events-none" />
    </div>
  );
}
