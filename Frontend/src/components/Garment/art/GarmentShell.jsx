/**
 * The shared base of every garment drawing: cloth colour, side shading, a top-to-bottom fade
 * and a faint rim light. Each garment passes its outline `d`, its details as children,
 * and optionally `back` (drawn behind the body, like a hood) or a `transform`.
 * The #gShade and #gFade gradients live in <SvgDefs />.
 */
export default function GarmentShell({ d, back = null, transform, children }) {
  const body = (
    <>
      {back}
      <path className="gb" d={d} />
      <path d={d} fill="url(#gShade)" />
      <path d={d} fill="url(#gFade)" />
      {children}
      <path className="s-rim" d={d} />
    </>
  );

  return (
    <svg className="gsvg" viewBox="0 0 400 440" aria-hidden="true" focusable="false">
      {transform ? <g transform={transform}>{body}</g> : body}
    </svg>
  );
}
