"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

export function PreviewImage({ src, fallbackSrc, alt, ...props }: ImageProps & { fallbackSrc?: string }) {
  const [failed, setFailed] = useState(false);
  const canRetry = !failed && fallbackSrc && fallbackSrc !== src;

  return <Image
    {...props}
    alt={alt}
    src={failed && fallbackSrc ? fallbackSrc : src}
    onError={canRetry ? () => setFailed(true) : undefined}
  />;
}
