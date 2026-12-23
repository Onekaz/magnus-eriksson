// components/icons/Refresh.tsx

import React from "react";
import { ACTION_ICON_CLOCKWISE_ROTATION_ANIMATION_CONFIG } from "@/lib/config/icons";

type RefreshProps = {
  size?: number;
  animationKey?: number;
};

export default function Refresh({
  size = 18,
  animationKey = 0,
}: RefreshProps) {
  const animId = React.useId().replace(/:/g, "");
  const animationClassName =
    animationKey > 0 ? `refresh-clockwise_${animId}` : undefined;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <style>{`
        @keyframes refreshClockwise_${animId} {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }

        .refresh-clockwise_${animId} {
          transform-box: fill-box;
          transform-origin: center;
          animation: refreshClockwise_${animId} ${ACTION_ICON_CLOCKWISE_ROTATION_ANIMATION_CONFIG.durationMs}ms ${ACTION_ICON_CLOCKWISE_ROTATION_ANIMATION_CONFIG.timingFunction} 1;
        }

        @media (prefers-reduced-motion: reduce) {
          .refresh-clockwise_${animId} {
            animation: none;
          }
        }
      `}</style>

      <g key={animationKey} className={animationClassName}>
        {/* Circular arc */}
        <path
          d="M20 12A8 8 0 1 1 12 4H18"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Arrow head */}
        <polyline
          points="15 1 18 4 15 7"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}
