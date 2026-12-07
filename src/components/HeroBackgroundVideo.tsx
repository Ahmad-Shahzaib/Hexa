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
  // true only once a real video frame is playing; the video stays invisible (poster image shows) until then
  const [videoShown, setVideoShown] = useState<boolean>(false);
  const [isReducedMotion, setIsReducedMotion] = useState<boolean>(false);
  const [shouldLoadVideo, setShouldLoadVideo] = useState<boolean>(false);
  // Data-saver / 2G-3G connections keep the poster image only; everyone else gets the video.
  const [allowVideo, setAllowVideo] = useState<boolean>(false);
  const [isSlow, setIsSlow] = useState<boolean>(false);
  // The video could not load or the browser refused to play it (e.g. phone in power-saving mode)
  const [videoFailed, setVideoFailed] = useState<boolean>(false);

  useEffect(() => {
    const small = window.matchMedia('(max-width: 767px)').matches;
    const conn = (navigator as any).connection;
    const slow = Boolean(conn && (conn.saveData || /(^|-)(2g|3g)$/.test(conn.effectiveType || '')));
    setAllowVideo(!slow);
    setIsSlow(slow);

    // The poster paints first. The video starts downloading only after the page has finished
    // loading (a little later on phones), so it never competes with the first view.
    let timer: ReturnType<typeof setTimeout> | undefined;
    const start = () => {
      timer = setTimeout(() => setShouldLoadVideo(true), small ? 1500 : 300);
    };
    if (document.readyState === 'complete') {
      start();
    } else {
      window.addEventListener('load', start, { once: true });
    }
    return () => {
      if (timer) clearTimeout(timer);
      window.removeEventListener('load', start);
    };
  }, []);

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

  // Clean and resolve media URLs
  const cleanPoster = posterSrc && !posterSrc.includes('hex-facility-reference') ? posterSrc : undefined;
  const resolvedPoster = cleanPoster ? resolveMediaUrl(cleanPoster) : '/assets/hero.webp';
  const resolvedVideo = videoSrc ? resolveMediaUrl(videoSrc) : '';

  const isVideoMode = mode === 'video' && Boolean(resolvedVideo);
  const showVideoElement = isVideoMode && allowVideo;
  // A built-in stock picture has nothing to do with the uploaded video, and showing it first looks
  // like a leftover of the old one. It is only used when no video will play. A picture uploaded in
  // the CMS is the video's own cover, so it still shows while the video loads.
  const isStockPoster = !cleanPoster || cleanPoster.startsWith('/assets/');
  const showPoster = !isVideoMode || !isStockPoster || isSlow || isReducedMotion || videoFailed;

  // A new video from the CMS starts fresh
  useEffect(() => {
    setVideoShown(false);
    setVideoFailed(false);
  }, [resolvedVideo]);

  useEffect(() => {
    if (!shouldLoadVideo || !showVideoElement || isReducedMotion || !autoplay) return;
    videoRef.current?.play().catch((e: any) => {
      if (e?.name === 'NotAllowedError' || e?.name === 'NotSupportedError') setVideoFailed(true);
    });
  }, [shouldLoadVideo, showVideoElement, resolvedVideo, isReducedMotion, autoplay]);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden select-none pointer-events-none bg-surface-container-lowest">
      {/* 1. Cover picture (see showPoster); the video fades in on top once it is playing. */}
      {showPoster && resolvedPoster && (
        <Image
          src={resolvedPoster}
          alt="HEX Industrial Facility"
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className={`object-cover object-center scale-105 transition-opacity duration-1000 ease-in-out ${videoShown ? 'opacity-0' : 'opacity-100 dark:opacity-85'}`}
        />
      )}

      {/* 2. Background Video: Only active when mode is 'video' */}
      {showVideoElement && (
        <video
          ref={videoRef}
          src={shouldLoadVideo ? resolvedVideo : undefined}
          autoPlay={!isReducedMotion && autoplay}
          muted={muted}
          loop={loop}
          playsInline
          preload="none"
          onError={() => setVideoFailed(true)}
          onPlaying={() => {
            setIsPlaying(true);
            setVideoShown(true);
          }}
          className={`absolute inset-0 w-full h-full object-cover object-center scale-105 transition-opacity duration-1000 ease-in-out ${
            videoShown
              ? 'opacity-90 sm:opacity-95 dark:opacity-75'
              : 'opacity-0'
          }`}
        >
          <track kind="captions" src="data:text/vtt,WEBVTT" label={isArabic ? 'العربية' : 'English'} default />
        </video>
      )}

      {/* 3. Soft Contrast Scrim (Smooth gradient behind text) */}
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
