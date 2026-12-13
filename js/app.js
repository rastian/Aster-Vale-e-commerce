/* Aster & Vale — storefront behaviour
   All UI state lives in the URL query string so every state is capturable:
   see README.md → "State URLs". */
(() => {
  'use strict';

  /* ---------------- Catalogue ----------------
     photo: a free Unsplash photo (hotlinked, resized on the fly — see photoURL()).
     img:   the local SVG, kept as the offline fallback. Credits render in the footer. */
  const PRODUCTS = [
    { id: 'alba-wool-coat', name: 'Alba Wool Coat', price: 240, material: 'wool', materialLabel: 'Double-faced merino wool', category: 'clothing', colour: 'camel', colourLabel: 'Camel', sizes: ['XS', 'S', 'M', 'L'], low: ['M'], soldOut: ['XS'], tag: 'New', img: 'assets/alba.svg',
      photo: { id: 'photo-1539533113208-f6df8cc8b543', by: 'Bundo Kim', at: 'bundo' },
      desc: 'A dropped-shoulder coat in double-faced merino from a Tyrolean mill. Unlined, so it falls close and light; horn buttons; a run of sixty.',
      details: { Fibre: '100% merino wool', 'Made in': 'Łódź, Poland', Run: '60 pieces', Care: 'Brush, air, dry clean rarely' } },
    { id: 'sol-rib-knit', name: 'Sol Rib Knit', price: 128, material: 'wool', materialLabel: 'Fine lambswool rib', category: 'clothing', colour: 'clay', colourLabel: 'Clay', sizes: ['XS', 'S', 'M', 'L'], low: [], img: 'assets/sol.svg',
      photo: { id: 'photo-1594201528586-d65994606d74', by: 'Alessia C.', at: 'alessiac_jpg' },
      desc: 'A fine-gauge rib in lambswool, knitted in one piece so there are no side seams. Sits at the hip; the neck is wide enough to layer.',
      details: { Fibre: '100% lambswool', 'Made in': 'Berlin, Germany', Run: '50 pieces', Care: 'Hand wash cool, dry flat' } },
    { id: 'mira-slip-dress', name: 'Mira Slip Dress', price: 165, material: 'silk', materialLabel: 'Sandwashed mulberry silk', category: 'clothing', colour: 'ink', colourLabel: 'Ink', sizes: ['XS', 'S', 'M', 'L'], low: ['XS'], img: 'assets/mira.svg',
      photo: { id: 'photo-1618037208874-021263b58d69', by: 'Filipp Romanovski', at: 'filipp_roman_photography' },
      desc: 'Bias-cut in sandwashed mulberry silk with a matte hand. Adjustable straps, no closures. Wear alone or under the Sol knit.',
      details: { Fibre: '100% mulberry silk', 'Made in': 'Berlin, Germany', Run: '40 pieces', Care: 'Hand wash cool, hang to dry' } },
    { id: 'vale-leather-bag', name: 'Vale Leather Bag', price: 190, material: 'leather', materialLabel: 'Vegetable-tanned leather', category: 'objects', colour: 'ink', colourLabel: 'Ink', sizes: ['One size'], low: [], tag: 'Last few', img: 'assets/vale.svg',
      photo: { id: 'photo-1758542988969-39a10168b2ce', by: 'Kimia Kazemi', at: 'kimick' },
      desc: 'A soft, unlined tote in vegetable-tanned leather from a family tannery outside Florence. It darkens and softens with wear.',
      details: { Material: 'Vegetable-tanned cowhide', 'Made in': 'Florence, Italy', Run: '45 pieces', Care: 'Condition twice a year' } },
    { id: 'ines-cotton-shirt', name: 'Ines Cotton Shirt', price: 95, material: 'cotton', materialLabel: 'Brushed organic cotton', category: 'clothing', colour: 'bone', colourLabel: 'Bone', sizes: ['S', 'M', 'L'], low: [], soldOut: ['S'], img: 'assets/ines.svg',
      photo: { id: 'photo-1752825609278-f9696bc9d7bd', by: 'Reistor', at: 'reistor' },
      desc: 'A generous shirt in brushed organic cotton with a soft collar and corozo buttons. Long enough to tuck or leave.',
      details: { Fibre: '100% organic cotton', 'Made in': 'Łódź, Poland', Run: '60 pieces', Care: 'Machine wash cool' } },
    { id: 'noor-linen-trouser', name: 'Noor Linen Trouser', price: 140, material: 'linen', materialLabel: 'Heavy Normandy linen', category: 'clothing', colour: 'olive', colourLabel: 'Olive', sizes: ['S', 'M', 'L'], low: ['L'], img: 'assets/noor.svg',
      photo: { id: 'photo-1789110519338-8b8d7f35872a', by: 'Engin Akyurt', at: 'enginakyurt' },
      desc: 'A wide, pleated trouser in heavy undyed-then-dyed Normandy linen. Elasticated at the back of the waist only.',
      details: { Fibre: '100% linen', 'Made in': 'Berlin, Germany', Run: '50 pieces', Care: 'Machine wash cool, line dry' } },
    { id: 'lune-wool-throw', name: 'Lune Wool Throw', price: 210, material: 'wool', materialLabel: 'Brushed merino wool', category: 'objects', colour: 'bone', colourLabel: 'Bone', sizes: ['One size'], low: [], img: 'assets/lune.svg',
      photo: { id: 'photo-1640794334953-47993ef59351', by: 'Kadarius Seegars', at: 'kseegars' },
      desc: 'A brushed merino throw woven on a 1960s loom, finished with a hand-knotted fringe. 140 × 200 cm.',
      details: { Fibre: '100% merino wool', 'Made in': 'Tyrol, Austria', Run: '40 pieces', Care: 'Air, spot clean' } },
    { id: 'tove-linen-apron', name: 'Tove Linen Apron', price: 64, material: 'linen', materialLabel: 'Washed linen', category: 'objects', colour: 'clay', colourLabel: 'Clay', sizes: ['One size'], low: [], img: 'assets/tove.svg',
      photo: { id: 'photo-1729774092713-3366cf46531d', by: 'Golden Horn Bridge', at: 'goldenhornbridge' },
      desc: 'A cross-back apron in washed linen with two deep pockets. Made from the offcuts of the Noor trouser.',
      details: { Fibre: '100% linen', 'Made in': 'Berlin, Germany', Run: '60 pieces', Care: 'Machine wash cool' } },
  ];
  /* Help & pages the search can answer — people search "returns" or "repair" as often as "wool". */
  const PAGES = [
    { title: 'Delivery & returns', text: 'EU delivery €8, complimentary over €150. Ships in 2–4 working days; 30-day returns.', href: '?view=contact#delivery', terms: 'delivery shipping ship post postage returns return refund exchange' },
    { title: 'Repairs', text: 'Anything we made, we repair — for life, for free, in the atelier.', href: '?view=contact#repairs', terms: 'repair repairs mend mending fix alteration alterations' },
    { title: 'Sizing & fit', text: 'XS to L, cut generously. Chest and waist in centimetres.', href: '?view=contact#sizing', terms: 'size sizes sizing fit measurements chest waist guide' },
    { title: 'Contact', text: 'Write, call or come by. Linienstraße 142, Thu–Sat 12–19h.', href: '?view=contact', terms: 'contact email phone telephone call visit address opening hours shop berlin' },
    { title: 'About the atelier', text: 'Fewer things, made properly — who we are and who makes what.', href: '?view=about', terms: 'about story atelier makers workshops who made where' },
    { title: 'Newsletter', text: 'Notes from the atelier, once a month, with early access to each edition.', href: './#newsletter', terms: 'newsletter subscribe notes edition early access' },
    { title: 'Imprint & privacy', text: 'Company details, privacy notice and terms of sale.', href: '?view=legal', terms: 'imprint impressum privacy datenschutz terms legal gmbh company cookies' },
    { title: 'Journal', text: 'Notes from the atelier: the mill, the workshop, repair day.', href: '?view=journal', terms: 'journal notes read article stories mill workshop lodz tyrol merino repair day' },
  ];
  /* Journal — short notes from the atelier. Photos reuse the credited page imagery. */
  const JOURNAL = [
    { slug: 'wool', date: 'November 2024', title: 'Where the merino comes from', photo: { id: 'photo-1634120455427-d4db69777fdc', fallback: 'assets/editorial-1.svg', alt: 'Folds of camel and undyed merino cloth catching soft window light' },
      standfirst: 'A mill in the Tyrol that has spun since 1931, and why double-faced cloth takes twice as long.',
      body: ['The Alba coat begins as two cloths woven together on the same loom, face to face, so there is no lining to add and nothing to come unstitched. The mill we buy from has done this since 1931 and still runs a few of the slower looms because the hand of the cloth is better for it.', 'Merino from the mill arrives in bolts of about forty metres. One bolt is one run of Alba coats: forty to sixty depending on sizes. When it is gone, the next edition starts with the next bolt — which is why a size that sells through is not re-cut.', 'We visit twice a year. Not to inspect so much as to understand what is possible next: a heavier weight for Edition 05, a clay dye that holds in merino without harsh mordants.'],
      related: ['alba-wool-coat', 'sol-rib-knit', 'lune-wool-throw'] },
    { slug: 'lodz', date: 'October 2024', title: 'A day at the Łódź workshop', photo: { id: 'photo-1737337677995-25114f88ac5e', fallback: 'assets/editorial-2.svg', alt: 'Hands hand-stitching a cream cotton garment in the atelier' },
      standfirst: 'Six people, two floors, and the tailoring that turns our patterns into coats and shirts.',
      body: ['Łódź was a textile city before it was anything else, and the workshop we work with sits in a courtyard that once held a thread mill. Six people cut and sew for us — the same six, edition after edition, which is why the collars land the same way each time.', 'We send patterns, cloth and a sample. They send back a first piece for us to wear for a week before the run is cut. If the pocket sits wrong on a bicycle, we hear about it then, not from a customer later.', 'We pay on delivery, not on ninety-day terms. It is a small thing and it is the whole relationship.'],
      related: ['alba-wool-coat', 'ines-cotton-shirt'] },
    { slug: 'repairs', date: 'September 2024', title: 'Repair day: what comes back, and how we mend it', photo: { id: 'photo-1646270968349-dafd9f758e93', fallback: 'assets/hero.svg', alt: 'Folded knits in camel, clay and cream stacked on a bone-coloured table' },
      standfirst: 'Every Thursday the back room fills with pieces that have been worn hard. Here is what we see most.',
      body: ['Cuffs first — knits wear at the wrist before anywhere else, so we re-knit the rib rather than patch it. Then pulled threads in the Sol, which we draw back through with a blunt needle; then buttons, which we keep in a drawer sorted by edition.', 'Coat linings are the big jobs. Alba has none, by design, so it is usually a seam or a pocket bag. A Mira that has caught on a ring gets a near-invisible weave if the silk allows it.', 'Repairs are free for life. Bring the piece in on a Thursday to Saturday, or post it after writing to us — most things are back with you in two to three weeks.'],
      related: ['sol-rib-knit', 'mira-slip-dress'] },
  ];
  const journalBySlug = (slug) => JOURNAL.find((j) => j.slug === slug);
  /* Page imagery (hero + editorial) — same source, credited alongside the products. */
  const PAGE_PHOTOS = [
    { id: 'photo-1646270968349-dafd9f758e93', by: 'Meg MacDonald', at: 'missmeg_mac' },
    { id: 'photo-1634120455427-d4db69777fdc', by: 'Kateryna Hliznitsova', at: 'kate_gliz' },
    { id: 'photo-1737337677995-25114f88ac5e', by: 'BBC Creative', at: 'bethbapchurch' },
  ];

  /* ---------------- Product imagery ----------------
     Unsplash resizes and crops server-side: fit=crop + w/h gives a 4:5 frame at any width,
     auto=format serves WebP/AVIF where supported. A delegated error handler swaps in the
     local SVG if the network image fails, so every state still renders offline. */
  const UNSPLASH = 'https://images.unsplash.com/';
  const photoURL = (photo, w, ratio = 1.25) => `${UNSPLASH}${photo.id}?auto=format&fit=crop&w=${w}&h=${Math.round(w * ratio)}&q=80`;
  function productImg(p, { alt = '', sizes = '25vw', widths = [320, 480, 640, 960], lazy = true } = {}) {
    const srcset = widths.map((w) => `${photoURL(p.photo, w)} ${w}w`).join(', ');
    return `<img src="${photoURL(p.photo, widths[1] || widths[0])}" srcset="${srcset}" sizes="${sizes}" width="600" height="750" alt="${esc(alt)}"${lazy ? ' loading="lazy"' : ''} data-fallback="${p.img}">`;
  }
  document.addEventListener('error', (e) => {
    const img = e.target;
    if (!(img instanceof HTMLImageElement) || !img.dataset.fallback) return;
    if (img.parentElement instanceof HTMLPictureElement) $$('source', img.parentElement).forEach((s) => s.remove());
    img.removeAttribute('srcset'); img.removeAttribute('sizes');
    img.src = img.dataset.fallback; delete img.dataset.fallback;
  }, true);
  const HOME_IDS = ['alba-wool-coat', 'sol-rib-knit', 'mira-slip-dress', 'vale-leather-bag'];
  const FACETS = ['material', 'category', 'colour'];
  const FREE_SHIPPING = 150;

  const byId = (id) => PRODUCTS.find((p) => p.id === id);
  const money = (n) => `€${n.toLocaleString('en-IE')}`;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* ---------------- URL state ---------------- */
  const params = () => new URLSearchParams(location.search);
  function setParams(changes, { push = false } = {}) {
    const p = params();
    Object.entries(changes).forEach(([k, v]) => {
      if (k === '__hash') return;
      if (v === null || v === undefined || v === false) p.delete(k);
      else p.set(k, v);
    });
    const qs = p.toString();
    const url = location.pathname + (qs ? `?${qs}` : '') + (changes.__hash !== undefined ? changes.__hash : location.hash);
    history[push ? 'pushState' : 'replaceState'](null, '', url);
    sync();
  }

  /* ---------------- Dialogs ---------------- */
  const dlg = {
    menu: $('#menu'), search: $('#search'), quickview: $('#quickview'), bag: $('#bag'),
  };
  const DIALOG_KEYS = {
    menu: ['menu'], search: ['search'], quickview: ['quickview', 'size', 'guide'], bag: ['bag', 'item'],
  };
  const anyDialogOpen = () => Object.values(dlg).some((d) => d.open);

  function openDialog(d) {
    if (d.open) return;
    d.__opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    d.showModal();
    const target = $('[data-autofocus]', d) || $('button:not([data-action="close"]), a[href], input', d) || $('button', d);
    if (target) target.focus({ preventScroll: true });
  }
  function closeDialog(d) { if (d.open) d.close(); }

  Object.entries(dlg).forEach(([name, d]) => {
    d.addEventListener('close', () => {
      const p = params();
      // Only clean the URL when the user closed the dialog (its primary key is still present).
      // When sync() closes it because the URL already moved on (e.g. quick view → bag=added
      // carrying size=M), the URL is authoritative and must not be touched.
      const dirty = p.has(DIALOG_KEYS[name][0]);
      if (dirty) {
        const changes = Object.fromEntries(DIALOG_KEYS[name].map((k) => [k, null]));
        if (name === 'bag') changes.size = p.has('quickview') ? p.get('size') : null;
        setParams(changes);
      }
      if (!anyDialogOpen() && d.__opener && document.contains(d.__opener)) d.__opener.focus({ preventScroll: true });
      d.__opener = null;
    });
    // click on the backdrop (the dialog element itself) closes
    d.addEventListener('mousedown', (e) => { if (e.target === d) d.__backdrop = true; });
    d.addEventListener('click', (e) => { if (e.target === d && d.__backdrop) d.close(); d.__backdrop = false; });
  });

  /* ---------------- Rendering: product cards ---------------- */
  function cardHTML(p) {
    const tag = p.tag ? `<span class="tag">${esc(p.tag)}</span>` : '';
    return `
      <li class="card">
        <div class="frame">
          ${productImg(p, { alt: `${p.name} in ${p.colourLabel.toLowerCase()}`, sizes: '(max-width: 760px) 50vw, (max-width: 1100px) 33vw, 25vw' })}
          ${tag}
          <button class="quick" type="button" data-quickview="${p.id}" aria-haspopup="dialog" aria-label="Quick view: ${esc(p.name)}">Quick view</button>
        </div>
        <div class="card-meta">
          <h3 class="card-name"><a href="?quickview=${p.id}" data-quickview="${p.id}">${esc(p.name)}</a></h3>
          <span class="card-price">${money(p.price)}</span>
        </div>
        <p class="card-sub">${esc(p.materialLabel)} · ${esc(p.colourLabel)}</p>
      </li>`;
  }
  $('[data-home-grid]').innerHTML = HOME_IDS.map((id) => cardHTML(byId(id))).join('');

  /* Photo credits (Unsplash licence: attribution appreciated, not required) */
  (() => {
    const seen = new Set();
    const credits = [...PRODUCTS.map((p) => p.photo), ...PAGE_PHOTOS]
      .filter((ph) => !seen.has(ph.at) && seen.add(ph.at))
      .map((ph) => `<a href="https://unsplash.com/@${esc(ph.at)}?utm_source=aster_and_vale&utm_medium=referral" rel="noopener">${esc(ph.by)}</a>`);
    $('[data-photo-credits]').innerHTML = `Photography via <a href="https://unsplash.com/?utm_source=aster_and_vale&utm_medium=referral" rel="noopener">Unsplash</a>: ${credits.join(', ')}.`;
  })();

  /* ---------------- Views ----------------
     `?view=` picks one top-level view; anything unknown (or absent) is the homepage. */
  const views = { home: $('[data-view="home"]'), collection: $('[data-view="collection"]'), journal: $('[data-view="journal"]'), about: $('[data-view="about"]'), contact: $('[data-view="contact"]'), legal: $('[data-view="legal"]') };
  const VIEW_TITLES = { home: 'Aster & Vale — Made slowly. Worn often.', journal: 'Journal — Aster & Vale', about: 'About — Aster & Vale', contact: 'Contact — Aster & Vale', legal: 'Imprint, privacy & terms — Aster & Vale' };
  const currentView = (p) => (views[p.get('view')] ? p.get('view') : 'home');
  const OVERLAY_KEYS = { menu: null, search: null, quickview: null, size: null, guide: null, bag: null, item: null };
  const RESET_KEYS = { view: null, filters: null, material: null, category: null, colour: null, notice: null, entry: null, newsletter: null, contact: null, topic: null, ...OVERLAY_KEYS };
  // An element can be scrolled to only when it is not inside a hidden view.
  const hashTarget = (hash) => {
    const el = hash && hash.length > 1 && document.getElementById(hash.slice(1));
    return el && !el.closest('[data-view][hidden]') ? el : null;
  };

  /* ---------------- Collection ---------------- */
  const filtersEl = $('#filters');

  function activeFilters(p) {
    const f = {};
    FACETS.forEach((k) => { f[k] = (p.get(k) || '').split(',').filter(Boolean); });
    return f;
  }
  function matches(prod, f, skip) {
    return FACETS.every((k) => k === skip || f[k].length === 0 || f[k].includes(prod[k]));
  }

  function renderCollection(p) {
    const f = activeFilters(p);
    const cat = f.category.length === 1 ? f.category[0] : null;
    const titles = { clothing: ['Clothing', 'Layers in wool, silk, cotton and linen — cut in runs of forty to sixty.'], objects: ['Objects', 'Things for the home and the hand, made by workshops we visit.'] };
    const [title, lede] = titles[cat] || ['New In', 'Edition 04 — everything from the winter run.'];
    $('[data-collection-title]').textContent = title;
    $('[data-crumb]').textContent = title;
    $('[data-collection-lede]').textContent = lede;
    document.title = `${title} — Aster & Vale`;

    // A stale or mistyped product link lands here with notice=not-found (see sync()).
    $('[data-collection-notice]').hidden = p.get('notice') !== 'not-found';

    const open = p.get('filters') === 'open';
    filtersEl.hidden = !open;
    $('[data-collection-body]').classList.toggle('has-filters', open);
    $('[data-action="toggle-filters"]').setAttribute('aria-expanded', String(open));

    $$('input[type="checkbox"]', filtersEl).forEach((cb) => { cb.checked = f[cb.name].includes(cb.value); });
    $$('[data-n]', filtersEl).forEach((el) => {
      const [k, v] = el.dataset.n.split(':');
      el.textContent = PRODUCTS.filter((pr) => pr[k] === v && matches(pr, f, k)).length;
    });

    const chips = [];
    FACETS.forEach((k) => f[k].forEach((v) => chips.push({ k, v })));
    $('[data-chips]').innerHTML = chips.map(({ k, v }) => `
      <span class="chip">${esc(v[0].toUpperCase() + v.slice(1))}
        <button type="button" data-remove-filter="${k}:${v}" aria-label="Remove filter ${esc(v)}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>
        </button></span>`).join('') + (chips.length > 1 ? `<button class="chip-clear" type="button" data-action="clear-filters">Clear all</button>` : '');

    const results = PRODUCTS.filter((pr) => matches(pr, f));
    $('[data-count]').textContent = `${results.length} ${results.length === 1 ? 'piece' : 'pieces'}`;
    $('[data-collection-grid]').innerHTML = results.length
      ? results.map(cardHTML).join('')
      : `<li class="empty"><p class="h3">Nothing matches that combination.</p><p class="muted">Try removing a filter, or browse the whole edition.</p><button class="btn btn-ghost" type="button" data-action="clear-filters">Clear filters</button></li>`;
  }

  /* ---------------- Journal ---------------- */
  const journalPhoto = (ph, { sizes, widths = [480, 720, 1080, 1400], ratio = 0.75, lazy = true }) => {
    const url = (w) => `${UNSPLASH}${ph.id}?auto=format&fit=crop&w=${w}&h=${Math.round(w * ratio)}&q=80`;
    return `<img src="${url(widths[1])}" srcset="${widths.map((w) => `${url(w)} ${w}w`).join(', ')}" sizes="${sizes}" width="800" height="${Math.round(800 * ratio)}" alt="${esc(ph.alt)}"${lazy ? ' loading="lazy"' : ''} data-fallback="${ph.fallback}">`;
  };
  $('[data-journal-index]').innerHTML = JOURNAL.map((j) => `
    <li class="journal-card">
      <a href="?view=journal&entry=${j.slug}" aria-label="${esc(j.title)}"><span class="frame">${journalPhoto(j.photo, { sizes: '(max-width: 760px) 100vw, 33vw' })}</span></a>
      <p class="eyebrow">${esc(j.date)}</p>
      <h2 class="h3"><a href="?view=journal&entry=${j.slug}">${esc(j.title)}</a></h2>
      <p class="muted small">${esc(j.standfirst)}</p>
    </li>`).join('');

  function renderJournal(p) {
    const entry = journalBySlug(p.get('entry'));
    $('[data-journal-list]').hidden = !!entry;
    const art = $('[data-journal-entry]');
    art.hidden = !entry;
    if (!entry) { document.title = VIEW_TITLES.journal; return; }
    document.title = `${entry.title} — Journal — Aster & Vale`;
    if (art.dataset.entry === entry.slug) return;
    art.dataset.entry = entry.slug;
    const i = JOURNAL.indexOf(entry);
    const next = JOURNAL[(i + 1) % JOURNAL.length];
    art.innerHTML = `
      <div class="page-head article-head">
        <nav class="crumbs" aria-label="Breadcrumb"><a href="./">Home</a><span aria-hidden="true">/</span><a href="?view=journal">Journal</a><span aria-hidden="true">/</span><span>${esc(entry.title)}</span></nav>
        <p class="eyebrow">${esc(entry.date)}</p>
        <h1 class="display" style="font-size:var(--text-2xl)">${esc(entry.title)}</h1>
        <p class="lede">${esc(entry.standfirst)}</p>
      </div>
      <figure class="frame article-hero">${journalPhoto(entry.photo, { sizes: '(max-width: 900px) 100vw, 1100px', ratio: 0.625, lazy: false })}</figure>
      <div class="article-body prose">${entry.body.map((t) => `<p>${esc(t)}</p>`).join('')}</div>
      <section class="section article-related" aria-labelledby="related-title" style="padding-bottom:0">
        <div class="section-head"><div class="stack"><p class="eyebrow">Pieces mentioned</p><h2 class="h2" id="related-title">From this edition</h2></div><a class="link" href="?view=collection">View all pieces <span class="arrow" aria-hidden="true">→</span></a></div>
        <ul class="grid">${entry.related.map((id) => cardHTML(byId(id))).join('')}</ul>
      </section>
      <nav class="article-nav" aria-label="More from the journal">
        <a class="link" href="?view=journal"><span class="arrow" aria-hidden="true">←</span> All notes</a>
        <a class="link" href="?view=journal&entry=${next.slug}">Next: ${esc(next.title)} <span class="arrow" aria-hidden="true">→</span></a>
      </nav>`;
  }

  function updateNav(p) {
    const view = currentView(p);
    $$('.nav-links a').forEach((a) => {
      let current = false;
      if (a.dataset.route === 'collection' && view === 'collection') {
        current = a.dataset.match ? (p.get('category') || '') === a.dataset.match.split('=')[1] : !p.get('category');
      } else if (a.dataset.route && a.dataset.route !== 'home') {
        current = a.dataset.route === view;
      }
      if (current) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
  }

  /* ---------------- Search ---------------- */
  const searchInput = $('#search-input');
  const highlight = (text, q) => {
    if (!q) return esc(text);
    const i = text.toLowerCase().indexOf(q.toLowerCase());
    if (i < 0) return esc(text);
    return `${esc(text.slice(0, i))}<mark>${esc(text.slice(i, i + q.length))}</mark>${esc(text.slice(i + q.length))}`;
  };
  function runSearch(qRaw) {
    const q = (qRaw || '').trim();
    const status = $('[data-search-status]');
    const body = $('[data-search-body]');
    if (!q) {
      status.innerHTML = 'Start typing to search the edition.';
      body.innerHTML = `<div class="search-hints"><p class="eyebrow">Popular</p><div class="pills">${['wool', 'coat', 'linen', 'bag'].map((t) => `<button class="pill" type="button" data-search-term="${t}">${t}</button>`).join('')}</div></div>`;
      return;
    }
    const ql = q.toLowerCase();
    const hits = PRODUCTS.filter((p) => [p.name, p.materialLabel, p.material, p.colourLabel, p.desc, p.category].join(' ').toLowerCase().includes(ql));
    const pageHits = PAGES.filter((pg) => [pg.title, pg.text, pg.terms].join(' ').toLowerCase().includes(ql));
    const pagesHTML = pageHits.length ? `
      <div class="search-pages">
        <p class="eyebrow">Help &amp; pages</p>
        <ul>${pageHits.map((pg) => `
          <li><a class="page-hit" href="${pg.href}">
            <span class="name">${highlight(pg.title, q)}</span>
            <span class="meta">${highlight(pg.text, q)}</span>
            <span class="arrow" aria-hidden="true">→</span>
          </a></li>`).join('')}
        </ul>
      </div>` : '';
    if (!hits.length && !pageHits.length) {
      status.innerHTML = `<span>No results for <mark>“${esc(q)}”</mark></span>`;
      body.innerHTML = `
        <div class="search-empty">
          <p class="h3">We don't make that — yet.</p>
          <p class="muted">We work only in wool, silk, cotton, linen and leather. Try one of those, or browse the whole edition.</p>
          <div class="suggest">${['wool', 'silk', 'linen', 'leather'].map((t) => `<button class="pill" type="button" data-search-term="${t}">${t}</button>`).join('')}</div>
          <a class="link" href="?view=collection">Browse all pieces <span class="arrow" aria-hidden="true">→</span></a>
          <p class="muted small">Looking for help? Try “returns”, “repairs”, “sizing” or “contact”.</p>
        </div>`;
      return;
    }
    const total = hits.length + pageHits.length;
    status.innerHTML = `<span>${total} ${total === 1 ? 'result' : 'results'} for <mark>“${esc(q)}”</mark></span><a class="link" href="?view=collection&search=">Browse all pieces <span class="arrow" aria-hidden="true">→</span></a>`;
    body.innerHTML = (hits.length ? `<ul class="results">${hits.map((p) => `
      <li><button class="result" type="button" data-quickview="${p.id}" aria-haspopup="dialog">
        <span class="frame">${productImg(p, { sizes: '(max-width: 640px) 50vw, 25vw' })}</span>
        <span class="name">${highlight(p.name, q)}</span>
        <span class="meta"><span>${highlight(p.materialLabel, q)}</span><b>${money(p.price)}</b></span>
      </button></li>`).join('')}</ul>` : '') + pagesHTML;
  }

  /* ---------------- Quick view ---------------- */
  const sizeGuide = $('[data-qv-guide]');
  function renderQuickView(p, size, guideOpen = false) {
    const d = dlg.quickview;
    const single = p.sizes.length === 1;
    const gone = p.soldOut || [];
    // A sold-out size can be pointed at (size=XS) but never selected: the note explains instead.
    const askedGone = !!size && gone.includes(size);
    const selected = single ? p.sizes[0] : (p.sizes.includes(size) && !askedGone ? size : null);
    const media = $('.qv-media', d);
    if (media.dataset.product !== p.id) {
      media.dataset.product = p.id;
      media.innerHTML = productImg(p, { alt: `${p.name} in ${p.colourLabel.toLowerCase()}`, sizes: '(max-width: 760px) 100vw, 480px', widths: [480, 720, 960, 1200], lazy: false });
    }
    // The size guide only makes sense for sized clothing; its open state lives in the URL (guide=open).
    sizeGuide.hidden = single;
    sizeGuide.open = !single && guideOpen;
    $('[data-qv-eyebrow]', d).textContent = `${p.category === 'objects' ? 'Objects' : 'Clothing'} · Edition 04`;
    $('[data-qv-name]', d).textContent = p.name;
    $('[data-qv-price]', d).textContent = money(p.price);
    $('[data-qv-desc]', d).textContent = p.desc;
    $('[data-qv-size-label]', d).textContent = selected ? `— ${selected}` : (askedGone ? `— ${size} sold out` : '');
    $('[data-qv-sizes]', d).innerHTML = p.sizes.map((s, i) => {
      const out = gone.includes(s);
      const hint = out ? ', sold out' : (p.low.includes(s) ? ', only a few left' : '');
      return `
      <button class="pill${p.low.includes(s) ? ' low' : ''}${out ? ' sold-out' : ''}" type="button" data-size="${esc(s)}" aria-pressed="${s === selected}"${out ? ' aria-disabled="true"' : ''} ${i === 0 ? 'data-autofocus' : ''}
        aria-label="${esc(s)}${hint}">${esc(s)}</button>`; }).join('');
    const add = $('[data-action="add-to-bag"]', d);
    add.disabled = !selected;
    const note = $('[data-qv-note]', d);
    if (askedGone) {
      note.className = 'qv-note gone';
      note.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span>Size ${esc(size)} is gone for this edition — we don't re-cut. <a href="?newsletter=focus">Hear about Edition 05 first</a>, or <a href="?view=contact&amp;topic=sizing#contact-form">ask us about fit</a>.</span>`;
    } else if (!selected) {
      note.className = 'qv-note';
      note.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg>Select a size to add this piece to your bag.`;
    } else {
      const low = p.low.includes(selected);
      note.className = 'qv-note ok';
      note.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="m5 12.5 4 4L19 7"/></svg>${low ? `Size ${esc(selected)} — only a few left.` : `Size ${esc(selected)} — ready to add. Ships in 2–4 days.`}`;
    }
    $('[data-qv-details]', d).innerHTML = Object.entries(p.details).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd style="margin:0">${esc(v)}</dd></div>`).join('');
    d.__product = p;
    d.__size = selected;
  }

  /* ---------------- Bag ---------------- */
  const BAG_KEY = 'av-bag';
  const readBag = () => { try { return JSON.parse(sessionStorage.getItem(BAG_KEY) || '[]'); } catch { return []; } };
  const writeBag = (lines) => { sessionStorage.setItem(BAG_KEY, JSON.stringify(lines)); updateBagCount(); };
  const bagCount = () => readBag().reduce((n, l) => n + l.qty, 0);

  function addToBag(id, size) {
    const lines = readBag();
    const line = lines.find((l) => l.id === id && l.size === size);
    if (line) line.qty += 1; else lines.push({ id, size, qty: 1 });
    writeBag(lines);
  }
  function ensureInBag(id, size) {
    if (!byId(id)) return;
    const lines = readBag();
    if (!lines.some((l) => l.id === id && l.size === size)) { lines.push({ id, size, qty: 1 }); writeBag(lines); }
  }
  function updateBagCount() {
    const n = bagCount();
    $('[data-bag-count]').textContent = n ? String(n) : '';
    $('[data-bag-count-sr]').textContent = n ? `, ${n} ${n === 1 ? 'item' : 'items'}` : ', empty';
  }

  const sizeText = (size) => (size && size !== 'One size' ? `, size ${size}` : '');

  /* Orders (prototype): paying moves the bag into a stored "last order" so the confirmation can
     be reloaded. Nothing is charged; a direct ?bag=confirmed load with no order shows a sample. */
  const ORDER_KEY = 'av-last-order';
  const readOrder = () => { try { return JSON.parse(sessionStorage.getItem(ORDER_KEY) || 'null'); } catch { return null; } };
  const SAMPLE_ORDER = { id: 'AV-2041', lines: [{ id: 'alba-wool-coat', size: 'M', qty: 1 }, { id: 'vale-leather-bag', size: 'One size', qty: 1 }] };
  function placeOrder() {
    const lines = readBag();
    if (!lines.length) return null;
    const order = { id: `AV-${String(2000 + (Date.now() % 8000)).padStart(4, '0')}`, lines };
    sessionStorage.setItem(ORDER_KEY, JSON.stringify(order));
    writeBag([]);
    return order;
  }
  const ICON_CHECK = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><circle cx="12" cy="12" r="9.25"/><path d="m8 12.5 2.5 2.5L16 9.5"/></svg>`;
  function renderConfirmation(order) {
    const d = dlg.bag;
    const lines = order.lines.map((l) => ({ ...l, p: byId(l.id) })).filter((l) => l.p);
    const subtotal = lines.reduce((s, l) => s + l.p.price * l.qty, 0);
    const delivery = subtotal >= FREE_SHIPPING ? 0 : 8;
    $('[data-bag-title-text]', d).textContent = 'Order placed';
    $('[data-bag-title-count]', d).textContent = '';
    $('[data-bag-success]', d).hidden = true;
    $('[data-bag-lines]', d).innerHTML = `<div class="checkout-step">
      <div class="bag-success" role="status">${ICON_CHECK}<div><strong>Thank you — order ${esc(order.id)} is in.</strong><span>A confirmation is on its way to your email. We ship from Berlin in 2–4 working days and will send the tracking link when it leaves.</span></div></div>
      <section class="checkout-summary" aria-labelledby="order-summary-title">
        <h3 class="eyebrow" id="order-summary-title">What you ordered</h3>
        <ul class="checkout-lines">${lines.map((l) => `
          <li><span>${esc(l.p.name)}${esc(sizeText(l.size))}${l.qty > 1 ? ` × ${l.qty}` : ''}</span><span>${money(l.p.price * l.qty)}</span></li>`).join('')}
        </ul>
      </section>
      <p class="muted small">Changed your mind? Returns are welcome within 30 days — see <a href="?view=contact#delivery">Delivery &amp; returns</a>, or <a href="?view=contact&amp;topic=order#contact-form">write to us</a> quoting <span style="white-space:nowrap">${esc(order.id)}</span>.</p>
    </div>`;
    const foot = $('[data-bag-foot]', d);
    foot.hidden = false;
    foot.innerHTML = `
      <div class="totals">
        <div><span>Subtotal</span><span>${money(subtotal)}</span></div>
        <div><span>Delivery</span><span>${delivery ? money(delivery) : 'Free'}</span></div>
        <div class="grand"><span>Paid</span><span>${money(subtotal + delivery)}</span></div>
      </div>
      <button class="btn btn-block" type="button" data-action="close">Continue shopping</button>
      <a class="btn btn-quiet btn-block" href="./#newsletter">Hear about Edition 05 first</a>`;
  }

  function renderBag(added, mode = 'open') {
    const d = dlg.bag;
    if (mode === 'confirmed') { renderConfirmation(readOrder() || SAMPLE_ORDER); return; }
    const checkout = mode === 'checkout';
    const lines = readBag().map((l) => ({ ...l, p: byId(l.id) })).filter((l) => l.p);
    const n = lines.reduce((s, l) => s + l.qty, 0);
    const subtotal = lines.reduce((s, l) => s + l.p.price * l.qty, 0);
    const remaining = Math.max(0, FREE_SHIPPING - subtotal);
    const delivery = remaining ? 8 : 0;
    const linesEl = $('[data-bag-lines]', d);
    const foot = $('[data-bag-foot]', d);
    const success = $('[data-bag-success]', d);

    if (checkout && lines.length) {
      $('[data-bag-title-text]', d).textContent = 'Checkout';
      $('[data-bag-title-count]', d).textContent = '';
      success.hidden = true;
      linesEl.innerHTML = `<div class="checkout-step">
        <div class="bag-notice" role="status" id="checkout-note">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg>
          <div><strong>Payment is simulated in this prototype.</strong><span>Nothing is charged. “Pay” places a sample order so the confirmation can be reviewed.</span></div>
        </div>
        <section class="checkout-summary" aria-labelledby="checkout-summary-title">
          <h3 class="eyebrow" id="checkout-summary-title">Order summary</h3>
          <ul class="checkout-lines">${lines.map((l) => `
            <li><span>${esc(l.p.name)}${esc(sizeText(l.size))}${l.qty > 1 ? ` × ${l.qty}` : ''}</span><span>${money(l.p.price * l.qty)}</span></li>`).join('')}
          </ul>
        </section></div>`;
      foot.hidden = false;
      foot.innerHTML = `
        <div class="totals">
          <div><span>Subtotal</span><span>${money(subtotal)}</span></div>
          <div><span>Delivery</span><span>${delivery ? money(delivery) : 'Free'}</span></div>
          <div class="grand"><span>Total</span><span>${money(subtotal + delivery)}</span></div>
        </div>
        <button class="btn btn-block" type="button" data-action="pay" aria-describedby="checkout-note">Pay ${money(subtotal + delivery)}</button>
        <button class="btn btn-quiet btn-block" type="button" data-action="open-bag">Back to bag</button>`;
      return;
    }

    $('[data-bag-title-text]', d).textContent = 'Your bag';
    $('[data-bag-title-count]', d).textContent = n ? `(${n})` : '';
    const addedP = added && byId(added.id);
    success.hidden = !addedP;
    // Set the text after unhiding so the role="status" change is announced.
    if (addedP) $('[data-bag-success-text]', d).textContent = `${addedP.name}${sizeText(added.size)} · ${money(addedP.price)}`;

    if (!lines.length) {
      linesEl.innerHTML = `<div class="bag-empty"><p class="h3">Your bag is empty.</p><p class="muted">Pieces you add will wait here for you.</p><a class="btn btn-ghost" href="?view=collection">Browse the edition</a></div>`;
      foot.hidden = true;
      foot.innerHTML = '';
      return;
    }
    foot.hidden = false;
    linesEl.innerHTML = `<ul class="bag-lines">${lines.map((l) => {
      const isNew = !!addedP && l.id === added.id && l.size === added.size;
      return `
      <li class="bag-line${isNew ? ' is-new' : ''}">
        <span class="frame">${productImg(l.p, { sizes: '80px', widths: [160, 240], lazy: false })}</span>
        <div>
          <p class="name">${esc(l.p.name)}${isNew ? ' <span class="just-added">Just added</span>' : ''}</p>
          <p class="meta">${esc(l.p.colourLabel)}</p>
          <div class="line-controls">
          ${l.p.sizes.length > 1 ? `
          <label class="line-size">
            <span class="sr-only">Size for ${esc(l.p.name)}</span>
            <select data-line-size="${l.id}|${esc(l.size)}">${l.p.sizes.map((s) => {
              const out = (l.p.soldOut || []).includes(s) && s !== l.size;
              return `<option value="${esc(s)}"${s === l.size ? ' selected' : ''}${out ? ' disabled' : ''}>Size ${esc(s)}${out ? ' — sold out' : ''}</option>`; }).join('')}
            </select>
          </label>` : ''}
          <div class="qty" aria-label="Quantity for ${esc(l.p.name)}">
            <button type="button" data-qty="-1" data-line="${l.id}|${esc(l.size)}" aria-label="Decrease quantity">−</button>
            <output aria-live="polite">${l.qty}</output>
            <button type="button" data-qty="1" data-line="${l.id}|${esc(l.size)}" aria-label="Increase quantity">+</button>
          </div>
          </div>
        </div>
        <div style="text-align:right;display:grid;gap:4px;justify-items:end">
          <span class="price">${money(l.p.price * l.qty)}</span>
          <button class="remove" type="button" data-remove-line="${l.id}|${esc(l.size)}">Remove</button>
        </div>
      </li>`; }).join('')}</ul>`;
    foot.innerHTML = `
      <div class="totals">
        <div><span>${remaining ? `Add ${money(remaining)} for complimentary EU delivery` : 'Complimentary EU delivery'}</span><span>${delivery ? money(delivery) : 'Free'}</span></div>
        <div class="progress" aria-hidden="true"><span style="width:${Math.min(100, Math.round((subtotal / FREE_SHIPPING) * 100))}%"></span></div>
        <div class="grand"><span>Subtotal</span><span>${money(subtotal)}</span></div>
      </div>
      <button class="btn btn-block" type="button" data-action="checkout">Checkout</button>
      <button class="btn btn-quiet btn-block" type="button" data-action="close">Continue shopping</button>`;
  }

  /* ---------------- Newsletter ---------------- */
  const form = $('[data-newsletter]');
  const email = $('#email');
  const msg = $('#email-msg');
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const ICON_ERR = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg>`;
  const ICON_OK = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><circle cx="12" cy="12" r="9.25"/><path d="m8 12.5 2.5 2.5L16 9.5"/></svg>`;

  function newsletterError(text) {
    email.setAttribute('aria-invalid', 'true');
    msg.className = 'msg msg-error'; msg.setAttribute('role', 'alert');
    msg.innerHTML = `${ICON_ERR}<span>${esc(text)}</span>`;
  }
  function newsletterClear() {
    email.removeAttribute('aria-invalid');
    msg.className = 'msg'; msg.removeAttribute('role'); msg.textContent = '';
  }
  function newsletterSuccess() {
    form.innerHTML = `<div class="success-card rise" role="status" tabindex="-1" data-news-success>
      <p class="h3">${ICON_OK} You're on the list.</p>
      <p class="muted">Thank you. The first note arrives on the last Sunday of the month — we'll send a small preview of Edition 05 before then.</p>
      <a class="link" href="?view=collection">Browse the edition <span class="arrow" aria-hidden="true">→</span></a>
    </div>`;
  }
  function applyNewsletter(state) {
    if (!state) return;
    if (state === 'success') { if (!$('[data-news-success]')) newsletterSuccess(); return; }
    if (!document.contains(email)) return;
    if (state === 'invalid') {
      if (!email.value) email.value = 'hello@atelier';
      newsletterError('That email address looks incomplete — check for a domain like “.de” or “.com”.');
    }
    if (state === 'focus' || state === 'invalid') {
      if (!anyDialogOpen()) {
        email.scrollIntoView({ block: 'center', behavior: 'instant' });
        email.focus({ preventScroll: true });
      }
    }
  }
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const v = email.value.trim();
    if (!v) { newsletterError('Enter your email address to subscribe.'); email.focus(); setParams({ newsletter: 'invalid' }); return; }
    if (!EMAIL_RE.test(v)) { newsletterError('That email address looks incomplete — check for a domain like “.de” or “.com”.'); email.focus(); setParams({ newsletter: 'invalid' }); return; }
    newsletterClear();
    setParams({ newsletter: 'success' });
    $('[data-news-success]')?.focus();
  });
  form.addEventListener('input', () => {
    if (email.getAttribute('aria-invalid') === 'true') { newsletterClear(); if (params().get('newsletter') === 'invalid') setParams({ newsletter: null }); }
  });
  email.addEventListener('focus', () => { if (!params().has('newsletter')) history.replaceState(null, '', location.pathname + (location.search ? location.search + '&' : '?') + 'newsletter=focus'); });
  email.addEventListener('blur', () => { if (params().get('newsletter') === 'focus') setParams({ newsletter: null }); });

  /* ---------------- Contact form ----------------
     Same rules as the newsletter: validate on submit, per-field errors, state in the URL
     (contact=invalid | success). The form is hidden rather than replaced on success so the
     state is reversible when the param is cleared. */
  const contactForm = $('[data-contact]');
  const contactSuccess = $('[data-contact-success]');
  const CONTACT_FIELDS = {
    name: { el: $('#c-name'), msg: $('#c-name-msg'), check: (v) => (v ? '' : 'Tell us your name so we know who to write back to.') },
    email: { el: $('#c-email'), msg: $('#c-email-msg'), check: (v) => (!v ? 'Enter an email address so we can reply.' : EMAIL_RE.test(v) ? '' : 'That email address looks incomplete — check for a domain like “.de” or “.com”.') },
    message: { el: $('#c-message'), msg: $('#c-message-msg'), check: (v) => (v ? '' : 'Write a line or two about what you need.') },
  };
  function contactFieldError(f, text, alert) {
    f.el.setAttribute('aria-invalid', 'true');
    f.msg.className = 'msg msg-error';
    if (alert) f.msg.setAttribute('role', 'alert'); else f.msg.removeAttribute('role');
    f.msg.innerHTML = `${ICON_ERR}<span>${esc(text)}</span>`;
  }
  function contactFieldClear(f) {
    f.el.removeAttribute('aria-invalid');
    f.msg.className = 'msg'; f.msg.removeAttribute('role'); f.msg.textContent = '';
  }
  // Returns the first invalid field, or null when everything passes.
  function validateContact() {
    let first = null;
    Object.values(CONTACT_FIELDS).forEach((f) => {
      const err = f.check(f.el.value.trim());
      if (err) { contactFieldError(f, err, !first); first = first || f; } else contactFieldClear(f);
    });
    return first;
  }
  const topicSelect = $('#c-topic');
  function applyContact(state, topic) {
    // ?topic=repairs preselects the subject when arriving from a help section.
    if (topic && $(`option[value="${CSS.escape(topic)}"]`, topicSelect)) topicSelect.value = topic;
    const success = state === 'success';
    contactForm.hidden = success;
    contactSuccess.hidden = !success;
    if (success) return;
    if (state === 'invalid') {
      // Demo values for the directly loaded state: a name, an unfinished email, no message.
      if (!CONTACT_FIELDS.name.el.value) CONTACT_FIELDS.name.el.value = 'Mira';
      if (!CONTACT_FIELDS.email.el.value) CONTACT_FIELDS.email.el.value = 'mira@atelier';
      const first = validateContact();
      if (first && !anyDialogOpen()) {
        first.el.scrollIntoView({ block: 'center', behavior: 'instant' });
        first.el.focus({ preventScroll: true });
      }
    }
  }
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const first = validateContact();
    if (first) { first.el.focus(); setParams({ contact: 'invalid' }); return; }
    setParams({ contact: 'success' });
    contactSuccess.focus();
  });
  contactForm.addEventListener('input', (e) => {
    const f = Object.values(CONTACT_FIELDS).find((x) => x.el === e.target);
    if (!f || f.el.getAttribute('aria-invalid') !== 'true') return;
    contactFieldClear(f);
    if (!$('[aria-invalid="true"]', contactForm) && params().get('contact') === 'invalid') setParams({ contact: null });
  });

  /* ---------------- Size guide (quick view) ---------------- */
  sizeGuide.addEventListener('toggle', () => {
    const p = params();
    if (!p.has('quickview')) return;
    if (sizeGuide.open !== (p.get('guide') === 'open')) setParams({ guide: sizeGuide.open ? 'open' : null });
  });

  /* ---------------- Sync (URL → UI) ---------------- */
  function sync() {
    const p = params();
    // Unknown product id (old link, typo): don't fail silently — show the edition with a note.
    if (p.has('quickview') && !byId(p.get('quickview'))) {
      setParams({ ...RESET_KEYS, view: 'collection', notice: 'not-found' });
      return;
    }
    const view = currentView(p);
    Object.entries(views).forEach(([k, el]) => { el.hidden = k !== view; });
    if (view === 'collection') renderCollection(p);
    else if (view === 'journal') renderJournal(p);
    else document.title = VIEW_TITLES[view];
    updateNav(p);

    if (p.get('menu') === 'open') openDialog(dlg.menu); else closeDialog(dlg.menu);

    if (p.has('search')) {
      const q = p.get('search');
      if (searchInput.value !== q) searchInput.value = q;
      runSearch(q);
      openDialog(dlg.search);
    } else closeDialog(dlg.search);

    const qv = p.get('quickview');
    const prod = qv && byId(qv);
    if (prod) { renderQuickView(prod, p.get('size'), p.get('guide') === 'open'); openDialog(dlg.quickview); } else closeDialog(dlg.quickview);

    const bagState = p.get('bag');
    let added = null;
    if (bagState === 'added' && p.get('item')) {
      // Only a single-size piece may resolve its size implicitly; never add a default size.
      const ip = byId(p.get('item'));
      const size = p.get('size') || (ip && ip.sizes.length === 1 ? ip.sizes[0] : null);
      if (ip && size && ip.sizes.includes(size) && !(ip.soldOut || []).includes(size)) { ensureInBag(ip.id, size); added = { id: ip.id, size }; }
    }
    if (bagState) { renderBag(added, bagState); openDialog(dlg.bag); }
    else closeDialog(dlg.bag);

    updateBagCount();
    applyNewsletter(p.get('newsletter'));
    applyContact(p.get('contact'), p.get('topic'));
  }

  /* ---------------- Events ---------------- */
  document.addEventListener('click', (e) => {
    const t = e.target.closest('a, button');
    if (!t) return;

    // Internal links: ./, ?query, #hash
    if (t.matches('a')) {
      const href = t.getAttribute('href') || '';
      if (href === '#' ) { e.preventDefault(); return; }
      if (href.startsWith('?')) {
        e.preventDefault();
        // "?view=contact#repairs": the query picks the view, the hash a section inside it.
        const [query, frag] = href.slice(1).split('#');
        const next = new URLSearchParams(query);
        const hash = frag ? `#${frag}` : '';
        if (t.dataset.quickview) { setParams({ quickview: t.dataset.quickview, size: null, guide: null }, { push: true }); return; }
        // Navigating to a view/search resets overlays, keeps nothing else
        const changes = { ...RESET_KEYS, __hash: hash };
        next.forEach((v, k) => { changes[k] = v; });
        setParams(changes, { push: true });
        const target = hashTarget(hash);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        else if (!next.has('search') && !next.has('bag')) window.scrollTo({ top: 0, behavior: 'instant' });
        return;
      }
      if (href.startsWith('./') || href.startsWith('#')) {
        e.preventDefault();
        const hash = href.includes('#') ? '#' + href.split('#')[1] : '';
        // A plain "#section" link stays on the current view when its target is visible here
        // (skip link, in-page anchors); otherwise it is a homepage anchor and we go home.
        const local = href.startsWith('#') && hashTarget(hash);
        const changes = local ? { ...OVERLAY_KEYS, __hash: hash } : { ...RESET_KEYS, __hash: hash };
        setParams(changes, { push: true });
        const target = hashTarget(hash);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' }); else window.scrollTo({ top: 0, behavior: 'instant' });
        return;
      }
      return;
    }

    // Buttons
    if (t.dataset.quickview) { setParams({ quickview: t.dataset.quickview, size: null, search: null, menu: null }, { push: true }); return; }
    if (t.dataset.size) {
      setParams({ size: t.dataset.size });
      $$('[data-size]', dlg.quickview).find((b) => b.dataset.size === t.dataset.size)?.focus();
      return;
    }
    if (t.dataset.searchTerm) { setParams({ search: t.dataset.searchTerm }); searchInput.focus(); return; }
    if (t.dataset.removeFilter) {
      const [k, v] = t.dataset.removeFilter.split(':');
      const p = params();
      const vals = (p.get(k) || '').split(',').filter((x) => x && x !== v);
      setParams({ [k]: vals.length ? vals.join(',') : null });
      $('[data-action="toggle-filters"]').focus();
      return;
    }
    if (t.dataset.qty) {
      const [id, size] = t.dataset.line.split('|');
      const lines = readBag();
      const line = lines.find((l) => l.id === id && l.size === size);
      if (line) { line.qty = Math.max(0, line.qty + Number(t.dataset.qty)); }
      writeBag(lines.filter((l) => l.qty > 0));
      setParams({ bag: 'open', item: null });
      return;
    }
    if (t.dataset.removeLine) {
      const [id, size] = t.dataset.removeLine.split('|');
      writeBag(readBag().filter((l) => !(l.id === id && l.size === size)));
      setParams({ bag: 'open', item: null });
      $('[data-action="close"]', dlg.bag).focus();
      return;
    }

    switch (t.dataset.action) {
      case 'open-menu': setParams({ menu: 'open' }); break;
      case 'open-search': setParams({ search: searchInput.value || '' }); break;
      case 'open-bag': setParams({ bag: 'open', item: null }); break;
      case 'close': { const d = t.closest('dialog'); if (d) d.close(); break; }
      case 'toggle-filters': setParams({ filters: params().get('filters') === 'open' ? null : 'open' }); break;
      case 'clear-filters': setParams({ material: null, category: null, colour: null }); $('[data-action="toggle-filters"]').focus(); break;
      case 'add-to-bag': {
        const d = dlg.quickview;
        if (!d.__product || !d.__size) return;
        addToBag(d.__product.id, d.__size);
        setParams({ quickview: null, bag: 'added', item: d.__product.id, size: d.__size }, { push: true });
        break;
      }
      case 'pay': {
        if (t.getAttribute('aria-busy') === 'true') return;
        t.setAttribute('aria-busy', 'true');
        t.setAttribute('aria-disabled', 'true');
        t.textContent = 'Placing your order…';
        const delay = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 600;
        setTimeout(() => {
          const order = placeOrder();
          if (!order) { setParams({ bag: 'open' }); return; }
          setParams({ bag: 'confirmed', item: null, size: null }, { push: true });
          $('#bag-title').focus({ preventScroll: true });
        }, delay);
        break;
      }
      case 'checkout': {
        if (t.getAttribute('aria-busy') === 'true') return;
        t.setAttribute('aria-busy', 'true');
        t.setAttribute('aria-disabled', 'true');
        t.textContent = 'Opening checkout…';
        const delay = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 450;
        setTimeout(() => {
          setParams({ bag: 'checkout', item: null, size: null }, { push: true });
          $('#bag-title').focus({ preventScroll: true });
        }, delay);
        break;
      }
      default: break;
    }
  });

  // Change a line's size in the bag: merge into an existing line of the new size if there is one.
  dlg.bag.addEventListener('change', (e) => {
    const sel = e.target;
    if (!(sel instanceof HTMLSelectElement) || !sel.dataset.lineSize) return;
    const [id, from] = sel.dataset.lineSize.split('|');
    const to = sel.value;
    if (to === from) return;
    const lines = readBag();
    const line = lines.find((l) => l.id === id && l.size === from);
    if (!line) return;
    const existing = lines.find((l) => l.id === id && l.size === to);
    if (existing) { existing.qty += line.qty; writeBag(lines.filter((l) => l !== line)); }
    else { line.size = to; writeBag(lines); }
    setParams({ bag: 'open', item: null });
    $(`select[data-line-size="${CSS.escape(id)}|${CSS.escape(to)}"]`, dlg.bag)?.focus();
  });

  filtersEl.addEventListener('change', (e) => {
    const cb = e.target;
    if (cb.type !== 'checkbox') return;
    const p = params();
    const vals = new Set((p.get(cb.name) || '').split(',').filter(Boolean));
    if (cb.checked) vals.add(cb.value); else vals.delete(cb.value);
    setParams({ [cb.name]: vals.size ? Array.from(vals).join(',') : null });
    // keep focus on the checkbox the user toggled
    $(`input[name="${cb.name}"][value="${cb.value}"]`, filtersEl)?.focus();
  });

  $('[data-search-form]').addEventListener('submit', (e) => e.preventDefault());
  searchInput.addEventListener('input', () => {
    const q = searchInput.value;
    const p = params(); p.set('search', q);
    history.replaceState(null, '', `${location.pathname}?${p}`);
    runSearch(q);
  });

  window.addEventListener('popstate', sync);

  sync();
  // Views are shown by sync(), after the browser's own hash scroll, so do it once more ourselves.
  const initial = hashTarget(location.hash);
  if (initial) requestAnimationFrame(() => initial.scrollIntoView({ block: 'start' }));
})();
