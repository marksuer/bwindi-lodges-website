'use client';

import { useState, useEffect, useRef } from 'react';

const PLACEHOLDER = '/images/placeholder.svg';

interface FallbackImageProps {
  src: string;
  alt: string;
  className?: string;
}

export default function FallbackImage({ src, alt, className }: FallbackImageProps) {
  const [imgSrc, setImgSrc] = useState(src || PLACEHOLDER);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) {
      setImgSrc(PLACEHOLDER);
    }
  }, []);

  return (
    <img
      ref={imgRef}
      src={imgSrc}
      alt={alt}
      className={className}
      onError={() => {
        if (imgSrc !== PLACEHOLDER) setImgSrc(PLACEHOLDER);
      }}
    />
  );
}
