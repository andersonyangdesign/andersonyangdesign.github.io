/* Case-file modal renderer. Depends on modals-data.js (window.PROJECTS, window.BUILDINGS, window.ARCHIVE). */
(function(){
  const ORDER = ['flir','porsche','porsche-exp','av','hmi','mbux','govase'];
  const P = window.PROJECTS || {};
  const B = window.BUILDINGS || {};
  let root = null, lastFocus = null, pendingItem = null;

  const esc = s => String(s == null ? '' : s).replace(/&(?!#?\w+;)/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');

  function figure(f){
    const cls = ['mg-fig', f.cls || ''].join(' ').trim();
    return `<figure class="${cls}"><img src="${f.src}" alt="${esc(f.alt || f.cap || '')}" loading="lazy">${f.cap ? `<figcaption>${f.cap}</figcaption>` : ''}</figure>`;
  }

  /* a figure group: 1–3 columns on a chosen surface (dark / soft / cool / none) */
  function group(g){
    const cols = Math.max(1, Math.min(3, g.cols || 2));
    const cls = ['mg', 'c' + cols, 'th-' + (g.theme || 'none')];
    if(g.auto) cls.push('auto');
    if(g.contain || g.fit === 'contain') cls.push('contain');
    if(g.bare) cls.push('bare');
    const style = [];
    if(g.ar) style.push(`--ar:${g.ar}`);
    if(g.maxH) style.push(`--mh:${g.maxH}px`);
    return `<div class="${cls.join(' ')}"${style.length ? ` style="${style.join(';')}"` : ''}>${(g.figs || []).map(figure).join('')}</div>`;
  }

  function stats(list, cls){
    return `<div class="m-stats${cls ? ' ' + cls : ''}">${list.map(s => `<div class="m-stat">${s.n ? `<span class="m-stat-n">${s.n}</span>` : ''}<b>${s.t}</b><span>${s.s}</span></div>`).join('')}</div>`;
  }

  function cardBlock(c){
    const cols = Math.max(1, Math.min(3, c.cols || 2));
    return `<div class="m-cards c${cols}">${c.items.map(it => `<div class="m-card"><b>${it.t}</b><span>${it.s}</span></div>`).join('')}</div>`;
  }

  function quoteBlock(q){
    return `<div class="m-quotes">${q.map(x => `<blockquote class="m-quote"><p>“${x.text}”</p><cite>${x.by}</cite></blockquote>`).join('')}</div>`;
  }

  /* the Porsche deck: a warm "screening room" band so the dark slides feel at home */
  function deckBlock(d){
    const slides = d.slides || [];
    return `<div class="m-deck">
      <div class="m-deck-h"><span class="m-deck-k">${d.title || 'Deck'}</span><span class="m-deck-m">${d.meta || ''}</span></div>
      <div class="m-deck-grid c${Math.min(2, slides.length)}">
        ${slides.map((s, i) => `<figure class="m-slide">
          <span class="m-slide-n">${String(i + 1).padStart(2, '0')}</span>
          <div class="m-slide-im"><img src="${s.src}" alt="${esc(s.cap || '')}" loading="lazy"></div>
          ${s.cap ? `<figcaption>${s.cap}</figcaption>` : ''}
        </figure>`).join('')}
      </div>
    </div>`;
  }

  function section(s){
    let h = `<section class="m-story-sec">`;
    h += `<div class="m-sec-head"><span class="m-sec-n">${s.n || ''}</span><span class="m-sec-k">${s.k || ''}</span></div>`;
    if(s.h) h += `<h2 class="m-story-h">${s.h}</h2>`;
    if(s.p) h += s.p.map(x => `<p class="m-p">${x}</p>`).join('');
    if(s.cards) h += cardBlock(s.cards);
    if(s.chips) h += `<div class="m-chips">${s.chips.map(c => `<span>${c}</span>`).join('')}</div>`;
    if(s.groups) for(const g of s.groups) if(g) h += group(g);
    if(s.quotes) h += quoteBlock(s.quotes);
    if(s.after) h += `<p class="m-p">${s.after}</p>`;
    if(s.aside) h += `<div class="m-aside">${s.aside}</div>`;
    if(s.deck) h += deckBlock(s.deck);
    h += `</section>`;
    return h;
  }

  function heroBlock(m){
    const hero = m.hero;
    if(!hero) return '';
    const cls = ['m-heroimg'];
    if(hero.type === 'flir') {
      return `<div class="m-heroimg flir" role="img" aria-label="${esc(hero.alt || '')}">
        <img class="flir-ui" src="assets/platform-thermography-report.png" alt="">
        <img class="flir-cam" src="assets/flir-ix.webp" alt="">
      </div>`;
    }
    cls.push('th-' + (hero.theme || 'dark'));
    if(hero.fit === 'contain') cls.push('contain');
    if(hero.ratio === 'auto') cls.push('auto');
    else if(hero.ratio) cls.push('ratio');
    const style = hero.ratio && hero.ratio !== 'auto' ? ` style="aspect-ratio:${hero.ratio}"` : '';
    return `<div class="${cls.join(' ')}"${style}><img src="${hero.src}" alt="${esc(hero.alt || '')}"></div>`;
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

  function who(){
    return `<div class="who"><b>Anderson Yang</b> · <a href="${window.LINKS.mail}" style="color:inherit">andersonyang0412@gmail.com</a></div>`;
  }

  function foot(nextId, buildingId, offerArchive){
    const next = nextId && P[nextId];
    const b = buildingId && B[buildingId];
    return `<div class="m-foot">
      ${who()}
      <div class="m-foot-btns">
        ${b ? `<button class="m-btn ghost" type="button" data-open="${buildingId}">← ${b.short || b.title}</button>` : ''}
        ${offerArchive ? `<button class="m-btn ghost" type="button" data-open="archive">All ${(window.ARCHIVE || []).length} projects →</button>` : ''}
        ${next ? `<button class="m-btn ghost" type="button" data-open="${nextId}">Next: ${next.title} →</button>` : ''}
        <button class="m-btn" type="button" data-close>Back to the map</button>
      </div>
    </div>`;
  }

  function projectHTML(id){
    const m = P[id];
    const idx = ORDER.indexOf(id);
    const nextId = idx >= 0 ? ORDER[(idx + 1) % ORDER.length] : (id !== 'about' ? 'flir' : 'flir');
    const isAbout = id === 'about';
    const hasHero = !!m.hero;

    let html = head(m);
    html += `<div class="m-scroll">`;
    html += `<div class="m-hero${hasHero ? '' : ' noimg'}">
      <div class="m-hero-tx">
        <div class="m-eyebrow">${m.kind}</div>
        <h1 class="m-title">${m.title}</h1>
        ${m.sub ? `<div class="m-sub">${m.sub}</div>` : ''}
        <p class="m-sum">${m.summary}</p>
        ${m.tags ? `<div class="m-tags">${m.tags.map(t => `<span class="m-tag">${t}</span>`).join('')}</div>` : ''}
        ${m.meta ? `<div class="m-meta">${m.meta.map(x => `<div><b>${x.k}</b>${x.v}</div>`).join('')}</div>` : ''}
        ${(m.links || isAbout) ? `<div class="m-cta">${(m.links || []).map(l => `<a class="m-btn${l.ghost ? ' ghost' : ''}" href="${l.href}"${l.ext ? ' target="_blank" rel="noopener"' : ''}>${l.label}</a>`).join('')}${isAbout ? `<a class="m-btn ghost" href="${window.LINKS.li}" target="_blank" rel="noopener">LinkedIn ↗</a><a class="m-btn ghost" href="${window.LINKS.gh}" target="_blank" rel="noopener">GitHub ↗</a>` : ''}</div>` : ''}
      </div>
      ${heroBlock(m)}
    </div>`;

    if(m.stats) html += stats(m.stats);

    if(m.story){
      html += `<div class="m-story">` + m.story.map(section).join('') + `</div>`;
    }

    if(m.points){
      html += `<div class="m-sec"><h2 class="m-sec-h">${m.bodyTitle || 'Overview'}</h2>
        <ul class="m-points">${m.points.map(p => `<li>${p}</li>`).join('')}</ul>
      </div>`;
    }

    if(m.facts){
      html += `<div class="m-facts">${m.facts.map(f => `<div class="m-fact"><span class="em">${f.em}</span><div><b>${f.t}</b><span>${f.s}</span></div></div>`).join('')}</div>`;
    }

    if(m.gallery){
      html += `<div class="m-sec"><h2 class="m-sec-h">${m.galleryTitle || 'Gallery'}</h2>
        <div class="mg c3 th-none m-gallery">${m.gallery.map(figure).join('')}</div>
      </div>`;
    }

    if(m.note) html += `<div class="m-note">${m.note}</div>`;

    html += foot(nextId, m.building, isAbout);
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
          ${who()}
          <button class="m-btn" type="button" data-close>Back to the map</button>
        </div>
      </div>`;
  }

  /* building sheet: clicking a building on the map reveals the projects inside it.
     Every project is a full-width horizontal feature row — a single project fills the sheet. */
  function bRow(it, archived){
    if(archived){
      return `<button class="b-feat archive" type="button" data-open="archive" data-item="${it.id}">
        <span class="b-feat-im"><img src="${it.img}" alt="" loading="lazy"></span>
        <span class="b-feat-tx">
          <span class="b-feat-k"><span>${it.yr || ''}</span><span>Archived · opens in the archive →</span></span>
          <span class="b-feat-t">${it.t}</span>
          <span class="b-feat-s">${it.s}</span>
        </span>
      </button>`;
    }
    return `<button class="b-feat" type="button" data-open="${it.id}">
      <span class="b-feat-im"><img src="${it.img}" alt="" loading="lazy"></span>
      <span class="b-feat-tx">
        <span class="b-feat-k"><span>${it.meta || ''}</span><span class="b-feat-go">Open case file →</span></span>
        <span class="b-feat-t">${it.t}</span>
        <span class="b-feat-s">${it.s}</span>
      </span>
    </button>`;
  }

  function buildingHTML(id){
    const b = B[id]; if(!b) return null;
    const groups = b.groups || [];
    let total = 0;
    const body = groups.map((g, gi) => {
      const archived = g.layout === 'archive';
      total += g.items.length;
      const logo = g.logo ? `<span class="b-g-logo"><img src="${g.logo}" alt=""></span>` : '';
      let h = `<div class="b-group${gi === 0 ? ' first' : ''}">
        <div class="b-group-h">
          ${logo}
          <div class="b-group-ht"><b>${g.title}</b><span>${g.meta || ''}</span></div>
          <span class="b-group-n">${g.items.length} project${g.items.length === 1 ? '' : 's'}</span>
        </div>`;
      if(archived){
        h += `<div class="b-arch-grid">${g.items.map(it => bRow(it, true)).join('')}</div>`;
      } else {
        h += `<div class="b-feats">${g.items.map(it => bRow(it, false)).join('')}</div>`;
      }
      h += `</div>`;
      return h;
    }).join('');

    return `<div class="m-head">
        <span class="m-logo ${b.logoCls || ''}"><img src="${b.logo}" alt=""></span>
        <div class="m-crumb"><b>${b.crumb}</b></div>
        <button class="m-x" type="button" data-close aria-label="Close" title="Close (Esc)">✕</button>
      </div>
      <div class="m-scroll">
        <div class="m-eyebrow">${b.kind}</div>
        <h1 class="m-title" style="font-size:32px">${b.title}</h1>
        ${b.sub ? `<div class="m-sub">${b.sub}</div>` : ''}
        <p class="m-sum" style="max-width:70ch">${b.summary}</p>
        ${body}
        ${b.note ? `<div class="m-note" style="margin-top:22px; max-width:70ch">${b.note}</div>` : ''}
        <div class="m-foot">
          ${who()}
          <div class="m-foot-btns">
            <button class="m-btn ghost" type="button" data-open="archive">All ${(window.ARCHIVE || []).length} projects →</button>
            <button class="m-btn" type="button" data-close>Back to the map</button>
          </div>
        </div>
      </div>`;
  }

  function bodyFor(id){
    if(id === 'archive') return archiveHTML();
    if(B[id]) return buildingHTML(id);
    if(P[id]) return projectHTML(id);
    return null;
  }

  function highlightItem(item){
    if(!root || !item) return;
    const el = root.querySelector('#ar-' + item.replace(/[^a-z0-9-]/gi, ''));
    if(!el) return;
    el.classList.add('ar-hit');
    el.scrollIntoView({block:'center'});
    setTimeout(() => el.classList.remove('ar-hit'), 3200);
  }

  function paint(id, push, item){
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
    if(id === 'archive' && item){
      /* wait one frame so layout exists before scrolling to the card */
      requestAnimationFrame(() => highlightItem(item));
    }
    const x = root.querySelector('.m-x');
    if(x) x.focus({preventScroll:true});
    if(push !== false) syncURL(id, item);
    return true;
  }

  function syncURL(id, item){
    try{
      const u = new URL(location.href);
      if(id) u.searchParams.set('modal', id); else u.searchParams.delete('modal');
      if(id === 'archive' && item) u.searchParams.set('item', item); else u.searchParams.delete('item');
      if(id) u.searchParams.delete('scroll');
      history.replaceState(null, '', u.toString());
    }catch(e){}
  }

  function open(id, push, item){
    return paint(id, push, item);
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
      open(opener.dataset.open, true, opener.dataset.item || null);
      return;
    }
    if(e.target.closest('[data-close]')) close();
  });

  document.addEventListener('keydown', e => {
    if(e.key === 'Escape' && root) close();
  });

  window.MODALS = { open, close, get id(){ return root ? root.dataset.id : null; } };

  /* deep link: ?modal=porsche  ·  ?modal=archive&item=matt  ·  ?modal=b-gatech */
  function fromQuery(){
    try{
      const q = new URLSearchParams(location.search);
      const id = q.get('modal');
      if(id) open(id, false, q.get('item'));
    }catch(e){}
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fromQuery);
  else fromQuery();
})();
