"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  artists,
  formatHKD,
  getGalleriesByArtist,
  getHeatColor,
  getTrendArrow,
} from "@/data/mock";
import HeatIndex from "@/components/HeatIndex";
import GalleryGraph from "@/components/GalleryGraph";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { ArrowLeft, Newspaper, Gavel, Building2, ExternalLink } from "lucide-react";
import { clsx } from "clsx";

type Params = { id: string };

export default function ArtistPage({ params }: { params: Params }) {
  const { id } = params;
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"overview" | "auction" | "news">("overview");

  const artist = artists.find((a) => a.id === id);

  if (!artist) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-20 text-center">
        <p className="text-muted">Artist not found.</p>
        <Link href="/" className="text-gold hover:underline text-sm mt-2 inline-block">
          Back to discovery
        </Link>
      </div>
    );
  }

  const galleries = getGalleriesByArtist(artist.id);
  const hkGalleries = galleries.filter((g) => g.region === "hk");
  const otherGalleries = galleries.filter((g) => g.region !== "hk");

  const priceChartData = artist.priceHistory.map((p) => ({
    year: p.year.toString(),
    price: p.avgPrice / 1000000,
  }));

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
      <div className="bg-elevated border border-border rounded-lg px-3 py-2 text-xs shadow-xl">
        <div className="text-muted mb-1">{label}</div>
        <div className="text-heading font-semibold">
          HKD {payload[0].value.toFixed(1)}M avg.
        </div>
      </div>
    );
  };

  const trendColor =
    artist.heatTrend === "rising"
      ? "#10b981"
      : artist.heatTrend === "cooling"
      ? "#ef4444"
      : "#6b7280";

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      {/* Back */}
      <button
        onClick={() => router.back()}
        className="flex items-center gap-1.5 text-sm text-muted hover:text-body transition-colors mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        Back
      </button>

      {/* Artist Header */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">
        {/* Left: identity */}
        <div className="lg:col-span-2">
          <div className="flex items-start gap-6">
            {/* Avatar */}
            <div
              className="w-20 h-20 rounded-2xl flex-shrink-0 relative overflow-hidden"
              style={{ backgroundColor: artist.imageColor + "40" }}
            >
              <div
                className="absolute inset-0"
                style={{
                  background: `radial-gradient(circle at 40% 35%, ${artist.imageColor}80, transparent 65%)`,
                }}
              />
            </div>

            <div>
              {artist.nameZh && (
                <div className="text-sm text-gold font-medium mb-1">{artist.nameZh}</div>
              )}
              <h1 className="font-display text-3xl md:text-4xl text-heading mb-1">
                {artist.name}
              </h1>
              <div className="flex flex-wrap items-center gap-3 text-sm text-muted">
                <span>{artist.nationality}</span>
                <span>·</span>
                <span>
                  b. {artist.born}
                  {artist.died ? ` – ${artist.died}` : ""}
                </span>
                <span>·</span>
                <span>{artist.medium.join(", ")}</span>
              </div>
            </div>
          </div>

          <p className="mt-5 text-sm text-subtle leading-relaxed max-w-2xl">{artist.bio}</p>

          {/* Major collections */}
          <div className="mt-5">
            <div className="text-xs text-muted uppercase tracking-wider font-semibold mb-2">
              In Public Collections
            </div>
            <div className="flex flex-wrap gap-2">
              {artist.majorCollections.map((c) => (
                <span
                  key={c}
                  className="text-xs px-2.5 py-1 rounded-full bg-elevated border border-border text-subtle"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right: heat + stats */}
        <div className="flex flex-col gap-4">
          {/* Heat index */}
          <div className="bg-elevated rounded-xl border border-border p-6 flex flex-col items-center gap-4">
            <HeatIndex artist={artist} size="lg" />
            <div className="w-full pt-4 border-t border-border grid grid-cols-2 gap-4 text-center">
              <div>
                <div className="text-xl font-bold text-heading">{artist.exhibitionCount2024}</div>
                <div className="text-xs text-muted">Shows in 2024</div>
              </div>
              <div>
                <div className="text-xl font-bold text-heading">
                  {artist.auctionResults.length}
                </div>
                <div className="text-xs text-muted">Recent Lots</div>
              </div>
            </div>
          </div>

          {/* Gallery relationships */}
          <div className="bg-elevated rounded-xl border border-border p-5">
            <div className="text-xs text-muted uppercase tracking-wider font-semibold mb-3 flex items-center gap-1.5">
              <Building2 className="w-3.5 h-3.5" />
              Gallery Representation
            </div>
            <div className="space-y-2">
              {hkGalleries.length > 0 && (
                <div>
                  <div className="text-xs text-gold font-medium mb-1.5">Hong Kong</div>
                  {hkGalleries.map((g) => (
                    <div
                      key={g.id}
                      className="flex items-center justify-between text-sm py-1"
                    >
                      <span className="text-body">{g.name}</span>
                      {g.id === artist.primaryGalleryId && (
                        <span className="text-xs px-1.5 py-0.5 rounded bg-gold/15 text-gold">
                          Primary
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              )}
              {otherGalleries.length > 0 && (
                <div className={hkGalleries.length > 0 ? "pt-2 border-t border-border" : ""}>
                  <div className="text-xs text-muted font-medium mb-1.5">International</div>
                  {otherGalleries.map((g) => (
                    <div key={g.id} className="flex items-center justify-between text-sm py-1">
                      <span className="text-subtle">{g.name}</span>
                      <span className="text-xs text-muted">{g.city}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-border mb-8 flex gap-6">
        {(["overview", "auction", "news"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={clsx(
              "pb-3 text-sm font-medium capitalize transition-colors border-b-2 -mb-px",
              activeTab === tab
                ? "border-gold text-heading"
                : "border-transparent text-muted hover:text-body"
            )}
          >
            {tab === "overview"
              ? "Price Trend"
              : tab === "auction"
              ? "Auction Results"
              : "Recent News"}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-8">
        {/* Main content */}
        <div className="xl:col-span-3">
          {activeTab === "overview" && (
            <div className="bg-elevated rounded-xl border border-border p-6">
              <div className="mb-5 flex items-center justify-between">
                <h3 className="text-sm font-semibold text-heading">Average Price History (HKD M)</h3>
                <span
                  className="text-xs font-semibold px-2 py-0.5 rounded"
                  style={{ color: trendColor, backgroundColor: trendColor + "20" }}
                >
                  {getTrendArrow(artist.heatTrend)} {artist.heatTrend}
                </span>
              </div>
              <ResponsiveContainer width="100%" height={260}>
                <LineChart data={priceChartData} margin={{ top: 5, right: 10, bottom: 5, left: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#2a2a30" />
                  <XAxis
                    dataKey="year"
                    tick={{ fill: "#6b6b7a", fontSize: 11 }}
                    axisLine={{ stroke: "#2a2a30" }}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: "#6b6b7a", fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v) => `${v}M`}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Line
                    type="monotone"
                    dataKey="price"
                    stroke="#c9a96e"
                    strokeWidth={2.5}
                    dot={{ fill: "#c9a96e", r: 4, strokeWidth: 0 }}
                    activeDot={{ r: 6, fill: "#e4c88a" }}
                  />
                </LineChart>
              </ResponsiveContainer>

              {/* Price stats */}
              <div className="mt-5 pt-5 border-t border-border grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-xs text-muted mb-1">Latest Avg</div>
                  <div className="text-base font-semibold text-heading">
                    {formatHKD(artist.priceHistory.at(-1)?.avgPrice ?? 0)}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-muted mb-1">Peak Avg</div>
                  <div className="text-base font-semibold text-heading">
                    {formatHKD(Math.max(...artist.priceHistory.map((p) => p.avgPrice)))}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-muted mb-1">3Y Growth</div>
                  {artist.priceHistory.length >= 4 && (
                    <div
                      className="text-base font-semibold"
                      style={{ color: trendColor }}
                    >
                      {(
                        ((artist.priceHistory.at(-1)!.avgPrice -
                          artist.priceHistory.at(-4)!.avgPrice) /
                          artist.priceHistory.at(-4)!.avgPrice) *
                        100
                      ).toFixed(0)}
                      %
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab === "auction" && (
            <div className="bg-elevated rounded-xl border border-border overflow-hidden">
              <div className="px-5 py-4 border-b border-border">
                <h3 className="text-sm font-semibold text-heading flex items-center gap-2">
                  <Gavel className="w-4 h-4 text-gold" />
                  Auction Results
                </h3>
              </div>
              <div className="divide-y divide-border">
                {artist.auctionResults.map((r, i) => {
                  const overEstimate = r.hammer_price > r.estimate_high;
                  const pct = (
                    ((r.hammer_price - r.estimate_low) /
                      ((r.estimate_high - r.estimate_low) / 2 + r.estimate_low)) *
                    100
                  ).toFixed(0);
                  return (
                    <div key={i} className="px-5 py-4">
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-medium text-body italic truncate">
                            "{r.title}"
                          </div>
                          <div className="text-xs text-muted mt-0.5">
                            {r.house} · {r.date}
                          </div>
                        </div>
                        <div className="text-right flex-shrink-0">
                          <div className="text-sm font-bold text-heading">
                            {formatHKD(r.hammer_price)}
                          </div>
                          <div
                            className={clsx(
                              "text-xs font-medium",
                              overEstimate ? "text-emerald-400" : "text-muted"
                            )}
                          >
                            {overEstimate ? "Above est." : "Within est."}
                          </div>
                        </div>
                      </div>
                      {/* Estimate range bar */}
                      <div className="relative h-1.5 bg-border rounded-full mt-2">
                        <div
                          className="absolute h-full rounded-full bg-gold/40"
                          style={{ width: "100%" }}
                        />
                        <div
                          className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-gold border-2 border-canvas"
                          style={{
                            left: `min(${Math.min(parseInt(pct), 95)}%, calc(100% - 12px))`,
                          }}
                        />
                      </div>
                      <div className="flex justify-between text-xs text-muted mt-1">
                        <span>Est. {formatHKD(r.estimate_low)}</span>
                        <span>Est. {formatHKD(r.estimate_high)}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === "news" && (
            <div className="space-y-3">
              {artist.recentNews.map((n, i) => (
                <div
                  key={i}
                  className="bg-elevated rounded-xl border border-border p-5 flex gap-4"
                >
                  <div className="flex-shrink-0 mt-0.5">
                    <Newspaper className="w-4 h-4 text-muted" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <span
                        className={clsx(
                          "text-xs font-semibold px-1.5 py-0.5 rounded",
                          n.sentiment === "positive"
                            ? "bg-emerald-500/15 text-emerald-400"
                            : n.sentiment === "negative"
                            ? "bg-red-500/15 text-red-400"
                            : "bg-border text-muted"
                        )}
                      >
                        {n.sentiment}
                      </span>
                      <span className="text-xs text-muted flex-shrink-0">{n.date}</span>
                    </div>
                    <p className="text-sm text-body font-medium leading-snug mb-2">
                      {n.headline}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted">{n.source}</span>
                      <ExternalLink className="w-3.5 h-3.5 text-muted" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Graph panel */}
        <div className="xl:col-span-2">
          <div className="mb-3 text-sm font-semibold text-heading uppercase tracking-wider">
            Gallery Network
          </div>
          <GalleryGraph highlightArtistId={artist.id} height={360} />
          <p className="text-xs text-muted mt-2 text-center">
            {artist.name}'s gallery relationships
          </p>
        </div>
      </div>
    </div>
  );
}
