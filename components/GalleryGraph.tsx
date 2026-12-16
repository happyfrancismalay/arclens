"use client";
import { useEffect, useRef, useState } from "react";
import { buildGraphData } from "@/data/mock";

interface GalleryGraphProps {
  highlightArtistId?: string;
  highlightGalleryId?: string;
  onNodeClick?: (id: string, type: "artist" | "gallery") => void;
  height?: number;
}

export default function GalleryGraph({
  highlightArtistId,
  highlightGalleryId,
  onNodeClick,
  height = 480,
}: GalleryGraphProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const cyRef = useRef<any>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!containerRef.current) return;

    // Dynamically import cytoscape to avoid SSR issues
    import("cytoscape").then((cytoscapeModule) => {
      const cytoscape = cytoscapeModule.default;
      const { nodes, edges } = buildGraphData();

      if (cyRef.current) {
        cyRef.current.destroy();
      }

      const cy = cytoscape({
        container: containerRef.current,
        elements: { nodes, edges },
        style: [
          {
            selector: "node[type='gallery']",
            style: {
              "background-color": "data(color)",
              "border-color": "#2a2a30",
              "border-width": 2,
              width: 56,
              height: 56,
              label: "data(label)",
              "text-valign": "bottom",
              "text-halign": "center",
              "font-size": "9px",
              "font-family": "Inter, system-ui, sans-serif",
              color: "#9898ab",
              "text-wrap": "wrap",
              "text-max-width": "80px",
              "text-margin-y": 4,
              shape: "roundrectangle",
            },
          },
          {
            selector: "node[type='artist']",
            style: {
              "background-color": "data(color)",
              "background-opacity": 0.85,
              "border-color": "#2a2a30",
              "border-width": 1.5,
              width: 42,
              height: 42,
              label: "data(label)",
              "text-valign": "bottom",
              "text-halign": "center",
              "font-size": "8px",
              "font-family": "Inter, system-ui, sans-serif",
              color: "#6b6b7a",
              "text-wrap": "ellipsis",
              "text-max-width": "70px",
              "text-margin-y": 3,
              shape: "ellipse",
            },
          },
          {
            selector: "edge",
            style: {
              width: 1.5,
              "line-color": "#2a2a30",
              "target-arrow-color": "#3a3a42",
              "target-arrow-shape": "none",
              "curve-style": "bezier",
              opacity: 0.6,
            },
          },
          // Highlight selected
          {
            selector: ".highlighted",
            style: {
              "border-color": "#c9a96e",
              "border-width": 3,
              "z-index": 999,
              opacity: 1,
            },
          },
          {
            selector: ".dimmed",
            style: {
              opacity: 0.2,
            },
          },
          {
            selector: "node:selected",
            style: {
              "border-color": "#c9a96e",
              "border-width": 3,
            },
          },
          {
            selector: "edge:selected",
            style: {
              "line-color": "#c9a96e",
              opacity: 1,
              width: 2.5,
            },
          },
        ],
        layout: {
          name: "cose",
          animate: false,
          randomize: true,
          idealEdgeLength: 100,
          nodeOverlap: 20,
          refresh: 20,
          fit: true,
          padding: 30,
          componentSpacing: 100,
          nodeRepulsion: 400000,
          edgeElasticity: 100,
          nestingFactor: 5,
          gravity: 80,
          numIter: 1000,
          coolingFactor: 0.99,
          minTemp: 1.0,
        } as any,
        userZoomingEnabled: true,
        userPanningEnabled: true,
        boxSelectionEnabled: false,
        autounselectify: false,
      });

      // Click handler
      cy.on("tap", "node", (evt: any) => {
        const node = evt.target;
        const id = node.data("id");
        const type = node.data("type");
        onNodeClick?.(id, type);

        // Highlight connected subgraph
        cy.elements().removeClass("highlighted dimmed");
        node.addClass("highlighted");
        const connected = node.neighborhood();
        connected.addClass("highlighted");
        cy.elements().not(node).not(connected).addClass("dimmed");
      });

      cy.on("tap", (evt: any) => {
        if (evt.target === cy) {
          cy.elements().removeClass("highlighted dimmed");
        }
      });

      // Apply initial highlight
      if (highlightArtistId || highlightGalleryId) {
        const id = highlightArtistId || highlightGalleryId;
        const target = cy.$(`#${id}`);
        if (target.length) {
          target.addClass("highlighted");
          const connected = target.neighborhood();
          connected.addClass("highlighted");
          cy.elements().not(target).not(connected).addClass("dimmed");
          cy.animate({ fit: { eles: target.neighborhood().add(target), padding: 60 } }, { duration: 600 });
        }
      }

      cyRef.current = cy;
      setLoaded(true);
    });

    return () => {
      if (cyRef.current) {
        cyRef.current.destroy();
        cyRef.current = null;
      }
    };
  }, []);

  // Update highlight when props change (without full reinit)
  useEffect(() => {
    const cy = cyRef.current;
    if (!cy || !loaded) return;

    const id = highlightArtistId || highlightGalleryId;
    if (!id) {
      cy.elements().removeClass("highlighted dimmed");
      return;
    }
    const target = cy.$(`#${id}`);
    if (!target.length) return;

    cy.elements().removeClass("highlighted dimmed");
    target.addClass("highlighted");
    const connected = target.neighborhood();
    connected.addClass("highlighted");
    cy.elements().not(target).not(connected).addClass("dimmed");
    cy.animate({ fit: { eles: target.neighborhood().add(target), padding: 60 } }, { duration: 600 });
  }, [highlightArtistId, highlightGalleryId, loaded]);

  return (
    <div className="relative w-full rounded-xl overflow-hidden border border-border bg-surface"
      style={{ height }}>
      {!loaded && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-sm text-muted animate-pulse">Loading graph…</div>
        </div>
      )}
      <div ref={containerRef} className="w-full h-full" />

      {/* Legend */}
      <div className="absolute bottom-4 left-4 flex flex-col gap-1.5 bg-canvas/80 backdrop-blur-sm rounded-lg p-3 border border-border">
        <div className="text-xs text-muted font-semibold uppercase tracking-wider mb-1">Legend</div>
        <div className="flex items-center gap-2 text-xs text-subtle">
          <div className="w-5 h-5 rounded-sm bg-gold opacity-80 flex-shrink-0" />
          <span>HK Gallery</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-subtle">
          <div className="w-5 h-5 rounded-sm bg-accent opacity-80 flex-shrink-0" />
          <span>Asia Gallery</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-subtle">
          <div className="w-5 h-5 rounded-sm bg-heat3 opacity-80 flex-shrink-0" />
          <span>Global Gallery</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-subtle">
          <div className="w-5 h-5 rounded-full bg-elevated border border-border-light flex-shrink-0" />
          <span>Artist</span>
        </div>
      </div>
    </div>
  );
}
