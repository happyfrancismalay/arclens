"use client";
import Link from "next/link";
import { clsx } from "clsx";
import { formatHKD, getArtistById, getHeatColor } from "@/data/mock";
import type { Artwork } from "@/data/mock";
import { Eye, EyeOff, TrendingUp, TrendingDown } from "lucide-react";

interface ArtworkCardProps {
  artwork: Artwork;
  showPrivacy?: boolean;
  onTogglePublic?: (id: string) => void;
  compact?: boolean;
}

export default function ArtworkCard({
  artwork,
  showPrivacy = false,
  onTogglePublic,
  compact = false,
}: ArtworkCardProps) {
  const artist = getArtistById(artwork.artistId);
  const gain = artwork.estimatedValue
    ? artwork.estimatedValue - artwork.purchasePrice
    : null;
  const gainPct = gain && artwork.purchasePrice
    ? ((gain / artwork.purchasePrice) * 100).toFixed(0)
    : null;
  const isPositive = gain && gain > 0;

  return (
    <div
      className={clsx(
        "group relative bg-elevated rounded-xl border border-border hover:border-border-light transition-all duration-200",
        compact ? "p-4" : "p-5"
      )}
    >
      {/* Artwork image placeholder */}
      <div
        className={clsx(
          "rounded-lg mb-4 relative overflow-hidden",
          compact ? "h-28" : "h-40"
        )}
        style={{ backgroundColor: artwork.imageColor + "30" }}
      >
        <div
          className="absolute inset-0 opacity-20"
          style={{
            background: `radial-gradient(circle at 30% 40%, ${artwork.imageColor} 0%, transparent 70%)`,
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className="w-16 h-16 rounded-full opacity-30"
            style={{ backgroundColor: artwork.imageColor }}
          />
        </div>
        {/* Privacy toggle overlay */}
        {showPrivacy && (
          <button
            onClick={() => onTogglePublic?.(artwork.id)}
            className={clsx(
              "absolute top-2 right-2 p-1.5 rounded-md backdrop-blur-sm transition-colors",
              artwork.isPublic
                ? "bg-green-500/20 text-green-400 hover:bg-green-500/30"
                : "bg-surface/80 text-muted hover:bg-elevated"
            )}
            title={artwork.isPublic ? "Public" : "Private"}
          >
            {artwork.isPublic ? (
              <Eye className="w-3.5 h-3.5" />
            ) : (
              <EyeOff className="w-3.5 h-3.5" />
            )}
          </button>
        )}
        {/* Year tag */}
        <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-canvas/70 backdrop-blur-sm text-xs text-muted">
          {artwork.year}
        </div>
      </div>

      {/* Content */}
      <div className="space-y-1.5">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="text-sm font-semibold text-heading truncate">
              {artwork.title}
            </h3>
            {artist && (
              <Link
                href={`/artist/${artist.id}`}
                className="text-xs text-gold hover:text-gold-bright transition-colors"
              >
                {artist.name}
                {artist.nameZh && ` · ${artist.nameZh}`}
              </Link>
            )}
          </div>
        </div>

        <p className="text-xs text-muted truncate">{artwork.medium}</p>
        <p className="text-xs text-subtle">{artwork.dimensions}</p>

        {/* Price row */}
        <div className="pt-2 border-t border-border flex items-center justify-between">
          <div>
            <div className="text-xs text-muted">Purchase</div>
            <div className="text-sm font-semibold text-body">
              {formatHKD(artwork.purchasePrice)}
            </div>
          </div>
          {artwork.estimatedValue && (
            <div className="text-right">
              <div className="text-xs text-muted">Est. Value</div>
              <div className="text-sm font-semibold text-heading">
                {formatHKD(artwork.estimatedValue)}
              </div>
            </div>
          )}
        </div>

        {/* Gain/Loss */}
        {gain !== null && gainPct !== null && (
          <div
            className={clsx(
              "flex items-center gap-1 text-xs font-medium",
              isPositive ? "text-emerald-400" : "text-red-400"
            )}
          >
            {isPositive ? (
              <TrendingUp className="w-3.5 h-3.5" />
            ) : (
              <TrendingDown className="w-3.5 h-3.5" />
            )}
            <span>
              {isPositive ? "+" : ""}
              {formatHKD(gain)} ({isPositive ? "+" : ""}{gainPct}%)
            </span>
          </div>
        )}

        {/* Source */}
        {!compact && (
          <div className="text-xs text-muted truncate">{artwork.purchaseSource}</div>
        )}
      </div>
    </div>
  );
}
