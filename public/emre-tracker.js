(function () {
  if (window.__emreTrackerLoaded) return;
  window.__emreTrackerLoaded = true;

  var ENDPOINT = 'https://qiens-home.vercel.app/api/telemetry/track';

  function getVisitorId() {
    try {
      var id = localStorage.getItem('emre_vid');
      if (!id) {
        id = 'v_' + Math.random().toString(36).slice(2) + Date.now().toString(36);
        localStorage.setItem('emre_vid', id);
      }
      return id;
    } catch (e) {
      return 'v_anon';
    }
  }

  function detectSite() {
    var host = (location.hostname || '').toLowerCase().replace(/^www\./, '');
    var p = location.pathname || '/';
    if (host.indexOf('limoonhome') !== -1) return 'limoonhome.com';
    if (host.indexOf('evseren') !== -1) return 'evserenmobilya.com';
    if (p.indexOf('/vitrin') === 0) return 'vitrin';
    if (p.indexOf('/demo/') === 0) return 'demo-' + (p.split('/')[2] || 'konsept');
    if (p.indexOf('/komuta') === 0) return null; // Do not pollute visitor stats with admin command center
    return 'qiens-home';
  }

  function send(eventName, customPath) {
    var site = detectSite();
    if (!site) return;
    var payload = JSON.stringify({
      site: site,
      event: eventName || 'pageview',
      path: customPath || location.pathname || '/',
      visitorId: getVisitorId(),
      device: window.innerWidth <= 768 ? 'mobile' : 'desktop',
      referrer: document.referrer ? document.referrer.slice(0, 160) : null,
    });
    try {
      if (navigator.sendBeacon) {
        var blob = new Blob([payload], { type: 'application/json' });
        navigator.sendBeacon(ENDPOINT, blob);
        return;
      }
    } catch (e) {}
    try {
      fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: payload,
        keepalive: true,
      }).catch(function () {});
    } catch (e) {}
  }

  window.emreTrack = send;

  // Track initial pageview
  send('pageview');

  // Track WhatsApp & 3D modal clicks automatically
  document.addEventListener('click', function (e) {
    var el = e.target && e.target.closest ? e.target.closest('a, button') : null;
    if (!el) return;
    var href = (el.getAttribute('href') || '').toLowerCase();
    var txt = (el.textContent || '').toLowerCase();
    if (href.indexOf('wa.me') !== -1 || href.indexOf('whatsapp.com') !== -1) {
      send('whatsapp_click');
    } else if (txt.indexOf('3d') !== -1 && (txt.indexOf('incele') !== -1 || txt.indexOf('odanda') !== -1 || txt.indexOf('showroom') !== -1)) {
      send('open_3d');
    }
  }, true);
})();
