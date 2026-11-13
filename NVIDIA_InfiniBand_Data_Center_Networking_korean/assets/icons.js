/* Lucide 1.8.0 icon subset; ISC/MIT, see lucide-LICENSE.txt. */
(() => {
  const nodes = {"search":[["path",{"d":"m21 21-4.34-4.34"}],["circle",{"cx":"11","cy":"11","r":"8"}]],"menu":[["path",{"d":"M4 5h16"}],["path",{"d":"M4 12h16"}],["path",{"d":"M4 19h16"}]],"moon":[["path",{"d":"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]],"sun":[["circle",{"cx":"12","cy":"12","r":"4"}],["path",{"d":"M12 2v2"}],["path",{"d":"M12 20v2"}],["path",{"d":"m4.93 4.93 1.41 1.41"}],["path",{"d":"m17.66 17.66 1.41 1.41"}],["path",{"d":"M2 12h2"}],["path",{"d":"M20 12h2"}],["path",{"d":"m6.34 17.66-1.41 1.41"}],["path",{"d":"m19.07 4.93-1.41 1.41"}]],"x":[["path",{"d":"M18 6 6 18"}],["path",{"d":"m6 6 12 12"}]],"chevron-right":[["path",{"d":"m9 18 6-6-6-6"}]],"arrow-up-right":[["path",{"d":"M7 7h10v10"}],["path",{"d":"M7 17 17 7"}]]};
  window.lucide = {createIcons({attrs = {}} = {}) {
    document.querySelectorAll('[data-lucide]').forEach(el => {
      const name = el.dataset.lucide;
      if (!nodes[name]) return;
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      for (const [k,v] of Object.entries({viewBox:'0 0 24 24',fill:'none',stroke:'currentColor','stroke-width':'2','stroke-linecap':'round','stroke-linejoin':'round',...attrs})) svg.setAttribute(k,v);
      svg.classList.add('lucide', 'lucide-'+name);
      for (const [tag, attributes] of nodes[name]) {
        const child = document.createElementNS(svg.namespaceURI, tag);
        Object.entries(attributes).forEach(([k,v]) => child.setAttribute(k,v));
        svg.append(child);
      }
      el.replaceWith(svg);
    });
  }};
})();

