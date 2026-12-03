import { useState } from 'react';
import { Dumbbell } from 'lucide-react';

interface ImageWithFallbackProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackNote?: string;
  eager?: boolean;
}

export function ImageWithFallback({
  src,
  alt,
  className = '',
  fallbackTitle = 'Fitless 2 Fitness',
  fallbackNote,
  eager = false,
}: ImageWithFallbackProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#16171A] via-[#121316] to-[#0B0B0D] p-6 text-center ${className}`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              'radial-gradient(circle at 25% 25%, rgba(200,164,92,0.18), transparent 55%)',
          }}
        />
        <div className="relative z-10 flex flex-col items-center gap-3 max-w-xs">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#C8A45C]/30 bg-[#C8A45C]/10 text-[#C8A45C]">
            <Dumbbell className="h-5 w-5" aria-hidden="true" />
          </div>
          <p className="font-[var(--font-display)] text-sm font-semibold text-[#F5F1EA]">
            {fallbackTitle}
          </p>
          {fallbackNote && (
            <p className="text-xs text-[#9A9A9F] leading-relaxed">{fallbackNote}</p>
          )}
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
