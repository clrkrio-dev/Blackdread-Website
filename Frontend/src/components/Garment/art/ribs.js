// Path data for a row of vertical rib lines: one line every `step` from x0 to x1.
export function ribs(x0, x1, step, y0, y1) {
  let d = '';
  for (let x = x0; x <= x1; x += step) d += `M${x} ${y0}L${x} ${y1}`;
  return d;
}
