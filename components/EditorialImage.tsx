'use client';

import { useState } from 'react';
import Image, { type StaticImageData } from 'next/image';
import { ImageOff } from 'lucide-react';

interface EditorialImageProps {
  src: StaticImageData | string;
  alt: string;
  fallbackTitle?: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}

export default function EditorialImage({
  src,
  alt,
  fallbackTitle,
  className = '',
  priority = false,
  sizes = '(max-width: 768px) 100vw, 50vw',
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#EBE6DC] to-[#DFD8CA] p-6 text-center text-[#143326]"
        role="img"
        aria-label={alt}
      >
        <ImageOff className="mb-3 h-7 w-7 text-[#9A7542]" strokeWidth={1.5} />
        <span className="font-serif text-base font-medium">{fallbackTitle || alt}</span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      priority={priority}
      sizes={sizes}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`object-cover ${className}`}
    />
  );
}
