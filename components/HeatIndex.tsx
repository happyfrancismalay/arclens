"use client";
import { getHeatColor, getTrendArrow } from "@/data/mock";
import type { Artist } from "@/data/mock";

interface HeatIndexProps {
  artist: Artist;
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
}

export default function HeatIndex({
  artist,
  size = "md",
  showLabel = true,
}: HeatIndexProps) {
  const color = getHeatColor(artist.heatScore);
  const trend = getTrendArrow(artist.heatTrend);
  const trendColor =
    artist.heatTrend === "rising"
      ? "#10b981"
      : artist.heatTrend === "cooling"
      ? "#ef4444"
      : "#6b7280";

  const radius = size === "lg" ? 44 : size === "md" ? 32 : 22;
  const strokeW = size === "lg" ? 5 : size === "md" ? 4 : 3;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - artist.heatScore / 100);
  const svgSize = (radius + strokeW + 2) * 2;
  const fontSize = size === "lg" ? "text-2xl" : size === "md" ? "text-xl" : "text-sm";

  return (
    <div className="flex flex-col items-center gap-1">
      <div className="relative inline-flex items-center justify-center">
        <svg
          width={svgSize}
          height={svgSize}
          className="-rotate-90"
          style={{ overflow: "visible" }}
        >
          {/* Track */}
          <circle
            cx={svgSize / 2}
            cy={svgSize / 2}
            r={radius}
            fill="none"
            stroke="#2a2a30"
            strokeWidth={strokeW}
          />
          {/* Progress */}
          <circle
            cx={svgSize / 2}
            cy={svgSize / 2}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={strokeW}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            style={{ transition: "stroke-dashoffset 0.6s ease-out" }}
          />
        </svg>
        <div className="absolute flex flex-col items-center">
          <span
            className={`${fontSize} font-bold leading-none`}
            style={{ color }}
          >
            {artist.heatScore}
          </span>
          {size !== "sm" && (
            <span
              className="text-xs font-semibold leading-none mt-0.5"
              style={{ color: trendColor }}
            >
              {trend}
            </span>
          )}
        </div>
      </div>
      {showLabel && (
        <div className="text-center">
          <div className="text-xs font-medium text-muted uppercase tracking-wider">
            Heat Index
          </div>
          <div
            className="text-xs font-semibold capitalize"
            style={{ color: trendColor }}
          >
            {artist.heatTrend}
          </div>
        </div>
      )}
    </div>
  );
}

// Compact inline version for lists
export function HeatBadge({ score, trend }: { score: number; trend: Artist["heatTrend"] }) {
  const color = getHeatColor(score);
  const trendColor =
    trend === "rising" ? "#10b981" : trend === "cooling" ? "#ef4444" : "#6b7280";

  return (
    <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full border"
      style={{ borderColor: color + "40", backgroundColor: color + "15" }}
    >
      <span className="text-xs font-bold" style={{ color }}>
        {score}
      </span>
      <span className="text-xs" style={{ color: trendColor }}>
        {getTrendArrow(trend)}
      </span>
    </div>
  );
}
