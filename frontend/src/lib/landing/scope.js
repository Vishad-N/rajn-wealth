// Everything the landing scripts register (listeners, timers, frames, observers) goes through one scope,
// so leaving the page removes all of it. This also keeps React Strict Mode's double mount harmless.
export function createScope() {
  const controller = new AbortController();
  const { signal } = controller;
  const timers = new Set();
  const intervals = new Set();
  const observers = new Set();

  const tracked = (Native) =>
    class extends Native {
      constructor(callback, options) {
        super((...args) => { if (!signal.aborted) callback(...args); }, options);
        observers.add(this);
      }
    };

  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  return {
    signal,
    $: (s) => document.querySelector(s),
    $$: (s) => [...document.querySelectorAll(s)],
    calm: window.matchMedia('(prefers-reduced-motion: reduce)'),
    clamp,
    usd: (n) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
    // Small seeded generator, so decoration and simulations look the same on every load.
    rng(a) {
      return () => {
        a |= 0; a = (a + 0x6d2b79f5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    },
    bind(target, type, listener, options) {
      const opts = typeof options === 'boolean' ? { capture: options } : options;
      target?.addEventListener(type, listener, { ...opts, signal });
    },
    requestAnimationFrame: (fn) => (signal.aborted ? 0 : window.requestAnimationFrame((t) => { if (!signal.aborted) fn(t); })),
    setTimeout(fn, ms) {
      const id = window.setTimeout(() => { timers.delete(id); fn(); }, ms);
      timers.add(id);
      return id;
    },
    clearTimeout: (id) => window.clearTimeout(id),
    setInterval(fn, ms) {
      const id = window.setInterval(fn, ms);
      intervals.add(id);
      return id;
    },
    ResizeObserver: tracked(window.ResizeObserver),
    IntersectionObserver: tracked(window.IntersectionObserver),
    destroy() {
      controller.abort();
      timers.forEach((id) => window.clearTimeout(id));
      intervals.forEach((id) => window.clearInterval(id));
      observers.forEach((o) => o.disconnect());
    },
  };
}
