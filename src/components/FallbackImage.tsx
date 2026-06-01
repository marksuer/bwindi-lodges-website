'use client';

import { useState } from 'react';

const PLACEHOLDER = '/images/placeholder.svg';

interface FallbackImageProps {
  src: string;
  alt: string;
  className?: string;
}

export default function FallbackImage({ src, alt, className }: FallbackImageProps) {
  const [imgSrc, setImgSrc] = useState(src || PLACEHOLDER);

  return (
    <img
      src={imgSrc}
      alt={alt}
      className={className}
      onError={() => {
        if (imgSrc !== PLACEHOLDER) setImgSrc(PLACEHOLDER);
      }}
    />
  );
}
