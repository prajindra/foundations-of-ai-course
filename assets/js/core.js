document.querySelectorAll('link[rel=preload][as=style]').forEach(l=>{ l.rel = 'stylesheet'; });
/* Shared engine for interactive self-paced courses: progress, adaptive path, quizzes, widgets.
   No build step or external libraries; works on GitHub Pages and when opened locally. */
(function(){
  const Course = {};
  Course.init = function(cfg){
    document.querySelectorAll('table.compare').forEach(t=>{ const h = [...t.rows[0].cells].map(c=>c.textContent); [...t.rows].slice(1).forEach(r=>[...r.cells].forEach((c,i)=>c.dataset.label = h[i])); });
    Course.cfg = cfg; // {id, title, lessons:[{id,title,href,mins}]}
    Course.key = 'aicourse:' + cfg.id;
    try{ Course.s = JSON.parse(localStorage.getItem(Course.key)) || {}; }catch(e){ Course.s = {}; }
    Course.s.done = Course.s.done || {};
    Course.s.path = Course.s.path || {};
    Course.applyRole();
    Course.bindFlips();
    Course.renderProgress();
  };
  Course.save = function(){ try{ localStorage.setItem(Course.key, JSON.stringify(Course.s)); }catch(e){} Course.renderProgress(); };
  Course.reset = function(){ Course.s = {done:{}, path:{}}; Course.save(); location.reload(); };
  Course.pct = function(){
    const items = Course.cfg.lessons.map(l=>l.id).concat(['diagnostic','assessment']);
    const n = items.filter(i=>Course.s.done[i]).length;
    return Math.round(100*n/items.length);
  };
  Course.renderProgress = function(){
    const bar = document.querySelector('.progressbar>span');
    if(bar){ bar.style.transform = 'scaleX(' + (Course.pct()/100) + ')'; bar.parentElement.title = Course.pct() + '% complete'; }
    document.querySelectorAll('[data-pct]').forEach(e=>e.textContent = Course.pct() + '%');
  };
  Course.markDone = function(id){ Course.s.done[id] = true; Course.save(); };

  /* Role-specific content: elements with data-role="student|engineer|professional" */
  Course.roles = {student:'Student', engineer:'Engineer', professional:'Manager or policy'};
  Course.applyRole = function(){
    const r = Course.s.role;
    document.querySelectorAll('[data-role]').forEach(el=>{
      el.style.display = (!r || el.dataset.role === r) ? '' : 'none';
    });
    document.querySelectorAll('[data-role-name]').forEach(el=>el.textContent = r ? Course.roles[r] : 'All roles');
  };

  /* Flip cards: .flip > .inner > .face.front + .face.back */
  Course.bindFlips = function(){
    document.querySelectorAll('.flip').forEach(f=>{
      if(f.dataset.bound) return; f.dataset.bound = 1;
      f.setAttribute('tabindex','0'); f.setAttribute('role','button');
      const t = ()=>f.classList.toggle('on');
      f.addEventListener('click', t);
      f.addEventListener('keydown', e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); t(); }});
    });
  };

  /* Quiz component.
     questions: [{q, opts:[...], a:index, why:"explanation", tag:"l2"}]
     opts.mode: "instant" (feedback on click) */
  Course.quiz = function(el, questions, opts){
    opts = opts || {};
    let answered = 0, correct = 0; const byTag = {};
    el.innerHTML = '';
    questions.forEach((item, qi)=>{
      const box = document.createElement('div'); box.className = 'q card';
      const h = document.createElement('div'); h.innerHTML = '<strong>' + (qi+1) + '.</strong> ';
      const qt = document.createElement('span'); qt.textContent = item.q; h.appendChild(qt); box.appendChild(h);
      const o = document.createElement('div'); o.className = 'opts';
      item.opts.forEach((txt, oi)=>{
        const lab = document.createElement('label'); lab.className = 'opt';
        const r = document.createElement('input'); r.type = 'radio'; r.name = (opts.name||'q') + qi;
        const sp = document.createElement('span'); sp.textContent = txt;
        lab.appendChild(r); lab.appendChild(sp); o.appendChild(lab);
        r.addEventListener('change', ()=>{
          if(box.classList.contains('answered')) return;
          box.classList.add('answered'); answered++;
          const ok = oi === item.a; if(ok) correct++;
          if(item.tag){ byTag[item.tag] = byTag[item.tag] || {c:0,n:0}; byTag[item.tag].n++; if(ok) byTag[item.tag].c++; }
          o.querySelectorAll('input').forEach(i=>i.disabled = true);
          if(!opts.hideFeedback){
            lab.classList.add(ok ? 'correct' : 'wrong');
            o.children[item.a].classList.add('correct');
          }
          fb.innerHTML = (opts.hideFeedback ? '<span class="muted">Answer recorded.</span>' : (ok ? '<strong>Correct.</strong> ' : '<strong>Not quite.</strong> ')) ;
          if(!opts.hideFeedback && item.why){ const w = document.createElement('span'); w.textContent = item.why; fb.appendChild(w); }
          if(answered === questions.length && opts.onDone) opts.onDone({correct, total:questions.length, byTag});
        });
      });
      box.appendChild(o);
      const fb = document.createElement('div'); fb.className = 'fb'; box.appendChild(fb);
      el.appendChild(box);
    });
  };

  /* Click-to-sort activity (keyboard and touch friendly alternative to drag and drop).
     items: [{t:"text", bin:"binId", why:""}], bins: [{id, label, color}] */
  Course.sorter = function(el, items, bins, onDone){
    el.innerHTML = '';
    const pool = document.createElement('div'); pool.className = 'chips panel';
    const info = document.createElement('p'); info.className = 'muted'; info.style.width = '100%';
    info.textContent = 'Click a scenario, then click the box it belongs in.';
    const binWrap = document.createElement('div'); binWrap.className = 'grid g4';
    const fb = document.createElement('div'); fb.className = 'callout'; fb.style.display = 'none';
    let sel = null, placed = 0, right = 0;
    items.forEach(it=>{
      const c = document.createElement('span'); c.className = 'chip'; c.textContent = it.t; c.tabIndex = 0;
      c.addEventListener('click', ()=>{ if(c.dataset.placed) return; pool.querySelectorAll('.chip').forEach(x=>x.classList.remove('sel')); c.classList.add('sel'); sel = {c, it}; });
      c.addEventListener('keydown', e=>{ if(e.key==='Enter') c.click(); });
      pool.appendChild(c);
    });
    bins.forEach(b=>{
      const d = document.createElement('div'); d.className = 'bin'; d.tabIndex = 0;
      d.style.borderColor = b.color || '';
      const h = document.createElement('h4'); h.textContent = b.label; h.style.color = b.color || ''; d.appendChild(h);
      d.addEventListener('click', ()=>{
        if(!sel) return;
        const ok = sel.it.bin === b.id; placed++; if(ok) right++;
        sel.c.classList.remove('sel'); sel.c.classList.add(ok ? 'ok' : 'no'); sel.c.dataset.placed = 1;
        d.appendChild(sel.c);
        fb.style.display = 'block'; fb.className = 'callout ' + (ok ? 'tip' : 'warn');
        fb.textContent = (ok ? 'Correct. ' : 'Not quite: this belongs in "' + bins.find(x=>x.id===sel.it.bin).label + '". ') + (sel.it.why || '');
        sel = null;
        if(placed === items.length){ const s = document.createElement('p'); s.innerHTML = '<strong>You placed ' + right + ' of ' + items.length + ' correctly.</strong>'; fb.appendChild(s); if(onDone) onDone(right, items.length); }
      });
      d.addEventListener('keydown', e=>{ if(e.key==='Enter') d.click(); });
      binWrap.appendChild(d);
    });
    pool.prepend(info);
    el.appendChild(pool); el.appendChild(binWrap); el.appendChild(fb);
  };

  /* Tabs: .tabs > .tab[data-tab], panels [data-panel] */
  Course.tabs = function(root){
    const tabs = root.querySelectorAll('.tab'), panels = root.querySelectorAll('[data-panel]');
    const show = id=>{ tabs.forEach(t=>t.classList.toggle('on', t.dataset.tab===id)); panels.forEach(p=>p.style.display = p.dataset.panel===id ? '' : 'none'); };
    tabs.forEach(t=>{ t.tabIndex = 0; t.addEventListener('click', ()=>show(t.dataset.tab)); t.addEventListener('keydown', e=>{ if(e.key==='Enter') show(t.dataset.tab); }); });
    if(tabs[0]) show(tabs[0].dataset.tab);
  };

  /* Lesson footer: path badge, completion button and next link */
  Course.lessonFooter = function(lessonId){
    const i = Course.cfg.lessons.findIndex(l=>l.id===lessonId);
    const badge = document.getElementById('path-badge');
    if(badge){
      const p = Course.s.path[lessonId];
      badge.className = 'pill ' + (p || '');
      badge.textContent = p === 'review' ? 'Your path: quick review (you already know much of this)' : p === 'core' ? 'Your path: core lecture (study in full)' : 'Take the diagnostic to personalise your path';
    }
    const btn = document.getElementById('complete');
    if(btn){
      const upd = ()=>{ if(Course.s.done[lessonId]){ btn.textContent = 'Lecture complete'; btn.classList.add('ghost'); } };
      upd(); btn.addEventListener('click', ()=>{ Course.markDone(lessonId); upd(); });
    }
    const nav = document.getElementById('lesson-nav');
    if(nav){
      const prev = i > 0 ? Course.cfg.lessons[i-1] : null, next = i < Course.cfg.lessons.length-1 ? Course.cfg.lessons[i+1] : null;
      const a1 = document.createElement('a'); a1.className = 'btn ghost';
      a1.href = prev ? prev.href : 'index.html'; a1.textContent = prev ? 'Previous lecture' : 'Course home'; if(prev) a1.title = prev.title;
      const a2 = document.createElement('a'); a2.className = 'btn';
      a2.href = next ? next.href : 'exam.html'; a2.textContent = next ? 'Next lecture' : 'Final exam'; if(next) a2.title = next.title;
      nav.appendChild(a1); nav.appendChild(a2);
    }
  };
  /* Standard lecture set-up: path badge, quick-review note, footer navigation. */
  Course.lecture = function(id){
    Course.lessonFooter(id);
    const rb = document.getElementById('review-box');
    if(rb && Course.s.path[id] === 'review') rb.hidden = false;
  };

  /* Numeric problem set.
     problems: [{q, ans, tol (absolute), unit, hint, sol (HTML string written by the author)}] */
  Course.numeric = function(el, problems, id){
    el.innerHTML = '';
    let solved = 0;
    problems.forEach((p, i)=>{
      const box = document.createElement('div'); box.className = 'q card problem';
      const h = document.createElement('div'); h.innerHTML = '<strong>Problem ' + (i+1) + '.</strong> ' + p.q; box.appendChild(h);
      const row = document.createElement('div'); row.className = 'answer-row';
      const inp = document.createElement('input'); inp.type = 'text'; inp.inputMode = 'decimal'; inp.setAttribute('aria-label', 'Your answer to problem ' + (i+1)); inp.placeholder = 'Your answer';
      const unit = document.createElement('span'); unit.className = 'muted'; unit.textContent = p.unit || '';
      const chk = document.createElement('button'); chk.className = 'btn small'; chk.textContent = 'Check';
      const sol = document.createElement('button'); sol.className = 'btn ghost small'; sol.textContent = 'Show worked solution';
      row.append(inp, unit, chk, sol); box.appendChild(row);
      const fb = document.createElement('div'); fb.className = 'fb'; box.appendChild(fb);
      const ws = document.createElement('div'); ws.className = 'solution'; ws.hidden = true; ws.innerHTML = p.sol; box.appendChild(ws);
      const check = ()=>{
        const v = parseFloat(String(inp.value).replace(/,/g,'').replace(/%$/,''));
        box.classList.add('answered');
        if(isNaN(v)){ fb.textContent = 'Enter a number first.'; return; }
        const ok = Math.abs(v - p.ans) <= (p.tol != null ? p.tol : Math.max(1e-6, Math.abs(p.ans)*0.01));
        fb.innerHTML = ok ? '<strong>Correct.</strong> ' : '<strong>Not yet.</strong> ';
        fb.append(ok ? 'Well done.' : (p.hint || 'Check your working, or open the worked solution.'));
        if(ok && !box.dataset.ok){ box.dataset.ok = 1; solved++; if(id){ Course.s.ps = Course.s.ps || {}; Course.s.ps[id] = Math.max(Course.s.ps[id]||0, solved); Course.save(); } }
      };
      chk.addEventListener('click', check);
      inp.addEventListener('keydown', e=>{ if(e.key==='Enter') check(); });
      sol.addEventListener('click', ()=>{ ws.hidden = !ws.hidden; sol.textContent = ws.hidden ? 'Show worked solution' : 'Hide worked solution'; if(!ws.hidden) Course.typeset(ws); });
      el.appendChild(box);
    });
    Course.typeset(el);
  };

  /* Maths: KaTeX auto-render when the CDN script has loaded; raw TeX stays readable otherwise. */
  Course.typeset = function(el){
    if(window.renderMathInElement){
      try{ window.renderMathInElement(el || document.body, {delimiters:[{left:'$$',right:'$$',display:true},{left:'\\(',right:'\\)',display:false}], throwOnError:false}); }catch(e){}
    }
  };
  document.addEventListener('DOMContentLoaded', ()=>{ if(window.renderMathInElement) Course.typeset(document.body); });
  window.addEventListener('load', ()=>Course.typeset(document.body));

  /* Read a colour token, for canvas drawing. */
  Course.token = function(name){ return getComputedStyle(document.documentElement).getPropertyValue(name).trim(); };

  window.Course = Course;
})();
