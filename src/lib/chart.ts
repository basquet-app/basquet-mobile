export type Point = [number, number];

export function scalePoints(values: number[], width: number, height: number, pad: number): Point[] {
  if (!values.length) return [];
  const min = Math.min(...values);
  const max = Math.max(...values) === min ? min + 1 : Math.max(...values);
  return values.map((v, i) => [
    values.length < 2 ? 0 : (i / (values.length - 1)) * width,
    pad + (1 - (v - min) / (max - min)) * (height - pad * 2),
  ]);
}

// Catmull-Rom spline expressed as cubic Bezier segments
export function smoothPath(points: Point[]) {
  if (points.length < 2) return "";
  const f = (v: number) => v.toFixed(1);
  let d = `M${f(points[0][0])} ${f(points[0][1])}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] ?? p2;
    const c = [
      p1[0] + (p2[0] - p0[0]) / 6,
      p1[1] + (p2[1] - p0[1]) / 6,
      p2[0] - (p3[0] - p1[0]) / 6,
      p2[1] - (p3[1] - p1[1]) / 6,
      p2[0],
      p2[1],
    ];
    d += ` C${c.map(f).join(" ")}`;
  }
  return d;
}

export function areaPath(line: string, width: number, height: number) {
  return line ? `${line} L${width} ${height} L0 ${height} Z` : "";
}
