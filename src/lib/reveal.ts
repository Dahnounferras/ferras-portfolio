// Adds `.in` to every [data-reveal] element the first time it scrolls into view.
// Shared by the tatreez, olive branch and keffiyeh motifs; safe to call many times.
let io: IntersectionObserver | undefined;

export function reveal() {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('in'));
    return;
  }
  io ??= new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io!.unobserve(e.target);
        }
      }),
    { threshold: 0.3 },
  );
  document.querySelectorAll('[data-reveal]:not(.in)').forEach((el) => io!.observe(el));
}
