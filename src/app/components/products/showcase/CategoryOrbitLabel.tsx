"use client";

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

interface CategoryOrbitLabelProps {
  slug: string;
  keywords: readonly string[];
  isImageLeft: boolean;
  frameRef: React.RefObject<HTMLDivElement | null>;
}

interface OrbitGeometry {
  width: number;
  height: number;
  radius: number;
  offset: number;
  pathD: string;
  arcLen: number;
  straightLen: number;
  totalLen: number;
}

const DEFAULT_ORBIT_OFFSET = 20;
const EDGE_PAD = 24;
const PATH_MARGIN = 12;
const DEFAULT_LETTER_SPACING_EM = 0.2;
const MIN_LETTER_SPACING_EM = 0.12;

export default function CategoryOrbitLabel({
  slug,
  keywords,
  isImageLeft,
  frameRef,
}: CategoryOrbitLabelProps) {
  const pathRef = useRef<SVGPathElement>(null);
  const textPathRef = useRef<SVGTextPathElement>(null);

  const [geometry, setGeometry] = useState<OrbitGeometry | null>(null);
  const [letterSpacingEm, setLetterSpacingEm] = useState(DEFAULT_LETTER_SPACING_EM);
  const [startOffsetPx, setStartOffsetPx] = useState<number>(0);

  const pathId = `orbit-curve-${slug}`;

  const computeGeometry = useCallback(() => {
    const frame = frameRef.current;
    if (!frame || typeof window === "undefined") return;

    const width = frame.offsetWidth;
    const height = frame.offsetHeight;
    if (width <= 0 || height <= 0) return;

    const styles = window.getComputedStyle(frame);
    const offsetVar = parseFloat(styles.getPropertyValue("--capsule-orbit-offset"));
    const offset = Number.isFinite(offsetVar) && offsetVar > 0 ? offsetVar : DEFAULT_ORBIT_OFFSET;

    const rawCornerR =
      parseFloat(isImageLeft ? styles.borderTopRightRadius : styles.borderTopLeftRadius) || 0;
    const rawOppositeR =
      parseFloat(isImageLeft ? styles.borderTopLeftRadius : styles.borderTopRightRadius) || 0;

    // CSS clamps border-radius at half the edge length when corners meet
    const radius = Math.min(rawCornerR, height / 2, rawOppositeR > 0 ? width / 2 : width);
    const arcR = radius + offset;
    const arcLen = (Math.PI / 2) * arcR;
    const straightLen = Math.max(0, (isImageLeft ? width - radius - EDGE_PAD : width - EDGE_PAD - radius));

    const pathD = isImageLeft
      ? `M ${EDGE_PAD} ${-offset} L ${width - radius} ${-offset} A ${arcR} ${arcR} 0 0 1 ${width + offset} ${radius}`
      : `M ${-offset} ${radius} A ${arcR} ${arcR} 0 0 1 ${radius} ${-offset} L ${width - EDGE_PAD} ${-offset}`;

    setGeometry({
      width,
      height,
      radius,
      offset,
      pathD,
      arcLen,
      straightLen,
      totalLen: arcLen + straightLen,
    });
    // Reset to default spacing when dimensions change so text re-fits cleanly
    setLetterSpacingEm(DEFAULT_LETTER_SPACING_EM);
  }, [frameRef, isImageLeft]);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    computeGeometry();

    const observer = new ResizeObserver(() => {
      computeGeometry();
    });
    observer.observe(frame);

    let active = true;
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (active) computeGeometry();
      });
    }

    return () => {
      active = false;
      observer.disconnect();
    };
  }, [frameRef, computeGeometry]);

  // Measure actual rendered SVG text length and adjust spacing + corner-anchored offset
  useLayoutEffect(() => {
    if (!geometry || !textPathRef.current) return;

    const textLen = textPathRef.current.getComputedTextLength();
    if (!Number.isFinite(textLen) || textLen <= 0) return;

    const maxAvailable = Math.max(80, geometry.totalLen - 2 * PATH_MARGIN);

    if (textLen > maxAvailable && letterSpacingEm > MIN_LETTER_SPACING_EM + 0.002) {
      const scaled = Math.max(
        MIN_LETTER_SPACING_EM,
        Number((letterSpacingEm * (maxAvailable / textLen) * 0.94).toFixed(3))
      );
      if (scaled < letterSpacingEm - 0.002) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setLetterSpacingEm(scaled);
        return;
      }
    }

    const cornerShare = Math.min(textLen * 0.42, geometry.arcLen * 0.82);
    const maxStart = Math.max(PATH_MARGIN, geometry.totalLen - PATH_MARGIN - textLen);

    let nextStart: number;
    if (isImageLeft) {
      const targetEnd = geometry.straightLen + cornerShare;
      nextStart = Math.min(Math.max(PATH_MARGIN, targetEnd - textLen), maxStart);
    } else {
      const targetStart = geometry.arcLen - cornerShare;
      nextStart = Math.max(PATH_MARGIN, Math.min(targetStart, maxStart));
    }

    setStartOffsetPx(nextStart);
  }, [geometry, letterSpacingEm, isImageLeft, keywords]);

  return (
    <>
      {/* Accessible real text for screen readers (read cleanly once) */}
      <span className="sr-only">Featured flavours: {keywords.join(", ")}</span>

      {/* Desktop & Tablet (> 600px): Pixel-exact SVG curve overlay after measurement */}
      <div className="category-orbit-wrapper" aria-hidden="true">
        {geometry && (
          <svg
            className="category-orbit-svg"
            width={geometry.width}
            height={geometry.height}
            viewBox={`0 0 ${geometry.width} ${geometry.height}`}
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <path ref={pathRef} id={pathId} d={geometry.pathD} />
            </defs>
            <text
              className="category-orbit-text"
              dominantBaseline="central"
              style={{ letterSpacing: `${letterSpacingEm}em` }}
            >
              <textPath
                ref={textPathRef}
                href={`#${pathId}`}
                startOffset={`${startOffsetPx.toFixed(1)}px`}
              >
                {keywords.map((word, i) => (
                  <React.Fragment key={i}>
                    {i > 0 && (
                      <tspan className="category-orbit-diamond" dominantBaseline="central">
                        {"\u00A0◆\u00A0"}
                      </tspan>
                    )}
                    <tspan className="category-orbit-word" dominantBaseline="central">
                      {word}
                    </tspan>
                  </React.Fragment>
                ))}
              </textPath>
            </text>
          </svg>
        )}
      </div>

      {/* Compact Mobile (<= 600px): Clean straight label above the card */}
      <div className="category-orbit-mobile-label" aria-hidden="true">
        {keywords.map((word, i) => (
          <React.Fragment key={i}>
            {i > 0 && <span className="category-orbit-mobile-diamond">◆</span>}
            <span className="category-orbit-mobile-word">{word}</span>
          </React.Fragment>
        ))}
      </div>
    </>
  );
}
