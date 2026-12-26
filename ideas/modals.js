/* Case-file modal renderer. Depends on modals-data.js (window.PROJECTS, window.ARCHIVE). */
(function(){
  const ORDER = ['flir','porsche','hmi','mbux','govase'];
  const P = window.PROJECTS || {};
  let root = null, lastFocus = null;

  function figure(f){
    const cls = ['m-fig', f.cls || ''].join(' ').trim();
    return `<figure class="${cls}"><img src="${f.src}" alt="${f.alt || f.cap || ''}" loading="lazy">${f.cap ? `<figcaption>${f.cap}</figcaption>` : ''}</figure>`;
  }

  function head(m){
    const logo = m.logo
      ? `<span class="m-logo ${m.logoCls || ''}"><img src="${m.logo}" alt=""></span>`
      : (m.logoText ? `<span class="m-logo"><span class="m-logotext">${m.logoText}</span></span>` : '');
    return `<div class="m-head">
      ${logo}
      <div class="m-crumb"><b>${m.crumb}</b></div>
      <button class="m-x" type="button" data-close aria-label="Close" title="Close (Esc)">✕</button>
    </div>`;
  }

  function foot(nextId, buildingId){
    const next = nextId && P[nextId];
    const b = buildingId && (window.BUILDINGS || {})[buildingId];
    return `<div class="m-foot">
      <div class="who"><b>Anderson Yang</b> · <a href="${window.LINKS.mail}" style="color:inherit">andersonyang0412@gmail.com</a></div>
      <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap; justify-content:flex-end">
        ${b ? `<button class="m-btn ghost" type="button" data-open="${buildingId}">← ${b.short || b.title}</button>` : ''}
        ${next ? `<button class="m-btn ghost" type="button" data-open="${nextId}">Next: ${next.title} →</button>` : ''}
        <button class="m-btn" type="button" data-close>Back to the map</button>
      </div>
    </div>`;
  }

  function projectHTML(id){
    const m = P[id];
    const heroCls = 'm-heroimg ' + ((m.hero && m.hero.cls) || '');
    const idx = ORDER.indexOf(id);
    const nextId = idx >= 0 ? ORDER[(idx + 1) % ORDER.length] : null;
    const isAbout = id === 'about';

    let html = head(m);
    html += `<div class="m-scroll">`;
    html += `<div class="m-hero">
      <div>
        <div class="m-eyebrow">${m.kind}</div>
        <h1 class="m-title">${m.title}</h1>
        ${m.sub ? `<div class="m-sub">${m.sub}</div>` : ''}
        <p class="m-sum">${m.summary}</p>
        ${m.tags ? `<div class="m-tags">${m.tags.map(t => `<span class="m-tag">${t}</span>`).join('')}</div>` : ''}
        ${m.meta ? `<div class="m-meta">${m.meta.map(x => `<div><b>${x.k}</b>${x.v}</div>`).join('')}</div>` : ''}
        ${m.links ? `<div class="m-cta">${m.links.map(l => `<a class="m-btn${l.ghost ? ' ghost' : ''}" href="${l.href}"${l.ext ? ' target="_blank" rel="noopener"' : ''}>${l.label}</a>`).join('')}${isAbout ? `<a class="m-btn ghost" href="${window.LINKS.li}" target="_blank" rel="noopener">LinkedIn ↗</a>` : ''}</div>` : ''}
      </div>
      ${m.hero ? `<div class="${heroCls}"><img src="${m.hero.src}" alt="${m.hero.alt || ''}"></div>` : ''}
    </div>`;

    if(m.stats){
      html += `<div class="m-stats">${m.stats.map(s => `<div class="m-stat"><b>${s.t}</b><span>${s.s}</span></div>`).join('')}</div>`;
    }

    if(m.points){
      html += `<div class="m-sec"><h2 class="m-sec-h">${m.bodyTitle || m.pointsTitle || 'Overview'}</h2>
        <div class="${isAbout ? '' : 'm-two'}">
          <ul class="m-points">${m.points.map(p => `<li>${p}</li>`).join('')}</ul>
          ${m.note ? `<div class="m-note">${m.note}</div>` : ''}
        </div>
      </div>`;
    }

    if(m.facts){
      html += `<div class="m-facts">${m.facts.map(f => `<div class="m-fact"><span class="em">${f.em}</span><div><b>${f.t}</b><span>${f.s}</span></div></div>`).join('')}</div>`;
    }

    if(m.gallery){
      html += `<div class="m-sec"><h2 class="m-sec-h">${m.galleryTitle || 'Gallery'}</h2>
        <div class="m-gallery ${m.galleryCls || ''}">${m.gallery.map(figure).join('')}</div>
      </div>`;
    }

    html += foot(isAbout ? 'flir' : nextId, m.building);
    html += `</div>`;
    return html;
  }

  function archiveHTML(){
    const cards = (window.ARCHIVE || []).map(a => {
      if(a.live){
        return `<button class="ar-card live" id="ar-${a.id}" type="button" data-open="${a.id}">
          <span class="ar-badge">Case file</span>
          <img src="${a.img}" alt="" loading="lazy">
          <div class="ar-c"><div class="ar-k"><span>${a.yr}</span><span>→</span></div><div class="ar-t">${a.t}</div><div class="ar-s">${a.s}</div></div>
        </button>`;
      }
      return `<div class="ar-card dim" id="ar-${a.id}">
        <span class="ar-badge">Archived</span>
        <img src="${a.img}" alt="" loading="lazy">
        <div class="ar-c"><div class="ar-k"><span>${a.yr}</span></div><div class="ar-t">${a.t}</div><div class="ar-s">${a.s}</div></div>
      </div>`;
    }).join('');
    return `<div class="m-head">
        <span class="m-logo"><span class="m-logotext">AY</span></span>
        <div class="m-crumb"><b>Work / Archive</b></div>
        <button class="m-x" type="button" data-close aria-label="Close" title="Close (Esc)">✕</button>
      </div>
      <div class="m-scroll">
        <div class="m-eyebrow">Archive</div>
        <h1 class="m-title" style="font-size:30px">Every project, kept.</h1>
        <p class="m-sum" style="max-width:62ch">The highlights below open as full case files. The earlier student and side projects are preserved here as they were — no longer front and center, but still part of the story.</p>
        <div class="ar-grid">${cards}</div>
        <div class="ar-legend"><span><i></i>Case file — opens full write-up</span><span>Archived — kept for the record</span></div>
        <div class="m-foot">
          <div class="who"><b>Anderson Yang</b> · <a href="${window.LINKS.mail}" style="color:inherit">andersonyang0412@gmail.com</a></div>
          <button class="m-btn" type="button" data-close>Back to the map</button>
        </div>
      </div>`;
  }

  /* building sheet: clicking a building on the map reveals the projects inside it */
  function buildingHTML(id){
    const b = (window.BUILDINGS || {})[id]; if(!b) return null;
    const cards = b.items.map(it => `<button class="ar-card live" type="button" data-open="${it.id}">
        <span class="ar-badge">Case file</span>
        <img src="${it.img}" alt="" loading="lazy">
        <div class="ar-c"><div class="ar-k"><span>${it.meta || ''}</span><span>→</span></div><div class="ar-t">${it.t}</div><div class="ar-s">${it.s}</div></div>
      </button>`).join('');
    return `<div class="m-head">
        <span class="m-logo ${b.logoCls || ''}"><img src="${b.logo}" alt=""></span>
        <div class="m-crumb"><b>${b.crumb}</b></div>
        <button class="m-x" type="button" data-close aria-label="Close" title="Close (Esc)">✕</button>
      </div>
      <div class="m-scroll">
        <div class="m-eyebrow">${b.kind}</div>
        <h1 class="m-title" style="font-size:32px">${b.title}</h1>
        ${b.sub ? `<div class="m-sub">${b.sub}</div>` : ''}
        <p class="m-sum" style="max-width:62ch">${b.summary}</p>
        <div class="m-sec">
          <h2 class="m-sec-h">Inside this building — ${b.items.length} project${b.items.length === 1 ? '' : 's'}</h2>
          <div class="ar-grid few">${cards}</div>
        </div>
        ${b.note ? `<div class="m-note" style="margin-top:20px; max-width:62ch">${b.note}</div>` : ''}
        <div class="m-foot">
          <div class="who"><b>Anderson Yang</b> · <a href="${window.LINKS.mail}" style="color:inherit">andersonyang0412@gmail.com</a></div>
          <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap; justify-content:flex-end">
            <button class="m-btn ghost" type="button" data-open="archive">All ${(window.ARCHIVE || []).length} projects →</button>
            <button class="m-btn" type="button" data-close>Back to the map</button>
          </div>
        </div>
      </div>`;
  }

  function bodyFor(id){
    if(id === 'archive') return archiveHTML();
    if((window.BUILDINGS || {})[id]) return buildingHTML(id);
    if(P[id]) return projectHTML(id);
    return null;
  }

  function paint(id, push){
    const html = bodyFor(id);
    if(!html) return false;
    if(!root){
      root = document.createElement('div');
      root.className = 'm-backdrop';
      root.setAttribute('role', 'dialog');
      root.setAttribute('aria-modal', 'true');
      root.addEventListener('mousedown', e => { if(e.target === root) close(); });
      document.body.appendChild(root);
    }
    lastFocus = document.activeElement;
    root.innerHTML = `<div class="m-sheet">${html}</div>`;
    root.dataset.id = id;
    document.body.classList.add('modal-open');
    const sc = root.querySelector('.m-scroll');
    if(sc) sc.scrollTop = 0;
    try{ const q = +new URLSearchParams(location.search).get('scroll'); if(q && sc) sc.scrollTop = q; }catch(e){}
    /* deep link to one archive card: ?modal=archive&item=matt */
    if(push === false && id === 'archive'){
      try{
        const it = new URLSearchParams(location.search).get('item');
        const el = it && root.querySelector('#ar-' + it.replace(/[^a-z0-9-]/gi, ''));
        if(el){ el.classList.add('ar-hit'); el.scrollIntoView({block:'center'}); setTimeout(()=>el.classList.remove('ar-hit'), 3200); }
      }catch(e){}
    }
    const x = root.querySelector('.m-x');
    if(x) x.focus({preventScroll:true});
    if(push !== false) syncURL(id);
    return true;
  }

  function syncURL(id){
    try{
      const u = new URL(location.href);
      if(id) u.searchParams.set('modal', id); else u.searchParams.delete('modal');
      if(id !== 'archive') u.searchParams.delete('item');
      history.replaceState(null, '', u.toString());
    }catch(e){}
  }

  function open(id, push){
    return paint(id, push);
  }

  function close(){
    if(!root) return;
    const id = root.dataset.id;
    root.remove();
    root = null;
    document.body.classList.remove('modal-open');
    syncURL(null);
    if(lastFocus && document.contains(lastFocus) && id) {
      const back = document.querySelector(`[data-open="${id}"]`);
      if(back) back.focus({preventScroll:true});
    }
  }

  document.addEventListener('click', e => {
    const opener = e.target.closest('[data-open]');
    if(opener){
      e.preventDefault();
      open(opener.dataset.open);
      return;
    }
    if(e.target.closest('[data-close]')) close();
  });

  document.addEventListener('keydown', e => {
    if(e.key === 'Escape' && root) close();
  });

  window.MODALS = { open, close, get id(){ return root ? root.dataset.id : null; } };

  /* deep link: ?modal=porsche */
  function fromQuery(){
    try{
      const id = new URLSearchParams(location.search).get('modal');
      if(id) open(id, false);
    }catch(e){}
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fromQuery);
  else fromQuery();
})();
