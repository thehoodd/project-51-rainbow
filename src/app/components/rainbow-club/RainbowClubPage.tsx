import React from 'react';
import ComingSoonSection from '../coming-soon/ComingSoonSection';
import styles from './RainbowClubPage.module.css';

function RainbowConeArtwork() {
  return (
    <div className={styles.artworkBox} aria-hidden="true">
      <svg
        viewBox="0 0 420 450"
        className={styles.svg}
        role="presentation"
        focusable="false"
      >
        <defs>
          <clipPath id="rainbow-waffle-cone-clip">
            <path d="M90 212 H330 L224 418 C218 430 202 430 196 418 Z" />
          </clipPath>
          <clipPath id="rainbow-arch-clip">
            <rect x="0" y="0" width="420" height="212" />
          </clipPath>
        </defs>

        {/* Waffle cone sitting cleanly below the rainbow ice cream arches */}
        <g>
          <path
            d="M90 212 H330 L224 418 C218 430 202 430 196 418 Z"
            fill="#f6e9d5"
            stroke="#111111"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />

          {/* Subtle upper waffle cone rim shadow */}
          <rect
            x="88"
            y="212"
            width="244"
            height="18"
            fill="#ebd3b2"
            clipPath="url(#rainbow-waffle-cone-clip)"
          />

          {/* Handmade crisscross waffle lines */}
          <g
            clipPath="url(#rainbow-waffle-cone-clip)"
            stroke="rgba(17, 17, 17, 0.22)"
            strokeWidth="2.5"
            strokeLinecap="round"
          >
            <line x1="70" y1="210" x2="290" y2="430" />
            <line x1="115" y1="210" x2="335" y2="430" />
            <line x1="160" y1="210" x2="380" y2="430" />
            <line x1="205" y1="210" x2="425" y2="430" />
            <line x1="250" y1="210" x2="470" y2="430" />

            <line x1="350" y1="210" x2="130" y2="430" />
            <line x1="305" y1="210" x2="85" y2="430" />
            <line x1="260" y1="210" x2="40" y2="430" />
            <line x1="215" y1="210" x2="-5" y2="430" />
            <line x1="170" y1="210" x2="-50" y2="430" />
          </g>

          {/* Outer cone crisp ink contour */}
          <path
            d="M90 212 H330 L224 418 C218 430 202 430 196 418 Z"
            fill="none"
            stroke="#111111"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
        </g>

        {/* Concentric rainbow arches forming the ice cream scoop */}
        <g clipPath="url(#rainbow-arch-clip)">
          <path
            d="M66 212 A144 144 0 0 1 354 212"
            pathLength="100"
            stroke="#f1592b"
            strokeWidth="26"
            className={`${styles.arch} ${styles.arch1}`}
          />
          <path
            d="M96 212 A114 114 0 0 1 324 212"
            pathLength="100"
            stroke="#f59a7b"
            strokeWidth="24"
            className={`${styles.arch} ${styles.arch2}`}
          />
          <path
            d="M126 212 A84 84 0 0 1 294 212"
            pathLength="100"
            stroke="#6d5686"
            strokeWidth="24"
            className={`${styles.arch} ${styles.arch3}`}
          />
          <path
            d="M156 212 A54 54 0 0 1 264 212"
            pathLength="100"
            stroke="#b49ecb"
            strokeWidth="22"
            className={`${styles.arch} ${styles.arch4}`}
          />
          <path
            d="M184 212 A26 26 0 0 1 236 212"
            pathLength="100"
            stroke="#f6e9d5"
            strokeWidth="22"
            className={`${styles.arch} ${styles.arch5}`}
          />
        </g>

        {/* Soft drips falling gently from the lowest rainbow edge */}
        <g className={styles.dripLayer}>
          <path
            d="M52 204 H368 C368 214 361 221 351 221 C344 221 341 225 341 232 V246 C341 255 335 262 327 262 C319 262 313 255 313 246 V229 C313 223 309 220 301 220 H134 C126 220 121 225 121 233 V268 C121 278 113 285 104 285 C95 285 88 278 88 268 V229 C88 223 83 220 75 220 H69 C58 220 52 213 52 204 Z"
            fill="#f1592b"
            stroke="#111111"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Subtle cream highlight specular inside left drip */}
          <path
            d="M99 235 V262"
            stroke="#fffcee"
            strokeWidth="4"
            strokeLinecap="round"
            opacity="0.7"
          />
        </g>
      </svg>
    </div>
  );
}

export default function RainbowClubPage() {
  return (
    <ComingSoonSection
      theme="cream"
      label="Coming soon"
      title="Rainbow Club"
      lead="Something for the people who love 51 Rainbow."
      description="We're still putting it together. If you have a question in the meantime, we'd love to hear from you."
      artwork={<RainbowConeArtwork />}
    />
  );
}
