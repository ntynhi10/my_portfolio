"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

type PreviewProps = ImageProps & {
  fallbackSrc?: string;
  inlineSrc?: `data:image/${string}`;
};

export function PreviewImage({ src, fallbackSrc, inlineSrc, alt, ...props }: PreviewProps) {
  const [attempt, setAttempt] = useState(0);
  const sources = [src];
  if (fallbackSrc && fallbackSrc !== src) sources.push(fallbackSrc);
  if (inlineSrc) sources.push(inlineSrc);
  const current = sources[attempt] ?? src;

  return <Image
    {...props}
    key={attempt}
    alt={alt}
    src={current}
    placeholder={current === inlineSrc ? undefined : inlineSrc}
    onError={attempt + 1 < sources.length ? () => setAttempt(attempt + 1) : undefined}
  />;
}
