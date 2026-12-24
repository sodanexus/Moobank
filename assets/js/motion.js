// Mouvement : arrivée des vues et indicateur d'onglet. Aucune logique métier ici.
(() => {
  const app = document.getElementById('mainApp');
  const panels = [...document.querySelectorAll('.tab-panel')];
  const nav = document.getElementById('mainTabs');
  if (!app || !nav) return;

  let timer;
  let shown = null;
  const enter = () => {
    const panel = app.classList.contains('hidden') ? null : panels.find(p => p.classList.contains('active'));
    if (panel === shown) return;
    shown = panel;
    clearTimeout(timer);
    panels.forEach(p => p.classList.remove('mb-enter'));
    if (!panel) return;
    panel.classList.add('mb-enter');
    timer = setTimeout(() => panel.classList.remove('mb-enter'), 1400);
  };

  const indicator = document.createElement('span');
  indicator.className = 'tab-indicator';
  indicator.setAttribute('aria-hidden', 'true');
  nav.prepend(indicator);
  const place = () => {
    const tab = nav.querySelector('.tab-btn.active');
    if (!tab || !tab.offsetWidth) return;
    indicator.style.width = `${tab.offsetWidth}px`;
    indicator.style.height = `${tab.offsetHeight}px`;
    indicator.style.transform = `translate(${tab.offsetLeft}px, ${tab.offsetTop}px)`;
    nav.classList.add('has-indicator');
  };

  const watch = new MutationObserver(() => { enter(); place(); });
  [app, ...panels, ...nav.querySelectorAll('.tab-btn')].forEach(el =>
    watch.observe(el, { attributes: true, attributeFilter: ['class'] }));
  if (window.ResizeObserver) new ResizeObserver(place).observe(nav);
  enter();
  place();
})();
