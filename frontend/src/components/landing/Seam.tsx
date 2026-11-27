// A chart-shaped divider. The shape is drawn on the client by lib/landing/decor.js.
export default function Seam({ kind, from, to }: { kind: string; from: string; to: string }) {
  return <div className="sep" data-k={kind} data-from={from} data-to={to} aria-hidden="true" />;
}
