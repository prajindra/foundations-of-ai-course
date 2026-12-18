/* Small SVG plotting helpers for the lecture charts. No libraries.
   Colours come from CSS classes (s1..s4, muted, ink) so the theme decides them. */
(function(){
  const Viz = {};
  const f = v => (Math.round(v*10)/10).toString();
  Viz.esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  /* Frame: returns scale functions and the axes markup.
     o = {w, h, pad:[top,right,bottom,left], x:[min,max], y:[min,max], xt:[ticks], yt:[ticks], xl, yl, xf, yf, logy} */
  Viz.frame = function(o){
    const pad = o.pad || [16, 16, 44, 52], w = o.w || 560, h = o.h || 320;
    const iw = w - pad[1] - pad[3], ih = h - pad[0] - pad[2];
    const ly = v => Math.log10(Math.max(v, 1e-12));
    const X = v => pad[3] + (v - o.x[0]) / (o.x[1] - o.x[0]) * iw;
    const Y = o.logy ? v => pad[0] + ih - (ly(v) - ly(o.y[0])) / (ly(o.y[1]) - ly(o.y[0])) * ih
                     : v => pad[0] + ih - (v - o.y[0]) / (o.y[1] - o.y[0]) * ih;
    const xf = o.xf || (v => v), yf = o.yf || (v => v);
    let s = '<g class="axes">';
    (o.yt || []).forEach(t => { s += '<line class="gridline" x1="' + pad[3] + '" x2="' + (w - pad[1]) + '" y1="' + f(Y(t)) + '" y2="' + f(Y(t)) + '"/><text class="tick" x="' + (pad[3] - 8) + '" y="' + f(Y(t) + 4) + '" text-anchor="end">' + Viz.esc(yf(t)) + '</text>'; });
    (o.xt || []).forEach(t => { s += '<line class="gridline" y1="' + pad[0] + '" y2="' + (h - pad[2]) + '" x1="' + f(X(t)) + '" x2="' + f(X(t)) + '"/><text class="tick" y="' + (h - pad[2] + 18) + '" x="' + f(X(t)) + '" text-anchor="middle">' + Viz.esc(xf(t)) + '</text>'; });
    s += '<line class="axis" x1="' + pad[3] + '" x2="' + (w - pad[1]) + '" y1="' + (h - pad[2]) + '" y2="' + (h - pad[2]) + '"/>';
    s += '<line class="axis" x1="' + pad[3] + '" x2="' + pad[3] + '" y1="' + pad[0] + '" y2="' + (h - pad[2]) + '"/>';
    if(o.xl) s += '<text class="label" x="' + (pad[3] + iw / 2) + '" y="' + (h - 6) + '" text-anchor="middle">' + Viz.esc(o.xl) + '</text>';
    if(o.yl) s += '<text class="label" transform="translate(14 ' + (pad[0] + ih / 2) + ') rotate(-90)" text-anchor="middle">' + Viz.esc(o.yl) + '</text>';
    s += '</g>';
    return {X, Y, w, h, pad, iw, ih, axes: s, inv: (px, py) => [o.x[0] + (px - pad[3]) / iw * (o.x[1] - o.x[0]), o.y[0] + (pad[0] + ih - py) / ih * (o.y[1] - o.y[0])]};
  };
  /* Polyline path through points [[x,y],...] */
  Viz.path = function(F, pts, cls){
    let d = ''; let pen = false;
    pts.forEach(p => { if(!isFinite(p[1])){ pen = false; return; } d += (pen ? 'L' : 'M') + f(F.X(p[0])) + ' ' + f(F.Y(p[1])); pen = true; });
    return '<path class="line ' + (cls || 's1') + '" d="' + d + '"/>';
  };
  Viz.fn = function(F, fn, x0, x1, n, cls){
    const pts = []; for(let i = 0; i <= (n || 160); i++){ const x = x0 + (x1 - x0) * i / (n || 160); pts.push([x, fn(x)]); }
    return Viz.path(F, pts, cls);
  };
  Viz.dot = (F, x, y, cls, r) => '<circle class="dot ' + (cls || 's1') + '" cx="' + f(F.X(x)) + '" cy="' + f(F.Y(y)) + '" r="' + (r || 4.5) + '"/>';
  Viz.text = (x, y, t, cls, anchor) => '<text class="' + (cls || 'label') + '" x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + (anchor || 'start') + '">' + Viz.esc(t) + '</text>';
  /* Mount: set viewBox and content on an <svg> */
  Viz.mount = (svg, F, body) => { svg.setAttribute('viewBox', '0 0 ' + F.w + ' ' + F.h); svg.innerHTML = F.axes + body; };
  /* Slider helper: label + range + live value. Returns the input. */
  Viz.slider = function(parent, label, min, max, step, val, fmt, onInput){
    const w = document.createElement('div'); w.className = 'slider';
    const id = 'sl' + Math.random().toString(36).slice(2, 8);
    w.innerHTML = '<label for="' + id + '"><span></span> <output></output></label><input type="range" id="' + id + '">';
    w.querySelector('span').textContent = label;
    const inp = w.querySelector('input'); inp.min = min; inp.max = max; inp.step = step; inp.value = val;
    const out = w.querySelector('output'); const show = () => out.textContent = (fmt || (v => v))(+inp.value);
    inp.sync = show; show(); inp.addEventListener('input', () => { show(); onInput(+inp.value); });
    parent.appendChild(w); return inp;
  };
  /* Seeded random numbers so demos look the same each visit */
  Viz.rng = function(seed){ let s = seed >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; };
  Viz.gauss = function(r){ let u = 0, v = 0; while(!u) u = r(); while(!v) v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
  window.Viz = Viz;
})();
