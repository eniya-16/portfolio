export function initForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const btn = form.querySelector('[type=submit]');
    const orig = btn.textContent;
    btn.textContent = 'Sending…'; btn.disabled = true;
    // 🔌 Replace with: fetch('https://formspree.io/f/YOUR_ID', { method:'POST', ... })
    await new Promise(r => setTimeout(r, 1200));
    btn.textContent = '✓ Sent!'; btn.style.background = 'linear-gradient(135deg,#22c55e,#16a34a)';
    form.reset();
    setTimeout(() => { btn.textContent = orig; btn.style.background = ''; btn.disabled = false; }, 3000);
  });
}