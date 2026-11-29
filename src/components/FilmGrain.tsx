"use client";

import React from "react";

const LIGHT_GRAIN = `url("data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='g'><feTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='1' stitchTiles='stitch'/><feColorMatrix type='matrix' values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  1 0 0 0 -0.35'/></filter><rect width='100%' height='100%' filter='url(#g)'/></svg>"
)}")`;

const DARK_GRAIN = `url("data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='g'><feTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='1' stitchTiles='stitch'/><feColorMatrix type='matrix' values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1 0 0 0 -0.45'/></filter><rect width='100%' height='100%' filter='url(#g)'/></svg>"
)}")`;

export function FilmGrain({ intensity = 0.22 }: { intensity?: number }) {
  return (
    <div className="film-grain-overlay" aria-hidden="true">
      <div
        className="film-grain-layer film-grain-layer-1"
        style={{ backgroundImage: LIGHT_GRAIN, opacity: intensity }}
      />
      <div
        className="film-grain-layer film-grain-layer-2"
        style={{ backgroundImage: DARK_GRAIN, opacity: intensity * 0.55 }}
      />
    </div>
  );
}
