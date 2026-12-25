import React from 'react';
import styles from '../ProductsV2.module.css';

export interface WaveDividerProps {
  topColor: string;
  bottomColor: string;
  flip?: boolean;
}

export default function WaveDivider({
  topColor,
  bottomColor,
  flip = false,
}: WaveDividerProps) {
  return (
    <div
      className={styles.waveDividerWrap}
      style={{ backgroundColor: topColor }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className={`${styles.waveDividerSvg} ${flip ? styles.waveDividerFlipped : ''}`}
      >
        <path
          d="M0 18 C 240 42, 480 2, 720 22 C 960 42, 1200 6, 1440 24 L 1440 48 L 0 48 Z"
          fill={bottomColor}
        />
      </svg>
    </div>
  );
}
