// A flat-topped hexagon the HRMS titles travel around, evenly spaced by distance.
export function hexCorners(cx, cy, rx, ry) {
  return [[rx, 0], [rx / 2, ry], [-rx / 2, ry], [-rx, 0], [-rx / 2, -ry], [rx / 2, -ry]].map(([x, y]) => [cx + x, cy + y]);
}

// `turn` is the share of one full lap, clockwise from the right-hand corner.
export function pointOnPolygon(corners, turn) {
  const edges = corners.map((from, i) => {
    const to = corners[(i + 1) % corners.length];
    return { from, to, length: Math.hypot(to[0] - from[0], to[1] - from[1]) };
  });
  let distance = (((turn % 1) + 1) % 1) * edges.reduce((sum, edge) => sum + edge.length, 0);
  const edge = edges.find((item) => {
    if (distance <= item.length) return true;
    distance -= item.length;
    return false;
  }) || edges[0];
  const along = distance / edge.length;
  return [edge.from[0] + (edge.to[0] - edge.from[0]) * along, edge.from[1] + (edge.to[1] - edge.from[1]) * along];
}
