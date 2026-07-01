export function initTyped() {
  const el = document.getElementById('typed');
  if (!el) return;
  const words = ['Full-Stack Developer','Problem Solver','Open Source Contributor','Backend Engineer','UI Craftsman'];
  let wi = 0, ci = 0, del = false;
  function tick() {
    const w = words[wi];
    el.textContent = del ? w.slice(0, --ci) : w.slice(0, ++ci);
    if (!del && ci === w.length) { del = true; return setTimeout(tick, 1800); }
    if (del && ci === 0)         { del = false; wi = (wi+1) % words.length; }
    setTimeout(tick, del ? 52 : 88);
  }
  setTimeout(tick, 1000);
}