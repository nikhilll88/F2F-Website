import React, { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { SITE_CONFIG } from '../data/site';
import { Section, SectionHeader } from '../components/Section';
import { ImageWithFallback } from '../components/ImageWithFallback';

export function TransformationsSection() {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.max(5, Math.min(95, Math.round(pct))));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  const { beforeImage, afterImage, memberLabel, timeframe, summary, consentNote } =
    SITE_CONFIG.transformationDemo;

  return (
    <Section id="transformations" tone="obsidian">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-5">
          <SectionHeader
            eyebrow="Member Progress"
            title="Steady consistency beats quick fixes."
            description="Drag or use the keyboard slider to compare progress. Our coaching emphasizes sustainable strength, posture, and everyday energy."
          />

          <div className="rounded-2xl bg-[#16171A] hairline-border p-6 space-y-3">
            <p className="text-xs font-medium text-[#C8A45C]">{timeframe}</p>
            <h3 className="font-[var(--font-display)] text-lg font-semibold text-[#F5F1EA]">
              {memberLabel}
            </h3>
            <p className="text-sm text-[#9A9A9F] leading-relaxed">{summary}</p>
            <p className="pt-3 border-t border-white/[0.08] text-xs text-[#9A9A9F]/90 leading-relaxed">
              {consentNote}
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="mx-auto max-w-md lg:max-w-lg">
            <div
              ref={containerRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl hairline-border bg-[#16171A] select-none touch-none cursor-ew-resize"
            >
              {/* After image (full base) */}
              <ImageWithFallback
                src={afterImage}
                alt="After transformation placeholder comparison portrait"
                className="h-full w-full object-cover object-top"
              />

              {/* Before image (clipped left side) */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
              >
                <ImageWithFallback
                  src={beforeImage}
                  alt="Before transformation placeholder comparison portrait"
                  className="h-full w-full object-cover object-top"
                />
              </div>

              {/* Subtle labels */}
              <div className="pointer-events-none absolute top-4 left-4 rounded-lg bg-[#0B0B0D]/80 px-2.5 py-1 text-xs font-medium text-[#F5F1EA]">
                Before (Placeholder)
              </div>
              <div className="pointer-events-none absolute top-4 right-4 rounded-lg bg-[#0B0B0D]/80 px-2.5 py-1 text-xs font-medium text-[#C8A45C]">
                After (Placeholder)
              </div>

              {/* Divider Handle */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 w-0.5 bg-[#C8A45C]"
                style={{ left: `${sliderPos}%` }}
              >
                <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-[#C8A45C] text-[#0B0B0D] shadow-lg">
                  <MoveHorizontal className="h-4 w-4" />
                </div>
              </div>
            </div>

            {/* Accessible Range Control */}
            <div className="mt-4 flex items-center gap-3">
              <label htmlFor="transformation-range" className="text-xs text-[#9A9A9F] whitespace-nowrap">
                Comparison
              </label>
              <input
                id="transformation-range"
                type="range"
                min={5}
                max={95}
                value={sliderPos}
                onChange={(e) => setSliderPos(Number(e.target.value))}
                aria-label="Slide to compare before and after placeholder transformation photos"
                className="w-full accent-[#C8A45C] cursor-pointer"
              />
              <span className="font-[var(--font-mono)] text-xs text-[#C8A45C] tabular-nums w-10 text-right">
                {sliderPos}%
              </span>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
