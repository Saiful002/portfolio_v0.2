'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { MousePointerClick } from 'lucide-react';

interface FullPagePreviewProps {
  src: string;
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
  isFullPage?: boolean;
}

export default function FullPagePreview({
  src,
  alt,
  caption,
  width = 1920,
  height = 1080,
  isFullPage = false,
}: FullPagePreviewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [maxScroll, setMaxScroll] = useState(0);

  const measureScroll = () => {
    if (!containerRef.current || !contentRef.current) return;
    const containerHeight = containerRef.current.clientHeight;
    const contentHeight = contentRef.current.scrollHeight;
    setMaxScroll(Math.max(0, contentHeight - containerHeight));
  };

  useEffect(() => {
    if (!isFullPage) return;
    measureScroll();
    window.addEventListener('resize', measureScroll);
    return () => window.removeEventListener('resize', measureScroll);
  }, [isFullPage, src]);

  if (!isFullPage) {
    return (
      <figure className="relative rounded-2xl overflow-hidden bg-zinc-950 border border-white/10">
        <div className="relative w-full aspect-[16/9]">
          <Image
            src={src}
            alt={alt}
            fill
            sizes="(max-width: 1040px) 100vw, 960px"
            className="object-cover object-top"
          />
        </div>
        {caption && (
          <figcaption className="px-4 py-3 text-xs text-[#8c9aa7] border-t border-white/5 bg-zinc-950/80">
            {caption}
          </figcaption>
        )}
      </figure>
    );
  }

  // Smooth, snappy scroll duration proportional to image height (between 1.4s and 6s)
  const scrollDownDuration = Math.min(6, Math.max(1.4, maxScroll / 680));
  const transitionDuration = isHovered ? `${scrollDownDuration.toFixed(2)}s` : '0.8s';
  const transitionTiming = isHovered ? 'linear' : 'cubic-bezier(0.22, 1, 0.36, 1)';

  return (
    <figure className="relative rounded-2xl overflow-hidden bg-zinc-950 border border-white/10 group/preview">
      {/* Scrollable Viewport Container */}
      <div
        ref={containerRef}
        onMouseEnter={() => {
          measureScroll();
          setIsHovered(true);
        }}
        onMouseLeave={() => setIsHovered(false)}
        onClick={() => {
          measureScroll();
          setIsHovered((prev) => !prev);
        }}
        className="relative w-full h-[380px] sm:h-[520px] overflow-hidden cursor-ns-resize bg-zinc-950"
      >
        <div
          ref={contentRef}
          style={{
            transform: isHovered ? `translateY(-${maxScroll}px)` : 'translateY(0px)',
            transitionProperty: 'transform',
            transitionDuration,
            transitionTimingFunction: transitionTiming,
            willChange: 'transform',
          }}
          className="w-full"
        >
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            sizes="(max-width: 1040px) 100vw, 960px"
            onLoad={measureScroll}
            className="w-full h-auto block select-none"
          />
        </div>

        {/* Bottom Gradient Hint & Hover Pill */}
        <div
          className={`pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#08090b]/90 via-[#08090b]/40 to-transparent transition-opacity duration-300 ${
            isHovered ? 'opacity-0' : 'opacity-100'
          }`}
        />
        <div
          className={`pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-accent/40 text-[11px] font-mono font-semibold text-accent shadow-lg transition-opacity duration-300 ${
            isHovered ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <MousePointerClick className="w-3.5 h-3.5" />
          <span>Hover to scroll full page</span>
        </div>
      </div>

      {caption && (
        <figcaption className="px-4 py-3 text-xs text-[#8c9aa7] border-t border-white/5 bg-zinc-950/80 flex items-center justify-between gap-2 flex-wrap">
          <span>{caption}</span>
          <span className="text-[11px] font-mono text-zinc-500">
            {isHovered ? 'Scrolling full page...' : 'Hover preview to explore full page'}
          </span>
        </figcaption>
      )}
    </figure>
  );
}
