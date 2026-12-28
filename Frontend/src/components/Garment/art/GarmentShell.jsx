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
