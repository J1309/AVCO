"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

interface CommercialPosterProps {
  youtubeId: string;
  posterUrl: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}

/**
 * Renders a commercial's HD YouTube poster frame directly from i.ytimg.com
 * and falls back cleanly from maxresdefault.jpg (1280x720) to hqdefault.jpg
 * if a video does not publish a 720p maxres thumbnail.
 */
export function CommercialPoster({
  youtubeId,
  posterUrl,
  alt,
  sizes,
  priority,
  className,
}: CommercialPosterProps) {
  const [src, setSrc] = useState(posterUrl);

  useEffect(() => {
    setSrc(posterUrl);
  }, [posterUrl]);

  const fallback = `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`;

  return (
    <Image
      src={src}
      alt={alt}
      fill
      unoptimized
      priority={priority}
      sizes={sizes}
      className={className}
      onError={() => {
        if (src !== fallback) {
          setSrc(fallback);
        }
      }}
    />
  );
}
