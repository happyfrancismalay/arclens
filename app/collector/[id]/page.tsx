"use client";
import { useState } from "react";
import Link from "next/link";
import {
  collectors,
  artworks,
  getArtistById,
  formatHKD,
} from "@/data/mock";
import { HeatBadge } from "@/components/HeatIndex";
import ArtworkCard from "@/components/ArtworkCard";
import { ArrowLeft, Share2, Lock, Eye, MapPin, Calendar } from "lucide-react";
import { clsx } from "clsx";

type Params = { id: string };

export default function CollectorPage({ params }: { params: Params }) {
  const { id } = params;
  const [copied, setCopied] = useState(false);

  const collector = collectors.find((c) => c.id === id);

  if (!collector) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-20 text-center">
        <p className="text-muted">Collector not found.</p>
        <Link href="/" className="text-gold hover:underline text-sm mt-2 inline-block">
          Back to discovery
        </Link>
      </div>
    );
  }

  const allWorks = artworks.filter((a) => collector.artworkIds.includes(a.id));
  const publicWorks = allWorks.filter((a) => a.isPublic);
  const privateCount = allWorks.length - publicWorks.length;

  // Unique artists in public works
  const publicArtistIds = Array.from(new Set(publicWorks.map((a) => a.artistId)));
  const publicArtists = publicArtistIds
    .map((id) => getArtistById(id))
    .filter(Boolean) as NonNullable<ReturnType<typeof getArtistById>>[];

  // Year range
  const years = publicWorks.map((a) => a.year);
  const yearRange =
    years.length > 0
      ? `${Math.min(...years)} – ${Math.max(...years)}`
      : "—";

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const mediumGroups = publicWorks.reduce<Record<string, number>>((acc, a) => {
    const artist = getArtistById(a.artistId);
    const med = artist?.medium[0] ?? "Other";
    acc[med] = (acc[med] ?? 0) + 1;
    return acc;
  }, {});

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      {/* Back */}
      <Link
        href="/collection"
        className="flex items-center gap-1.5 text-sm text-muted hover:text-body transition-colors mb-8 w-fit"
      >
        <ArrowLeft className="w-4 h-4" />
        My Collection
      </Link>

      {/* Profile card */}
      <div className="bg-elevated rounded-2xl border border-border p-8 mb-8">
        <div className="flex items-start justify-between flex-wrap gap-4">
          <div className="flex items-start gap-5">
            {/* Avatar */}
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center text-xl font-bold text-canvas flex-shrink-0"
              style={{ backgroundColor: collector.avatarColor }}
            >
              {collector.alias.charAt(0)}
            </div>

            <div>
              <div className="flex items-center gap-2 mb-1">
                <h1 className="font-display text-2xl text-heading">
                  {collector.alias}
                </h1>
                <span className="text-xs px-2 py-0.5 rounded-full bg-green-500/15 text-green-400 border border-green-500/20">
                  Public Profile
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-sm text-muted">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  {collector.location}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  Collecting since {collector.joinedYear}
                </span>
              </div>

              <p className="mt-2 text-sm text-subtle">{collector.bio}</p>
            </div>
          </div>

          {/* Share button */}
          <button
            onClick={handleShare}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg border border-border text-sm text-muted hover:text-body hover:border-border-light transition-colors flex-shrink-0"
          >
            <Share2 className="w-4 h-4" />
            {copied ? "Copied!" : "Share Profile"}
          </button>
        </div>

        {/* Focus areas */}
        <div className="mt-5 pt-5 border-t border-border">
          <div className="text-xs text-muted uppercase tracking-wider font-semibold mb-2">
            Collection Focus
          </div>
          <div className="flex flex-wrap gap-2">
            {collector.focusAreas.map((f) => (
              <span
                key={f}
                className="text-xs px-3 py-1 rounded-full border border-border text-subtle bg-surface"
              >
                {f}
              </span>
            ))}
          </div>
        </div>

        {/* Stats row */}
        <div className="mt-5 pt-5 border-t border-border grid grid-cols-4 gap-4 text-center">
          <div>
            <div className="text-xl font-bold text-heading">{publicWorks.length}</div>
            <div className="text-xs text-muted mt-0.5">Public Works</div>
          </div>
          <div>
            <div className="text-xl font-bold text-heading">{publicArtists.length}</div>
            <div className="text-xs text-muted mt-0.5">Artists</div>
          </div>
          <div>
            <div className="text-xl font-bold text-heading">{yearRange}</div>
            <div className="text-xs text-muted mt-0.5">Year Range</div>
          </div>
          <div className="flex flex-col items-center">
            <div className="flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-muted" />
              <div className="text-xl font-bold text-muted">{privateCount}</div>
            </div>
            <div className="text-xs text-muted mt-0.5">Private</div>
          </div>
        </div>
      </div>

      {/* Artists section */}
      <div className="mb-8">
        <h2 className="text-xs font-semibold text-muted uppercase tracking-wider mb-4">
          Artists in Collection
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {publicArtists.map((artist) => {
            const works = publicWorks.filter((w) => w.artistId === artist.id);
            return (
              <Link
                key={artist.id}
                href={`/artist/${artist.id}`}
                className="flex items-center gap-4 bg-elevated rounded-xl border border-border p-4 hover:border-border-light transition-all group"
              >
                <div
                  className="w-12 h-12 rounded-xl flex-shrink-0"
                  style={{ backgroundColor: artist.imageColor + "50" }}
                />
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-body group-hover:text-heading transition-colors">
                    {artist.name}
                    {artist.nameZh && (
                      <span className="text-muted font-normal ml-1.5">{artist.nameZh}</span>
                    )}
                  </div>
                  <div className="text-xs text-muted">
                    {works.length} work{works.length !== 1 ? "s" : ""} ·{" "}
                    {works
                      .map((w) => w.year)
                      .sort()
                      .join(", ")}
                  </div>
                  <div className="text-xs text-subtle mt-0.5">{artist.medium[0]}</div>
                </div>
                <HeatBadge score={artist.heatScore} trend={artist.heatTrend} />
              </Link>
            );
          })}
        </div>
      </div>

      {/* Medium breakdown */}
      {Object.keys(mediumGroups).length > 0 && (
        <div className="mb-8 bg-elevated rounded-xl border border-border p-5">
          <h2 className="text-xs font-semibold text-muted uppercase tracking-wider mb-4">
            Medium Breakdown
          </h2>
          <div className="space-y-2.5">
            {Object.entries(mediumGroups)
              .sort((a, b) => b[1] - a[1])
              .map(([med, count]) => {
                const pct = (count / publicWorks.length) * 100;
                return (
                  <div key={med}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-subtle">{med}</span>
                      <span className="text-muted">
                        {count} work{count !== 1 ? "s" : ""}
                      </span>
                    </div>
                    <div className="h-1.5 bg-border rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gold/60 transition-all duration-700"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      )}

      {/* Public works grid */}
      <div>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xs font-semibold text-muted uppercase tracking-wider">
            Public Works ({publicWorks.length})
          </h2>
          <div className="flex items-center gap-1.5 text-xs text-muted">
            <Eye className="w-3.5 h-3.5" />
            Prices not shown publicly
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {publicWorks.map((artwork) => {
            // Strip price info for public view
            const publicArtwork = { ...artwork, purchasePrice: 0, estimatedValue: undefined };
            const artist = getArtistById(artwork.artistId);

            return (
              <div
                key={artwork.id}
                className="bg-elevated rounded-xl border border-border overflow-hidden hover:border-border-light transition-all"
              >
                {/* Image placeholder */}
                <div
                  className="h-40 relative"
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
                      className="w-14 h-14 rounded-full opacity-30"
                      style={{ backgroundColor: artwork.imageColor }}
                    />
                  </div>
                  <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-canvas/70 backdrop-blur-sm text-xs text-muted">
                    {artwork.year}
                  </div>
                </div>

                <div className="p-4">
                  <h3 className="text-sm font-semibold text-heading mb-0.5">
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
                  <p className="text-xs text-muted mt-1">{artwork.medium}</p>
                  <p className="text-xs text-muted/70">{artwork.dimensions}</p>

                  {/* Heat badge for the artist */}
                  {artist && (
                    <div className="mt-3 pt-3 border-t border-border flex items-center justify-between">
                      <span className="text-xs text-muted">Artist heat</span>
                      <HeatBadge score={artist.heatScore} trend={artist.heatTrend} />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Private works hint */}
        {privateCount > 0 && (
          <div className="mt-4 rounded-xl border border-dashed border-border p-5 text-center">
            <Lock className="w-5 h-5 text-muted mx-auto mb-2" />
            <p className="text-sm text-muted">
              {privateCount} more work{privateCount !== 1 ? "s" : ""} kept private by this collector
            </p>
          </div>
        )}
      </div>

      {/* Footer note */}
      <div className="mt-12 text-center">
        <p className="text-xs text-muted/60">
          Prices are never displayed on public collector profiles. All data is self-reported.
        </p>
        <p className="mt-1 text-xs text-muted/40">
          ArcLens POC · arclens.hk
        </p>
      </div>
    </div>
  );
}
