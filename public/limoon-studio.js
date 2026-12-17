/**
 * Limoon Home - Native 3D Multi-Piece Studio, WebAR, Global Music Playlist & Smart Assistant
 * Geliştirici: Emre Balcı (EMRE WEB & 3D / Emre Art Stüdyo)
 */
(function () {
  'use strict';
  if (window.__LIMOON_STUDIO_V2__) return;
  window.__LIMOON_STUDIO_V2__ = true;

  var PHONE = '905334852216';
  var BASE = 'https://qiens-home.vercel.app';

  // Clean up any legacy floating/duplicate buttons from older snippets
  ['lm-float-sound-btn', 'lm-hsound-btn', 'lmw-desktop-header-sound-btn', 'lmw-active-sound-btn', 'limoon-3d-btn-wrapper'].forEach(function (id) {
    var old = document.getElementById(id);
    if (old) old.remove();
  });
  document.querySelectorAll('.limoon-corp-sound-btn, .lmw-sound-toggle-btn, .lm-sound-btn').forEach(function (el) { el.remove(); });

  // Inject Styles
  var css = document.createElement('style');
  css.id = 'lm-studio-v2-css';
  css.textContent = [
    '.lm2-sound-wrap{display:inline-flex!important;align-items:center!important;gap:4px!important;vertical-align:middle!important;margin:0 8px 0 4px!important;flex-shrink:0!important;padding:2px!important;border-radius:999px!important;background:#FAF8F4!important;border:1px solid #E4DCCB!important;}',
    '.lm2-sbtn{display:inline-flex!important;align-items:center!important;justify-content:center!important;width:30px!important;min-width:30px!important;max-width:30px!important;height:30px!important;min-height:30px!important;max-height:30px!important;padding:0!important;border-radius:50%!important;border:0!important;background:transparent!important;color:#1C1917!important;cursor:pointer!important;transition:all .2s!important;line-height:1!important;box-sizing:border-box!important;}',
    '.lm2-sbtn:hover{background:rgba(212,160,23,.12)!important;}',
    '.lm2-sbtn.on{background:#1C1917!important;color:#D4A017!important;}',
    '.lm2-next{display:none!important;align-items:center!important;justify-content:center!important;width:28px!important;height:28px!important;min-width:28px!important;min-height:28px!important;max-width:28px!important;max-height:28px!important;padding:0!important;border-radius:50%!important;border:0!important;background:transparent!important;color:#1C1917!important;cursor:pointer!important;line-height:1!important;box-sizing:border-box!important;transition:all .2s!important;}',
    '.lm2-next:hover{background:rgba(28,25,23,.08)!important;}',
    '.lm2-next.show{display:inline-flex!important;}',
    '@keyframes lm2Eq{0%,100%{transform:scaleY(.45);}50%{transform:scaleY(1);}}',
    '.lm2-eq-bar{transform-origin:bottom;animation:lm2Eq .9s ease-in-out infinite;}',
    '.lm2-eq-bar:nth-child(2){animation-delay:.2s;}.lm2-eq-bar:nth-child(3){animation-delay:.4s;}',
    /* =====================================================================
     * EMRE 3D GALLERY STUDIO v3 — Clean Minimalist White Gallery UI
     * ===================================================================== */
    '#lm2-modal{display:none;position:fixed;inset:0;z-index:2147483640;align-items:center;justify-content:center;touch-action:none;overscroll-behavior:contain;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;}',
    '#lm2-modal.open{display:flex;}',
    '.lm2-backdrop{position:absolute;inset:0;background:rgba(15,15,16,.58);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);}',
    '.lm2-card{position:relative;z-index:2;width:96%;max-width:1180px;height:92dvh;max-height:880px;background:#FFFFFF;border-radius:20px;border:1px solid #EAEAEA;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 28px 80px rgba(0,0,0,.22);touch-action:none;color:#141414;}',
    '@media(max-width:768px){.lm2-card{width:100%;height:100dvh;max-height:100dvh;border-radius:0;border:0;}}',
    '.lm2-card.lm2-fs{width:100%!important;max-width:100%!important;height:100dvh!important;max-height:100dvh!important;border-radius:0!important;border:0!important;}',
    /* Clean Minimal Top Header */
    '.lm2-head{height:54px;padding:0 16px;background:#FFFFFF;border-bottom:1px solid #F0F0F0;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-shrink:0;z-index:20;}',
    '.lm2-hleft{display:flex;align-items:center;gap:10px;min-width:0;}',
    '.lm2-brand{font-size:11px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#141414;padding:4px 8px;border:1px solid #E5E5E5;border-radius:6px;white-space:nowrap;flex-shrink:0;}',
    '.lm2-title-wrap{min-width:0;}',
    '.lm2-title{font-size:13.5px;font-weight:700;color:#141414;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}',
    '.lm2-sub{font-size:11px;color:#737373;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:1px;}',
    '.lm2-hright{display:flex;align-items:center;gap:6px;flex-shrink:0;}',
    '.lm2-ibtn{height:34px;padding:0 10px;border-radius:9px;border:1px solid #E6E6E6;background:#FFFFFF;color:#141414;font-size:12px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:all .15s;white-space:nowrap;}',
    '.lm2-ibtn:hover{background:#F5F5F5;border-color:#D4D4D4;}',
    '.lm2-ibtn.dark{background:#141414;color:#FFFFFF;border-color:#141414;padding:0 13px;}',
    '.lm2-ibtn.dark:hover{background:#2A2A2A;}',
    '.lm2-close{width:34px;height:34px;border-radius:9px;border:1px solid #E6E6E6;background:#FFFFFF;color:#141414;font-size:15px;font-weight:600;cursor:pointer;flex-shrink:0;display:flex;align-items:center;justify-content:center;transition:all .15s;}',
    '.lm2-close:hover{background:#F5F5F5;}',
    '@media(max-width:600px){.lm2-brand{display:none;}.lm2-head{padding:0 10px;height:50px;}.lm2-ibtn span.lm2-hlbl{display:none;}}',
    /* Pure White Gallery Stage */
    '.lm2-stage{flex:1;position:relative;width:100%;overflow:hidden;background:radial-gradient(circle at 50% 42%,#FFFFFF 0%,#F7F6F4 78%,#EFECE7 100%);touch-action:none;}',
    '#lm2-three-host{width:100%;height:100%;position:relative;touch-action:none;}',
    '#lm2-three-host canvas{display:block;width:100%!important;height:100%!important;touch-action:none!important;}',
    '#lm2-mv-host{display:none;width:100%;height:100%;position:relative;touch-action:none;background:#FFFFFF;}',
    /* Subtle Floating Action Pill (Top Center) */
    '.lm2-float-pill{position:absolute;top:12px;left:50%;transform:translateX(-50%);z-index:14;display:flex;align-items:center;gap:4px;background:rgba(255,255,255,.94);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);padding:4px 6px;border-radius:999px;border:1px solid #E6E6E6;box-shadow:0 8px 24px rgba(0,0,0,.07);max-width:calc(100% - 20px);overflow-x:auto;scrollbar-width:none;}',
    '.lm2-float-pill::-webkit-scrollbar{display:none;}',
    '.lm2-fp-btn{height:28px;padding:0 10px;border-radius:999px;border:0;background:transparent;color:#262626;font-size:11.5px;font-weight:600;cursor:pointer;white-space:nowrap;display:inline-flex;align-items:center;gap:4px;transition:all .15s;flex-shrink:0;}',
    '.lm2-fp-btn:hover{background:#F3F3F3;}',
    '.lm2-fp-btn.on{background:#141414;color:#FFFFFF;}',
    '.lm2-fp-btn.danger:hover{background:#FEE2E2;color:#B91C1C;}',
    '.lm2-fp-sep{width:1px;height:16px;background:#E8E8E8;flex-shrink:0;}',
    '.lm2-hint{position:absolute;top:70px;left:50%;transform:translateX(-50%);z-index:11;background:rgba(255,255,255,.88);color:#525252;border:1px solid #ECECEC;padding:4px 11px;border-radius:999px;font-size:10.5px;font-weight:500;pointer-events:none;white-space:nowrap;transition:opacity .3s;}',
    /* Floating AR Pill Above Bottom Sheet */
    '.lm2-ar-float{position:absolute;bottom:14px;left:50%;transform:translateX(-50%);z-index:15;height:38px;padding:0 18px;border-radius:999px;border:1px solid #E2E2E2;background:#FFFFFF;color:#141414;font-size:12.5px;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;gap:7px;box-shadow:0 10px 26px rgba(0,0,0,.11);transition:all .18s;white-space:nowrap;}',
    '.lm2-ar-float:hover{transform:translateX(-50%) translateY(-1px);box-shadow:0 14px 30px rgba(0,0,0,.15);border-color:#141414;}',
    /* Clean Collapsible Bottom Drawer (Viscore-Inspired Minimalism) */
    '.lm2-drawer{background:#FFFFFF;border-top:1px solid #ECECEC;padding:10px 16px 12px;flex-shrink:0;z-index:20;display:flex;flex-direction:column;gap:10px;transition:all .2s;}',
    '@media(max-width:600px){.lm2-drawer{padding:8px 10px 10px;gap:8px;}}',
    '.lm2-dr-top{display:flex;align-items:center;justify-content:space-between;gap:8px;}',
    '.lm2-ch-tabs{display:flex;align-items:center;gap:5px;overflow-x:auto;scrollbar-width:none;flex:1;min-width:0;}',
    '.lm2-ch-tabs::-webkit-scrollbar{display:none;}',
    '.lm2-ctab{height:30px;padding:0 12px;border-radius:8px;border:1px solid #E6E6E6;background:#FAFAFA;color:#525252;font-size:11.5px;font-weight:600;cursor:pointer;white-space:nowrap;flex-shrink:0;transition:all .15s;}',
    '.lm2-ctab:hover{border-color:#CCCCCC;color:#141414;}',
    '.lm2-ctab.act{background:#141414;color:#FFFFFF;border-color:#141414;}',
    /* Mobile Expandable Category Dropdown (Replaces Sideways Scroll on Phones) */
    '.lm2-mob-ch-btn{display:none;height:32px;padding:0 12px;border-radius:9px;border:1.5px solid #141414;background:#141414;color:#FFFFFF;font-size:12px;font-weight:700;cursor:pointer;align-items:center;justify-content:space-between;gap:6px;flex:1;min-width:0;white-space:nowrap;}',
    '.lm2-mob-ch-menu{display:none;flex-wrap:wrap;gap:6px;padding:8px;background:#F7F7F6;border:1px solid #E6E6E6;border-radius:10px;}',
    '.lm2-mob-ch-menu.open{display:flex;}',
    '@media(max-width:768px){.lm2-ch-tabs{display:none!important;}.lm2-mob-ch-btn{display:inline-flex!important;}}',
    '.lm2-expand-btn{height:30px;padding:0 10px;border-radius:8px;border:1px solid #E6E6E6;background:#FFFFFF;color:#525252;font-size:11px;font-weight:600;cursor:pointer;white-space:nowrap;flex-shrink:0;display:inline-flex;align-items:center;gap:4px;}',
    '.lm2-expand-btn:hover{background:#F5F5F5;color:#141414;}',
    '.lm2-sw-strip{display:flex;gap:10px;overflow-x:auto;padding:2px 2px 4px;-webkit-overflow-scrolling:touch;scrollbar-width:thin;}',
    '.lm2-drawer.expanded .lm2-sw-strip{flex-wrap:wrap;overflow-x:visible;max-height:220px;overflow-y:auto;}',
    '.lm2-drawer.collapsed .lm2-sw-strip{display:none;}',
    /* Square Photorealistic Swatch Cards */
    '.lm2-swcard{display:flex;flex-direction:column;align-items:center;gap:5px;width:66px;flex-shrink:0;background:transparent;border:0;padding:0;cursor:pointer;text-align:center;}',
    '.lm2-swtile{width:56px;height:56px;border-radius:11px;border:1.5px solid #E5E5E5;background-size:cover;background-position:center;position:relative;transition:transform .15s,border-color .15s,box-shadow .15s;box-shadow:inset 0 0 0 1px rgba(0,0,0,.04);}',
    '.lm2-swcard:hover .lm2-swtile{transform:translateY(-2px);border-color:#A3A3A3;}',
    '.lm2-swcard.act .lm2-swtile{border:2px solid #141414;box-shadow:0 0 0 2px #FFFFFF,0 0 0 4px #141414;}',
    '.lm2-swcard.act .lm2-swtile::after{content:"✓";position:absolute;top:4px;right:4px;width:16px;height:16px;border-radius:50%;background:#141414;color:#FFFFFF;font-size:10px;font-weight:800;display:flex;align-items:center;justify-content:center;}',
    '.lm2-swlbl{font-size:10.5px;font-weight:600;color:#404040;line-height:1.15;max-width:66px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}',
    '.lm2-swcard.act .lm2-swlbl{color:#141414;font-weight:700;}',
    /* Module / Piece Cards inside Drawer */
    '.lm2-pcard{display:flex;align-items:center;gap:8px;padding:8px 12px;border-radius:11px;border:1px solid #E5E5E5;background:#FAFAFA;color:#141414;font-size:12px;font-weight:600;cursor:pointer;white-space:nowrap;flex-shrink:0;transition:all .15s;}',
    '.lm2-pcard:hover{border-color:#A3A3A3;background:#F3F3F3;}',
    '.lm2-pcard.act{background:#141414;color:#FFFFFF;border-color:#141414;}',
    '.lm2-pcard.add{border-style:dashed;border-color:#A3A3A3;background:#FFFFFF;color:#141414;}',
    '.lm2-pcard.add:hover{border-color:#141414;background:#F7F7F7;}',
    /* Clean Slide-Over Panels (Summary & Door Measure) */
    '.lm2-sheet{display:none;position:absolute;top:0;right:0;bottom:0;width:360px;max-width:100%;background:#FFFFFF;border-left:1px solid #EAEAEA;z-index:30;flex-direction:column;box-shadow:-16px 0 40px rgba(0,0,0,.1);}',
    '.lm2-sheet.open{display:flex;}',
    '.lm2-sh-head{padding:14px 16px;border-bottom:1px solid #F0F0F0;display:flex;align-items:center;justify-content:space-between;font-size:13.5px;font-weight:700;}',
    '.lm2-sh-body{flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:12px;font-size:12.5px;color:#262626;}',
    '.lm2-sh-row{display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid #F3F3F3;gap:10px;}',
    '.lm2-sh-k{color:#737373;font-size:11.5px;font-weight:500;}',
    '.lm2-sh-v{color:#141414;font-size:12px;font-weight:700;text-align:right;}',
    'body.lm2-locked{overflow:hidden!important;position:fixed!important;width:100%!important;height:100%!important;}',
    /* Limoon Home Live Proactive Assistant (Evseren Engine + Limoon Brand Palette) */
    '#lm2-chat-fab{position:fixed;bottom:24px;right:22px;z-index:99998;width:54px;height:54px;border-radius:50%;background:#1C1917;color:#FFF;border:1.5px solid #D4A017;box-shadow:0 3px 10px rgba(0,0,0,.18);cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:21px;transition:transform .2s;}',
    '#lm2-chat-fab:hover{transform:scale(1.06);}',
    '.scrollToTop,.wd-scroll-top{display:none!important;visibility:hidden!important;pointer-events:none!important;}',
    '.lm2-live-badge{position:absolute;top:-5px;right:-4px;background:#00b894;color:#FFF;font-size:9px;font-weight:800;padding:2px 6px;border-radius:999px;border:2px solid #FFF;letter-spacing:.3px;line-height:1.1;}',
    '@media(max-width:768px){#lm2-chat-fab{bottom:78px!important;right:14px!important;width:50px!important;height:50px!important;font-size:20px!important;}}',
    '#lm2-chat-box{position:fixed;bottom:92px;right:22px;z-index:99999;width:360px;max-width:calc(100vw - 24px);height:510px;max-height:74dvh;background:#FFF;border-radius:20px;border:1.5px solid #D4A017;box-shadow:0 22px 60px rgba(0,0,0,.24);display:flex;flex-direction:column;overflow:hidden;font-family:inherit;transform:scale(.9) translateY(18px);transform-origin:bottom right;opacity:0;pointer-events:none;transition:all .26s cubic-bezier(.34,1.56,.64,1);}',
    '#lm2-chat-box.open{transform:scale(1) translateY(0);opacity:1;pointer-events:all;}',
    '@media(max-width:768px){#lm2-chat-box{bottom:136px!important;right:12px!important;height:68dvh;}}',
    '.lm2-ch-head{background:linear-gradient(135deg,#1C1917,#2E261F);color:#FFF;padding:14px 16px;display:flex;align-items:center;gap:10px;flex-shrink:0;border-bottom:2px solid #D4A017;}',
    '.lm2-ch-av{width:38px;height:38px;border-radius:50%;background:rgba(212,160,23,.2);border:1.5px solid #D4A017;display:flex;align-items:center;justify-content:center;font-size:17px;flex-shrink:0;}',
    '.lm2-online-dot{width:7px;height:7px;border-radius:50%;background:#00ff88;display:inline-block;margin-right:4px;animation:lm2Blink 1.5s infinite;}',
    '@keyframes lm2Blink{0%,100%{opacity:1;}50%{opacity:.35;}}',
    '.lm2-ch-msgs{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px;background:#FAF8F4;scroll-behavior:smooth;font-size:12.8px;}',
    '.lm2-row{display:flex;gap:7px;align-items:flex-end;animation:lm2In .22s ease;}',
    '@keyframes lm2In{from{opacity:0;transform:translateY(6px);}to{opacity:1;transform:translateY(0);}}',
    '.lm2-row.usr{flex-direction:row-reverse;}',
    '.lm2-rav{width:26px;height:26px;border-radius:50%;background:#1C1917;color:#D4A017;display:flex;align-items:center;justify-content:center;font-size:12px;flex-shrink:0;border:1px solid #D4A017;}',
    '.lm2-row.usr .lm2-rav{background:#D4A017;color:#FFF;}',
    '.lm2-bub{max-width:80%;padding:9px 13px;border-radius:16px;line-height:1.5;word-break:break-word;}',
    '.lm2-row.bot .lm2-bub{background:#FFF;color:#1C1917;border:1px solid #EAE3D5;border-bottom-left-radius:4px;box-shadow:0 2px 8px rgba(0,0,0,.05);}',
    '.lm2-row.usr .lm2-bub{background:#1C1917;color:#FFF;border-bottom-right-radius:4px;}',
    '.lm2-typing{display:flex;gap:4px;padding:4px 2px;align-items:center;}',
    '.lm2-typing span{width:6px;height:6px;border-radius:50%;background:#D4A017;animation:lm2Dot 1.1s infinite ease;}',
    '.lm2-typing span:nth-child(2){animation-delay:.18s;}.lm2-typing span:nth-child(3){animation-delay:.36s;}',
    '@keyframes lm2Dot{0%,60%,100%{transform:translateY(0);}30%{transform:translateY(-5px);}}',
    '.lm2-qwrap{display:grid;grid-template-columns:1fr 1fr;gap:6px;padding:2px 0;}',
    '.lm2-qbtn{padding:7px 9px!important;min-height:34px!important;height:auto!important;border-radius:10px!important;border:1px solid #E2D7C3!important;background:#FFF!important;color:#1C1917!important;font-size:11px!important;font-weight:600!important;cursor:pointer!important;transition:all .18s!important;line-height:1.2!important;text-align:left!important;display:flex!important;align-items:center!important;gap:5px!important;box-shadow:0 1px 3px rgba(0,0,0,.04)!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important;}',
    '.lm2-qbtn:hover{background:#1C1917!important;color:#FFF!important;border-color:#1C1917!important;}',
    '.lm2-link-chip{display:inline-block;margin:4px 4px 0 0;padding:5px 10px;border-radius:8px;background:#FAF6EE;border:1px solid #DFC896;color:#1C1917!important;font-size:11px;font-weight:700;text-decoration:none!important;transition:all .15s;}',
    '.lm2-link-chip:hover{background:#D4A017;color:#FFF!important;border-color:#D4A017;}'
  ].join('');
  document.head.appendChild(css);

  /* =========================================================================
   * 1. GLOBAL PERSISTENT STORE MUSIC ENGINE (3 Selected YouTube Store Mixes)
   * ========================================================================= */
  var PLAYLIST = [
    { type: 'yt', id: 'KlbyHOjHfKQ', title: 'Zara Style Deep House' },
    { type: 'yt', id: '9cgSf8Lfmxo', title: 'LCW Store Music 2026' },
    { type: 'yt', id: 'QxKmJb9sz1c', title: 'Sınırsız Lüks Butik' }
  ];

  var KEY_ON = 'lm2_music_on';
  var KEY_IDX = 'lm2_music_idx';
  var KEY_SEC = 'lm2_music_sec';

  var ytHolder = document.createElement('div');
  ytHolder.style.cssText = 'position:fixed;width:2px;height:2px;left:-9999px;bottom:0;opacity:0.001;pointer-events:none;overflow:hidden;';
  ytHolder.innerHTML = '<div id="lm2-yt-player"></div>';
  document.body.appendChild(ytHolder);

  var ytPlayer = null;
  var ytReady = false;
  var ytLoading = false;
  var ytPendingPlay = false;
  var activeLoadedVideoId = null;
  var saveTimer = null;

  var isPlaying = false;
  var currentIdx = parseInt(localStorage.getItem(KEY_IDX) || '0', 10);
  if (isNaN(currentIdx) || currentIdx < 0 || currentIdx >= PLAYLIST.length) currentIdx = 0;

  function getSavedSec() {
    var s = parseFloat(localStorage.getItem(KEY_SEC) || '0');
    return isNaN(s) || s < 0 ? 0 : s;
  }

  function persistTime() {
    if (!isPlaying) return;
    try {
      if (ytPlayer && typeof ytPlayer.getCurrentTime === 'function') {
        var sec = ytPlayer.getCurrentTime() || 0;
        if (sec > 0.5) localStorage.setItem(KEY_SEC, String(Math.floor(sec)));
      }
    } catch (e) {}
  }

  var SVG_MUSIC_OFF = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"></path><circle cx="6" cy="18" r="3"></circle><circle cx="18" cy="16" r="3"></circle></svg>';
  var SVG_MUSIC_ON = '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><rect class="lm2-eq-bar" x="4" y="8" width="3" height="12" rx="1.5"/><rect class="lm2-eq-bar" x="10.5" y="4" width="3" height="16" rx="1.5"/><rect class="lm2-eq-bar" x="17" y="9" width="3" height="11" rx="1.5"/></svg>';
  var SVG_NEXT = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 4 15 12 5 20 5 4"></polygon><line x1="19" y1="5" x2="19" y2="19"></line></svg>';

  function updateSoundUI() {
    document.querySelectorAll('.lm2-sbtn').forEach(function (b) {
      if (isPlaying) {
        b.classList.add('on');
        b.innerHTML = SVG_MUSIC_ON;
        b.title = 'Mağaza Müziğini Kapat';
      } else {
        b.classList.remove('on');
        b.innerHTML = SVG_MUSIC_OFF;
        b.title = 'Mağaza Müziğini Aç';
      }
    });
    document.querySelectorAll('.lm2-next').forEach(function (nb) {
      if (isPlaying) nb.classList.add('show');
      else nb.classList.remove('show');
    });
  }

  function ensureYTAPI(cb) {
    if (ytReady && ytPlayer) { cb(); return; }
    ytPendingPlay = true;
    if (ytLoading) return;
    ytLoading = true;
    var prevCb = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = function () {
      if (typeof prevCb === 'function') prevCb();
      var initTrack = PLAYLIST[currentIdx] || PLAYLIST[0];
      activeLoadedVideoId = initTrack.id;
      ytPlayer = new window.YT.Player('lm2-yt-player', {
        height: '2',
        width: '2',
        videoId: initTrack.id,
        playerVars: { autoplay: 0, controls: 0, playsinline: 1, rel: 0, modestbranding: 1 },
        events: {
          onReady: function () {
            ytReady = true;
            if (ytPendingPlay && isPlaying) {
              startCurrentTrack(getSavedSec());
            }
          },
          onStateChange: function (ev) {
            if (ev && ev.data === 0 && isPlaying) {
              switchTrack(currentIdx + 1, 0);
            }
          },
          onError: function (ev) {
            if (isPlaying && ev && (ev.data === 100 || ev.data === 101 || ev.data === 150)) {
              switchTrack(currentIdx + 1, 0);
            }
          }
        }
      });
    };
    if (!document.querySelector('script[src*="youtube.com/iframe_api"]')) {
      var s = document.createElement('script');
      s.src = 'https://www.youtube.com/iframe_api';
      document.head.appendChild(s);
    } else if (window.YT && window.YT.Player) {
      window.onYouTubeIframeAPIReady();
    }
  }

  function stopAllAudio() {
    try { if (ytPlayer && typeof ytPlayer.pauseVideo === 'function') ytPlayer.pauseVideo(); } catch (e) {}
  }

  function startCurrentTrack(seekSec) {
    var track = PLAYLIST[currentIdx];
    localStorage.setItem(KEY_IDX, String(currentIdx));
    updateSoundUI();

    if (!ytReady || !ytPlayer) {
      ensureYTAPI(function () { startCurrentTrack(seekSec); });
      return;
    }
    try {
      ytPlayer.setVolume(42);
      if (activeLoadedVideoId !== track.id) {
        activeLoadedVideoId = track.id;
        ytPlayer.loadVideoById({ videoId: track.id, startSeconds: Math.floor(seekSec || 0) });
      } else {
        if (seekSec > 1) ytPlayer.seekTo(seekSec, true);
        ytPlayer.playVideo();
      }
    } catch (e) {}
  }

  function switchTrack(idx, sec) {
    currentIdx = ((idx % PLAYLIST.length) + PLAYLIST.length) % PLAYLIST.length;
    localStorage.setItem(KEY_IDX, String(currentIdx));
    localStorage.setItem(KEY_SEC, String(sec || 0));
    if (isPlaying) startCurrentTrack(sec || 0);
    else updateSoundUI();
  }

  function toggleMusic(e) {
    if (e) { e.preventDefault(); e.stopPropagation(); }
    if (isPlaying) {
      persistTime();
      isPlaying = false;
      ytPendingPlay = false;
      localStorage.setItem(KEY_ON, '0');
      stopAllAudio();
      clearInterval(saveTimer);
      updateSoundUI();
    } else {
      isPlaying = true;
      localStorage.setItem(KEY_ON, '1');
      startCurrentTrack(getSavedSec());
      clearInterval(saveTimer);
      saveTimer = setInterval(persistTime, 500);
      updateSoundUI();
    }
  }

  function nextTrack(e) {
    if (e) { e.preventDefault(); e.stopPropagation(); }
    if (!isPlaying) { toggleMusic(); return; }
    switchTrack(currentIdx + 1, 0);
  }

  window.addEventListener('pagehide', persistTime);
  window.addEventListener('beforeunload', persistTime);
  document.addEventListener('visibilitychange', persistTime);
  document.addEventListener('click', function (ev) {
    if (ev && ev.target && ev.target.closest && ev.target.closest('a[href]')) persistTime();
  }, true);

  // Global cross-page resume: stay on the EXACT same track & second!
  if (localStorage.getItem(KEY_ON) === '1') {
    isPlaying = true;
    saveTimer = setInterval(persistTime, 500);
    var resumedOnce = false;
    var resumeHandler = function (ev) {
      if (resumedOnce || localStorage.getItem(KEY_ON) !== '1') return;
      if (ev && ev.target && ev.target.closest && ev.target.closest('.lm2-sound-wrap')) return;
      resumedOnce = true;
      startCurrentTrack(getSavedSec());
      window.removeEventListener('pointerdown', resumeHandler);
      window.removeEventListener('click', resumeHandler);
    };
    window.addEventListener('pointerdown', resumeHandler, { passive: true });
    window.addEventListener('click', resumeHandler, { passive: true });
    setTimeout(function () {
      if (localStorage.getItem(KEY_ON) === '1' && !resumedOnce) {
        startCurrentTrack(getSavedSec());
      }
    }, 300);
  }

  function mountHeaderMusic() {
    if (document.querySelector('.lm2-sound-wrap')) { updateSoundUI(); return; }
    var desktopBottomRight = document.querySelector('.whb-header-bottom .whb-col-right.whb-visible-lg');
    var desktopTopRight = document.querySelector('.whb-general-header .whb-col-right.whb-visible-lg');
    var mobileAcc = document.querySelector('.whb-mobile-right .wd-header-my-account, .wd-header-my-account');

    var wrap = document.createElement('span');
    wrap.className = 'lm2-sound-wrap';
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'lm2-sbtn';
    btn.addEventListener('click', toggleMusic);
    var nbtn = document.createElement('button');
    nbtn.type = 'button';
    nbtn.className = 'lm2-next';
    nbtn.title = 'Sonraki Parça';
    nbtn.innerHTML = SVG_NEXT;
    nbtn.addEventListener('click', nextTrack);
    wrap.appendChild(btn);
    wrap.appendChild(nbtn);

    var isDesktop = window.innerWidth >= 1025;
    if (isDesktop && desktopBottomRight) {
      desktopBottomRight.classList.remove('whb-empty-column');
      desktopBottomRight.style.display = 'flex';
      desktopBottomRight.style.alignItems = 'center';
      desktopBottomRight.style.justifyContent = 'flex-end';
      desktopBottomRight.appendChild(wrap);
    } else if (!isDesktop && mobileAcc && mobileAcc.parentElement) {
      mobileAcc.parentElement.insertBefore(wrap, mobileAcc);
    } else if (desktopBottomRight) {
      desktopBottomRight.classList.remove('whb-empty-column');
      desktopBottomRight.appendChild(wrap);
    } else if (desktopTopRight) {
      desktopTopRight.classList.remove('whb-empty-column');
      desktopTopRight.appendChild(wrap);
    } else if (mobileAcc && mobileAcc.parentElement) {
      mobileAcc.parentElement.insertBefore(wrap, mobileAcc);
    }
    updateSoundUI();
  }

  /* =========================================================================
   * 2. WHATSAPP-MATCHING 3D BUTTON + MULTI-PIECE INTERACTIVE 3D & AR MODAL
   * ========================================================================= */
  var FABRIC_COLORS = [
    { id: 'orig', name: 'Orijinal', hex: 'ORIG', kind: 'orig' },
    { id: 'pera-krem-bukle', name: 'Pera Krem Bukle', hex: '#F2ECE2', kind: 'boucle', tex: '/textures/boucle-fabric.jpg' },
    { id: 'pera-inci-keten', name: 'Pera İnci Keten', hex: '#E6DFD3', kind: 'linen', tex: '/textures/linen-fabric.jpg' },
    { id: 'pera-sampanya', name: 'Pera Şampanya', hex: '#DDD2BE', kind: 'tweed', tex: '/textures/pera-tweed.jpg' },
    { id: 'pera-kasmir', name: 'Pera Kaşmir Şönil', hex: '#C5B29C', kind: 'chenille', tex: '/textures/pera-chenille.jpg' },
    { id: 'pera-vizon', name: 'Pera Vizon Melanj', hex: '#A89786', kind: 'tweed', tex: '/textures/pera-tweed.jpg' },
    { id: 'pera-tarcin', name: 'Pera Tarçın Bukle', hex: '#B06C49', kind: 'tweed', tex: '/textures/pera-tweed.jpg' },
    { id: 'pera-kiremit', name: 'Pera Kiremit', hex: '#A6523C', kind: 'boucle', tex: '/textures/boucle-fabric.jpg' },
    { id: 'pera-adacayi', name: 'Pera Adaçayı', hex: '#87937E', kind: 'tweed', tex: '/textures/pera-tweed.jpg' },
    { id: 'pera-gumus', name: 'Pera Gümüş Bukle', hex: '#B7B8B6', kind: 'tweed', tex: '/textures/pera-tweed.jpg' },
    { id: 'pera-tas', name: 'Pera Taş Şönil', hex: '#8E8A84', kind: 'chenille', tex: '/textures/pera-chenille.jpg' },
    { id: 'pera-kahve', name: 'Pera Kahve Şönil', hex: '#634B3E', kind: 'chenille', tex: '/textures/pera-chenille.jpg' },
    { id: 'pera-antrasit', name: 'Pera Antrasit', hex: '#3E4045', kind: 'tweed', tex: '/textures/pera-tweed.jpg' }
  ];
  var TOP_COLORS = [
    { id: 'orig', name: 'Orijinal', hex: 'ORIG', kind: 'orig' },
    { id: 'calacatta', name: 'Calacatta', hex: '#F3F1EC', kind: 'marble', tex: '/textures/calacatta-marble.jpg' },
    { id: 'traverten', name: 'Traverten', hex: '#E3D8C5', kind: 'travertine', tex: '/textures/travertine.jpg' },
    { id: 'rosso', name: 'Rosso Mermer', hex: '#5D232A', kind: 'marble', tex: '/textures/rosso-levanto.jpg' },
    { id: 'nero', name: 'Nero Mermer', hex: '#222326', kind: 'marble', tex: '/textures/nero-marquina.jpg' },
    { id: 'mese', name: 'Doğal Meşe', hex: '#C6A378', kind: 'wood', tex: '/textures/natural-oak.jpg' },
    { id: 'ceviz', name: 'Sıcak Ceviz', hex: '#7E583C', kind: 'wood', tex: '/textures/american-walnut.jpg' },
    { id: 'fume-ceviz-top', name: 'Füme Ceviz', hex: '#4F3E33', kind: 'wood', tex: '/textures/smoked-walnut.jpg' },
    { id: 'krem-lake', name: 'Krem Lake', hex: '#F2EDE4', kind: 'lacquer' }
  ];
  var LEG_COLORS = [
    { id: 'orig', name: 'Orijinal', hex: 'ORIG', kind: 'orig' },
    { id: 'ceviz', name: 'Sıcak Ceviz', hex: '#7A5438', kind: 'wood', tex: '/textures/american-walnut.jpg' },
    { id: 'fume-ceviz', name: 'Füme Ceviz', hex: '#4F3E33', kind: 'wood', tex: '/textures/smoked-walnut.jpg' },
    { id: 'mese', name: 'Doğal Meşe', hex: '#C6A378', kind: 'wood', tex: '/textures/natural-oak.jpg' },
    { id: 'krem-lake', name: 'Krem Lake', hex: '#F1ECE3', kind: 'lacquer' },
    { id: 'kasmir-mat', name: 'Kaşmir Mat', hex: '#BFB2A3', kind: 'lacquer' },
    { id: 'antrasit', name: 'Antrasit', hex: '#36383D', kind: 'metal' },
    { id: 'siyah-mat', name: 'Mat Siyah', hex: '#1B1C1E', kind: 'metal' },
    { id: 'bronz-gold', name: 'Fırçalı Gold', hex: '#B89552', kind: 'metal' }
  ];
  var COLORS = FABRIC_COLORS;

  var _norm = function (s) {
    return (s || '').toLowerCase()
      .replace(/\u0307/g, '')
      .replace(/ı/g, 'i')
      .replace(/ö/g, 'o')
      .replace(/ü/g, 'u')
      .replace(/ş/g, 's')
      .replace(/ç/g, 'c')
      .replace(/ğ/g, 'g');
  };
  var _rawPath = location.pathname || '';
  try { _rawPath = decodeURIComponent(_rawPath); } catch (e) {}
  var _path = _norm(_rawPath);
  var _title = _norm(document.title || '');
  var _has = function (k) { return _path.indexOf(k) !== -1 || _title.indexOf(k) !== -1; };
  var DINING_SET = (_has('prada') && _has('yemek'))
    ? { key: 'prada', label: 'Prada', masa: '/models/prada-masa.glb?v=20261216b', sandalye: '/models/prada-sandalye.glb?v=20261216c', konsol: '/models/prada-konsol.glb?v=20261207v3', cz: 0.68 }
    : (_has('inci') && _has('yemek'))
    ? { key: 'inci', label: 'İnci', masa: '/models/inci-masa.glb?v=20261216b', sandalye: '/models/inci-sandalye.glb?v=20261216b', konsol: '/models/inci-konsol.glb?v=20261207v3', cz: 0.72 }
    : (_has('istanbul') && _has('yemek'))
    ? { key: 'istanbul', label: 'İstanbul', masa: '/models/istanbul-masa.glb?v=20261216b', sandalye: '/models/istanbul-sandalye.glb?v=20261206v2', konsol: '/models/istanbul-konsol.glb?v=20261207v3', cz: 0.70 }
    : (_has('oslo') && _has('yemek'))
    ? { key: 'oslo', label: 'Oslo', masa: '/models/oslo-masa.glb?v=20261216b', sandalye: '/models/oslo-sandalye.glb?v=20261206v2', konsol: '/models/oslo-konsol.glb?v=20261207v3', cz: 0.70 }
    : (_has('efes') && _has('yemek'))
    ? { key: 'efes', label: 'Efes', masa: '/models/efes-masa.glb?v=20261206', sandalye: '/models/efes-sandalye.glb?v=20261206v2', konsol: '/models/efes-konsol.glb?v=20261207v3', cz: 0.72 }
    : ((_has('diva') && _has('yemek')) || _path.indexOf('diva-yatak-odasi-takimi-2') !== -1)
    ? { key: 'diva', label: 'Diva', masa: '/models/diva-masa.glb?v=20261206', sandalye: '/models/diva-sandalye.glb?v=20261206', konsol: '/models/diva-konsol.glb?v=20261207v3', cz: 0.72 }
    : (_has('berlin') && _has('masa'))
    ? { key: 'berlin', label: 'Berlin', masa: '/models/berlin-masa.glb?v=20261206', sandalye: '/models/berlin-sandalye.glb?v=20261206', round: true, r: 0.76 }
    : (_has('bohem') && _has('masa'))
    ? { key: 'bohem', label: 'Bohem', masa: '/models/bohem-masa.glb?v=20261216b', sandalye: '/models/bohem-sandalye.glb?v=20261206', round: true, r: 0.74 }
    : (_has('cherry') && _has('masa'))
    ? { key: 'cherry', label: 'Cherry', masa: '/models/cherry-masa.glb?v=20261206', sandalye: '/models/cherry-sandalye.glb?v=20261206', round: true, r: 0.75 }
    : (_has('elegance') && _has('masa'))
    ? { key: 'elegance', label: 'Elegance', masa: '/models/elegance-masa.glb?v=20261206', sandalye: '/models/elegance-sandalye.glb?v=20261206', round: true, r: 0.75 }
    : (_has('hera') && _has('masa'))
    ? { key: 'hera', label: 'Hera', masa: '/models/hera-masa.glb?v=20261206', sandalye: '/models/hera-sandalye.glb?v=20261206', round: true, r: 0.75 }
    : (_has('latte') && _has('masa'))
    ? { key: 'latte', label: 'Latte', masa: '/models/latte-masa.glb?v=20261206', sandalye: '/models/latte-sandalye.glb?v=20261206', round: true, r: 0.75 }
    : null;
  var IS_DINING_SET_PAGE = !!DINING_SET;
  if (DINING_SET && DINING_SET.key === 'inci') {
    LEG_COLORS.splice(1, 0,
      { id: 'traverten-ayak', name: 'Doğal Traverten', hex: '#DFD2BD', kind: 'travertine', tex: '/textures/travertine.jpg' },
      { id: 'calacatta-ayak', name: 'Calacatta Mermer', hex: '#F3F1EC', kind: 'marble', tex: '/textures/calacatta-marble.jpg' },
      { id: 'rosso-ayak', name: 'Rosso Mermer', hex: '#5D232A', kind: 'marble', tex: '/textures/rosso-levanto.jpg' },
      { id: 'nero-ayak', name: 'Nero Mermer', hex: '#18181A', kind: 'marble', tex: '/textures/nero-marquina.jpg' }
    );
  }

  var _NOT_OTHER_CAT = !IS_DINING_SET_PAGE && !_has('yatak') && !_has('genc') && !_has('tv-unitesi') && !_has('tv unitesi');
  var SOFA_SET = !_NOT_OTHER_CAT ? null
    : _has('bonbon')
    ? { key: 'bonbon', label: 'Bonbon', sofa: '/models/bonbon-3lu-koltuk.glb?v=20261201', berjer: '/models/bonbon-berjer.glb?v=20261203v2', corner: false }
    : _has('arden')
    ? { key: 'arden', label: 'Arden', sofa: '/models/arden-3lu-koltuk.glb?v=20261207', berjer: '/models/arden-berjer.glb?v=20261207', corner: false }
    : (_has('caglayan') && _has('kose'))
    ? { key: 'caglayan-kose', label: 'Çağlayan', sofa: '/models/caglayan-kose-koltuk.glb?v=20261207', berjer: '/models/caglayan-berjer.glb?v=20261207', corner: true }
    : _has('caglayan')
    ? { key: 'caglayan', label: 'Çağlayan', sofa: '/models/caglayan-3lu-koltuk.glb?v=20261207', berjer: '/models/caglayan-berjer.glb?v=20261207', corner: false }
    : (_has('craft') && _has('kose'))
    ? { key: 'craft-kose', label: 'Craft', sofa: '/models/craft-kose-koltuk.glb?v=20261207', berjer: '/models/craft-berjer.glb?v=20261207', corner: true }
    : _has('craft')
    ? { key: 'craft', label: 'Craft', sofa: '/models/craft-3lu-koltuk.glb?v=20261207', berjer: '/models/craft-berjer.glb?v=20261207', corner: false }
    : _has('derin')
    ? { key: 'derin', label: 'Derin', sofa: '/models/derin-3lu-koltuk.glb?v=20261207', berjer: '/models/derin-berjer.glb?v=20261207', corner: false }
    : (_has('diva') && _has('kose'))
    ? { key: 'diva-kose', label: 'Diva', sofa: '/models/diva-kose-koltuk.glb?v=20261207', berjer: '/models/diva-berjer.glb?v=20261207', corner: true }
    : (_has('diva') && _has('koltuk'))
    ? { key: 'diva', label: 'Diva', sofa: '/models/diva-3lu-koltuk.glb?v=20261207', berjer: '/models/diva-berjer.glb?v=20261207', corner: false }
    : (_has('esse') && _has('kose'))
    ? { key: 'esse-kose', label: 'Esse', sofa: '/models/esse-kose-koltuk.glb?v=20261207v2', berjer: '/models/esse-berjer.glb?v=20261207', corner: true }
    : _has('esse')
    ? { key: 'esse', label: 'Esse', sofa: '/models/esse-3lu-koltuk.glb?v=20261207', berjer: '/models/esse-berjer.glb?v=20261207', corner: false }
    : (_has('freya') && _has('kose'))
    ? { key: 'freya-kose', label: 'Freya', sofa: '/models/freya-kose-koltuk.glb?v=20261207', berjer: '/models/freya-berjer.glb?v=20261207', corner: true }
    : _has('freya')
    ? { key: 'freya', label: 'Freya', sofa: '/models/freya-3lu-koltuk.glb?v=20261207', berjer: '/models/freya-berjer.glb?v=20261207', corner: false }
    : (_has('hera') && _has('koltuk'))
    ? { key: 'hera', label: 'Hera', sofa: '/models/hera-3lu-koltuk.glb?v=20261207', berjer: '/models/hera-berjer.glb?v=20261207', corner: false }
    : (_has('inci') && _has('koltuk'))
    ? { key: 'inci', label: 'İnci', sofa: '/models/inci-3lu-koltuk.glb?v=20261207', berjer: '/models/inci-berjer.glb?v=20261207', corner: false }
    : (_has('istanbul') && _has('koltuk'))
    ? { key: 'istanbul', label: 'İstanbul', sofa: '/models/istanbul-3lu-koltuk.glb?v=20261207', berjer: '/models/istanbul-berjer.glb?v=20261207', corner: false }
    : _has('yildiz')
    ? { key: 'yildiz', label: 'Yıldız', sofa: '/models/yildiz-3lu-koltuk.glb?v=20261207', berjer: '/models/yildiz-berjer.glb?v=20261207', corner: false }
    : (_has('zen') && _has('koltuk'))
    ? { key: 'zen', label: 'Zen', sofa: '/models/zen-3lu-koltuk.glb?v=20261207', berjer: '/models/zen-berjer.glb?v=20261207', corner: false }
    : _has('zeta')
    ? { key: 'zeta', label: 'Zeta', sofa: '/models/zeta-3lu-koltuk.glb?v=20261207v2', berjer: '/models/zeta-berjer.glb?v=20261207', corner: false }
    : null;
  var IS_SOFA_SET_PAGE = !!SOFA_SET;

  var PIECES = IS_DINING_SET_PAGE ? (DINING_SET.round ? [
    { id: 'dmasa', label: DINING_SET.label + ' Masa', url: BASE + DINING_SET.masa, x: 0, z: 0, rot: 0 },
    { id: 'ds1', label: DINING_SET.label + ' Sandalye 1', url: BASE + DINING_SET.sandalye, x: 0, z: -DINING_SET.r, rot: 0 },
    { id: 'ds2', label: DINING_SET.label + ' Sandalye 2', url: BASE + DINING_SET.sandalye, x: 0, z: DINING_SET.r, rot: 180 },
    { id: 'ds3', label: DINING_SET.label + ' Sandalye 3', url: BASE + DINING_SET.sandalye, x: -DINING_SET.r, z: 0, rot: 90 },
    { id: 'ds4', label: DINING_SET.label + ' Sandalye 4', url: BASE + DINING_SET.sandalye, x: DINING_SET.r, z: 0, rot: -90 }
  ] : [
    { id: 'dmasa', label: DINING_SET.label + ' Yemek Masası', url: BASE + DINING_SET.masa, x: 0, z: 0.25, rot: 0 },
    { id: 'ds1', label: DINING_SET.label + ' Sandalye 1', url: BASE + DINING_SET.sandalye, x: -0.48, z: 0.25 - DINING_SET.cz, rot: 0 },
    { id: 'ds2', label: DINING_SET.label + ' Sandalye 2', url: BASE + DINING_SET.sandalye, x: 0.48, z: 0.25 - DINING_SET.cz, rot: 0 },
    { id: 'ds3', label: DINING_SET.label + ' Sandalye 3', url: BASE + DINING_SET.sandalye, x: -0.48, z: 0.25 + DINING_SET.cz, rot: 180 },
    { id: 'ds4', label: DINING_SET.label + ' Sandalye 4', url: BASE + DINING_SET.sandalye, x: 0.48, z: 0.25 + DINING_SET.cz, rot: 180 }
  ].concat(DINING_SET.konsol ? [
    { id: 'dkonsol', label: DINING_SET.label + ' Konsol & Ayna', url: BASE + DINING_SET.konsol, x: 0, z: -1.48, rot: 0 }
  ] : [])) : IS_SOFA_SET_PAGE ? (SOFA_SET.corner ? [
    { id: 'sofa3', label: SOFA_SET.label + ' Köşe Koltuk', url: BASE + SOFA_SET.sofa, x: -0.20, z: -0.20, rot: 0 },
    { id: 'chair', label: SOFA_SET.label + ' Berjer', url: BASE + SOFA_SET.berjer, x: 1.75, z: 0.85, rot: -125 }
  ] : [
    { id: 'sofa3', label: SOFA_SET.label + " 3'lü Koltuk 1", url: BASE + SOFA_SET.sofa, x: 0, z: -1.10, rot: 0 },
    { id: 'sofa3b', label: SOFA_SET.label + " 3'lü Koltuk 2", url: BASE + SOFA_SET.sofa, x: -1.65, z: 0.40, rot: 90 },
    { id: 'chair', label: SOFA_SET.label + ' Berjer', url: BASE + SOFA_SET.berjer, x: 1.45, z: 0.45, rot: -105 }
  ]) : [
    { id: 'sofa3', label: "3'lü Koltuk", url: BASE + '/models/limoon-3lu-koltuk.glb', x: 0, z: -1.05, rot: 0 },
    { id: 'sofa2', label: "2'li Koltuk", url: BASE + '/models/limoon-2li-koltuk.glb', x: -1.55, z: 0.35, rot: 90 },
    { id: 'chair', label: 'Tekli Berjer', url: BASE + '/models/limoon-berjer.glb', x: 1.45, z: 0.35, rot: -105 }
  ];

  var FULL_SET_URL = IS_DINING_SET_PAGE
    ? (BASE + DINING_SET.masa)
    : (IS_SOFA_SET_PAGE ? (BASE + SOFA_SET.sofa) : (BASE + '/models/limoon-koltuk-tam-takim.glb'));

  // Ensure model-viewer script is loaded once
  if (!document.querySelector('script[src*="model-viewer"]')) {
    var mvScript = document.createElement('script');
    mvScript.type = 'module';
    mvScript.src = 'https://ajax.googleapis.com/ajax/libs/model-viewer/3.5.0/model-viewer.min.js';
    document.head.appendChild(mvScript);
  }
  // Load Emre Art Studio live visitor telemetry for Komuta Merkezi
  if (!document.querySelector('script[src*="emre-tracker.js"]')) {
    var trkScript = document.createElement('script');
    trkScript.src = BASE + '/emre-tracker.js?v=1';
    trkScript.defer = true;
    document.head.appendChild(trkScript);
  }

  // Procedural Swatch Thumbnail & Three.js PBR Texture Generator (Zero Polygon Bloat!)
  var _thumbCache = {};
  function _hexToRgb(hex) {
    var h = (hex || '#CCCCCC').replace('#', '');
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    var n = parseInt(h, 16) || 0xcccccc;
    return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
  }
  function _clamp(v) { return v < 0 ? 0 : (v > 255 ? 255 : v | 0); }

  function _drawMaterialCanvas(item, size, isBump) {
    var c = document.createElement('canvas');
    c.width = size; c.height = size;
    var ctx = c.getContext('2d');
    if (item.hex === 'ORIG') {
      var g = ctx.createLinearGradient(0, 0, size, size);
      g.addColorStop(0, '#F5F1EA');
      g.addColorStop(0.5, '#D4C7B2');
      g.addColorStop(1, '#8C7A63');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, size, size);
      return c;
    }
    var rgb = _hexToRgb(item.hex);
    var seed = 1337;
    for (var s = 0; s < item.id.length; s++) seed = (seed * 31 + item.id.charCodeAt(s)) & 0x7fffffff;
    function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }

    ctx.fillStyle = isBump ? '#808080' : item.hex;
    ctx.fillRect(0, 0, size, size);

    if (item.kind === 'boucle') {
      // Soft organic bouclé looped yarn weave
      var step = Math.max(3, Math.round(size / 42));
      for (var y = 0; y < size; y += step) {
        for (var x = 0; x < size; x += step) {
          var n = (rnd() - 0.5) * 34;
          var rad = step * (0.42 + rnd() * 0.38);
          var ox = (rnd() - 0.5) * step * 0.4;
          var oy = (rnd() - 0.5) * step * 0.4;
          if (isBump) {
            var bv = _clamp(128 + n * 2.4);
            ctx.fillStyle = 'rgb(' + bv + ',' + bv + ',' + bv + ')';
          } else {
            ctx.fillStyle = 'rgb(' + _clamp(rgb.r + n) + ',' + _clamp(rgb.g + n) + ',' + _clamp(rgb.b + n) + ')';
          }
          ctx.beginPath();
          ctx.arc(x + ox, y + oy, rad, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    } else if (item.kind === 'linen') {
      // Crisp woven warp & weft linen threads
      var lStep = Math.max(2, Math.round(size / 64));
      for (var ly = 0; ly < size; ly += lStep) {
        var ln = (rnd() - 0.5) * 18;
        ctx.fillStyle = isBump
          ? 'rgba(' + _clamp(138 + ln * 2) + ',' + _clamp(138 + ln * 2) + ',' + _clamp(138 + ln * 2) + ',0.55)'
          : 'rgba(' + _clamp(rgb.r + ln) + ',' + _clamp(rgb.g + ln) + ',' + _clamp(rgb.b + ln) + ',0.55)';
        ctx.fillRect(0, ly, size, Math.max(1, lStep * 0.55));
      }
      for (var lx = 0; lx < size; lx += lStep) {
        var lxN = (rnd() - 0.5) * 20;
        ctx.fillStyle = isBump
          ? 'rgba(' + _clamp(118 + lxN * 2) + ',' + _clamp(118 + lxN * 2) + ',' + _clamp(118 + lxN * 2) + ',0.45)'
          : 'rgba(' + _clamp(rgb.r + lxN) + ',' + _clamp(rgb.g + lxN) + ',' + _clamp(rgb.b + lxN) + ',0.45)';
        ctx.fillRect(lx, 0, Math.max(1, lStep * 0.5), size);
      }
    } else if (item.kind === 'chenille') {
      // Soft plush micro-textured chenille / velvet weave
      var cStep = Math.max(2, Math.round(size / 54));
      for (var cy = 0; cy < size; cy += cStep) {
        for (var cx = 0; cx < size; cx += cStep) {
          var cn = (rnd() - 0.5) * 22;
          ctx.fillStyle = isBump
            ? 'rgb(' + _clamp(128 + cn * 2) + ',' + _clamp(128 + cn * 2) + ',' + _clamp(128 + cn * 2) + ')'
            : 'rgb(' + _clamp(rgb.r + cn) + ',' + _clamp(rgb.g + cn) + ',' + _clamp(rgb.b + cn) + ')';
          ctx.fillRect(cx, cy, cStep, cStep);
        }
      }
    } else if (item.kind === 'marble') {
      // Natural luxury marble veining (Calacatta, Rosso Levanto, Nero Marquina)
      var vRgb = _hexToRgb(item.vein || '#FFFFFF');
      for (var m = 0; m < 14; m++) {
        ctx.beginPath();
        var mx = rnd() * size, my = rnd() * size;
        ctx.moveTo(mx, my);
        for (var k = 0; k < 7; k++) {
          mx += (size / 6) * (0.4 + rnd() * 0.7);
          my += (rnd() - 0.35) * (size / 4);
          ctx.lineTo(mx % (size + 20), my);
        }
        ctx.strokeStyle = isBump
          ? 'rgba(155,155,155,' + (0.12 + rnd() * 0.16) + ')'
          : 'rgba(' + vRgb.r + ',' + vRgb.g + ',' + vRgb.b + ',' + (0.22 + rnd() * 0.45) + ')';
        ctx.lineWidth = Math.max(1, (size / 90) * (0.6 + rnd() * 2.2));
        ctx.stroke();
      }
    } else if (item.kind === 'travertine') {
      var tRgb = _hexToRgb(item.vein || '#C5B49A');
      for (var ty = 0; ty < size; ty += Math.max(2, Math.round(size / 48))) {
        var ta = 0.08 + rnd() * 0.25;
        ctx.fillStyle = isBump
          ? 'rgba(' + _clamp(115 + rnd() * 30) + ',' + _clamp(115 + rnd() * 30) + ',' + _clamp(115 + rnd() * 30) + ',' + ta + ')'
          : 'rgba(' + tRgb.r + ',' + tRgb.g + ',' + tRgb.b + ',' + ta + ')';
        ctx.fillRect(0, ty, size, Math.max(1, size / 60 + rnd() * 2));
      }
    } else if (item.kind === 'wood') {
      var wRgb = _hexToRgb(item.vein || '#5A3E28');
      for (var wy = 0; wy < size; wy += Math.max(2, Math.round(size / 64))) {
        ctx.beginPath();
        ctx.moveTo(0, wy);
        for (var wx = 0; wx <= size; wx += size / 8) {
          ctx.lineTo(wx, wy + Math.sin(wx * 0.04 + wy * 0.12) * 2.2);
        }
        ctx.strokeStyle = isBump
          ? 'rgba(110,110,110,' + (0.15 + rnd() * 0.2) + ')'
          : 'rgba(' + wRgb.r + ',' + wRgb.g + ',' + wRgb.b + ',' + (0.18 + rnd() * 0.28) + ')';
        ctx.lineWidth = Math.max(1, size / 110);
        ctx.stroke();
      }
    }
    return c;
  }

  function getSwatchThumb(item) {
    if (item.tex && (item.kind === 'marble' || item.kind === 'travertine' || item.kind === 'wood')) {
      return BASE + item.tex;
    }
    var key = item.id + '_' + item.hex;
    if (_thumbCache[key]) return _thumbCache[key];
    var cv = _drawMaterialCanvas(item, 96, false);
    _thumbCache[key] = cv.toDataURL('image/png');
    return _thumbCache[key];
  }

  // Build Clean Minimalist Gallery Modal DOM
  var prodTitleClean = (document.querySelector('h1.product_title, h1') ? document.querySelector('h1.product_title, h1').textContent.trim() : (IS_DINING_SET_PAGE ? DINING_SET.label + ' Yemek Odası' : (IS_SOFA_SET_PAGE ? SOFA_SET.label + ' Koleksiyonu' : 'Limoon Home 3D Stüdyo')));
  var modal = document.createElement('div');
  modal.id = 'lm2-modal';
  modal.innerHTML =
    '<div class="lm2-backdrop"></div>' +
    '<div class="lm2-card" id="lm2-card">' +
      '<div class="lm2-head">' +
        '<div class="lm2-hleft">' +
          '<span class="lm2-brand">LIMOON 3D</span>' +
          '<div class="lm2-title-wrap">' +
            '<div class="lm2-title" id="lm2-hdr-title">' + prodTitleClean.replace(/</g, '&lt;') + '</div>' +
            '<div class="lm2-sub" id="lm2-hdr-sub">Yükleniyor...</div>' +
          '</div>' +
        '</div>' +
        '<div class="lm2-hright">' +
          '<button type="button" class="lm2-ibtn" id="lm2-btn-measure" title="Kapı &amp; Ölçü Kontrolü">📐 <span class="lm2-hlbl">Ölçü</span></button>' +
          '<button type="button" class="lm2-ibtn" id="lm2-btn-fs" title="Tam Ekran">⛶</button>' +
          '<button type="button" class="lm2-ibtn dark" id="lm2-btn-summary">Özet</button>' +
          '<button type="button" class="lm2-close" id="lm2-close" title="Kapat">✕</button>' +
        '</div>' +
      '</div>' +
      '<div class="lm2-stage">' +
        '<div id="lm2-three-host">' +
          '<div class="lm2-float-pill" id="lm2-float-pill">' +
            '<button type="button" class="lm2-fp-btn" id="lm2-fp-piece" title="Seçili parça">🛋️ Parça</button>' +
            '<span class="lm2-fp-sep"></span>' +
            '<button type="button" class="lm2-fp-btn" id="lm2-rot-r" title="45° Döndür">↻ 45°</button>' +
            '<button type="button" class="lm2-fp-btn" id="lm2-reset" title="Görünümü Sıfırla">0°</button>' +
            '<span class="lm2-fp-sep"></span>' +
            '<button type="button" class="lm2-fp-btn" id="lm2-move-toggle" title="Taşıma kilidini aç/kapat">🔒 Taşıma</button>' +
            '<button type="button" class="lm2-fp-btn" id="lm2-add-mod" title="Yanına yeni modül ekle">＋ Modül</button>' +
            '<button type="button" class="lm2-fp-btn danger" id="lm2-del-mod" style="display:none;" title="Eklenen modülü sil">🗑️</button>' +
          '</div>' +
          '<div class="lm2-hint" id="lm2-hint">1 parmak: 360° döndür · 2 parmak: yakınlaştır</div>' +
          '<button type="button" class="lm2-ar-float" id="lm2-launch-ar">' +
            '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"/><path d="M12 12l8-4.5"/><path d="M12 12v9"/><path d="M12 12L4 7.5"/></svg>' +
            '<span>Evinde Gör</span>' +
          '</button>' +
        '</div>' +
        '<div id="lm2-mv-host">' +
          '<button type="button" class="lm2-ibtn" id="lm2-ar-back" style="position:absolute;top:12px;left:12px;z-index:10;">← 3D Stüdyoya Dön</button>' +
          '<model-viewer id="lm2-mv" src="" ar ar-modes="scene-viewer quick-look" ar-scale="fixed" ar-placement="floor" camera-controls touch-action="none" tone-mapping="neutral" exposure="1.05" shadow-intensity="1.15" shadow-softness="0.9" environment-image="neutral" bounds="tight" style="width:100%;height:100%;outline:none;touch-action:none;">' +
            '<button slot="ar-button" style="position:absolute;bottom:22px;left:50%;transform:translateX(-50%);background:#141414;color:#FFF;border:0;border-radius:999px;padding:12px 24px;font-size:13px;font-weight:700;cursor:pointer;white-space:nowrap;box-shadow:0 10px 28px rgba(0,0,0,.22);">✨ Kamerayla Odanda Yerleştir</button>' +
          '</model-viewer>' +
        '</div>' +
        /* Slide-over Summary & WhatsApp Quote Sheet */
        '<div class="lm2-sheet" id="lm2-summary-sheet">' +
          '<div class="lm2-sh-head"><span>Konfigürasyon Özeti</span><button type="button" class="lm2-close" id="lm2-sum-close" style="width:28px;height:28px;font-size:13px;">✕</button></div>' +
          '<div class="lm2-sh-body" id="lm2-sum-body"></div>' +
        '</div>' +
        /* Slide-over Door & Dimension Checker Sheet */
        '<div class="lm2-sheet" id="lm2-measure-sheet">' +
          '<div class="lm2-sh-head"><span>Ölçü &amp; Kapı Kontrolü</span><button type="button" class="lm2-close" id="lm2-mea-close" style="width:28px;height:28px;font-size:13px;">✕</button></div>' +
          '<div class="lm2-sh-body">' +
            '<div style="font-size:12px;color:#525252;">Evinizin kapı ve koridor ölçüsünü seçin; takımın geçiş uygunluğunu anında kontrol edelim.</div>' +
            '<label style="font-size:12px;font-weight:700;display:block;">Kapı Genişliği: <span id="lm2-dw-val" style="color:#141414;">86 cm</span><input id="lm2-dw" type="range" min="65" max="120" value="86" style="width:100%;margin-top:6px;accent-color:#141414;"></label>' +
            '<label style="font-size:12px;font-weight:700;display:block;">Koridor Genişliği: <span id="lm2-hw-val" style="color:#141414;">115 cm</span><input id="lm2-hw" type="range" min="80" max="180" value="115" style="width:100%;margin-top:6px;accent-color:#141414;"></label>' +
            '<div id="lm2-door-res" style="padding:11px 13px;border-radius:10px;background:#ECFDF5;border:1px solid #A7F3D0;color:#065F46;font-size:12px;font-weight:600;">✅ Sorunsuz Geçer — Kapı ve koridor ölçünüz uygundur.</div>' +
            '<div id="lm2-dim-table" style="margin-top:6px;"></div>' +
          '</div>' +
        '</div>' +
      '</div>' +
      /* Clean Single Bottom Drawer */
      '<div class="lm2-drawer" id="lm2-drawer">' +
        '<div class="lm2-dr-top">' +
          '<button type="button" class="lm2-mob-ch-btn" id="lm2-mob-ch-btn"><span id="lm2-mob-ch-lbl">Üst Tablalar</span><span id="lm2-mob-ch-arr">▾</span></button>' +
          '<div class="lm2-ch-tabs" id="lm2-ch-tabs"></div>' +
          '<button type="button" class="lm2-expand-btn" id="lm2-scope-btn" title="Renk değişimini tüm takıma veya sadece seçili parçaya uygula">🎯 Tüm Takım</button>' +
          '<button type="button" class="lm2-expand-btn" id="lm2-expand-btn">^ Genişlet</button>' +
        '</div>' +
        '<div class="lm2-mob-ch-menu" id="lm2-mob-ch-menu"></div>' +
        '<div class="lm2-sw-strip" id="lm2-sw-strip"></div>' +
      '</div>' +
    '</div>';
  document.body.appendChild(modal);

  var cardEl = document.getElementById('lm2-card');
  var hdrSubEl = document.getElementById('lm2-hdr-sub');
  var threeHost = document.getElementById('lm2-three-host');
  var mvHost = document.getElementById('lm2-mv-host');
  var mvEl = document.getElementById('lm2-mv');
  var hintEl = document.getElementById('lm2-hint');
  var fpPieceEl = document.getElementById('lm2-fp-piece');
  var delModBtn = document.getElementById('lm2-del-mod');
  var drawerEl = document.getElementById('lm2-drawer');
  var chTabsEl = document.getElementById('lm2-ch-tabs');
  var mobChBtn = document.getElementById('lm2-mob-ch-btn');
  var mobChLbl = document.getElementById('lm2-mob-ch-lbl');
  var mobChArr = document.getElementById('lm2-mob-ch-arr');
  var mobChMenu = document.getElementById('lm2-mob-ch-menu');
  var mobChOpen = false;
  if (mobChBtn && mobChMenu) {
    mobChBtn.onclick = function () {
      mobChOpen = !mobChOpen;
      mobChMenu.classList.toggle('open', mobChOpen);
      if (mobChArr) mobChArr.textContent = mobChOpen ? '▴' : '▾';
    };
  }
  var swStripEl = document.getElementById('lm2-sw-strip');
  var expandBtn = document.getElementById('lm2-expand-btn');
  var scopeBtn = document.getElementById('lm2-scope-btn');
  var applyToSelectedOnly = false;
  if (scopeBtn) {
    scopeBtn.onclick = function () {
      applyToSelectedOnly = !applyToSelectedOnly;
      scopeBtn.textContent = applyToSelectedOnly ? '🎯 Sadece Seçili' : '🎯 Tüm Takım';
      scopeBtn.style.background = applyToSelectedOnly ? '#141414' : '#FFFFFF';
      scopeBtn.style.color = applyToSelectedOnly ? '#FFFFFF' : '#525252';
      scopeBtn.style.borderColor = applyToSelectedOnly ? '#141414' : '#E6E6E6';
    };
  }
  var sumSheet = document.getElementById('lm2-summary-sheet');
  var sumBody = document.getElementById('lm2-sum-body');
  var meaSheet = document.getElementById('lm2-measure-sheet');
  var dimTableEl = document.getElementById('lm2-dim-table');

  // Active Studio State
  var threeInited = false;
  var threeAPI = {};
  var activePieces = PIECES.map(function (p) { return Object.assign({ extra: false }, p); });
  var selectedPieceId = activePieces[0] ? activePieces[0].id : 'sofa3';
  var savedScrollY = 0;

  var CHANNELS = IS_DINING_SET_PAGE ? [
    { key: 'table_top', label: (DINING_SET && DINING_SET.konsol) ? 'Üst Tablalar' : 'Masa Üst Tablası', palette: TOP_COLORS },
    { key: 'set_legs', label: 'Takım Ayakları', palette: LEG_COLORS },
    { key: 'chair_fabric', label: 'Sandalye Kumaşı', palette: FABRIC_COLORS }
  ].concat((DINING_SET && DINING_SET.konsol) ? [{ key: 'console_body', label: 'Konsol Gövde', palette: LEG_COLORS }] : []).concat([
    { key: 'pieces', label: 'Parçalar' }
  ]) : [
    { key: 'fabric', label: 'Kumaş', palette: FABRIC_COLORS },
    { key: 'leg', label: 'Ayak & Ahşap', palette: LEG_COLORS },
    { key: 'pieces', label: 'Parçalar & Modül' }
  ];

  var activeChannel = CHANNELS[0].key;
  var chosenState = {
    table_top: TOP_COLORS[0],
    set_legs: LEG_COLORS[0],
    chair_fabric: FABRIC_COLORS[0],
    console_body: LEG_COLORS[0],
    fabric: FABRIC_COLORS[0],
    leg: LEG_COLORS[0]
  };

  function updateHeaderSummary() {
    var count = activePieces.length;
    var dims = (threeAPI && threeAPI.getBounds) ? threeAPI.getBounds() : null;
    if (dims && dims.w > 10) {
      var wIn = Math.round(dims.w / 2.54);
      var dIn = Math.round(dims.d / 2.54);
      hdrSubEl.textContent = count + ' parça · ' + dims.w + ' × ' + dims.d + ' cm (' + wIn + ' × ' + dIn + ' inç)';
    } else {
      hdrSubEl.textContent = count + ' parça · 3D Canlı Galeri';
    }
    var cur = activePieces.find(function (p) { return p.id === selectedPieceId; });
    if (fpPieceEl && cur) fpPieceEl.textContent = cur.label;
    if (delModBtn) delModBtn.style.display = (cur && cur.extra) ? 'inline-flex' : 'none';
  }

  function renderDrawer() {
    chTabsEl.innerHTML = '';
    if (mobChMenu) mobChMenu.innerHTML = '';
    var activeChObj = CHANNELS.find(function (c) { return c.key === activeChannel; }) || CHANNELS[0];
    if (mobChLbl && activeChObj) mobChLbl.textContent = activeChObj.label;
    CHANNELS.forEach(function (ch) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'lm2-ctab' + (activeChannel === ch.key ? ' act' : '');
      b.textContent = ch.label;
      b.onclick = function () {
        activeChannel = ch.key;
        mobChOpen = false;
        if (mobChMenu) mobChMenu.classList.remove('open');
        if (mobChArr) mobChArr.textContent = '▾';
        if (drawerEl.classList.contains('collapsed')) {
          drawerEl.classList.remove('collapsed');
          expandBtn.textContent = '^ Genişlet';
        }
        renderDrawer();
      };
      chTabsEl.appendChild(b);
      if (mobChMenu) {
        var mb = b.cloneNode(true);
        mb.onclick = b.onclick;
        mobChMenu.appendChild(mb);
      }
    });

    swStripEl.innerHTML = '';
    if (activeChannel === 'pieces') {
      activePieces.forEach(function (p) {
        var card = document.createElement('button');
        card.type = 'button';
        card.className = 'lm2-pcard' + (selectedPieceId === p.id ? ' act' : '');
        card.textContent = p.label;
        card.onclick = function () {
          selectedPieceId = p.id;
          if (threeAPI.select) threeAPI.select(p.id);
          renderDrawer();
          updateHeaderSummary();
        };
        swStripEl.appendChild(card);
      });
      // Quick + Add Module buttons
      if (IS_DINING_SET_PAGE) {
        var addCh = document.createElement('button');
        addCh.type = 'button';
        addCh.className = 'lm2-pcard add';
        addCh.textContent = '＋ Ek Sandalye Ekle';
        addCh.onclick = function () { if (threeAPI.addModule) threeAPI.addModule('chair'); };
        swStripEl.appendChild(addCh);
      } else {
        var addSofa = document.createElement('button');
        addSofa.type = 'button';
        addSofa.className = 'lm2-pcard add';
        addSofa.textContent = (IS_SOFA_SET_PAGE && SOFA_SET.corner) ? '＋ Yan Modül Ekle' : '＋ Ek Koltuk Ekle';
        addSofa.onclick = function () { if (threeAPI.addModule) threeAPI.addModule('sofa'); };
        swStripEl.appendChild(addSofa);

        var addBerjer = document.createElement('button');
        addBerjer.type = 'button';
        addBerjer.className = 'lm2-pcard add';
        addBerjer.textContent = '＋ Berjer Ekle';
        addBerjer.onclick = function () { if (threeAPI.addModule) threeAPI.addModule('berjer'); };
        swStripEl.appendChild(addBerjer);
      }
      return;
    }

    var chObj = CHANNELS.find(function (c) { return c.key === activeChannel; }) || CHANNELS[0];
    var palette = chObj.palette || FABRIC_COLORS;
    var activeItem = chosenState[activeChannel] || palette[0];

    palette.forEach(function (item) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'lm2-swcard' + (activeItem.id === item.id ? ' act' : '');
      var tile = document.createElement('div');
      tile.className = 'lm2-swtile';
      tile.style.backgroundImage = 'url(' + getSwatchThumb(item) + ')';
      var lbl = document.createElement('span');
      lbl.className = 'lm2-swlbl';
      lbl.textContent = item.name;
      btn.appendChild(tile);
      btn.appendChild(lbl);
      btn.onclick = function () {
        chosenState[activeChannel] = item;
        if (threeAPI.applyMaterial) threeAPI.applyMaterial(activeChannel, item);
        renderDrawer();
      };
      swStripEl.appendChild(btn);
    });
  }

  expandBtn.onclick = function () {
    if (drawerEl.classList.contains('expanded')) {
      drawerEl.classList.remove('expanded');
      drawerEl.classList.add('collapsed');
      expandBtn.textContent = '▴ Göster';
    } else if (drawerEl.classList.contains('collapsed')) {
      drawerEl.classList.remove('collapsed');
      expandBtn.textContent = '^ Genişlet';
    } else {
      drawerEl.classList.add('expanded');
      expandBtn.textContent = 'v Daralt';
    }
  };

  function renderSummarySheet() {
    var dims = threeAPI.getBounds ? threeAPI.getBounds() : { w: 0, d: 0, h: 0 };
    var rows = [
      { k: 'Model', v: prodTitleClean },
      { k: 'Toplam Parça', v: activePieces.length + ' adet' }
    ];
    if (dims && dims.w > 10) {
      rows.push({ k: 'Alan Ölçüsü (cm)', v: dims.w + ' × ' + dims.d + ' × ' + dims.h + ' cm' });
      rows.push({ k: 'Alan Ölçüsü (inç)', v: Math.round(dims.w / 2.54) + ' × ' + Math.round(dims.d / 2.54) + ' × ' + Math.round(dims.h / 2.54) + ' inç' });
    }
    if (IS_DINING_SET_PAGE) {
      rows.push({ k: (DINING_SET && DINING_SET.konsol) ? 'Masa & Konsol Üstü' : 'Masa Üst Tablası', v: chosenState.table_top.name });
      rows.push({ k: 'Takım Ayakları', v: chosenState.set_legs.name });
      rows.push({ k: 'Sandalye Kumaşı', v: chosenState.chair_fabric.name });
      if (DINING_SET && DINING_SET.konsol) rows.push({ k: 'Konsol Gövde', v: chosenState.console_body.name });
    } else {
      rows.push({ k: 'Kumaş Seçimi', v: chosenState.fabric.name });
      rows.push({ k: 'Ayak & Ahşap', v: chosenState.leg.name });
    }
    var html = rows.map(function (r) {
      return '<div class="lm2-sh-row"><span class="lm2-sh-k">' + r.k + '</span><span class="lm2-sh-v">' + r.v + '</span></div>';
    }).join('');

    var pieceList = activePieces.map(function (p) { return '• ' + p.label; }).join('<br>');
    html += '<div style="margin-top:4px;padding:10px 12px;background:#FAFAFA;border:1px solid #EFEFEF;border-radius:10px;font-size:11.5px;line-height:1.6;"><strong>Seçili Parçalar:</strong><br>' + pieceList + '</div>';
    html += '<button type="button" id="lm2-sum-wa" style="margin-top:8px;width:100%;height:42px;border-radius:11px;border:0;background:#15803D;color:#FFF;font-size:13px;font-weight:700;cursor:pointer;">💬 Bu Kombin İçin WhatsApp Teklif Al</button>';
    sumBody.innerHTML = html;

    var waBtn = document.getElementById('lm2-sum-wa');
    if (waBtn) {
      waBtn.onclick = function () {
        var msg = 'Merhaba Limoon Home, 3D Stüdyo kombinim:\n' +
          '• Model: ' + prodTitleClean + '\n' +
          '• Parçalar (' + activePieces.length + '): ' + activePieces.map(function (p) { return p.label; }).join(', ') + '\n';
        if (IS_DINING_SET_PAGE) {
          msg += '• Üst Tablalar: ' + chosenState.table_top.name + '\n• Takım Ayakları: ' + chosenState.set_legs.name + '\n• Sandalye Kumaşı: ' + chosenState.chair_fabric.name + '\n';
          if (DINING_SET && DINING_SET.konsol) msg += '• Konsol Gövde: ' + chosenState.console_body.name + '\n';
        } else {
          msg += '• Kumaş: ' + chosenState.fabric.name + '\n• Ayak/Ahşap: ' + chosenState.leg.name + '\n';
        }
        if (dims && dims.w > 10) msg += '• Ölçü: ' + dims.w + '×' + dims.d + ' cm\n';
        msg += 'Güncel fabrika fiyatı ve teslimat süresi alabilir miyim?';
        window.open('https://wa.me/' + PHONE + '?text=' + encodeURIComponent(msg), '_blank');
      };
    }
  }

  function updateLmDoor() {
    var dw = Number((document.getElementById('lm2-dw') || {}).value || 86);
    var hw = Number((document.getElementById('lm2-hw') || {}).value || 115);
    var dwv = document.getElementById('lm2-dw-val'); if (dwv) dwv.textContent = dw + ' cm';
    var hwv = document.getElementById('lm2-hw-val'); if (hwv) hwv.textContent = hw + ' cm';
    var res = document.getElementById('lm2-door-res');
    if (!res) return;
    if (dw >= 80 && hw >= 100) {
      res.style.background = '#ECFDF5'; res.style.borderColor = '#A7F3D0'; res.style.color = '#065F46';
      res.textContent = '✅ Sorunsuz Geçer — Kapı (' + dw + ' cm) ve koridor (' + hw + ' cm) uygundur.';
    } else if (dw >= 72 && hw >= 88) {
      res.style.background = '#FFFBEB'; res.style.borderColor = '#FDE68A'; res.style.color = '#92400E';
      res.textContent = '⚠️ Dar Geçiş — Ayak/kol demonte taşıma önerilir.';
    } else {
      res.style.background = '#FEF2F2'; res.style.borderColor = '#FECACA'; res.style.color = '#991B1B';
      res.textContent = '❌ Standart Geçiş Dar — Demonte üretim için WhatsApp hattımıza yazabilirsiniz.';
    }
    var dims = threeAPI.getBounds ? threeAPI.getBounds() : null;
    if (dimTableEl && dims && dims.w > 10) {
      dimTableEl.innerHTML =
        '<div style="font-size:11px;font-weight:700;color:#737373;text-transform:uppercase;letter-spacing:.06em;margin-bottom:6px;">Takım Alan Ölçüleri</div>' +
        '<div class="lm2-sh-row"><span class="lm2-sh-k">Genişlik</span><span class="lm2-sh-v">' + dims.w + ' cm / ' + Math.round(dims.w / 2.54) + ' inç</span></div>' +
        '<div class="lm2-sh-row"><span class="lm2-sh-k">Derinlik</span><span class="lm2-sh-v">' + dims.d + ' cm / ' + Math.round(dims.d / 2.54) + ' inç</span></div>' +
        '<div class="lm2-sh-row"><span class="lm2-sh-k">Yükseklik</span><span class="lm2-sh-v">' + dims.h + ' cm / ' + Math.round(dims.h / 2.54) + ' inç</span></div>';
    }
  }
  var dwIn = document.getElementById('lm2-dw'); if (dwIn) dwIn.oninput = updateLmDoor;
  var hwIn = document.getElementById('lm2-hw'); if (hwIn) hwIn.oninput = updateLmDoor;

  document.getElementById('lm2-btn-summary').onclick = function () {
    meaSheet.classList.remove('open');
    renderSummarySheet();
    sumSheet.classList.toggle('open');
  };
  document.getElementById('lm2-sum-close').onclick = function () { sumSheet.classList.remove('open'); };
  document.getElementById('lm2-btn-measure').onclick = function () {
    sumSheet.classList.remove('open');
    updateLmDoor();
    meaSheet.classList.toggle('open');
  };
  document.getElementById('lm2-mea-close').onclick = function () { meaSheet.classList.remove('open'); };
  document.getElementById('lm2-btn-fs').onclick = function () { cardEl.classList.toggle('lm2-fs'); };
  document.getElementById('lm2-ar-back').onclick = function () {
    mvHost.style.display = 'none';
    threeHost.style.display = 'block';
  };

  renderDrawer();
  updateHeaderSummary();

  // --- INTERACTIVE THREE.JS WHITE GALLERY STUDIO ENGINE ---

  async function initThreeStudio() {
    if (threeInited) return;
    threeInited = true;
    hintEl.textContent = '3D Galeri yükleniyor...';
    try {
      var THREE = await import('https://esm.sh/three@0.169.0');
      var OrbitControlsMod = await import('https://esm.sh/three@0.169.0/examples/jsm/controls/OrbitControls.js');
      var GLTFLoaderMod = await import('https://esm.sh/three@0.169.0/examples/jsm/loaders/GLTFLoader.js');
      var GLTFExporterMod = await import('https://esm.sh/three@0.169.0/examples/jsm/exporters/GLTFExporter.js');
      var RoomEnvMod = await import('https://esm.sh/three@0.169.0/examples/jsm/environments/RoomEnvironment.js');

      var scene = new THREE.Scene();
      scene.background = new THREE.Color(0xf7f7f6);

      var w = threeHost.clientWidth || 640;
      var h = threeHost.clientHeight || 480;
      // Architectural 26° FOV (Viscore / studio photography lens — eliminates wide-angle distortion!)
      var camera = new THREE.PerspectiveCamera(26, w / h, 0.1, 60);
      camera.position.set(0, 3.6, 7.2);

      var renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h);
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.02;
      var pmrem = new THREE.PMREMGenerator(renderer);
      scene.environment = pmrem.fromScene(new RoomEnvMod.RoomEnvironment(), 0.04).texture;
      if ('environmentIntensity' in scene) scene.environmentIntensity = 0.78;
      threeHost.insertBefore(renderer.domElement, threeHost.firstChild);

      var controls = new OrbitControlsMod.OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.08;
      controls.maxPolarAngle = Math.PI / 2 - 0.04;
      controls.minDistance = 2.4;
      controls.maxDistance = 13.5;
      controls.target.set(0, 0.42, 0);
      controls.update();

      // 4-Point Architectural Studio Lighting (Key + Fill + Rim + Top Soft Spot)
      scene.add(new THREE.HemisphereLight(0xffffff, 0xe9e6e0, 1.15));
      var dir = new THREE.DirectionalLight(0xfffdf9, 1.05);
      dir.position.set(3.2, 6.2, 3.4);
      dir.castShadow = true;
      dir.shadow.mapSize.set(1024, 1024);
      dir.shadow.camera.near = 1;
      dir.shadow.camera.far = 22;
      dir.shadow.camera.left = -5.5;
      dir.shadow.camera.right = 5.5;
      dir.shadow.camera.top = 5.5;
      dir.shadow.camera.bottom = -5.5;
      dir.shadow.bias = -0.00025;
      dir.shadow.normalBias = 0.012;
      dir.shadow.radius = 6;
      scene.add(dir);

      var fill = new THREE.DirectionalLight(0xf6f7fa, 0.42);
      fill.position.set(-3.8, 2.6, 3.2);
      scene.add(fill);

      var rim = new THREE.DirectionalLight(0xffffff, 0.36);
      rim.position.set(1.8, 2.2, -4.4);
      scene.add(rim);

      // Seamless Pure White Gallery Floor with Soft ShadowMaterial
      var floor = new THREE.Mesh(
        new THREE.PlaneGeometry(28, 28),
        new THREE.ShadowMaterial({ opacity: 0.14 })
      );
      floor.rotation.x = -Math.PI / 2;
      floor.position.y = 0;
      floor.receiveShadow = true;
      scene.add(floor);

      // Subtle Clean Selection Ring (ONLY visible when Move Mode is ON)
      var ring = new THREE.Mesh(
        new THREE.RingGeometry(0.95, 1.01, 64),
        new THREE.MeshBasicMaterial({ color: 0x141414, transparent: true, opacity: 0.55, side: THREE.DoubleSide })
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.008;
      ring.visible = false;
      scene.add(ring);

      // Real Photographic PBR Texture Loader (Cached, MirroredRepeatWrapping = ZERO edge seams!)
      var texLoader = new THREE.TextureLoader();
      texLoader.setCrossOrigin('anonymous');
      var maxAniso = (renderer.capabilities && renderer.capabilities.getMaxAnisotropy) ? renderer.capabilities.getMaxAnisotropy() : 8;
      var _texCache = {};
      function getPhotoTexture(item) {
        if (!item || item.hex === 'ORIG' || !item.tex) return null;
        if (_texCache[item.tex]) return _texCache[item.tex];
        var t = texLoader.load(BASE + item.tex + '?v=20261216uhd');
        t.wrapS = t.wrapT = THREE.MirroredRepeatWrapping;
        t.anisotropy = maxAniso;
        if (THREE.SRGBColorSpace) t.colorSpace = THREE.SRGBColorSpace;
        _texCache[item.tex] = t;
        return t;
      }

      // Compute seamless Box-Projected UVs in PIECE-UPRIGHT SPACE (immune to Blender/Tripo local X-90° rotations!)
      // Guarantees vertical wood grain ALWAYS runs strictly top-to-bottom on legs & doors, and lengthwise on tabletops!
      function applyBoxProjectedUVs(mesh, uvScale, isWood) {
        var geo = mesh.geometry;
        if (!geo || !geo.attributes || !geo.attributes.position) return;
        if (geo.index) {
          var nonIdx = geo.toNonIndexed();
          mesh.geometry = nonIdx;
          geo = nonIdx;
        }
        if (!mesh.userData.origUv && geo.attributes.uv) {
          mesh.userData.origUv = geo.attributes.uv.clone();
        }
        mesh.updateWorldMatrix(true, false);
        // Compute transform relative to the piece root so rotating the piece in the room never shifts UVs
        var rootGrp = pieceMap[mesh.userData.pieceId];
        var relMat = new THREE.Matrix4().copy(mesh.matrixWorld);
        if (rootGrp) {
          rootGrp.updateWorldMatrix(true, false);
          var invRoot = new THREE.Matrix4().copy(rootGrp.matrixWorld).invert();
          relMat.premultiply(invRoot);
        }
        var pos = geo.attributes.position;
        var count = pos.count;
        var uvArr = new Float32Array(count * 2);
        var a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
        var ab = new THREE.Vector3(), ac = new THREE.Vector3(), n = new THREE.Vector3();
        var s = uvScale || 1.0;
        for (var i = 0; i < count; i += 3) {
          a.fromBufferAttribute(pos, i).applyMatrix4(relMat);
          b.fromBufferAttribute(pos, i + 1).applyMatrix4(relMat);
          c.fromBufferAttribute(pos, i + 2).applyMatrix4(relMat);
          ab.subVectors(b, a);
          ac.subVectors(c, a);
          n.crossVectors(ab, ac).normalize();
          var ax = Math.abs(n.x), ay = Math.abs(n.y), az = Math.abs(n.z);
          var pts = [a, b, c];
          for (var k = 0; k < 3; k++) {
            var p = pts[k];
            var u = 0, v = 0;
            if (ay >= ax && ay >= az) {
              // Horizontal face (tabletop): lengthwise horizontal wood grain along X; seamless marble slab on X/Z
              if (isWood) {
                u = (p.z * s) + 0.5;
                v = (p.x * s) + 0.5;
              } else {
                u = (p.x * s) + 0.5;
                v = (p.z * s) + 0.5;
              }
            } else if (ax >= ay && ax >= az) {
              // Left/right vertical face (legs, sides): V axis strictly along upright Y -> 100% VERTICAL wood grain!
              u = (p.z * s) + 0.5;
              v = (p.y * s) + 0.5;
            } else {
              // Front/back vertical face (legs, console fronts): V axis strictly along upright Y -> 100% VERTICAL wood grain!
              u = (p.x * s) + 0.5;
              v = (p.y * s) + 0.5;
            }
            uvArr[(i + k) * 2] = u;
            uvArr[(i + k) * 2 + 1] = v;
          }
        }
        geo.setAttribute('uv', new THREE.BufferAttribute(uvArr, 2));
        geo.attributes.uv.needsUpdate = true;
      }

      // Exact horizontal plane triangle clipper: slices triangles crossing y = splitWorldY into laser-straight seams (ZERO zigzag/sawtooth edges!)
      function clipTriByY(vA, vB, vC, nA, nB, nC, uA, uB, uC, yA, yB, yC, splitY, outAbove, outBelow) {
        var verts = [
          { p: vA, n: nA, u: uA, y: yA },
          { p: vB, n: nB, u: uB, y: yB },
          { p: vC, n: nC, u: uC, y: yC }
        ];
        function pushTri(a, b, c, dst) {
          var arr = [a, b, c];
          for (var k = 0; k < 3; k++) {
            dst.p.push(arr[k].p.x, arr[k].p.y, arr[k].p.z);
            if (arr[k].n) dst.n.push(arr[k].n.x, arr[k].n.y, arr[k].n.z);
            if (arr[k].u) dst.u.push(arr[k].u.x, arr[k].u.y);
          }
        }
        function lerpV(a, b, t) {
          return {
            p: new THREE.Vector3().lerpVectors(a.p, b.p, t),
            n: (a.n && b.n) ? new THREE.Vector3().lerpVectors(a.n, b.n, t).normalize() : null,
            u: (a.u && b.u) ? new THREE.Vector2().lerpVectors(a.u, b.u, t) : null,
            y: splitY
          };
        }
        var abv = [], blw = [];
        for (var i = 0; i < 3; i++) {
          if (verts[i].y >= splitY) abv.push(verts[i]); else blw.push(verts[i]);
        }
        if (abv.length === 3) { pushTri(verts[0], verts[1], verts[2], outAbove); return; }
        if (blw.length === 3) { pushTri(verts[0], verts[1], verts[2], outBelow); return; }
        // Sutherland-Hodgman clip preserving winding order
        function clipPoly(keepAbove) {
          var poly = [];
          for (var i = 0; i < 3; i++) {
            var cur = verts[i], nxt = verts[(i + 1) % 3];
            var curIn = keepAbove ? (cur.y >= splitY) : (cur.y < splitY);
            var nxtIn = keepAbove ? (nxt.y >= splitY) : (nxt.y < splitY);
            if (curIn) poly.push(cur);
            if (curIn !== nxtIn) {
              var denom = (nxt.y - cur.y);
              var t = Math.abs(denom) > 1e-6 ? (splitY - cur.y) / denom : 0.5;
              poly.push(lerpV(cur, nxt, Math.max(0, Math.min(1, t))));
            }
          }
          var dst = keepAbove ? outAbove : outBelow;
          for (var j = 1; j < poly.length - 1; j++) {
            pushTri(poly[0], poly[j], poly[j + 1], dst);
          }
        }
        clipPoly(true);
        clipPoly(false);
      }

      // Split any single merged mesh (table, chair, or sofa) by TRUE UPRIGHT Y-height with LASER-STRAIGHT plane clipping!
      // Optional verticalCutoffRatio: any vertical-normal face (|ny| < 0.45) below verticalCutoffRatio is also forced to lowerRole (removes stray leg-corner spots!)
      function splitMergedMeshByY(mesh, modelRoot, splitRatio, upperRole, lowerRole, verticalCutoffRatio) {
        try {
          var srcGeo = mesh.geometry;
          if (!srcGeo || !srcGeo.attributes || !srcGeo.attributes.position) return false;
          modelRoot.updateMatrixWorld(true);
          mesh.updateMatrixWorld(true);
          var invModel = new THREE.Matrix4().copy(modelRoot.matrixWorld).invert();
          var toUpright = new THREE.Matrix4().copy(mesh.matrixWorld).premultiply(invModel);
          var nonIdx = srcGeo.index ? srcGeo.toNonIndexed() : srcGeo;
          var pos = nonIdx.attributes.position;
          var norm = nonIdx.attributes.normal;
          var uv = nonIdx.attributes.uv;
          var v0 = new THREE.Vector3(), v1 = new THREE.Vector3(), v2 = new THREE.Vector3();
          var minY = Infinity, maxY = -Infinity;
          for (var j = 0; j < pos.count; j++) {
            v0.fromBufferAttribute(pos, j).applyMatrix4(toUpright);
            if (v0.y < minY) minY = v0.y;
            if (v0.y > maxY) maxY = v0.y;
          }
          if (!isFinite(minY) || (maxY - minY) < 0.05) return false;
          var splitWorldY = minY + (maxY - minY) * splitRatio;
          var vertCutY = verticalCutoffRatio ? (minY + (maxY - minY) * verticalCutoffRatio) : -Infinity;
          var topBk = { p: [], n: [], u: [] };
          var legBk = { p: [], n: [], u: [] };
          var w0 = new THREE.Vector3(), w1 = new THREE.Vector3(), w2 = new THREE.Vector3();
          var ab = new THREE.Vector3(), ac = new THREE.Vector3(), fn = new THREE.Vector3();
          for (var i = 0; i < pos.count; i += 3) {
            var p0 = new THREE.Vector3().fromBufferAttribute(pos, i);
            var p1 = new THREE.Vector3().fromBufferAttribute(pos, i + 1);
            var p2 = new THREE.Vector3().fromBufferAttribute(pos, i + 2);
            w0.copy(p0).applyMatrix4(toUpright);
            w1.copy(p1).applyMatrix4(toUpright);
            w2.copy(p2).applyMatrix4(toUpright);
            var n0 = norm ? new THREE.Vector3().fromBufferAttribute(norm, i) : null;
            var n1 = norm ? new THREE.Vector3().fromBufferAttribute(norm, i + 1) : null;
            var n2 = norm ? new THREE.Vector3().fromBufferAttribute(norm, i + 2) : null;
            var u0 = uv ? new THREE.Vector2().fromBufferAttribute(uv, i) : null;
            var u1 = uv ? new THREE.Vector2().fromBufferAttribute(uv, i + 1) : null;
            var u2 = uv ? new THREE.Vector2().fromBufferAttribute(uv, i + 2) : null;
            if (vertCutY > -Infinity) {
              var cy = (w0.y + w1.y + w2.y) / 3;
              ab.subVectors(w1, w0); ac.subVectors(w2, w0);
              fn.crossVectors(ab, ac).normalize();
              if (cy < vertCutY && Math.abs(fn.y) < 0.45) {
                var arr = [{ p: p0, n: n0, u: u0 }, { p: p1, n: n1, u: u1 }, { p: p2, n: n2, u: u2 }];
                for (var kk = 0; kk < 3; kk++) {
                  legBk.p.push(arr[kk].p.x, arr[kk].p.y, arr[kk].p.z);
                  if (arr[kk].n) legBk.n.push(arr[kk].n.x, arr[kk].n.y, arr[kk].n.z);
                  if (arr[kk].u) legBk.u.push(arr[kk].u.x, arr[kk].u.y);
                }
                continue;
              }
            }
            clipTriByY(p0, p1, p2, n0, n1, n2, u0, u1, u2, w0.y, w1.y, w2.y, splitWorldY, topBk, legBk);
          }
          if (topBk.p.length < 9 || legBk.p.length < 9) return false;
          function makeSub(bk, role) {
            var g = new THREE.BufferGeometry();
            g.setAttribute('position', new THREE.Float32BufferAttribute(bk.p, 3));
            if (bk.n.length) g.setAttribute('normal', new THREE.Float32BufferAttribute(bk.n, 3));
            else g.computeVertexNormals();
            if (bk.u.length) g.setAttribute('uv', new THREE.Float32BufferAttribute(bk.u, 2));
            var m = new THREE.Mesh(g, mesh.material.clone());
            m.position.copy(mesh.position);
            m.rotation.copy(mesh.rotation);
            m.scale.copy(mesh.scale);
            m.castShadow = true;
            m.receiveShadow = true;
            m.userData.pieceId = mesh.userData.pieceId;
            m.userData.partRole = role;
            m.userData.origColor = mesh.userData.origColor;
            m.userData.origMap = m.material.map || null;
            m.userData.origNormalMap = m.material.normalMap || null;
            m.userData.origAoMap = m.material.aoMap || null;
            m.userData.origRoughness = m.material.roughness;
            m.userData.origMetalness = m.material.metalness;
            if (role === 'fabric' || role === 'chair_fabric') {
              m.material.roughness = 0.95; m.material.metalness = 0.0;
              m.userData.origRoughness = 0.95; m.userData.origMetalness = 0.0;
            }
            return m;
          }
          var parent = mesh.parent;
          if (!parent) return false;
          parent.add(makeSub(topBk, upperRole));
          parent.add(makeSub(legBk, lowerRole));
          parent.remove(mesh);
          return true;
        } catch (e) { return false; }
      }

      // Split Console (+ optional Mirror) cleanly into 4 independent upright zones:
      // 1. set_legs (bottom legs), 2. console_body (doors/drawers/sides), 3. table_top (console top slab ONLY!), 4. mirror (above cabinet)
      function splitConsoleZones(mesh, modelRoot, totalH) {
        try {
          var srcGeo = mesh.geometry;
          if (!srcGeo || !srcGeo.attributes || !srcGeo.attributes.position) return false;
          modelRoot.updateMatrixWorld(true);
          mesh.updateMatrixWorld(true);
          var invModel = new THREE.Matrix4().copy(modelRoot.matrixWorld).invert();
          var toUpright = new THREE.Matrix4().copy(mesh.matrixWorld).premultiply(invModel);
          var nonIdx = srcGeo.index ? srcGeo.toNonIndexed() : srcGeo;
          var pos = nonIdx.attributes.position;
          var norm = nonIdx.attributes.normal;
          var uv = nonIdx.attributes.uv;
          var v0 = new THREE.Vector3(), v1 = new THREE.Vector3(), v2 = new THREE.Vector3();
          var ab = new THREE.Vector3(), ac = new THREE.Vector3(), fn = new THREE.Vector3();
          var hasMirror = totalH > 1.15;
          // Real-world meter heights with LASER-STRAIGHT clipTriByY plane slicing:
          // console legs + base frame ~0-0.208m, cabinet doors/drawers ~0.208-0.782m, top slab ~0.782-0.845m, mirror >0.845m
          var legMaxY = hasMirror ? 0.208 : (totalH * 0.24);
          var bodyMaxY = hasMirror ? 0.782 : (totalH * 0.94);
          var topMaxY = hasMirror ? 0.855 : (totalH + 0.05);
          var buckets = {
            set_legs: { p: [], n: [], u: [] },
            console_body: { p: [], n: [], u: [] },
            table_top: { p: [], n: [], u: [] },
            mirror: { p: [], n: [], u: [] }
          };
          function clipBucket(srcBk, cutY, aboveBk, belowBk) {
            var cnt = srcBk.p.length / 3;
            var hasN = srcBk.n.length === srcBk.p.length;
            var hasU = srcBk.u.length === (cnt * 2);
            var w0 = new THREE.Vector3(), w1 = new THREE.Vector3(), w2 = new THREE.Vector3();
            for (var i = 0; i < cnt; i += 3) {
              var i3 = i * 3, i2 = i * 2;
              var p0 = new THREE.Vector3(srcBk.p[i3], srcBk.p[i3 + 1], srcBk.p[i3 + 2]);
              var p1 = new THREE.Vector3(srcBk.p[i3 + 3], srcBk.p[i3 + 4], srcBk.p[i3 + 5]);
              var p2 = new THREE.Vector3(srcBk.p[i3 + 6], srcBk.p[i3 + 7], srcBk.p[i3 + 8]);
              w0.copy(p0).applyMatrix4(toUpright);
              w1.copy(p1).applyMatrix4(toUpright);
              w2.copy(p2).applyMatrix4(toUpright);
              var n0 = hasN ? new THREE.Vector3(srcBk.n[i3], srcBk.n[i3 + 1], srcBk.n[i3 + 2]) : null;
              var n1 = hasN ? new THREE.Vector3(srcBk.n[i3 + 3], srcBk.n[i3 + 4], srcBk.n[i3 + 5]) : null;
              var n2 = hasN ? new THREE.Vector3(srcBk.n[i3 + 6], srcBk.n[i3 + 7], srcBk.n[i3 + 8]) : null;
              var u0 = hasU ? new THREE.Vector2(srcBk.u[i2], srcBk.u[i2 + 1]) : null;
              var u1 = hasU ? new THREE.Vector2(srcBk.u[i2 + 2], srcBk.u[i2 + 3]) : null;
              var u2 = hasU ? new THREE.Vector2(srcBk.u[i2 + 4], srcBk.u[i2 + 5]) : null;
              clipTriByY(p0, p1, p2, n0, n1, n2, u0, u1, u2, w0.y, w1.y, w2.y, cutY, aboveBk, belowBk);
            }
          }
          // Step 1: Load all triangles into initial bucket, then cascade laser-straight horizontal plane cuts!
          var allBk = { p: [], n: [], u: [] };
          for (var i = 0; i < pos.count; i++) {
            allBk.p.push(pos.getX(i), pos.getY(i), pos.getZ(i));
            if (norm) allBk.n.push(norm.getX(i), norm.getY(i), norm.getZ(i));
            if (uv) allBk.u.push(uv.getX(i), uv.getY(i));
          }
          var belowMirror = { p: [], n: [], u: [] };
          var belowTop = { p: [], n: [], u: [] };
          if (hasMirror) clipBucket(allBk, topMaxY, buckets.mirror, belowMirror);
          else belowMirror = allBk;
          clipBucket(belowMirror, bodyMaxY, buckets.table_top, belowTop);
          clipBucket(belowTop, legMaxY, buckets.console_body, buckets.set_legs);
          var parent = mesh.parent;
          if (!parent) return false;
          var added = 0;
          Object.keys(buckets).forEach(function (role) {
            var bk = buckets[role];
            if (bk.p.length < 9) return;
            var g = new THREE.BufferGeometry();
            g.setAttribute('position', new THREE.Float32BufferAttribute(bk.p, 3));
            if (bk.n.length) g.setAttribute('normal', new THREE.Float32BufferAttribute(bk.n, 3));
            else g.computeVertexNormals();
            if (bk.u.length) g.setAttribute('uv', new THREE.Float32BufferAttribute(bk.u, 2));
            var m = new THREE.Mesh(g, mesh.material.clone());
            m.position.copy(mesh.position);
            m.rotation.copy(mesh.rotation);
            m.scale.copy(mesh.scale);
            m.castShadow = true;
            m.receiveShadow = true;
            m.userData.pieceId = mesh.userData.pieceId;
            m.userData.partRole = role;
            m.userData.origColor = mesh.userData.origColor;
            m.userData.origMap = m.material.map || null;
            m.userData.origNormalMap = m.material.normalMap || null;
            m.userData.origAoMap = m.material.aoMap || null;
            m.userData.origRoughness = m.material.roughness;
            m.userData.origMetalness = m.material.metalness;
            parent.add(m);
            added++;
          });
          if (added > 0) { parent.remove(mesh); return true; }
          return false;
        } catch (e) { return false; }
      }

      var loader = new GLTFLoaderMod.GLTFLoader();
      var pieceMap = {};
      var pieceMeshes = [];
      var moveMode = false;
      var moveToggleBtn = document.getElementById('lm2-move-toggle');

      function updateRing() {
        var grp = pieceMap[selectedPieceId];
        if (!grp || !moveMode) { ring.visible = false; return; }
        ring.visible = true;
        ring.position.x = grp.position.x;
        ring.position.z = grp.position.z;
        var rad = grp.userData.radius || 0.9;
        ring.scale.set(rad, rad, 1);
      }

      if (moveToggleBtn) {
        moveToggleBtn.addEventListener('click', function () {
          moveMode = !moveMode;
          moveToggleBtn.textContent = moveMode ? '✋ Taşıma: Açık' : '🔒 Taşıma';
          moveToggleBtn.classList.toggle('on', moveMode);
          if (!moveMode) {
            draggingGrp = null;
            controls.enabled = true;
            hintEl.textContent = '1 parmak: 360° döndür · 2 parmak: yakınlaştır';
          } else {
            hintEl.textContent = 'Parçaya dokunup sürükle · 2 parmakla yakınlaştır';
          }
          updateRing();
        });
      }

      function prepareAndAddPiece(spec, gltf, onDone) {
        var model = gltf.scene;
        model.updateMatrixWorld(true);
        var box = new THREE.Box3().setFromObject(model);
        var center = box.getCenter(new THREE.Vector3());
        var size = box.getSize(new THREE.Vector3());
        model.position.x -= center.x;
        model.position.z -= center.z;
        model.position.y -= box.min.y;
        model.updateMatrixWorld(true);

        var pBox = new THREE.Box3().setFromObject(model);
        var pH = Math.max(0.1, pBox.max.y - pBox.min.y);
        var isTable = (spec.id === 'dmasa');
        var isConsole = (spec.id === 'dkonsol');
        var isChair = (spec.id.indexOf('ds') === 0);

        var RE_WOOD_LEG = /ahsap|ceviz|mese|ayak|metal|cerceve|plinth|koni|silindir|oluklu|wood|leg|foot|base|tepsi|siyah_ahsap/;
        var RE_TOP = /tabla|mermer|marble|traverten|lake_tabla|top|surface/;
        var RE_MIRROR_ACC = /ayna|cam|halo|led|slot|kulp|oyuk|flute|mirror|glass|lamp|cita|bronz|sampanya|gold|amber/;
        var RE_FABRIC = /kumas|bukle|boucle|tweed|deri|kirlent|yastik|velvet|fabric/;

        var tableTopCount = 0, tableLegCount = 0, tableMeshes = [];
        var fabCount = 0, legCount = 0, uphMeshes = [];
        var conBodyMeshes = [], conTopExplicit = 0, conCabinetMeshes = [];

        model.traverse(function (ch) {
          if (!ch.isMesh) return;
          ch.castShadow = true;
          ch.receiveShadow = true;
          ch.userData.pieceId = spec.id;
          if (ch.material) {
            ch.material = ch.material.clone();
            if (ch.material.color) ch.userData.origColor = ch.material.color.getHex();
            ch.userData.origMap = ch.material.map || null;
            ch.userData.origBumpMap = ch.material.bumpMap || null;
            ch.userData.origNormalMap = ch.material.normalMap || null;
            ch.userData.origAoMap = ch.material.aoMap || null;

            var mBox = new THREE.Box3().setFromObject(ch);
            var matName = ((ch.material && ch.material.name) || '').toLowerCase();
            var hsl = {};
            new THREE.Color(ch.userData.origColor || 0xffffff).getHSL(hsl);

            if (isTable) {
              tableMeshes.push(ch);
              if (RE_MIRROR_ACC.test(matName) && !RE_TOP.test(matName) && mBox.min.y > pBox.min.y + 0.12) {
                ch.userData.partRole = 'mirror';
              } else if (mBox.max.y <= pBox.min.y + pH * 0.55) {
                // Any lower plinth/base/leg mesh (e.g. Diva_Krem_Lake bottom plinth at 0..0.04m) is ALWAYS set_legs!
                ch.userData.partRole = 'set_legs';
                tableLegCount++;
              } else {
                var isNamedTop = RE_TOP.test(matName) || (matName.indexOf('lake') !== -1 && !RE_WOOD_LEG.test(matName));
                var isNamedLeg = (RE_WOOD_LEG.test(matName) || /gold|sampanya/.test(matName)) && !RE_TOP.test(matName);
                if (isNamedTop) {
                  ch.userData.partRole = 'table_top';
                  tableTopCount++;
                } else if (isNamedLeg) {
                  ch.userData.partRole = 'set_legs';
                  tableLegCount++;
                } else if (mBox.min.y >= pBox.min.y + pH * 0.60) {
                  ch.userData.partRole = 'table_top';
                  tableTopCount++;
                } else {
                  ch.userData.partRole = 'set_legs';
                  tableLegCount++;
                }
              }
              ch.material.roughness = Math.max(typeof ch.material.roughness === 'number' ? ch.material.roughness : 0.65, 0.55);
              ch.material.metalness = Math.min(typeof ch.material.metalness === 'number' ? ch.material.metalness : 0.08, 0.14);
              if ('envMapIntensity' in ch.material) ch.material.envMapIntensity = 0.42;
            } else if (isConsole) {
              var meshName = (ch.name || '').toLowerCase();
              var isMirrorMesh = /ayna|wedgeback|halo|cam|vitrin_ic_flute|led|kulpoyuk|oyuk|vf_|gold|bronz|sampanya/.test(meshName)
                || (RE_MIRROR_ACC.test(matName) && !/oluk/.test(meshName))
                || mBox.min.y > pBox.min.y + 0.85
                || (hsl.l > 0.72 && (ch.material.metalness || 0) > 0.4);
              var isExplicitTopMesh = /usttabla|vitrin_tabla|ustceviz|vitrin_ust/.test(meshName);
              var isExplicitLegMesh = (/ayak|altcerceve|altkiris|baza|merkez_ceviz/.test(meshName) || (/kulp/.test(meshName) && !/kulpoyuk|gold|inci_kulp|diva_/.test(meshName)));
              if (isMirrorMesh) {
                ch.userData.partRole = 'mirror';
              } else if (isExplicitTopMesh) {
                ch.userData.partRole = 'table_top';
                conTopExplicit++;
              } else if (isExplicitLegMesh) {
                ch.userData.partRole = 'set_legs';
                conCabinetMeshes.push(ch);
              } else if (matName.indexOf('traverten') !== -1 || matName.indexOf('mermer') !== -1 || matName.indexOf('marble') !== -1) {
                if (mBox.min.y < pBox.min.y + 0.15 && mBox.max.y > pBox.min.y + 0.65) {
                  ch.userData.partRole = 'console_stone';
                  conCabinetMeshes.push(ch);
                } else if (mBox.max.y <= pBox.min.y + 0.30) {
                  ch.userData.partRole = 'set_legs';
                  conCabinetMeshes.push(ch);
                } else {
                  ch.userData.partRole = 'table_top';
                  conTopExplicit++;
                }
              } else if (RE_WOOD_LEG.test(matName) && matName.indexOf('lake') === -1 && mBox.min.y <= pBox.min.y + 0.14) {
                ch.userData.partRole = 'set_legs';
                conCabinetMeshes.push(ch);
              } else {
                ch.userData.partRole = 'console_body';
                conBodyMeshes.push(ch);
                conCabinetMeshes.push(ch);
              }
              ch.material.roughness = Math.max(typeof ch.material.roughness === 'number' ? ch.material.roughness : 0.68, 0.62);
              if ('envMapIntensity' in ch.material) ch.material.envMapIntensity = 0.42;
            } else {
              uphMeshes.push(ch);
              // Sofa / Berjer / Dining Chair: respect exact Blender material slots FIRST!
              var isExplicitLeg = (RE_WOOD_LEG.test(matName) || /gold|sampanya/.test(matName)) && !RE_FABRIC.test(matName);
              var isExplicitFab = RE_FABRIC.test(matName) && !RE_WOOD_LEG.test(matName);
              var isLegMesh = isExplicitLeg || (!isExplicitFab && ((mBox.max.y <= pBox.min.y + pH * 0.28) || (hsl.l <= 0.26)));
              ch.userData.partRole = isLegMesh ? (isChair ? 'set_legs' : 'leg') : (isChair ? 'chair_fabric' : 'fabric');
              if (isLegMesh) legCount++; else fabCount++;
              if (!isLegMesh) {
                ch.material.roughness = 1.0;
                ch.material.metalness = 0.0;
                ch.material.roughnessMap = null;
                ch.material.metalnessMap = null;
                if ('clearcoat' in ch.material) ch.material.clearcoat = 0;
                if ('specularIntensity' in ch.material) ch.material.specularIntensity = 0.06;
                if ('sheen' in ch.material) { ch.material.sheen = 0.04; ch.material.sheenRoughness = 0.92; }
                if ('envMapIntensity' in ch.material) ch.material.envMapIntensity = 0.05;
              } else {
                ch.material.roughness = 0.68;
                ch.material.metalness = 0.0;
                ch.material.roughnessMap = null;
                ch.material.metalnessMap = null;
                if ('specularIntensity' in ch.material) ch.material.specularIntensity = 0.25;
                if ('envMapIntensity' in ch.material) ch.material.envMapIntensity = 0.18;
              }
            }
            ch.userData.origRoughness = ch.material.roughness;
            ch.userData.origMetalness = ch.material.metalness;
            ch.material.needsUpdate = true;
          }
        });

        // All dining/sofa GLBs are now cleanly separated in Blender 5.3; ONLY run plane-cut fallback if a future GLB has a single merged material!
        if (isTable && (tableTopCount === 0 || tableLegCount === 0)) {
          tableMeshes.forEach(function (tm) {
            if (tm.userData.partRole === 'mirror') return;
            var mb = new THREE.Box3().setFromObject(tm);
            if (mb.min.y < pBox.min.y + pH * 0.45 && mb.max.y > pBox.min.y + pH * 0.90) {
              splitMergedMeshByY(tm, model, 0.94, 'table_top', 'set_legs');
            }
          });
        } else if (isConsole && conCabinetMeshes.length > 0) {
          var stoneMeshes = conCabinetMeshes.filter(function (cm) { return cm.userData.partRole === 'console_stone'; });
          if (stoneMeshes.length > 0) {
            stoneMeshes.forEach(function (sm) {
              splitConsoleZones(sm, model, pH);
            });
          } else if (conTopExplicit === 0 || (DINING_SET && DINING_SET.key === 'inci')) {
            // Slice top 3cm of main cabinet body meshes (Prada, Diva, and Inci left/right cabinets) so console top ALWAYS matches table top!
            var cabTops = conCabinetMeshes.filter(function (cm) {
              var mb = new THREE.Box3().setFromObject(cm);
              var cn = (cm.name || '').toLowerCase();
              return mb.max.y <= pBox.min.y + 0.88 && mb.max.y >= pBox.min.y + 0.76 && (/govde|kabin/.test(cn) || conTopExplicit === 0);
            });
            if (cabTops.length === 0 && conTopExplicit === 0) {
              var highestCabY = -Infinity, topOwner = null;
              conCabinetMeshes.forEach(function (cm) {
                var mb = new THREE.Box3().setFromObject(cm);
                if (mb.max.y <= pBox.min.y + 0.88 && mb.max.y > highestCabY) { highestCabY = mb.max.y; topOwner = cm; }
              });
              if (topOwner) cabTops.push(topOwner);
            }
            cabTops.forEach(function (cm) {
              var lowerRole = cm.userData.partRole || 'console_body';
              splitMergedMeshByY(cm, model, 0.955, 'table_top', lowerRole);
            });
          }
        } else if (!isTable && !isConsole && (fabCount === 0 || legCount === 0)) {
          uphMeshes.forEach(function (um) {
            var mb = new THREE.Box3().setFromObject(um);
            if (isChair) {
              if (mb.min.y < pBox.min.y + pH * 0.49 && mb.max.y > pBox.min.y + pH * 0.45) {
                splitMergedMeshByY(um, model, 0.470, 'chair_fabric', 'set_legs');
              }
            } else if (mb.min.y < pBox.min.y + pH * 0.10 && mb.max.y > pBox.min.y + pH * 0.50) {
              splitMergedMeshByY(um, model, 0.15, 'fabric', 'leg');
            }
          });
        }

        var root = new THREE.Group();
        root.add(model);
        root.position.set(spec.x, 0, spec.z);
        root.rotation.y = THREE.MathUtils.degToRad(spec.rot);
        root.userData.pieceId = spec.id;
        root.userData.spec = spec;
        root.userData.size = size;
        root.userData.radius = Math.max(size.x, size.z) * 0.56;

        scene.add(root);
        pieceMap[spec.id] = root;
        pieceMeshes.push(root);
        if (onDone) onDone(root);
      }

      var loadedCount = 0;
      activePieces.forEach(function (spec) {
        loader.load(spec.url, function (gltf) {
          prepareAndAddPiece(spec, gltf, function () {
            loadedCount++;
            if (loadedCount === activePieces.length) {
              // On wood-base dining sets, give untextured console legs clean walnut; on marble/travertine-base sets (Inci/Istanbul), give clean natural travertine!
              if (IS_DINING_SET_PAGE && pieceMap['dkonsol']) {
                var isStoneBase = (DINING_SET && (DINING_SET.key === 'inci' || DINING_SET.key === 'istanbul'));
                var cleanBaseTex = getPhotoTexture(isStoneBase ? { id: 'traverten-ayak', kind: 'travertine', tex: '/textures/travertine.jpg' } : LEG_COLORS[1]);
                pieceMap['dkonsol'].traverse(function (ch) {
                  if (ch.isMesh && ch.userData.partRole === 'set_legs' && ch.material && !ch.material.map && cleanBaseTex) {
                    applyBoxProjectedUVs(ch, isStoneBase ? 0.68 : 1.25, !isStoneBase);
                    ch.material.map = cleanBaseTex;
                    ch.userData.origMap = cleanBaseTex;
                    ch.material.color.setHex(0xffffff);
                    ch.userData.origColor = 0xffffff;
                    ch.material.roughness = isStoneBase ? 0.58 : 0.68;
                    ch.userData.origRoughness = ch.material.roughness;
                    ch.material.needsUpdate = true;
                  }
                });
              }
              hintEl.textContent = '1 parmak: 360° döndür · 2 parmak: yakınlaştır';
              updateRing();
              updateHeaderSummary();
            }
          });
        });
      });

      // Drag individual piece on floor plane (ONLY when Move Mode is ON and 1 finger is active!)
      var raycaster = new THREE.Raycaster();
      var pointer = new THREE.Vector2();
      var floorPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
      var hitPt = new THREE.Vector3();
      var dragOffset = new THREE.Vector3();
      var draggingGrp = null;
      var activePointers = new Set();

      function setPointer(ev) {
        var rect = renderer.domElement.getBoundingClientRect();
        pointer.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
      }

      renderer.domElement.addEventListener('pointerdown', function (ev) {
        if (ev.button && ev.button !== 0) return;
        activePointers.add(ev.pointerId);
        if (activePointers.size >= 2) {
          draggingGrp = null;
          controls.enabled = true;
          return;
        }
        setPointer(ev);
        raycaster.setFromCamera(pointer, camera);
        var hits = raycaster.intersectObjects(pieceMeshes, true);
        if (hits.length > 0) {
          var hitObj = hits[0].object;
          var pid = hitObj.userData.pieceId;
          var hitRole = hitObj.userData.partRole;
          if (pid && pieceMap[pid]) {
            selectedPieceId = pid;
            // Smart Tap-to-Select Channel: clicking console -> Konsol Gövde, chair -> Sandalye Kumaşı, table -> Üst Tablalar!
            if (activeChannel !== 'pieces') {
              var nextCh = null;
              if (IS_DINING_SET_PAGE) {
                if (pid === 'dkonsol') nextCh = (hitRole === 'table_top') ? 'table_top' : (hitRole === 'set_legs' ? 'set_legs' : 'console_body');
                else if (pid.indexOf('ds') === 0) nextCh = (hitRole === 'set_legs') ? 'set_legs' : 'chair_fabric';
                else if (pid === 'dmasa') nextCh = (hitRole === 'set_legs') ? 'set_legs' : 'table_top';
              } else {
                nextCh = (hitRole === 'leg') ? 'leg' : 'fabric';
              }
              if (nextCh && CHANNELS.some(function (c) { return c.key === nextCh; })) {
                activeChannel = nextCh;
                if (drawerEl.classList.contains('collapsed')) {
                  drawerEl.classList.remove('collapsed');
                  expandBtn.textContent = '^ Genişlet';
                }
                renderDrawer();
              }
            } else {
              renderDrawer();
            }
            updateHeaderSummary();
            updateRing();
            if (moveMode) {
              draggingGrp = pieceMap[pid];
              controls.enabled = false;
              if (raycaster.ray.intersectPlane(floorPlane, hitPt)) {
                dragOffset.copy(draggingGrp.position).sub(hitPt);
              }
            }
          }
        }
      });

      renderer.domElement.addEventListener('pointermove', function (ev) {
        if (!moveMode || activePointers.size >= 2 || !draggingGrp) return;
        ev.preventDefault();
        setPointer(ev);
        raycaster.setFromCamera(pointer, camera);
        if (raycaster.ray.intersectPlane(floorPlane, hitPt)) {
          draggingGrp.position.x = Math.max(-3.0, Math.min(3.0, hitPt.x + dragOffset.x));
          draggingGrp.position.z = Math.max(-2.6, Math.min(2.6, hitPt.z + dragOffset.z));
          updateRing();
        }
      });

      function endDrag(ev) {
        if (ev && typeof ev.pointerId !== 'undefined') activePointers.delete(ev.pointerId);
        if (draggingGrp) {
          draggingGrp = null;
          controls.enabled = true;
          updateHeaderSummary();
        }
      }
      window.addEventListener('pointerup', endDrag);
      window.addEventListener('pointercancel', endDrag);

      function onResize() {
        var nw = threeHost.clientWidth;
        var nh = threeHost.clientHeight;
        if (nw > 20 && nh > 20) {
          camera.aspect = nw / nh;
          camera.updateProjectionMatrix();
          renderer.setSize(nw, nh);
        }
      }
      window.addEventListener('resize', onResize);
      if (window.ResizeObserver) new ResizeObserver(onResize).observe(threeHost);

      (function animate() {
        requestAnimationFrame(animate);
        if (modal.classList.contains('open') && mvHost.style.display !== 'block') {
          controls.update();
          renderer.render(scene, camera);
        }
      })();

      threeAPI.getBounds = function () {
        var total = new THREE.Box3();
        var any = false;
        Object.keys(pieceMap).forEach(function (id) {
          if (pieceMap[id]) { total.expandByObject(pieceMap[id]); any = true; }
        });
        if (!any) return { w: 0, d: 0, h: 0 };
        var sz = total.getSize(new THREE.Vector3());
        return { w: Math.round(sz.x * 100), d: Math.round(sz.z * 100), h: Math.round(sz.y * 100) };
      };

      threeAPI.select = function (id) {
        selectedPieceId = id;
        updateRing();
        updateHeaderSummary();
      };

      threeAPI.rotate = function (deg) {
        var grp = pieceMap[selectedPieceId];
        if (grp) {
          grp.rotation.y += THREE.MathUtils.degToRad(deg);
          updateHeaderSummary();
        }
      };

      threeAPI.reset = function () {
        activePieces.forEach(function (spec) {
          var grp = pieceMap[spec.id];
          if (grp) {
            grp.position.set(spec.x, 0, spec.z);
            grp.rotation.y = THREE.MathUtils.degToRad(spec.rot);
          }
        });
        controls.target.set(0, 0.42, 0);
        camera.position.set(0, 3.6, 7.2);
        controls.update();
        updateRing();
        updateHeaderSummary();
      };

      threeAPI.applyMaterial = function (channel, item) {
        var isOrig = (!item || item.hex === 'ORIG');
        var photoTex = isOrig ? null : getPhotoTexture(item);
        var isFabricKind = (item && (item.kind === 'boucle' || item.kind === 'linen' || item.kind === 'chenille' || item.kind === 'tweed'));
        Object.keys(pieceMap).forEach(function (id) {
          if (applyToSelectedOnly && id !== selectedPieceId) return;
          pieceMap[id].traverse(function (ch) {
            if (!ch.isMesh || !ch.material) return;
            if (ch.userData.partRole !== channel) return;
            if (isOrig) {
              if (ch.userData.origUv && ch.geometry) {
                ch.geometry.setAttribute('uv', ch.userData.origUv.clone());
                ch.geometry.attributes.uv.needsUpdate = true;
              }
              if (ch.material.color && typeof ch.userData.origColor === 'number') {
                ch.material.color.setHex(ch.userData.origColor);
              }
              ch.material.map = ch.userData.origMap || null;
              ch.material.bumpMap = ch.userData.origBumpMap || null;
              ch.material.normalMap = ch.userData.origNormalMap || null;
              ch.material.aoMap = ch.userData.origAoMap || null;
              ch.material.bumpScale = 0;
              ch.material.roughness = typeof ch.userData.origRoughness === 'number' ? ch.userData.origRoughness : 0.85;
              ch.material.metalness = typeof ch.userData.origMetalness === 'number' ? ch.userData.origMetalness : 0.0;
              ch.material.needsUpdate = true;
              return;
            }
            // Apply real photographic PBR texture with clean Box-Projected World UVs (clear old Tripo normal/ao maps so zero speckles appear!)
            ch.material.normalMap = null;
            ch.material.aoMap = null;
            if (photoTex) {
              var uvScale = (item.kind === 'marble' || item.kind === 'travertine') ? 0.68
                : (item.kind === 'wood') ? 1.25
                : (item.kind === 'linen' || item.kind === 'chenille') ? 8.0
                : 6.5;
              applyBoxProjectedUVs(ch, uvScale, item.kind === 'wood');
              ch.material.map = photoTex;
              ch.material.bumpMap = isFabricKind ? photoTex : null;
              ch.material.bumpScale = isFabricKind ? (item.kind === 'boucle' ? 0.012 : 0.006) : 0;
              if (ch.material.color) {
                // Photographic marble/wood keeps pure white tint; white macro fabric photo tints cleanly to chosen swatch color!
                if (isFabricKind) ch.material.color.set(item.hex);
                else ch.material.color.setHex(0xffffff);
              }
            } else if (ch.material.color) {
              ch.material.map = null;
              ch.material.bumpMap = null;
              ch.material.bumpScale = 0;
              ch.material.color.set(item.hex);
            }
            if (item.kind === 'marble') {
              ch.material.roughness = 0.22; ch.material.metalness = 0.04;
              if ('envMapIntensity' in ch.material) ch.material.envMapIntensity = 0.55;
            } else if (item.kind === 'travertine') {
              ch.material.roughness = 0.58; ch.material.metalness = 0.02;
              if ('envMapIntensity' in ch.material) ch.material.envMapIntensity = 0.32;
            } else if (item.kind === 'wood') {
              ch.material.roughness = 0.68; ch.material.metalness = 0.0;
              ch.material.roughnessMap = null; ch.material.metalnessMap = null;
              if ('specularIntensity' in ch.material) ch.material.specularIntensity = 0.25;
              if ('envMapIntensity' in ch.material) ch.material.envMapIntensity = 0.18;
            } else if (item.kind === 'lacquer') {
              ch.material.roughness = 0.34; ch.material.metalness = 0.02;
              if ('envMapIntensity' in ch.material) ch.material.envMapIntensity = 0.32;
            } else if (item.kind === 'metal') {
              ch.material.roughness = 0.35; ch.material.metalness = 0.58;
              if ('envMapIntensity' in ch.material) ch.material.envMapIntensity = 0.7;
            } else {
              // Pera Exclusive Bouclé / Tweed / Linen / Chenille: 100% natural matte upholstery (zero plastic glare!)
              ch.material.roughness = (item.kind === 'chenille') ? 0.94 : 1.0;
              ch.material.metalness = 0.0;
              ch.material.roughnessMap = null;
              ch.material.metalnessMap = null;
              if ('clearcoat' in ch.material) ch.material.clearcoat = 0;
              if ('specularIntensity' in ch.material) ch.material.specularIntensity = 0.06;
              if ('sheen' in ch.material) {
                ch.material.sheen = (item.kind === 'chenille') ? 0.16 : 0.04;
                ch.material.sheenRoughness = 0.92;
                if (ch.material.sheenColor) ch.material.sheenColor.set(item.hex);
              }
              if ('envMapIntensity' in ch.material) ch.material.envMapIntensity = 0.05;
            }
            ch.material.needsUpdate = true;
          });
        });
      };

      // Magnetic Edge-Snap Module Adder (+ Modül)
      var extraCounter = 1;
      threeAPI.addModule = function (kind) {
        if (activePieces.length >= 9) {
          hintEl.textContent = 'Maksimum parça sayısına ulaşıldı.';
          return;
        }
        var url, label, nx = 0, nz = 0, nrot = 0;
        var baseGrp = pieceMap[selectedPieceId] || pieceMap[activePieces[0].id];
        if (IS_DINING_SET_PAGE) {
          url = BASE + DINING_SET.sandalye;
          var chNum = activePieces.filter(function (p) { return p.id.indexOf('ds') === 0; }).length + 1;
          label = DINING_SET.label + ' Sandalye ' + chNum;
          var ang = (chNum % 2 === 1) ? -90 : 90;
          nx = (chNum % 2 === 1) ? -1.15 : 1.15;
          nz = 0.25 + ((chNum > 6 ? 0.55 : 0));
          nrot = ang;
        } else if (kind === 'berjer') {
          url = IS_SOFA_SET_PAGE ? (BASE + SOFA_SET.berjer) : (BASE + '/models/limoon-berjer.glb');
          label = (IS_SOFA_SET_PAGE ? SOFA_SET.label + ' ' : '') + 'Ek Berjer ' + extraCounter;
          nx = (baseGrp ? baseGrp.position.x : 0) + 1.35;
          nz = (baseGrp ? baseGrp.position.z : 0) + 0.75;
          nrot = -120;
        } else {
          // Snap flush beside the currently selected sofa edge!
          url = IS_SOFA_SET_PAGE ? (BASE + SOFA_SET.sofa) : (BASE + '/models/limoon-2li-koltuk.glb');
          label = (IS_SOFA_SET_PAGE ? SOFA_SET.label + ' ' : '') + 'Ek Modül ' + extraCounter;
          var bw = (baseGrp && baseGrp.userData.size) ? baseGrp.userData.size.x : 1.8;
          var rotY = baseGrp ? baseGrp.rotation.y : 0;
          nx = (baseGrp ? baseGrp.position.x : 0) + Math.cos(rotY) * (bw * 0.96);
          nz = (baseGrp ? baseGrp.position.z : 0) - Math.sin(rotY) * (bw * 0.96);
          nrot = THREE.MathUtils.radToDeg(rotY);
        }
        var newId = (IS_DINING_SET_PAGE ? 'ds_ex_' : 'mod_ex_') + (extraCounter++);
        var spec = { id: newId, label: label, url: url, x: nx, z: nz, rot: nrot, extra: true };
        activePieces.push(spec);
        hintEl.textContent = label + ' ekleniyor...';
        loader.load(url, function (gltf) {
          prepareAndAddPiece(spec, gltf, function () {
            selectedPieceId = newId;
            // Sync active colors onto the newly snapped piece
            Object.keys(chosenState).forEach(function (chKey) {
              if (chosenState[chKey] && chosenState[chKey].hex !== 'ORIG') {
                threeAPI.applyMaterial(chKey, chosenState[chKey]);
              }
            });
            renderDrawer();
            updateRing();
            updateHeaderSummary();
            hintEl.textContent = label + ' yanına yerleştirildi';
          });
        });
      };

      threeAPI.removeSelected = function () {
        var idx = activePieces.findIndex(function (p) { return p.id === selectedPieceId && p.extra; });
        if (idx === -1) return;
        var grp = pieceMap[selectedPieceId];
        if (grp) {
          scene.remove(grp);
          delete pieceMap[selectedPieceId];
          var mi = pieceMeshes.indexOf(grp);
          if (mi !== -1) pieceMeshes.splice(mi, 1);
        }
        activePieces.splice(idx, 1);
        selectedPieceId = activePieces[0].id;
        renderDrawer();
        updateRing();
        updateHeaderSummary();
      };

      threeAPI.exportAR = function () {
        hintEl.textContent = 'Gerçek AR hazırlanıyor...';
        var exporter = new GLTFExporterMod.GLTFExporter();
        var exportGrp = new THREE.Group();
        Object.keys(pieceMap).forEach(function (id) {
          exportGrp.add(pieceMap[id].clone(true));
        });
        exporter.parse(
          exportGrp,
          function (res) {
            if (res instanceof ArrayBuffer) {
              var blob = new Blob([res], { type: 'model/gltf-binary' });
              var blobUrl = URL.createObjectURL(blob);
              mvEl.setAttribute('src', blobUrl);
              threeHost.style.display = 'none';
              mvHost.style.display = 'block';
              setTimeout(function () {
                hintEl.textContent = '1 parmak: 360° döndür · 2 parmak: yakınlaştır';
                if (typeof mvEl.activateAR === 'function') mvEl.activateAR();
              }, 240);
            }
          },
          function () {
            var chosen = activePieces.find(function (p) { return p.id === selectedPieceId; });
            mvEl.setAttribute('src', chosen ? chosen.url : FULL_SET_URL);
            threeHost.style.display = 'none';
            mvHost.style.display = 'block';
            setTimeout(function () { if (typeof mvEl.activateAR === 'function') mvEl.activateAR(); }, 180);
          },
          { binary: true }
        );
      };
    } catch (err) {
      threeHost.style.display = 'none';
      mvHost.style.display = 'block';
      mvEl.setAttribute('src', FULL_SET_URL);
    }
  }

  document.getElementById('lm2-rot-r').onclick = function () { if (threeAPI.rotate) threeAPI.rotate(45); };
  document.getElementById('lm2-reset').onclick = function () { if (threeAPI.reset) threeAPI.reset(); };
  document.getElementById('lm2-launch-ar').onclick = function () { if (threeAPI.exportAR) threeAPI.exportAR(); };
  document.getElementById('lm2-add-mod').onclick = function () { if (threeAPI.addModule) threeAPI.addModule(IS_DINING_SET_PAGE ? 'chair' : 'sofa'); };
  document.getElementById('lm2-del-mod').onclick = function () { if (threeAPI.removeSelected) threeAPI.removeSelected(); };
  document.getElementById('lm2-fp-piece').onclick = function () {
    activeChannel = 'pieces';
    drawerEl.classList.remove('collapsed');
    renderDrawer();
  };

  function openModal() {
    savedScrollY = window.scrollY;
    modal.classList.add('open');
    document.body.classList.add('lm2-locked');
    document.body.style.top = '-' + savedScrollY + 'px';
    threeHost.style.display = 'block';
    mvHost.style.display = 'none';
    renderDrawer();
    updateHeaderSummary();
    initThreeStudio();
  }

  function closeModal() {
    modal.classList.remove('open');
    document.body.classList.remove('lm2-locked');
    document.body.style.top = '';
    sumSheet.classList.remove('open');
    meaSheet.classList.remove('open');
    window.scrollTo(0, savedScrollY);
  }

  document.getElementById('lm2-close').onclick = closeModal;
  modal.querySelector('.lm2-backdrop').onclick = closeModal;
  window.addEventListener('keydown', function (e) { if (e.key === 'Escape' && modal.classList.contains('open')) closeModal(); });

  function attach3DButton() {
    if (document.getElementById('limoon-3d-btn-wrapper')) return;
    if (!document.body || !document.body.classList.contains('single-product')) return;
    if (!IS_DINING_SET_PAGE && !IS_SOFA_SET_PAGE) return;
    var scope = document.querySelector('.site-content, .main-page-wrapper, main') || document.body;
    var wa = scope.querySelector("a[href*='wa.me']:not(.lm-float-wa):not(.lm-top-wa-link), .wd-single-add-cart, .single_add_to_cart_button");
    if (!wa) return;
    var w = document.createElement('div');
    w.id = 'limoon-3d-btn-wrapper';
    w.style.cssText = 'margin-top:10px;margin-bottom:14px;width:100%;clear:both;';
    w.innerHTML =
      '<button type="button" id="limoon-trigger-3d" style="display:flex;align-items:center;justify-content:center;gap:8px;width:100%;min-height:48px;padding:12px 20px;background:#1C1917;color:#FFF;border:1.5px solid #D4A017;border-radius:8px;font-size:14px;font-weight:700;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.1);transition:all .2s;">' +
        '<span style="font-size:17px;">✨</span>' +
        '<span>3D Canlı Deneyim — Odanda Gör</span>' +
        '<span style="padding:2px 7px;background:#D4A017;color:#1C1917;font-size:10px;font-weight:800;border-radius:4px;">3D</span>' +
      '</button>';
    if (wa.nextSibling) wa.parentNode.insertBefore(w, wa.nextSibling);
    else wa.parentNode.appendChild(w);
    document.getElementById('limoon-trigger-3d').addEventListener('click', function (e) {
      e.preventDefault();
      openModal();
    });
  }

  /* =========================================================================
   * 3. LIMOON HOME LIVE PROACTIVE ASSISTANT (Evseren Engine + Limoon Identity)
   * ========================================================================= */
  var ALL_TOPICS = [
    '🛋️ Koltuk Takımları',
    '🛏️ Yatak Odaları',
    '🍽️ Yemek Odaları',
    '📺 TV Üniteleri',
    '💍 Düğün Paketi',
    '🎨 Renk Kartelası',
    '🚚 Teslimat & Kurulum',
    '💳 Taksit & Ödeme',
    '📦 Sipariş Takibi',
    '📍 Mağaza Adresi'
  ];

  var chatFab = document.createElement('button');
  chatFab.id = 'lm2-chat-fab';
  chatFab.type = 'button';
  chatFab.title = 'Limoon Home Canlı Asistan';
  chatFab.innerHTML = '<span id="lm2-fab-ico">💬</span><span class="lm2-live-badge">Canlı</span>';
  document.body.appendChild(chatFab);

  var chatBox = document.createElement('div');
  chatBox.id = 'lm2-chat-box';
  chatBox.innerHTML =
    '<div class="lm2-ch-head">' +
      '<div class="lm2-ch-av">🛋️</div>' +
      '<div style="flex:1;">' +
        '<div style="font-size:13.5px;font-weight:800;line-height:1.2;">Limoon Home Asistanı</div>' +
        '<div style="font-size:10.5px;color:#E8DFD0;display:flex;align-items:center;margin-top:2px;"><span class="lm2-online-dot"></span>Çevrimiçi — İnegöl Müşteri Destek</div>' +
      '</div>' +
      '<button type="button" id="lm2-ch-close" style="width:28px;height:28px;border-radius:50%;background:rgba(255,255,255,.14);border:0;color:#FFF;font-size:14px;cursor:pointer;display:flex;align-items:center;justify-content:center;">✕</button>' +
    '</div>' +
    '<div class="lm2-ch-msgs" id="lm2-ch-msgs"></div>' +
    '<form id="lm2-ch-form" style="display:flex;border-top:1px solid #EAE3D5;padding:10px 12px;gap:8px;background:#FFF;flex-shrink:0;">' +
      '<input id="lm2-ch-in" type="text" placeholder="Model, ölçü, fiyat veya teslimat sorun..." maxlength="400" style="flex:1;border:1.5px solid #E4DCCB;border-radius:999px;padding:8px 14px;font-size:12.5px;outline:none;background:#FAF8F4;color:#1C1917;" />' +
      '<button type="submit" id="lm2-ch-send" style="width:36px;height:36px;background:linear-gradient(135deg,#1C1917,#332B24);color:#D4A017;border:1.5px solid #D4A017;border-radius:50%;font-size:14px;font-weight:800;cursor:pointer;flex-shrink:0;display:flex;align-items:center;justify-content:center;">➤</button>' +
    '</form>' +
    '<div style="text-align:center;font-size:10px;color:#8C7F70;padding:5px 10px 7px;background:#FFF;border-top:1px solid #F2ECE2;">Limoon Home İnegöl • <a href="https://wa.me/' + PHONE + '" target="_blank" style="color:#B5893A;font-weight:700;text-decoration:none;">WhatsApp: +90 533 485 22 16</a></div>';
  document.body.appendChild(chatBox);

  var msgsEl = document.getElementById('lm2-ch-msgs');
  var prodTitle = (document.querySelector('h1.product_title') ? document.querySelector('h1.product_title').textContent.trim() : 'Limoon Home Mobilya');
  var chatTyping = false;

  function getReply(q) {
    var s = q.toLocaleLowerCase('tr-TR');
    var waLink = 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent('Merhaba, ' + prodTitle + ' hakkında bilgi ve fiyat teklifi almak istiyorum.');
    var waBtn = '<br><a href="' + waLink + '" target="_blank" style="display:inline-block;margin-top:8px;padding:7px 13px;background:#25D366;color:#FFF;border-radius:999px;font-weight:700;text-decoration:none;font-size:11.5px;">📲 WhatsApp\'tan Hemen Teklif Al</a>';

    if (s.indexOf('başka') !== -1 || s.indexOf('baska') !== -1 || s.indexOf('neler var') !== -1 || s.indexOf('liste') !== -1 || s.indexOf('yardım') !== -1 || s.indexOf('yardim') !== -1 || s.indexOf('menu') !== -1 || s.indexOf('menü') !== -1) {
      return '<strong>Limoon Home Koleksiyonlarımız:</strong><br>' +
        '<a class="lm2-link-chip" href="/urun-kategori/koltuk-takimi/">🛋️ Koltuk Takımları →</a>' +
        '<a class="lm2-link-chip" href="/urun-kategori/kose-koltuk/">🛋️ Köşe Koltuklar →</a>' +
        '<a class="lm2-link-chip" href="/urun-kategori/yemek-odasi-takimi/">🍽️ Yemek Odaları →</a>' +
        '<a class="lm2-link-chip" href="/urun-kategori/mutfak-masalari/">🪑 Masa Takımları →</a>' +
        '<a class="lm2-link-chip" href="/urun-kategori/yatak-odasi-takimlari/">🛏️ Yatak Odaları →</a>' +
        '<a class="lm2-link-chip" href="/urun-kategori/tv-unitesi/">📺 TV Üniteleri →</a>' +
        '<a class="lm2-link-chip" href="/urun-kategori/kampanyalar/">◆ Kampanyalar →</a>';
    }
    if (s.indexOf('düğün') !== -1 || s.indexOf('dugun') !== -1 || s.indexOf('paket') !== -1 || s.indexOf('çeyiz') !== -1 || s.indexOf('ceyiz') !== -1) {
      return '<strong>💍 Komple Düğün Paketleri:</strong><br>Koltuk Takımı + Yatak Odası + Yemek Odası 3\'lü kombinasyonlarında İnegöl fabrika çıkışı özel paket avantajı sunuyoruz.<br>' +
        '<a class="lm2-link-chip" href="/urun-kategori/kampanyalar/">◆ Kampanyalı Setleri Gör →</a>' + waBtn;
    }
    if (s.indexOf('yatak') !== -1 || s.indexOf('gardırop') !== -1 || s.indexOf('gardirop') !== -1 || s.indexOf('baza') !== -1 || s.indexOf('karyola') !== -1 || s.indexOf('şifonyer') !== -1) {
      return '<strong>🛏️ Yatak Odası Koleksiyonu:</strong><br>Sürgülü/kapaklı gardırop, bazalı karyola, şifonyer ve komodin takımları 1. sınıf MDF lake ve doğal ahşap kaplama ile odanıza özel ölçüde üretilir.<br>' +
        '<a class="lm2-link-chip" href="/urun-kategori/yatak-odasi-takimlari/">Tüm Yatak Odaları →</a>' + waBtn;
    }
    if (s.indexOf('yemek') !== -1 || s.indexOf('masa') !== -1 || s.indexOf('konsol') !== -1 || s.indexOf('sandalye') !== -1) {
      return '<strong>🍽️ Yemek Odası &amp; Masa Koleksiyonu:</strong><br>Açılır/sabit traverten ve ahşap yemek masaları, aynalı konsol ve silinebilir kumaş sandalye seçenekleriyle üretilir.<br>' +
        '<a class="lm2-link-chip" href="/urun-kategori/yemek-odasi-takimi/">Yemek Odaları →</a>' +
        '<a class="lm2-link-chip" href="/urun-kategori/mutfak-masalari/">Masa Takımları →</a>' + waBtn;
    }
    if (s.indexOf('tv') !== -1 || s.indexOf('ünite') !== -1 || s.indexOf('unite') !== -1 || s.indexOf('sehpa') !== -1) {
      return '<strong>📺 TV Üniteleri &amp; Sehpalar:</strong><br>Modern salonlara özel lake ve doğal ahşap TV üniteleri.<br>' +
        '<a class="lm2-link-chip" href="/urun-kategori/tv-unitesi/">Tüm TV Üniteleri →</a>' + waBtn;
    }
    if (s.indexOf('taksit') !== -1 || s.indexOf('ödeme') !== -1 || s.indexOf('odeme') !== -1 || s.indexOf('kart') !== -1 || s.indexOf('havale') !== -1 || s.indexOf('kupon') !== -1) {
      return '<strong>💳 Taksit ve Ödeme Seçenekleri:</strong><br>• Tüm kredi kartlarına avantajlı <strong>taksit imkânı</strong><br>• Havale / EFT ödemelerinde ekstra fabrika nakit indirimi<br>• 256-bit SSL ve 3D Secure ile %100 güvenli ödeme.' + waBtn;
    }
    if (s.indexOf('takip') !== -1 || s.indexOf('sipariş') !== -1 || s.indexOf('siparis') !== -1 || s.indexOf('durum') !== -1 || (s.indexOf('nerede') !== -1 && s.indexOf('adres') === -1 && s.indexOf('mağaza') === -1 && s.indexOf('magaza') === -1)) {
      var trackWa = 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent('Merhaba, siparişimin üretim ve sevkiyat durumunu öğrenmek istiyorum.');
      return '<strong>📦 Sipariş Takibi:</strong><br>İnegöl üretim tesisimizdeki siparişinizin anlık üretim veya nakliye aşamasını ad-soyad ya da sipariş numaranızla hemen öğrenebilirsiniz:<br><a href="' + trackWa + '" target="_blank" style="display:inline-block;margin-top:8px;padding:7px 13px;background:#1C1917;color:#FFF;border:1px solid #D4A017;border-radius:999px;font-weight:700;text-decoration:none;font-size:11.5px;">📦 WhatsApp\'tan Sipariş Sorgula</a>';
    }
    if (s.indexOf('adres') !== -1 || s.indexOf('mağaza') !== -1 || s.indexOf('magaza') !== -1 || s.indexOf('showroom') !== -1 || s.indexOf('konum') !== -1 || s.indexOf('inegöl') !== -1 || s.indexOf('inegol') !== -1 || s.indexOf('yeriniz') !== -1 || s.indexOf('telefon') !== -1 || s.indexOf('iletişim') !== -1) {
      return '<strong>📍 Limoon Home &amp; Living Showroom:</strong><br>• <strong>Adres:</strong> Wobilimoda Mobilya AVM, No: 85, İnegöl / Bursa<br>• <strong>Tel &amp; WhatsApp:</strong> +90 533 485 22 16<br>• <strong>E-posta:</strong> info@limoonhome.com<br>• <strong>Saatler:</strong> Pzt–Cmt 09:00–19:00 | Pazar 10:00–18:00' + waBtn;
    }
    if (s.indexOf('teslim') !== -1 || s.indexOf('kurulum') !== -1 || s.indexOf('kargo') !== -1 || s.indexOf('nakliye') !== -1 || s.indexOf('avrupa') !== -1 || s.indexOf('garanti') !== -1 || s.indexOf('iade') !== -1) {
      return '<strong>🚚 Teslimat, Kurulum &amp; Garanti:</strong><br>• Türkiye\'nin 81 iline özel mobilya nakliyesiyle profesyonel taşıma ve kurulum<br>• Tüm Avrupa\'ya sigortalı kapı teslim ihracat<br>• <strong>2 Yıl Limoon Home Fabrika Garantisi</strong>.' + waBtn;
    }
    if (s.indexOf('ölçü') !== -1 || s.indexOf('olcu') !== -1 || s.indexOf('ebat') !== -1 || s.indexOf('boyut') !== -1 || s.indexOf('cm') !== -1 || s.indexOf('koltuk') !== -1 || s.indexOf('bonbon') !== -1 || s.indexOf('arden') !== -1) {
      return '<strong>🛋️ Koltuk Takımları &amp; Standart Ölçüler:</strong><br>• 3\'lü: <strong>235×95 cm</strong> • 2\'li: <strong>185×95 cm</strong> • Berjer: <strong>82×85 cm</strong><br>1. sınıf fırınlanmış gürgen iskelet, odanıza özel ölçü üretimi.<br>' +
        '<a class="lm2-link-chip" href="/urun-kategori/koltuk-takimi/">Tüm Koltuk Takımları →</a>' +
        '<a class="lm2-link-chip" href="/urun/bonbon-koltuk-takimi/">Bonbon Koltuk →</a>' +
        '<a class="lm2-link-chip" href="/urun/arden-koltuk-takimi/">Arden Koltuk →</a>' +
        '<a class="lm2-link-chip" href="/index.php/urun-kategori/kose-koltuk/">Köşe Koltuklar →</a>' + waBtn;
    }
    if (s.indexOf('renk') !== -1 || s.indexOf('kumaş') !== -1 || s.indexOf('kumas') !== -1 || s.indexOf('kartela') !== -1) {
      return '<strong>🎨 Kumaş &amp; Renk Kartelası:</strong><br>Silinebilir ithal <strong>Boucle</strong> ve <strong>Kadife</strong> kartelamızda Krem, Vizon/Bej, Antrasit, Terracotta, Zümrüt Yeşili ve Gece Mavisi dahil 30+ renk seçeneğimiz vardır. Ürün sayfasındaki <strong>3D İncele</strong> butonundan renkleri canlı deneyebilirsiniz!' + waBtn;
    }
    if (s.indexOf('fiyat') !== -1 || s.indexOf('kaç') !== -1 || s.indexOf('kac') !== -1 || s.indexOf('teklif') !== -1 || s.indexOf('ücret') !== -1 || s.indexOf('ne kadar') !== -1) {
      return '<strong>💰 Güncel Fabrika Satış Fiyatı &amp; Teklif:</strong><br><strong>' + prodTitle + '</strong> için seçtiğiniz kumaş, modül sayısı ve teslimat şehrine göre en avantajlı fabrika fiyatını hemen WhatsApp hattımızdan iletelim:' + waBtn;
    }
    if (s.indexOf('merhaba') !== -1 || s.indexOf('selam') !== -1 || s.indexOf('iyi günler') !== -1) {
      return 'Merhaba! 👋 <strong>Limoon Home &amp; Living</strong> İnegöl dijital asistanına hoş geldiniz. Aşağıdaki konulardan birini seçebilir veya aklınızdaki her şeyi yazabilirsiniz!';
    }
    return 'Size hemen yardımcı olalım! 🛋️ Koltuk, yatak/yemek odası, düğün paketi, taksit, sipariş takibi veya İnegöl showroom adresimizle ilgili aşağıdaki başlıklardan birini seçebilir ya da doğrudan ekibimize yazabilirsiniz:' + waBtn;
  }

  function addChatBubble(role, html) {
    var row = document.createElement('div');
    row.className = 'lm2-row ' + role;
    row.innerHTML = '<div class="lm2-rav">' + (role === 'bot' ? '🛋️' : '👤') + '</div><div class="lm2-bub">' + html + '</div>';
    msgsEl.appendChild(row);
    msgsEl.scrollTop = msgsEl.scrollHeight;
  }

  function renderQuickReplies(options) {
    var old = document.getElementById('lm2-qr-block');
    if (old) old.remove();
    var row = document.createElement('div');
    row.id = 'lm2-qr-block';
    row.className = 'lm2-row bot';
    var btnsHtml = options.map(function (o) {
      return '<button type="button" class="lm2-qbtn">' + o + '</button>';
    }).join('');
    row.innerHTML =
      '<div class="lm2-rav" style="visibility:hidden;"></div>' +
      '<div style="flex:1;"><div style="font-size:10.5px;color:#8C7240;font-weight:700;margin-bottom:5px;">Başka ne sormak istersiniz?</div><div class="lm2-qwrap">' + btnsHtml + '</div></div>';
    msgsEl.appendChild(row);
    row.querySelectorAll('.lm2-qbtn').forEach(function (b) {
      b.onclick = function () {
        var clean = b.textContent.replace(/^[^\w\sÇĞİÖŞÜçğıöşü]+\s*/, '');
        sendChat(clean);
      };
    });
    msgsEl.scrollTop = msgsEl.scrollHeight;
  }

  function sendChat(text) {
    if (!text || chatTyping) return;
    var oldQr = document.getElementById('lm2-qr-block');
    if (oldQr) oldQr.remove();

    addChatBubble('usr', text.replace(/</g, '&lt;').replace(/>/g, '&gt;'));
    chatTyping = true;

    var tRow = document.createElement('div');
    tRow.id = 'lm2-typing-row';
    tRow.className = 'lm2-row bot';
    tRow.innerHTML = '<div class="lm2-rav">🛋️</div><div class="lm2-bub"><div class="lm2-typing"><span></span><span></span><span></span></div></div>';
    msgsEl.appendChild(tRow);
    msgsEl.scrollTop = msgsEl.scrollHeight;

    setTimeout(function () {
      var tr = document.getElementById('lm2-typing-row');
      if (tr) tr.remove();
      chatTyping = false;
      addChatBubble('bot', getReply(text));
      var norm = text.toLocaleLowerCase('tr-TR');
      var remaining = ALL_TOPICS.filter(function (o) { return o.toLocaleLowerCase('tr-TR').indexOf(norm) === -1; });
      renderQuickReplies(remaining.length >= 4 ? remaining : ALL_TOPICS);
    }, 320);
  }

  // Initial welcome + proactive topic buttons (keep scroll at top so greeting is fully visible)
  addChatBubble('bot', 'Merhaba! 👋 <strong>Limoon Home &amp; Living</strong> canlı dijital asistanıyım.<br><br>Koltuk takımları, yatak/yemek odası, düğün paketleri, taksit, sipariş takibi veya İnegöl showroomumuz hakkında size nasıl yardımcı olabilirim?');
  renderQuickReplies(ALL_TOPICS);
  msgsEl.scrollTop = 0;

  chatFab.onclick = function () {
    var open = chatBox.classList.toggle('open');
    var ico = document.getElementById('lm2-fab-ico');
    if (ico) ico.textContent = open ? '✕' : '💬';
  };
  document.getElementById('lm2-ch-close').onclick = function () {
    chatBox.classList.remove('open');
    var ico = document.getElementById('lm2-fab-ico');
    if (ico) ico.textContent = '💬';
  };
  document.getElementById('lm2-ch-form').onsubmit = function (e) {
    e.preventDefault();
    var inp = document.getElementById('lm2-ch-in');
    var val = inp.value.trim();
    if (!val) return;
    inp.value = '';
    sendChat(val);
  };

  // Boot
  mountHeaderMusic();
  attach3DButton();
  setTimeout(function () { mountHeaderMusic(); attach3DButton(); }, 900);
  setTimeout(function () { mountHeaderMusic(); attach3DButton(); }, 2200);
})();
