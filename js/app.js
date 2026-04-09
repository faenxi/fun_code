/* ─────────────────────────────────────────
   app.js — UI logic, language switch, forum,
            gallery, effects, popup, cursor
   ───────────────────────────────────────── */

'use strict';

/* ── State ── */
let currentLang = 'ru';
let galleryFilter = 'all';
let forumSection = 'general';
let userPosts = [];

/* ── Element id → lang key map ──
   All ids whose innerHTML should be replaced on lang change */
const TEXT_IDS = [
  'popup-title', 'popup-text',
  'lang-label', 'site-subtitle', 'visitor-label', 'online-label',
  'sb-navigate', 'sb-watching', 'sb-construction',
  'nav-home', 'nav-trans', 'nav-gallery', 'nav-forum', 'nav-about', 'nav-links',
  'box-welcome-title', 'welcome-text',
  'sh-latest', 'sh-teachings', 'sh-guestbook',
  'gb-hint', 'gb-btn',
  'entry1', 'entry2', 'entry3',
  't1k', 't1v', 't2k', 't2v', 't3k', 't3v', 't4k', 't4v', 't5k',
  'st-date', 'st-signal', 'st-angels', 'st-you',
  'fo-title', 'fo-reply-title', 'fo-submit', 'fo-clear',
  'fo-members', 'fo-posts', 'fo-online', 'fo-rules',
  'fn-general', 'fn-transmissions', 'fn-dreams', 'fn-art',
  'gal-title', 'gal-hint', 'gal-info',
  'gn-all', 'gn-angels', 'gn-eyes', 'gn-crosses',
  'tr-title', 'tr-audio', 'tr-date1', 'tr-log1',
  'tr-entry1', 'tr-entry2', 'tr-entry3',
  'tr-share', 'tr-share-hint', 'tr-submit',
  'ts-total', 'ts-verified', 'ts-ongoing',
  'ab-title', 'ab-name-l', 'ab-age-l', 'ab-loc-l', 'ab-since-l', 'ab-contact-l', 'ab-status-l',
  'ab-bio-title', 'ab-bio', 'ab-likes-title', 'ab-dislikes-title',
  'ab-likes', 'ab-dislikes', 'ab-img-label',
  'li-title', 'li-spirit', 'li-friends',
  'li-desc1', 'li-desc2', 'li-desc3',
  'li-friend1', 'li-friend2', 'li-friend3',
  'li-add', 'li-webcore',
  'lb-close', 'footer-text',
];

/* Map element id to lang key (strip hyphens → underscores, remove 'fn-' prefix special case) */
function idToKey(id) {
  // special remaps
  const remap = {
    'popup-title':   'popup_title',
    'popup-text':    'popup_text',
    'site-subtitle': 'subtitle',
    'sb-navigate':   'sb_navigate',
    'sb-watching':   'sb_watching',
    'sb-construction': 'sb_construction',
    'fn-general':    'fo_section_general',
    'fn-transmissions': 'fo_section_trans',
    'fn-dreams':     'fo_section_dreams',
    'fn-art':        'fo_section_art',
    'gn-all':        'gn_all', 'gn-angels': 'gn_angels',
    'gn-eyes':       'gn_eyes', 'gn-crosses': 'gn_crosses',
    'fo-reply-title': 'fo_reply_title',
    'tr-share-hint': 'tr_share_hint',
    'ab-bio-title':  'ab_bio_title',
    'ab-likes-title':'ab_likes_title',
    'ab-dislikes-title': 'ab_dislikes_title',
    'ab-img-label':  'ab_img_label',
    'li-spirit':     'li_spirit', 'li-friends': 'li_friends',
    'lb-close':      'lb_close',
    'footer-text':   'footer_text',
  };
  if (remap[id]) return remap[id];
  return id.replace(/-/g, '_');
}

/* ── Language Switcher ── */
function setLang(l) {
  currentLang = l;
  const d = lang[l];

  // toggle active button
  ['ru', 'en', 'jp'].forEach(code => {
    document.getElementById('btn-' + code).classList.toggle('active', l === code);
  });

  // marquee
  const mq = document.getElementById('marquee-text');
  if (mq) mq.innerHTML = d.marquee;

  // tab labels
  const tabLabels = {
    'tab-home':          l === 'ru' ? '✞ главная'     : l === 'en' ? '✞ home'          : '✞ ホーム',
    'tab-transmissions': l === 'ru' ? '📡 трансляции'  : l === 'en' ? '📡 transmissions' : '📡 送信',
    'tab-gallery':       l === 'ru' ? '🖼 галерея'     : l === 'en' ? '🖼 gallery'       : '🖼 ギャラリー',
    'tab-about':         l === 'ru' ? '🕊 об авторе'   : l === 'en' ? '🕊 about'         : '🕊 作者',
    'tab-links':         l === 'ru' ? '🔗 ссылки'      : l === 'en' ? '🔗 links'         : '🔗 リンク',
  };
  Object.entries(tabLabels).forEach(([id, txt]) => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = txt;
  });
  const tabForum = document.getElementById('tab-forum');
  if (tabForum) {
    const label = l === 'ru' ? '💬 форум ' : l === 'en' ? '💬 forum ' : '💬 フォーラム ';
    tabForum.innerHTML = label + '<span class="gif-new">NEW</span>';
  }

  // placeholders
  const ph = {
    'gb-name':     d.gb_name_ph,
    'gb-loc':      d.gb_loc_ph,
    'gb-msg':      d.gb_msg_ph,
    'fo-name':     d.fo_name_ph,
    'fo-msg':      d.fo_msg_ph,
    'tr-textarea': d.tr_textarea_ph,
  };
  Object.entries(ph).forEach(([id, val]) => {
    const el = document.getElementById(id);
    if (el) el.placeholder = val;
  });

  // bulk update
  TEXT_IDS.forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    const key = idToKey(id);
    const val = d[key];
    if (val === undefined) return;
    el.innerHTML = val;
  });

  // re-render dynamic sections
  renderForum();
  renderGallery();
}

/* ── Page Navigation ── */
function showPage(p) {
  document.querySelectorAll('.page').forEach(el => el.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(el => el.classList.remove('active'));
  const page = document.getElementById('page-' + p);
  if (page) page.classList.add('active');
  const tab = document.getElementById('tab-' + p);
  if (tab) tab.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ── Gallery ── */
function filterGallery(f) {
  galleryFilter = f;
  renderGallery();
}

function renderGallery() {
  const grid = document.getElementById('gallery-grid');
  if (!grid) return;
  grid.innerHTML = '';
  const items = galleryFilter === 'all'
    ? galleryItems
    : galleryItems.filter(i => i.cat === galleryFilter);

  items.forEach((item, idx) => {
    const div = document.createElement('div');
    div.className = 'gal-item';
    div.innerHTML = `
      <div style="background:${item.bg};width:100%;padding-top:100%;position:relative;border:1px solid ${item.col}33;">
        <div style="position:absolute;top:0;left:0;width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:36px;animation:floatBob ${2 + idx * 0.3}s ease-in-out infinite;animation-delay:${-idx * 0.4}s">${item.emoji}</div>
      </div>
      <div class="gal-label" style="color:${item.col}">${item.label[currentLang]}</div>
    `;
    div.addEventListener('click', () => openLightbox(item.emoji, item.label[currentLang], item.bg, item.col));
    grid.appendChild(div);
  });
}

/* ── Lightbox ── */
function openLightbox(emoji, label, bg, col) {
  document.getElementById('lightbox-content').innerHTML =
    `<div style="background:${bg};width:200px;height:200px;display:flex;align-items:center;justify-content:center;font-size:80px;border:2px solid ${col};animation:floatBob 2s ease-in-out infinite">${emoji}</div>`;
  document.getElementById('lightbox-label').textContent = label;
  document.getElementById('lightbox').classList.add('open');
}
function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
}

/* ── Forum ── */
function showForumSection(section) {
  forumSection = section;
  ['general', 'transmissions', 'dreams', 'art'].forEach(s => {
    const el = document.getElementById('fn-' + s);
    if (el) el.style.color = s === section ? 'var(--mint)' : '';
  });
  renderForum();
}

function renderForum() {
  const container = document.getElementById('forum-posts-container');
  if (!container) return;
  container.innerHTML = '';
  const d = lang[currentLang];
  const seedPosts = forumData[forumSection] || [];
  const extra = userPosts.filter(p => p.section === forumSection);
  const posts = [...seedPosts, ...extra];

  if (!posts.length) {
    container.innerHTML = `<div style="color:var(--static);font-size:14px;padding:20px;text-align:center;border:1px dashed var(--static);">${d.fo_no_posts}</div>`;
    return;
  }

  posts.forEach(p => {
    const txt = typeof p.text === 'object' ? (p.text[currentLang] || p.text.en) : p.text;
    const div = document.createElement('div');
    div.className = 'forum-post';
    div.innerHTML = `
      <div class="forum-user">
        <div class="gif-eye-anim" style="font-size:28px">👤</div>
        <div class="forum-username">${p.user}</div>
        <span class="forum-rank">${typeof p.rank === 'object' ? (p.rank[currentLang] || p.rank.ru) : p.rank}</span>
        <div class="forum-posts">${d.fo_posts_label}: ${p.posts || 1}</div>
      </div>
      <div class="forum-body">
        <div class="forum-header">${d.fo_date_label}: ${p.date}</div>
        <div class="forum-text">${txt}</div>
        ${p.sig ? `<div class="forum-sig">${p.sig}</div>` : ''}
      </div>
    `;
    container.appendChild(div);
  });
}

function postForumMessage() {
  const name = document.getElementById('fo-name').value.trim();
  const msg  = document.getElementById('fo-msg').value.trim();
  const rank = document.getElementById('fo-rank').value;
  if (!name || !msg) return;
  const now = new Date();
  const date = `${now.getFullYear()}.${String(now.getMonth()+1).padStart(2,'0')}.${String(now.getDate()).padStart(2,'0')}`;
  userPosts.push({ user: name, rank, posts: 1, date, text: msg, sig: '', section: forumSection });
  document.getElementById('fo-name').value = '';
  document.getElementById('fo-msg').value  = '';
  renderForum();
  const btn = document.getElementById('fo-submit');
  const orig = btn.textContent;
  btn.textContent = lang[currentLang].fo_posted;
  setTimeout(() => { btn.textContent = orig; }, 2000);
}

function clearForumForm() {
  document.getElementById('fo-name').value = '';
  document.getElementById('fo-msg').value  = '';
}

/* ── Guestbook ── */
function submitGuestbook(btn) {
  const orig = btn.textContent;
  btn.textContent = lang[currentLang].gb_received;
  btn.style.color = 'var(--mint)';
  btn.style.borderColor = 'var(--mint)';
  setTimeout(() => {
    btn.textContent = orig;
    btn.style.color = '';
    btn.style.borderColor = '';
  }, 3000);
}

/* ── Transmissions form ── */
function submitTransmission(btn) {
  const orig = btn.textContent;
  btn.textContent = lang[currentLang].tr_added;
  setTimeout(() => { btn.textContent = orig; }, 2500);
}

/* ── Popup ── */
function closePopup() {
  document.getElementById('popup').style.display = 'none';
  document.getElementById('overlay').style.display = 'none';
}

/* ── Floating background symbols ── */
(function initFloating() {
  const symbols = ['✞','✝','†','✦','⊹','✧','☽','⋆','👼','🦋'];
  const fl = document.getElementById('floatLayer');
  function spawn() {
    const el = document.createElement('div');
    el.className = 'fa';
    el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    el.style.left            = Math.random() * 100 + 'vw';
    el.style.animationDuration = (9 + Math.random() * 10) + 's';
    el.style.animationDelay  = (Math.random() * 3) + 's';
    el.style.fontSize        = (9 + Math.random() * 16) + 'px';
    el.style.color = Math.random() > 0.7 ? '#8b0000' : '#c8b8e8';
    fl.appendChild(el);
    setTimeout(() => el.remove(), 22000);
  }
  setInterval(spawn, 1400);
  for (let i = 0; i < 6; i++) setTimeout(spawn, i * 250);
})();

/* ── Cursor trail ── */
(function initCursor() {
  const chars = ['✞','✦','†','·'];
  document.addEventListener('mousemove', e => {
    if (Math.random() > 0.88) {
      const el = document.createElement('div');
      el.className = 'cursor-trail';
      el.textContent = chars[Math.floor(Math.random() * chars.length)];
      el.style.left = e.clientX + 'px';
      el.style.top  = e.clientY + 'px';
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 700);
    }
  });
})();

/* ── Init ── */
window.addEventListener('load', () => {
  setLang('ru');
  showForumSection('general');
});
