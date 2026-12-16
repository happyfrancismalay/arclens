"use client";
import { useState } from "react";
import Link from "next/link";
import { artists, galleries, formatHKD, getHeatColor } from "@/data/mock";
import { HeatBadge } from "@/components/HeatIndex";
import GalleryGraph from "@/components/GalleryGraph";
import { useRouter } from "next/navigation";
import { Search, TrendingUp, Building2, Users } from "lucide-react";

export default function DiscoveryPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRegion, setSelectedRegion] = useState<"all" | "hk" | "asia" | "global">("all");
  const [graphHighlight, setGraphHighlight] = useState<string | undefined>();

  const filteredArtists = artists
    .filter((a) => {
      if (!searchQuery) return true;
      return (
        a.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        a.nameZh?.includes(searchQuery) ||
        a.nationality.toLowerCase().includes(searchQuery.toLowerCase())
      );
    })
    .sort((a, b) => b.heatScore - a.heatScore);

  const filteredGalleries = galleries.filter((g) => {
    if (selectedRegion === "all") return true;
    return g.region === selectedRegion;
  });

  const stats = [
    { label: "Galleries", value: galleries.length, icon: Building2 },
    { label: "Artists", value: artists.length, icon: Users },
    { label: "Rising Artists", value: artists.filter((a) => a.heatTrend === "rising").length, icon: TrendingUp },
  ];

  const handleGraphNodeClick = (id: string, type: "artist" | "gallery") => {
    setGraphHighlight(id);
    if (type === "artist") {
      router.push(`/artist/${id}`);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      {/* Hero */}
      <div className="mb-10">
        <div className="text-xs font-semibold uppercase tracking-widest text-gold mb-3">
          POC Demo · Hong Kong / Asia-Pacific
        </div>
        <h1 className="font-display text-4xl md:text-5xl text-heading mb-4 leading-tight">
          The intelligence layer
          <br />
          <span className="gold-text">for Asia's collectors.</span>
        </h1>
        <p className="text-subtle text-lg max-w-2xl">
          Track gallery-artist relationships, monitor heat scores, and analyse auction trends across
          20 leading Asia-Pacific galleries and 200+ artists.
        </p>
      </div>

      {/* Stats bar */}
      <div className="grid grid-cols-3 gap-4 mb-10">
        {stats.map((s) => (
          <div key={s.label} className="bg-elevated rounded-xl border border-border p-5 flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center">
              <s.icon className="w-5 h-5 text-gold" />
            </div>
            <div>
              <div className="text-2xl font-bold text-heading">{s.value}</div>
              <div className="text-xs text-muted">{s.label} tracked</div>
            </div>
          </div>
        ))}
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-8">
        {/* Graph — takes 3 cols */}
        <div className="xl:col-span-3">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-heading uppercase tracking-wider">
              Gallery–Artist Graph
            </h2>
            <span className="text-xs text-muted">Click a node to explore</span>
          </div>
          <GalleryGraph
            onNodeClick={handleGraphNodeClick}
            highlightArtistId={graphHighlight}
            height={500}
          />
        </div>

        {/* Right panel — 2 cols */}
        <div className="xl:col-span-2 flex flex-col gap-6">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
            <input
              type="text"
              placeholder="Search artist, nationality..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-elevated border border-border rounded-lg pl-10 pr-4 py-2.5 text-sm text-body placeholder-muted focus:outline-none focus:border-gold transition-colors"
            />
          </div>

          {/* Artist heat rankings */}
          <div className="bg-elevated rounded-xl border border-border overflow-hidden">
            <div className="px-5 py-4 border-b border-border flex items-center justify-between">
              <h3 className="text-sm font-semibold text-heading">Heat Rankings</h3>
              <span className="text-xs text-muted">{filteredArtists.length} artists</span>
            </div>
            <div className="divide-y divide-border max-h-96 overflow-y-auto">
              {filteredArtists.map((artist, i) => (
                <Link
                  key={artist.id}
                  href={`/artist/${artist.id}`}
                  className="flex items-center gap-3 px-5 py-3 hover:bg-surface transition-colors group"
                  onMouseEnter={() => setGraphHighlight(artist.id)}
                  onMouseLeave={() => setGraphHighlight(undefined)}
                >
                  <span className="text-xs text-muted w-5 text-right flex-shrink-0">
                    {i + 1}
                  </span>
                  <div
                    className="w-8 h-8 rounded-full flex-shrink-0"
                    style={{ backgroundColor: artist.imageColor + "60" }}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-body group-hover:text-heading transition-colors truncate">
                      {artist.name}
                    </div>
                    <div className="text-xs text-muted">
                      {artist.nationality} · {artist.medium[0]}
                    </div>
                  </div>
                  <HeatBadge score={artist.heatScore} trend={artist.heatTrend} />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Gallery grid */}
      <div className="mt-12">
        <div className="mb-5 flex items-center justify-between flex-wrap gap-3">
          <h2 className="text-sm font-semibold text-heading uppercase tracking-wider">
            Gallery Directory
          </h2>
          <div className="flex gap-1.5">
            {(["all", "hk", "asia", "global"] as const).map((r) => (
              <button
                key={r}
                onClick={() => setSelectedRegion(r)}
                className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${
                  selectedRegion === r
                    ? "bg-gold text-canvas"
                    : "bg-elevated text-muted hover:text-body border border-border"
                }`}
              >
                {r === "all" ? "All" : r === "hk" ? "Hong Kong" : r === "asia" ? "Asia" : "Global"}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredGalleries.map((gallery) => {
            const galleryArtists = artists.filter((a) => gallery.artistIds.includes(a.id));
            const avgHeat =
              galleryArtists.length > 0
                ? Math.round(galleryArtists.reduce((s, a) => s + a.heatScore, 0) / galleryArtists.length)
                : 0;

            return (
              <div
                key={gallery.id}
                className="bg-elevated rounded-xl border border-border p-5 hover:border-border-light transition-all group"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-sm font-semibold text-heading group-hover:text-gold transition-colors">
                      {gallery.name}
                    </h3>
                    <p className="text-xs text-muted mt-0.5">{gallery.city}</p>
                  </div>
                  <div
                    className="px-2 py-0.5 rounded text-xs font-semibold"
                    style={{
                      backgroundColor: getHeatColor(avgHeat) + "20",
                      color: getHeatColor(avgHeat),
                    }}
                  >
                    Avg {avgHeat}
                  </div>
                </div>
                <p className="text-xs text-muted mb-4 leading-relaxed line-clamp-2">
                  {gallery.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {galleryArtists.slice(0, 3).map((a) => (
                    <Link
                      key={a.id}
                      href={`/artist/${a.id}`}
                      className="text-xs px-2 py-0.5 rounded-full border border-border hover:border-gold hover:text-gold text-muted transition-colors"
                    >
                      {a.name}
                    </Link>
                  ))}
                  {gallery.artistIds.length > 3 && (
                    <span className="text-xs px-2 py-0.5 rounded-full border border-border text-muted">
                      +{gallery.artistIds.length - 3} more
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
