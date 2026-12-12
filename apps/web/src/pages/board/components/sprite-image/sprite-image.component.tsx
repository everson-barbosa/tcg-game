import type { ImgHTMLAttributes } from 'react';

interface SpriteImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  spriteId: string;
  collection?: string;
  variant?: 'sprite' | 'artwork';
}

export function SpriteImage({
  spriteId,
  collection = 'western-continent',
  variant = 'sprite',
  alt,
  className,
  ...rest
}: SpriteImageProps) {
  return (
    <img
      src={`cards/${collection}/${spriteId}/${variant}.webp`}
      alt={alt}
      draggable={false}
      className={className}
      {...rest}
    />
  );
}
