/* ===== KapiAlgo: rysowanie schematu blokowego jako SVG =====
   KA.flowSVG(flow, { hl: idPodświetlonego, visited: Set, cls }) -> tekst <svg>. Kolory z CSS (zmienne motywu). */
(function (G) {
  'use strict';
  const KA = G.KA;
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  function shape(n, cls) {
    const x = n.x - n.w / 2, y = n.y - n.h / 2, w = n.w, h = n.h;
    const t = `<text x="${n.x}" y="${n.y + 4.5}" text-anchor="middle">${esc(n.text)}</text>`;
    const a = `class="fb fb-${n.k}${cls ? ' ' + cls : ''}" data-node="${esc(n.id)}"`;
    switch (n.k) {
      case 'start': case 'end': return `<g ${a}><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}"/>${t}</g>`;
      case 'cond': return `<g ${a}><polygon points="${n.x},${y} ${x + w},${n.y} ${n.x},${y + h} ${x},${n.y}"/>${t}</g>`;
      case 'io': { const k = 12; return `<g ${a}><polygon points="${x + k},${y} ${x + w},${y} ${x + w - k},${y + h} ${x},${y + h}"/>${t}</g>`; }
      case 'sub': return `<g ${a}><rect x="${x}" y="${y}" width="${w}" height="${h}"/><line x1="${x + 8}" y1="${y}" x2="${x + 8}" y2="${y + h}"/><line x1="${x + w - 8}" y1="${y}" x2="${x + w - 8}" y2="${y + h}"/>${t}</g>`;
      case 'ret': return `<g ${a}><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6"/>${t}</g>`;
      case 'join': return `<g ${a}><circle cx="${n.x}" cy="${n.y}" r="5"/></g>`;
      default: return `<g ${a}><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/>${t}</g>`;
    }
  }
  KA.flowSVG = function (F, o = {}) {
    const vis = o.visited || new Set();
    const edges = F.edges.map(e => {
      const d = 'M' + e.pts.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' L');
      const lab = e.label ? `<text class="fb-lab" x="${e.lab[0]}" y="${e.lab[1]}" text-anchor="${e.labR ? 'end' : 'start'}">${esc(e.label)}</text>` : '';
      return `<path class="fb-edge" d="${d}"${e.noArrow ? '' : ' marker-end="url(#fbArrow)"'}/>${lab}`;
    }).join('');
    const nodes = F.nodes.map(n => shape(n, (o.hl === n.id ? 'hl' : vis.has(n.id) ? 'vis' : ''))).join('');
    const title = F.title ? `<text class="fb-title" x="8" y="12">${esc(F.title)}</text>` : '';
    return `<svg class="flowsvg${o.cls ? ' ' + o.cls : ''}" viewBox="0 0 ${Math.ceil(F.w)} ${Math.ceil(F.h)}" width="${Math.ceil(F.w)}" height="${Math.ceil(F.h)}" xmlns="http://www.w3.org/2000/svg"><defs><marker id="fbArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="fb-arrow"/></marker></defs>${title}${edges}${nodes}</svg>`;
  };
  // styl do podglądu poza aplikacją (w aplikacji style są w css/styles.css)
  KA.FLOW_CSS = '.flowsvg{font:12.5px system-ui,sans-serif}.fb rect,.fb polygon,.fb circle{fill:#fff;stroke:#334;stroke-width:1.4}.fb-cond polygon{fill:#fff7e0}.fb-io polygon{fill:#e8f4ff}.fb-start rect,.fb-end rect{fill:#e6f7ea}.fb-join circle{fill:#334}.fb text{fill:#123}.fb-edge{fill:none;stroke:#556;stroke-width:1.4}.fb-arrow{fill:#556}.fb-lab{font-size:11px;fill:#a40;font-weight:600}.fb.hl rect,.fb.hl polygon{fill:#ffe066;stroke:#d08000;stroke-width:2.4}.fb-title{font-weight:700;fill:#345}';
})(typeof window !== 'undefined' ? window : globalThis);
if (typeof module !== 'undefined' && module.exports) module.exports = globalThis.KA;
