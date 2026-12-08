<!DOCTYPE html>
<html lang="de"><head>
  <script src="/heku-consent-v2.js?v=20261009-ga4"></script>
  <meta charset="UTF-8">
  <link rel="icon" href="/favicon.ico" sizes="48x48">
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <link rel="icon" type="image/png" sizes="96x96" href="/favicon-96x96.png">
  <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
  <link rel="manifest" href="/site.webmanifest">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">

{{HEAD}}
  <link rel="stylesheet" href="/assets/css/fonts.css">
<link rel="stylesheet" href="product-detail.css">
  <link rel="stylesheet" href="/assets/css/whatsapp-contact.css">
  <script defer src="/assets/whatsapp-contact.js"></script>
</head><body>
<!--
THESIS: Einen echten Artikel erkennen und im bestehenden Shop auswählen, ohne zweiten Checkout.
OWN-WORLD: HEKU Rot/Schwarz/Weiß, bestehende DM Serif/DM Sans, reale Fotos oder ehrliche Textnotiz.
STORY: Artikel und Ausführung, Preis, Shop-Auswahl, Zuordnungshilfe, weitere Artikel.
FIRST VIEWPORT: Mobile Informationen und Bestell-Link vor dem Foto; Desktop Text links, Foto rechts.
FORM: Präzise Katalog-Erweiterung im Bestand; kein neuer Concept-Seed, keine neue visuelle Welt.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, and DESIGN.md
GENERATED: scripts/generate-product-pages.mjs; Produktdaten ausschließlich in shop.html pflegen.
-->
<a class="skip-detail" href="#articleContent">Zum Artikel springen</a>
  <nav>
    <a href="/" class="nav-logo"><img src="assets/img/heku-logo.svg" alt="HEKU Fahrzeugbau" width="1705" height="400"></a>
    <div class="nav-center" id="shopNav">
      <a class="mobile-config" href="konfigurator.html">Konfigurator</a>

      <!-- Produkte Dropdown -->
      <div class="nav-dropdown">
        <a href="bootstrailer.html" class="nav-dropdown-toggle">Produkte ▾</a>
        <div class="nav-dropdown-menu">
          <a href="bootstrailer.html">Alle Bootsanhänger</a>
          <a href="jollenanhaenger.html">Jolle</a>
          <a href="segelbootanhaenger.html">Segelboot</a>
          <a href="motorbootanhaenger.html">Motorboot</a>
          <a href="ruderbootanhaenger.html">Ruderboot</a>
          <a href="kanuanhaenger-kajakanhaenger.html">Kanu / Kajak</a>
          <a href="anhaenger-rettungsboote-behoerden.html">Rettung</a>
          <a href="schlauchbootanhaenger-rib.html">Schlauchboot</a>
          <a href="jetski-anhaenger.html">Jet-Ski</a>
          <a href="katamarananhaenger.html">Katamaran</a>
          <a href="mehrstockanhaenger-optimisten-jollen.html">Optimisten</a>
          <a href="anhaenger-mehrzweckboote-arbeitsboote.html">Arbeitsboot</a>
          <a href="bootsanhaenger-nach-mass.html" class="nav-split">Nach Maß / Umbau</a>
        </div>
      </div>

      <!-- Ratgeber Dropdown -->
      <div class="nav-dropdown">
        <a href="ratgeber-bootsanhaenger.html" class="nav-dropdown-toggle">Ratgeber ▾</a>
        <div class="nav-dropdown-menu">
          <a href="ratgeber-bootsanhaenger.html">Kaufberatung</a>
          <a href="gebrauchten-bootstrailer-kaufen.html">Gebraucht kaufen</a>
          <a href="fuehrerschein.html">Führerschein</a>
          <a href="zulassung.html">Zulassung</a>
          <a href="ladungssicherung.html">Ladungssicherung</a>
          <a href="100kmh-regelung.html">100 km/h Regelung</a>
          <a href="technik-bootsanhaenger.html">Technische Daten</a>
          <a href="faq.html">FAQ</a>
          <a href="wasserdichte-radnabe.html">Wasserdichte Radnabe</a>
        </div>
      </div>

      <a href="shop.html" class="active">Shop</a>
      <a href="ueber-uns.html">Über uns</a>
      <a href="haendler.html">Partner werden</a>
      <a href="kontakt.html">Kontakt</a>

    </div>
    <div class="nav-right">
      <a class="cart-btn" href="shop.html">Zum Shop</a>
      <a href="konfigurator.html" class="btn-nav btn-red">Konfigurator</a>
    </div>
    <button type="button" class="nav-burger" onclick="toggleMenu()" aria-label="Menü öffnen" aria-controls="shopNav" aria-expanded="false"><span></span><span></span><span></span></button>
  </nav>
{{MAIN}}
<dialog class="guarantee-dialog" id="guaranteeDialog" aria-labelledby="guaranteeDialogTitle" onclick="if(event.target===this) closeGuaranteeNotice()">
  <button type="button" class="guarantee-dialog-close" onclick="closeGuaranteeNotice()" aria-label="Hinweis zur gesetzlichen Gewährleistung schließen">×</button>
  <h2 id="guaranteeDialogTitle" hidden>Gesetzliche Gewährleistung</h2>
  <img class="guarantee-notice" src="assets/legal/eu-gewaehrleistung-de.svg" alt="Offizielle EU-Mitteilung zur gesetzlichen Gewährleistung: mindestens zwei Jahre Gewährleistung für Waren">
  <p class="guarantee-dialog-foot">Weitere Informationen finden Sie auf der offiziellen Seite der Europäischen Union: <a href="https://europa.eu/youreurope/citizens/consumers/shopping/guarantees/index_de.htm" target="_blank" rel="noopener noreferrer">Gewährleistungen und Garantien</a>.</p>
</dialog>
<footer>
    <div class="ft">
      <div>
        <div class="ft-logo"><img src="assets/img/heku-logo-white.svg" alt="HEKU Fahrzeugbau" width="1705" height="400"></div>
        <p class="ft-desc">Familienunternehmen in der dritten Generation. Eigenentwickelte wasserdichte Radnabe. Einzelfertigung seit 1959.</p>
        <div class="ft-contact">Bunzlauer Str. 6 · 33719 Bielefeld<br>0521 200066<br><a href="mailto:info@heku-fahrzeugbau.de" style="color:inherit">info@heku-fahrzeugbau.de</a></div>
        <div class="social-links">
          <a href="https://www.instagram.com/heku_fahrzeugbau/" class="social-link" target="_blank" rel="noopener" aria-label="HEKU auf Instagram"><svg viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg></a>
          <a href="https://www.facebook.com/p/HEKU-Fahrzeugbau-GMBH-100050950194401/" class="social-link" target="_blank" rel="noopener" aria-label="HEKU auf Facebook"><svg viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg></a>
          <a href="https://www.linkedin.com/company/heku-fahrzeugbau-gmbh/" class="social-link" target="_blank" rel="noopener" aria-label="HEKU auf LinkedIn"><svg viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg></a>
        </div>
      </div>
      <div>
        <div class="ft-head">Produkte</div>
        <div class="ft-links">
          <a href="bootstrailer.html">Alle Bootsanhänger</a>
          <a href="jollenanhaenger.html">Jolle</a>
          <a href="segelbootanhaenger.html">Segelboot</a>
          <a href="motorbootanhaenger.html">Motorboot</a>
          <a href="ruderbootanhaenger.html">Ruderboot</a>
          <a href="kanuanhaenger-kajakanhaenger.html">Kanu / Kajak</a>
          <a href="anhaenger-rettungsboote-behoerden.html">Rettung</a>
          <a href="schlauchbootanhaenger-rib.html">Schlauchboot</a>
          <a href="jetski-anhaenger.html">Jet-Ski</a>
          <a href="katamarananhaenger.html">Katamaran</a>
          <a href="mehrstockanhaenger-optimisten-jollen.html">Optimisten</a>
          <a href="anhaenger-mehrzweckboote-arbeitsboote.html">Arbeitsboot</a>
          <a href="bootsanhaenger-nach-mass.html">Nach Maß / Umbau</a>
          <a href="shop.html">Zubehör &amp; Shop</a>
          <a href="konfigurator.html">HEKU Engineer</a>
        </div>
      </div>
      <div>
        <div class="ft-head">Unternehmen</div>
        <div class="ft-links">
          <a href="ueber-uns.html">Über uns</a>
          <a href="haendler.html">Partner werden</a>
          <a href="kontakt.html">Kontakt</a>
        </div>
      </div>
      <div>
        <div class="ft-head">Service</div>
        <div class="ft-links">
          <a href="kontakt.html">Anfrage stellen</a>
          <a href="faq.html">FAQ</a>
          <a href="ratgeber-bootsanhaenger.html">Ratgeber</a>
        <a href="wasserdichte-radnabe.html">Wasserdichte Radnabe</a>
        </div>
      </div>
    </div>
    <div class="ft-bottom">
      <span class="ft-copy">© 2026 HEKU Fahrzeugbau GmbH</span>
      <div class="ft-legal" style="flex-wrap:wrap;gap:8px;"><a href="impressum.html">Impressum</a><a href="datenschutz.html">Datenschutz</a><a href="agb.html">AGB</a><a href="widerruf.html">Widerruf</a><a href="widerruf.html#vertrag-widerrufen">Vertrag widerrufen</a></div>
    </div>
  </footer>
<script>
  function openGuaranteeNotice() {
    const dialog = document.getElementById('guaranteeDialog');
    if (!dialog.open) dialog.showModal();
    dialog.querySelector('.guarantee-dialog-close').focus();
  }
  function closeGuaranteeNotice() {
    document.getElementById('guaranteeDialog').close();
  }
  function toggleMenu() {
    const c = document.querySelector('.nav-center');
    const open = c.style.display === 'flex';
    document.querySelector('.nav-burger').setAttribute('aria-expanded', String(!open));
    document.querySelector('.nav-burger').setAttribute('aria-label', open ? 'Menü öffnen' : 'Menü schließen');
    c.style.cssText = open ? '' : 'display:flex;flex-direction:column;position:fixed;top:64px;left:0;right:0;background:#fff;padding:20px 24px;gap:16px;max-height:calc(100dvh - 130px);overflow-y:auto;border-bottom:1px solid #E8E8E8;z-index:199;box-shadow:0 8px 24px rgba(0,0,0,0.07);';
  }</script>
<script>
/* HEKU Lead- & Event-Tracking ------------------------------------------------
   Robust: bricht nie, auch wenn GA4 blockiert/geladen wird nicht.            */
(function () {
  "use strict";

  // Sicherer gtag-Wrapper: schluckt Fehler, wenn gtag fehlt/geblockt ist.
  function hekuTrack(eventName, params) {
    try {
      var track = window.hekuTrack;
      if (typeof track === "function" && track !== hekuTrack) {
        track(eventName, params);
        return;
      }
      if (typeof window.gtag === "function") {
        var data = {};
        var source = params || {};
        for (var key in source) {
          if (Object.prototype.hasOwnProperty.call(source, key)) data[key] = source[key];
        }
        data.page_location = location.href;
        data.page_title = document.title;
        window.gtag("event", eventName, data);
      }
    } catch (e) { /* absichtlich still */ }
  }
  // Global verfuegbar machen (fuer Formular-Erfolg in kontakt/konfigurator/shop)
  if (typeof window.hekuTrack !== "function") window.hekuTrack = hekuTrack;

  var path = (location && location.pathname) ? location.pathname : "";

  // Ein Klick-Delegate fuer die ganze Seite -> keine doppelten Listener.
  document.addEventListener("click", function (ev) {
    var a = ev.target && ev.target.closest ? ev.target.closest("a[href]") : null;
    if (!a) return;
    var href = a.getAttribute("href") || "";

    // Telefonklicks (auch aus der Sticky-Bar)
    if (href.indexOf("tel:") === 0) {
      hekuTrack("qualify_lead", { lead_type: "phone_click", page_path: path });
      return;
    }
    // E-Mail-Klicks
    if (href.indexOf("mailto:") === 0) {
      hekuTrack("qualify_lead", { lead_type: "email_click", page_path: path });
      return;
    }
  }, true);
})();
</script>
</body></html>
