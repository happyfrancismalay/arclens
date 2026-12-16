"use client";
import { useState } from "react";
import {
  artworks as initialArtworks,
  artists,
  formatHKD,
  getArtistById,
} from "@/data/mock";
import type { Artwork } from "@/data/mock";
import ArtworkCard from "@/components/ArtworkCard";
import { HeatBadge } from "@/components/HeatIndex";
import {
  Plus,
  Upload,
  TrendingUp,
  TrendingDown,
  Wallet,
  BarChart3,
  Eye,
  EyeOff,
  X,
} from "lucide-react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { clsx } from "clsx";
import Link from "next/link";

// Demo collector artworks
const DEMO_ARTWORKS = initialArtworks.filter((a) =>
  ["aw-001", "aw-002", "aw-004", "aw-005"].includes(a.id)
);

export default function CollectionPage() {
  const [artworkList, setArtworkList] = useState<Artwork[]>(DEMO_ARTWORKS);
  const [showAddForm, setShowAddForm] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const totalCost = artworkList.reduce((s, a) => s + a.purchasePrice, 0);
  const totalEstimated = artworkList.reduce(
    (s, a) => s + (a.estimatedValue ?? a.purchasePrice),
    0
  );
  const totalGain = totalEstimated - totalCost;
  const totalGainPct = ((totalGain / totalCost) * 100).toFixed(1);
  const isPositive = totalGain > 0;

  // Medium breakdown for pie chart
  const mediumBreakdown = artworkList.reduce<Record<string, number>>((acc, a) => {
    const artist = getArtistById(a.artistId);
    const med = artist?.medium[0] ?? "Other";
    acc[med] = (acc[med] ?? 0) + (a.estimatedValue ?? a.purchasePrice);
    return acc;
  }, {});

  const pieData = Object.entries(mediumBreakdown).map(([name, value]) => ({
    name,
    value,
  }));

  const PIE_COLORS = ["#c9a96e", "#7c6cff", "#4ecdc4", "#ff6b35", "#10b981"];

  const togglePublic = (id: string) => {
    setArtworkList((prev) =>
      prev.map((a) => (a.id === id ? { ...a, isPublic: !a.isPublic } : a))
    );
  };

  const publicCount = artworkList.filter((a) => a.isPublic).length;

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      {/* Header */}
      <div className="mb-8 flex items-start justify-between flex-wrap gap-4">
        <div>
          <div className="text-xs font-semibold uppercase tracking-widest text-gold mb-2">
            My Collection
          </div>
          <h1 className="font-display text-3xl text-heading">Collection Tracker</h1>
          <p className="text-sm text-muted mt-1">
            {artworkList.length} works ·{" "}
            <span className="text-green-400">{publicCount} public</span> ·{" "}
            {artworkList.length - publicCount} private
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => {}}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg border border-border bg-elevated text-sm text-muted hover:text-body hover:border-border-light transition-colors"
          >
            <Upload className="w-4 h-4" />
            Import Invoice PDF
          </button>
          <button
            onClick={() => setShowAddForm(true)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-gold text-canvas text-sm font-semibold hover:bg-gold-bright transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add Work
          </button>
        </div>
      </div>

      {/* Portfolio summary cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-elevated rounded-xl border border-border p-5">
          <div className="flex items-center gap-2 mb-2">
            <Wallet className="w-4 h-4 text-muted" />
            <span className="text-xs text-muted uppercase tracking-wider font-semibold">
              Total Cost
            </span>
          </div>
          <div className="text-xl font-bold text-heading">{formatHKD(totalCost)}</div>
        </div>

        <div className="bg-elevated rounded-xl border border-border p-5">
          <div className="flex items-center gap-2 mb-2">
            <BarChart3 className="w-4 h-4 text-muted" />
            <span className="text-xs text-muted uppercase tracking-wider font-semibold">
              Est. Value
            </span>
          </div>
          <div className="text-xl font-bold text-heading">{formatHKD(totalEstimated)}</div>
        </div>

        <div className="bg-elevated rounded-xl border border-border p-5">
          <div className="flex items-center gap-2 mb-2">
            {isPositive ? (
              <TrendingUp className="w-4 h-4 text-emerald-400" />
            ) : (
              <TrendingDown className="w-4 h-4 text-red-400" />
            )}
            <span className="text-xs text-muted uppercase tracking-wider font-semibold">
              Unrealised P&L
            </span>
          </div>
          <div
            className={clsx(
              "text-xl font-bold",
              isPositive ? "text-emerald-400" : "text-red-400"
            )}
          >
            {isPositive ? "+" : ""}
            {formatHKD(totalGain)}
          </div>
          <div
            className={clsx(
              "text-xs font-medium mt-0.5",
              isPositive ? "text-emerald-500" : "text-red-500"
            )}
          >
            {isPositive ? "+" : ""}
            {totalGainPct}% overall
          </div>
        </div>

        <div className="bg-elevated rounded-xl border border-border p-5">
          <div className="flex items-center gap-2 mb-2">
            <Eye className="w-4 h-4 text-muted" />
            <span className="text-xs text-muted uppercase tracking-wider font-semibold">
              Public Showcase
            </span>
          </div>
          <div className="text-xl font-bold text-heading">{publicCount}</div>
          <div className="text-xs text-muted mt-0.5">
            of {artworkList.length} works visible
          </div>
          <Link
            href="/collector/collector-alpha"
            className="text-xs text-gold hover:underline mt-1 inline-block"
          >
            View profile →
          </Link>
        </div>
      </div>

      {/* Breakdown + artwork list */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
        {/* Pie chart sidebar */}
        <div className="xl:col-span-1">
          <div className="bg-elevated rounded-xl border border-border p-5">
            <h3 className="text-xs font-semibold text-muted uppercase tracking-wider mb-4">
              By Medium (Est. Value)
            </h3>
            <ResponsiveContainer width="100%" height={160}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={70}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {pieData.map((_, i) => (
                    <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(v: number) => [formatHKD(v), ""]}
                  contentStyle={{
                    background: "#1f1f23",
                    border: "1px solid #2a2a30",
                    borderRadius: "8px",
                    fontSize: "12px",
                    color: "#d4d4e0",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2 mt-3">
              {pieData.map((d, i) => (
                <div key={d.name} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-2.5 h-2.5 rounded-sm flex-shrink-0"
                      style={{ backgroundColor: PIE_COLORS[i % PIE_COLORS.length] }}
                    />
                    <span className="text-muted">{d.name}</span>
                  </div>
                  <span className="text-subtle font-medium">{formatHKD(d.value)}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Artists heat snapshot */}
          <div className="bg-elevated rounded-xl border border-border p-5 mt-4">
            <h3 className="text-xs font-semibold text-muted uppercase tracking-wider mb-3">
              Artists in Collection
            </h3>
            <div className="space-y-2.5">
              {Array.from(new Set(artworkList.map((a) => a.artistId))).map((aId) => {
                const artist = artists.find((x) => x.id === aId);
                if (!artist) return null;
                return (
                  <Link
                    key={aId}
                    href={`/artist/${aId}`}
                    className="flex items-center justify-between gap-2 group"
                  >
                    <span className="text-xs text-subtle group-hover:text-gold transition-colors truncate">
                      {artist.name}
                    </span>
                    <HeatBadge score={artist.heatScore} trend={artist.heatTrend} />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        {/* Artwork grid */}
        <div className="xl:col-span-3">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-heading uppercase tracking-wider">
              Works ({artworkList.length})
            </h2>
            <div className="flex gap-1 text-xs">
              <button
                onClick={() => setViewMode("grid")}
                className={clsx(
                  "px-3 py-1 rounded-md transition-colors",
                  viewMode === "grid"
                    ? "bg-elevated text-heading border border-border"
                    : "text-muted hover:text-body"
                )}
              >
                Grid
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={clsx(
                  "px-3 py-1 rounded-md transition-colors",
                  viewMode === "list"
                    ? "bg-elevated text-heading border border-border"
                    : "text-muted hover:text-body"
                )}
              >
                List
              </button>
            </div>
          </div>

          {viewMode === "grid" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {artworkList.map((artwork) => (
                <ArtworkCard
                  key={artwork.id}
                  artwork={artwork}
                  showPrivacy
                  onTogglePublic={togglePublic}
                />
              ))}
            </div>
          ) : (
            <div className="bg-elevated rounded-xl border border-border overflow-hidden">
              <table className="w-full data-table">
                <thead>
                  <tr className="border-b border-border">
                    <th className="px-5 py-3 text-left">Work</th>
                    <th className="px-4 py-3 text-left">Artist</th>
                    <th className="px-4 py-3 text-right">Cost</th>
                    <th className="px-4 py-3 text-right">Est. Value</th>
                    <th className="px-4 py-3 text-right">P&L</th>
                    <th className="px-4 py-3 text-center">Visible</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {artworkList.map((a) => {
                    const artist = getArtistById(a.artistId);
                    const gain = (a.estimatedValue ?? a.purchasePrice) - a.purchasePrice;
                    const gainPct = ((gain / a.purchasePrice) * 100).toFixed(0);
                    const pos = gain > 0;
                    return (
                      <tr key={a.id} className="hover:bg-surface transition-colors">
                        <td className="px-5 py-3">
                          <div className="text-sm font-medium text-body">{a.title}</div>
                          <div className="text-xs text-muted">{a.year} · {a.medium}</div>
                        </td>
                        <td className="px-4 py-3">
                          {artist && (
                            <Link
                              href={`/artist/${artist.id}`}
                              className="text-sm text-gold hover:underline"
                            >
                              {artist.name}
                            </Link>
                          )}
                        </td>
                        <td className="px-4 py-3 text-right text-sm text-body">
                          {formatHKD(a.purchasePrice)}
                        </td>
                        <td className="px-4 py-3 text-right text-sm text-heading font-medium">
                          {formatHKD(a.estimatedValue ?? a.purchasePrice)}
                        </td>
                        <td
                          className={clsx(
                            "px-4 py-3 text-right text-sm font-semibold",
                            pos ? "text-emerald-400" : "text-red-400"
                          )}
                        >
                          {pos ? "+" : ""}
                          {gainPct}%
                        </td>
                        <td className="px-4 py-3 text-center">
                          <button
                            onClick={() => togglePublic(a.id)}
                            className={clsx(
                              "p-1.5 rounded-md transition-colors",
                              a.isPublic
                                ? "text-green-400 hover:bg-green-500/10"
                                : "text-muted hover:bg-elevated"
                            )}
                          >
                            {a.isPublic ? (
                              <Eye className="w-4 h-4" />
                            ) : (
                              <EyeOff className="w-4 h-4" />
                            )}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {/* PDF import CTA */}
          <div className="mt-6 rounded-xl border border-dashed border-border-light bg-surface/50 p-6 text-center">
            <Upload className="w-8 h-8 text-muted mx-auto mb-3" />
            <p className="text-sm text-muted mb-1">Import a gallery invoice PDF</p>
            <p className="text-xs text-muted/70 mb-4">
              Gemini Document AI will automatically extract artist, title, year, medium, and price
            </p>
            <button className="px-4 py-2 rounded-lg border border-border text-sm text-subtle hover:border-gold hover:text-gold transition-colors">
              Upload PDF (Coming in v1)
            </button>
          </div>
        </div>
      </div>

      {/* Add artwork modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-surface border border-border rounded-2xl w-full max-w-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-heading">Add Artwork</h2>
              <button
                onClick={() => setShowAddForm(false)}
                className="p-1.5 rounded-md text-muted hover:text-body hover:bg-elevated transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setShowAddForm(false);
              }}
              className="space-y-4"
            >
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="text-xs text-muted uppercase tracking-wider font-semibold mb-1.5 block">
                    Title
                  </label>
                  <input
                    type="text"
                    placeholder="Artwork title"
                    className="w-full bg-elevated border border-border rounded-lg px-4 py-2.5 text-sm text-body placeholder-muted focus:outline-none focus:border-gold transition-colors"
                  />
                </div>
                <div>
                  <label className="text-xs text-muted uppercase tracking-wider font-semibold mb-1.5 block">
                    Artist
                  </label>
                  <select className="w-full bg-elevated border border-border rounded-lg px-4 py-2.5 text-sm text-body focus:outline-none focus:border-gold transition-colors">
                    <option value="">Select artist</option>
                    {artists.map((a) => (
                      <option key={a.id} value={a.id}>
                        {a.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs text-muted uppercase tracking-wider font-semibold mb-1.5 block">
                    Year
                  </label>
                  <input
                    type="number"
                    placeholder="2023"
                    className="w-full bg-elevated border border-border rounded-lg px-4 py-2.5 text-sm text-body placeholder-muted focus:outline-none focus:border-gold transition-colors"
                  />
                </div>
                <div className="col-span-2">
                  <label className="text-xs text-muted uppercase tracking-wider font-semibold mb-1.5 block">
                    Medium
                  </label>
                  <input
                    type="text"
                    placeholder="Oil on canvas"
                    className="w-full bg-elevated border border-border rounded-lg px-4 py-2.5 text-sm text-body placeholder-muted focus:outline-none focus:border-gold transition-colors"
                  />
                </div>
                <div>
                  <label className="text-xs text-muted uppercase tracking-wider font-semibold mb-1.5 block">
                    Purchase Price (HKD)
                  </label>
                  <input
                    type="number"
                    placeholder="500000"
                    className="w-full bg-elevated border border-border rounded-lg px-4 py-2.5 text-sm text-body placeholder-muted focus:outline-none focus:border-gold transition-colors"
                  />
                </div>
                <div>
                  <label className="text-xs text-muted uppercase tracking-wider font-semibold mb-1.5 block">
                    Purchase Date
                  </label>
                  <input
                    type="date"
                    className="w-full bg-elevated border border-border rounded-lg px-4 py-2.5 text-sm text-body focus:outline-none focus:border-gold transition-colors"
                  />
                </div>
                <div className="col-span-2">
                  <label className="text-xs text-muted uppercase tracking-wider font-semibold mb-1.5 block">
                    Purchase Source (Gallery)
                  </label>
                  <input
                    type="text"
                    placeholder="Hauser & Wirth, Hong Kong"
                    className="w-full bg-elevated border border-border rounded-lg px-4 py-2.5 text-sm text-body placeholder-muted focus:outline-none focus:border-gold transition-colors"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input type="checkbox" id="isPublic" className="accent-gold w-4 h-4" />
                <label htmlFor="isPublic" className="text-sm text-body">
                  Include in public showcase
                </label>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="flex-1 py-2.5 rounded-lg border border-border text-sm text-muted hover:text-body hover:border-border-light transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-lg bg-gold text-canvas text-sm font-semibold hover:bg-gold-bright transition-colors"
                >
                  Add to Collection
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
