"use client";

import React, { useMemo } from "react";
import { geoGraticule, geoMercator, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import type { FeatureCollection, Geometry, LineString } from "geojson";
import indonesiaTopo from "@/data/indonesia-topo.json";
import type { OriginMapNode } from "@/lib/i18n";

const MAP_WIDTH = 760;
const MAP_HEIGHT = 360;

interface PortGeoMeta {
  coords: [number, number]; // [longitude, latitude] for d3-geo
  labelDx: number;
  labelDy: number;
  textAnchor: "start" | "end" | "middle";
  coordLabel: string;
}

const PORT_COORDS: Record<string, PortGeoMeta> = {
  IDBLW: {
    coords: [98.6833, 3.7833],
    labelDx: 10,
    labelDy: -6,
    textAnchor: "start",
    coordLabel: "3.7833°N, 98.6833°E",
  },
  IDJKT: {
    coords: [106.8861, -6.1045],
    labelDx: -10,
    labelDy: 15,
    textAnchor: "end",
    coordLabel: "6.1045°S, 106.8861°E",
  },
  IDSUB: {
    coords: [112.7333, -7.2],
    labelDx: 10,
    labelDy: 15,
    textAnchor: "start",
    coordLabel: "7.2000°S, 112.7333°E",
  },
  IDMKS: {
    coords: [119.4061, -5.1219],
    labelDx: 10,
    labelDy: 4,
    textAnchor: "start",
    coordLabel: "5.1219°S, 119.4061°E",
  },
};

// Primary inter-port maritime sourcing corridors [fromLocode, toLocode]
const SHIPPING_LANES: Array<[string, string]> = [
  ["IDBLW", "IDJKT"],
  ["IDJKT", "IDSUB"],
  ["IDSUB", "IDMKS"],
  ["IDJKT", "IDMKS"],
];

interface IndonesiaCorridorMapProps {
  nodes: OriginMapNode[];
  activeIndex: number;
  onSelect: (index: number) => void;
  ariaLabel: string;
}

export function IndonesiaCorridorMap({
  nodes,
  activeIndex,
  onSelect,
  ariaLabel,
}: IndonesiaCorridorMapProps) {
  const activeNode = nodes[activeIndex] ?? nodes[0];

  const { graticulePath, neighborPaths, indonesiaPath, projectedPorts, lanePaths } = useMemo(() => {
    const topo = indonesiaTopo as unknown as Topology<{
      indonesia: GeometryCollection;
      neighbors: GeometryCollection;
    }>;

    const indonesiaGeo = feature(topo, topo.objects.indonesia) as FeatureCollection<Geometry>;
    const neighborsGeo = feature(topo, topo.objects.neighbors) as FeatureCollection<Geometry>;

    const projection = geoMercator().fitExtent(
      [
        [24, 24],
        [MAP_WIDTH - 24, MAP_HEIGHT - 28],
      ],
      indonesiaGeo
    );

    const pathGen = geoPath(projection);
    const graticule = geoGraticule().step([5, 5]);

    const graticuleD = pathGen(graticule()) ?? "";
    const indonesiaD = pathGen(indonesiaGeo) ?? "";
    const neighborDs = neighborsGeo.features.map((f, idx) => ({
      id: String(f.id ?? idx),
      d: pathGen(f) ?? "",
    }));

    const ports = nodes.map((node, idx) => {
      const meta = PORT_COORDS[node.unLocode];
      const pt = meta ? projection(meta.coords) : null;
      return {
        idx,
        node,
        meta,
        x: pt ? pt[0] : 0,
        y: pt ? pt[1] : 0,
      };
    });

    const lanes = SHIPPING_LANES.map(([fromCode, toCode]) => {
      const fromMeta = PORT_COORDS[fromCode];
      const toMeta = PORT_COORDS[toCode];
      if (!fromMeta || !toMeta) return null;
      const line: LineString = {
        type: "LineString",
        coordinates: [fromMeta.coords, toMeta.coords],
      };
      return {
        key: `${fromCode}-${toCode}`,
        fromCode,
        toCode,
        d: pathGen(line) ?? "",
      };
    }).filter((l): l is NonNullable<typeof l> => Boolean(l && l.d));

    return {
      graticulePath: graticuleD,
      neighborPaths: neighborDs,
      indonesiaPath: indonesiaD,
      projectedPorts: ports,
      lanePaths: lanes,
    };
  }, [nodes]);

  const activeMeta = PORT_COORDS[activeNode.unLocode];

  return (
    <figure className="w-full space-y-0">
      <div className="w-full border border-[var(--rule-light)] bg-[var(--surface-canvas)] rounded-none overflow-hidden">
        <svg
          viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
          className="block w-full h-auto"
          role="img"
          aria-label={ariaLabel}
        >
          {/* Subtle 5° Mercator Graticule */}
          <path
            d={graticulePath}
            fill="none"
            stroke="rgba(13, 30, 49, 0.06)"
            strokeWidth={0.5}
          />

          {/* Neighboring Landmasses (muted context) */}
          <g fill="#EFECE5" stroke="#DDD7CB" strokeWidth={0.5}>
            {neighborPaths.map((neighbor) => (
              <path key={neighbor.id} d={neighbor.d} />
            ))}
          </g>

          {/* Indonesia Archipelago (Natural Earth 1:50m) */}
          <path
            d={indonesiaPath}
            fill="#E6E0D4"
            stroke="#B8B0A0"
            strokeWidth={0.75}
            strokeLinejoin="round"
          />

          {/* Inter-Port Maritime Corridors */}
          <g fill="none">
            {lanePaths.map((lane) => {
              const isConnectedToActive =
                lane.fromCode === activeNode.unLocode || lane.toCode === activeNode.unLocode;
              return (
                <path
                  key={lane.key}
                  d={lane.d}
                  stroke={isConnectedToActive ? "var(--accent)" : "rgba(13, 30, 49, 0.22)"}
                  strokeWidth={isConnectedToActive ? 1 : 0.75}
                />
              );
            })}
          </g>

          {/* Interactive Port Markers */}
          <g>
            {projectedPorts.map(({ idx, node, meta, x, y }) => {
              if (!meta) return null;
              const active = idx === activeIndex;
              return (
                <g
                  key={node.unLocode}
                  role="button"
                  tabIndex={0}
                  aria-pressed={active}
                  aria-label={`${node.unLocode} — ${node.name}`}
                  onClick={() => onSelect(idx)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onSelect(idx);
                    }
                  }}
                  className="cursor-pointer group"
                >
                  {/* Generous invisible hit area for touch/pointer accuracy */}
                  <circle cx={x} cy={y} r={16} fill="transparent" />

                  {/* Crisp 4px radius circular port pin (zero glow, zero animation) */}
                  <circle
                    cx={x}
                    cy={y}
                    r={4}
                    fill={active ? "var(--accent)" : "var(--ink-primary)"}
                    stroke="var(--surface-canvas)"
                    strokeWidth={1.5}
                  />

                  {/* Non-overlapping IBM Plex Mono UN/LOCODE label */}
                  <text
                    x={x + meta.labelDx}
                    y={y + meta.labelDy}
                    textAnchor={meta.textAnchor}
                    fill={active ? "var(--accent)" : "var(--ink-primary)"}
                    fontSize={11}
                    fontWeight={active ? 500 : 400}
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontVariantNumeric: "tabular-nums",
                      letterSpacing: "0.06em",
                    }}
                  >
                    {node.unLocode}
                  </text>
                </g>
              );
            })}
          </g>
        </svg>
      </div>

      {/* 1px Bottom Cartographic Metadata Caption */}
      <figcaption className="py-2.5 border-b border-[var(--rule-light)] flex flex-wrap items-center justify-between gap-2 font-data text-[11px] uppercase tracking-[0.08em] text-[var(--ink-muted)]">
        <span>
          {activeNode.unLocode} · {activeMeta?.coordLabel}
        </span>
        <span>MERCATOR · NATURAL EARTH 1:50M</span>
      </figcaption>
    </figure>
  );
}
