/* Erzeugt von scripts/betriebsferien.mjs. Nicht von Hand aendern. */
(function () {
  var root = document.documentElement;
  var ende = Date.parse('2027-01-04T00:00:00+01:00');
  function vorbei() {
    return Date.now() >= ende;
  }
  function ausblenden() {
    root.classList.add('heku-betriebsferien-vorbei');
    root.style.setProperty('--ferien-h', '0px');
  }
  // Vor dem ersten Zeichnen: nach Ablauf sofort ausblenden.
  if (vorbei()) {
    ausblenden();
    return;
  }
  function messen() {
    if (vorbei()) {
      ausblenden();
      return;
    }
    var balken = document.getElementById('heku-betriebsferien');
    if (!balken) return;
    var hoehe = balken.getBoundingClientRect().height;
    if (hoehe > 0) root.style.setProperty('--ferien-h', hoehe + 'px');
  }
  function start() {
    var balken = document.getElementById('heku-betriebsferien');
    if (!balken) return;
    messen();
    if (typeof ResizeObserver === 'function') {
      new ResizeObserver(messen).observe(balken);
    } else {
      window.addEventListener('resize', messen);
    }
    window.addEventListener('resize', messen);
    window.addEventListener('load', messen);
    // Bleibt die Seite ueber den Ablaufzeitpunkt hinaus offen, wird der Balken dann entfernt.
    var rest = ende - Date.now();
    if (rest > 0 && rest < 2147483647) setTimeout(ausblenden, rest + 50);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
