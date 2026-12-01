import type { ReactElement } from "react";

export type Palette = Record<string, string>;

export function pixelRects(rows: string[], palette: Palette, dx = 0, dy = 0) {
  const rects: ReactElement[] = [];
  rows.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      const char = row[x];
      const fill = palette[char];
      let end = x + 1;
      while (row[end] === char) end++;
      if (fill) {
        rects.push(
          <rect key={`${dx},${dy},${x},${y}`} x={dx + x} y={dy + y} width={end - x} height={1} fill={fill} />,
        );
      }
      x = end;
    }
  });
  return rects;
}

type Side = "top" | "right";

export function withRim(rows: string[], body: string, rim: string, sides: Side[] = ["top", "right"]) {
  const filled = (x: number, y: number) => {
    const char = rows[y]?.[x];
    return char !== undefined && char !== ".";
  };
  const isEdge = (x: number, y: number) =>
    (sides.includes("top") && !filled(x, y - 1)) || (sides.includes("right") && !filled(x + 1, y));
  return rows.map((row, y) =>
    [...row].map((char, x) => (char === body && isEdge(x, y) ? rim : char)).join(""),
  );
}

export function spriteSize(rows: string[]) {
  return { width: Math.max(...rows.map((row) => row.length)), height: rows.length };
}

export function PixelSprite({
  rows,
  palette,
  className,
}: {
  rows: string[];
  palette: Palette;
  className?: string;
}) {
  const { width, height } = spriteSize(rows);
  return (
    <svg className={className} viewBox={`0 0 ${width} ${height}`} shapeRendering="crispEdges" aria-hidden="true">
      {pixelRects(rows, palette)}
    </svg>
  );
}
