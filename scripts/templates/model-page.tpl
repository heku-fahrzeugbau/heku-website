<!DOCTYPE html>
<html lang="de">
<head>
  <script src="/heku-consent-v2.js?v=20261009-ga4"></script>
  <meta charset="UTF-8">
  <link rel="icon" href="/favicon.ico" sizes="48x48">
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <link rel="icon" type="image/png" sizes="96x96" href="/favicon-96x96.png">
  <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
  <link rel="manifest" href="/site.webmanifest">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <!-- Generiert von scripts/generate-model-pages.mjs aus content/modelle/modelle.json. Nicht von Hand bearbeiten. -->
  <title>{{TITLE}}</title>
  <meta name="description" content="{{DESCRIPTION}}">
  <link rel="canonical" href="{{CANONICAL}}">
  <meta property="og:title" content="{{TITLE}}">
  <meta property="og:description" content="{{DESCRIPTION}}">
  <meta property="og:image" content="{{OG_IMAGE}}">
  <meta property="og:type" content="product">
  <meta property="og:url" content="{{CANONICAL}}">
  <meta property="og:locale" content="de_DE">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="{{TITLE}}">
  <meta name="twitter:description" content="{{DESCRIPTION}}">
  <meta name="twitter:image" content="{{OG_IMAGE}}">
  <script type="application/ld+json">
{{JSONLD}}
  </script>
  <link rel="stylesheet" href="/assets/css/fonts.css">
  <style>
    :root {
      --rot: #E8000E; --rot-dark: #B8000B; --schwarz: #0A0A0A;
      --text: #2C2C2C; --muted: #6B6B6B; --border: #E8E8E8;
      --bg: #FFFFFF; --bg2: #F7F7F7; --bg3: #EFEFEF;
      --font-head: 'DM Serif Display', serif;
      --font-body: 'DM Sans', sans-serif;
      --ease: cubic-bezier(0.4,0,0.2,1);
    }
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; }
    body { font-family: var(--font-body); background: var(--bg); color: var(--text); -webkit-font-smoothing: antialiased; overflow-x: hidden; }
    img { display: block; max-width: 100%; }
    a { text-decoration: none; color: inherit; }

    /* NAV */
    nav { position: fixed; top: 0; left: 0; right: 0; z-index: 200; height: 64px; display: flex; align-items: center; justify-content: space-between; padding: 0 48px; background: rgba(255,255,255,0.96); backdrop-filter: blur(20px); border-bottom: 1px solid var(--border); transition: box-shadow 0.3s; }
    nav.scrolled { box-shadow: 0 2px 24px rgba(0,0,0,0.07); }
    .nav-logo img { height: 30px; width: auto; max-width: none; }
    .nav-center { display: flex; align-items: baseline; gap: 32px; }
    .nav-center > a:not(.mobile-config), .nav-dropdown-toggle, .nav-right > .btn-nav { display: inline-flex; align-items: center; line-height: 1; }
    .nav-center a { font-size: 13px; font-weight: 500; color: var(--muted); transition: color 0.2s; }
    .nav-center a:hover, .nav-center a.active { color: var(--text); }
    .nav-right { display: flex; align-items: center; gap: 12px; }
    .btn-nav { font-size: 13px; font-weight: 600; padding: 9px 18px; border-radius: 6px; transition: all 0.2s; }
    .btn-outline { border: 1.5px solid var(--border); color: var(--text); }
    .btn-outline:hover { border-color: var(--text); }
    .btn-red { background: var(--rot); color: #fff; }
    .btn-red:hover { background: var(--rot-dark); }
    .nav-burger { display: none; flex-direction: column; gap: 5px; cursor: pointer; }
    .nav-burger span { width: 22px; height: 1.5px; background: var(--text); display: block; }
    .nav-dropdown { position: relative; }
    .nav-dropdown-toggle { font-size: 13px; font-weight: 500; color: var(--muted); transition: color 0.2s; cursor: pointer; }
    .nav-dropdown:hover .nav-dropdown-toggle { color: var(--text); }
    .nav-dropdown-menu { display: none; position: absolute; top: 100%; left: -16px; background: #fff; border: 1px solid var(--border); border-radius: 10px; padding: 0 8px 8px; min-width: 210px; box-shadow: 0 8px 32px rgba(0,0,0,0.08); z-index: 300; }
    .nav-dropdown:hover .nav-dropdown-menu { display: flex; flex-direction: column; }
    .nav-dropdown-menu a { font-size: 13px; font-weight: 400; color: var(--text); padding: 9px 14px; border-radius: 6px; transition: background 0.15s, color 0.15s; }
    .nav-dropdown-menu a:hover { background: var(--bg2); color: var(--rot); }
    .nav-dropdown-menu a:first-child { font-weight: 600; border-bottom: 1px solid var(--border); margin-bottom: 4px; padding-bottom: 10px; }
    .nav-dropdown-menu a.nav-split { font-weight: 600; border-top: 1px solid var(--border); margin-top: 4px; padding-top: 10px; }

    /* MARQUEE */
    .marquee-wrap { background: var(--rot); padding: 13px 0; overflow: hidden; width: 100%; }
    .marquee-track { display: flex; animation: marquee 22s linear infinite; white-space: nowrap; }
    .marquee-item { font-family: 'Bebas Neue', sans-serif; font-size: 17px; letter-spacing: 0.08em; color: #fff; padding: 0 28px; display: flex; align-items: center; gap: 28px; flex-shrink: 0; }
    .marquee-dot { width: 5px; height: 5px; border-radius: 50%; background: rgba(255,255,255,0.5); flex-shrink: 0; }
    @keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }

    /* PAGE HEADER */
    .page-header { margin-top: 64px; background: var(--schwarz); background-image: url('engineer-bg.jpg'); background-size: cover; background-position: center; padding: 72px 80px 56px; position: relative; overflow: hidden; }
    .page-header::before { content: ''; position: absolute; inset: 0; background: linear-gradient(135deg, rgba(10,10,10,0.88) 0%, rgba(10,10,10,0.72) 100%); z-index: 0; }
    .page-header::after { content: ''; position: absolute; top: -30%; right: -10%; width: 50vw; height: 50vw; background: radial-gradient(circle, rgba(232,0,14,0.12) 0%, transparent 65%); pointer-events: none; z-index: 1; }
    .page-header-inner { position: relative; z-index: 2; }
    .breadcrumb { font-size: 12px; color: rgba(255,255,255,0.35); margin-bottom: 16px; display: flex; gap: 8px; align-items: center; }
    .breadcrumb a { color: rgba(255,255,255,0.35); transition: color 0.2s; }
    .breadcrumb a:hover { color: var(--rot); }
    .breadcrumb span { color: rgba(255,255,255,0.15); }
    .page-eyebrow { font-size: 11px; font-weight: 600; letter-spacing: 0.14em; text-transform: uppercase; color: var(--rot); margin-bottom: 14px; }
    .page-title { font-family: var(--font-head); font-size: clamp(36px, 4.5vw, 58px); color: #fff; line-height: 1.05; margin-bottom: 16px; }
    .page-sub { font-size: 17px; font-weight: 300; color: rgba(255,255,255,0.55); line-height: 1.7; max-width: 620px; margin-bottom: 32px; }
    .header-cta-row { display: flex; gap: 14px; flex-wrap: wrap; margin-bottom: 40px; }
    .btn-hero-red { display: inline-flex; align-items: center; gap: 8px; background: var(--rot); color: #fff; font-size: 14px; font-weight: 600; padding: 14px 28px; border-radius: 8px; transition: all 0.22s; }
    .btn-hero-red:hover { background: var(--rot-dark); transform: translateY(-2px); box-shadow: 0 8px 24px rgba(232,0,14,0.35); }
    .btn-hero-ghost { display: inline-flex; align-items: center; gap: 8px; border: 1.5px solid rgba(255,255,255,0.3); color: rgba(255,255,255,0.75); font-size: 14px; font-weight: 500; padding: 14px 28px; border-radius: 8px; transition: all 0.22s; }
    .btn-hero-ghost:hover { border-color: rgba(255,255,255,0.6); color: #fff; }
    .page-header-stats { display: flex; gap: 48px; padding-top: 32px; border-top: 1px solid rgba(255,255,255,0.1); flex-wrap: wrap; }
    .stat-num { font-family: var(--font-head); font-size: 32px; color: #fff; }
    .stat-num span { color: #fff; }
    .stat-lbl { font-size: 12px; color: rgba(255,255,255,0.4); margin-top: 4px; }

    /* CONTENT */
    .content-wrap { max-width: 900px; margin: 0 auto; padding: 72px 80px; }
    .intro-text { font-size: 17px; font-weight: 300; line-height: 1.85; color: var(--text); margin-bottom: 40px; }
    .intro-text strong { font-weight: 600; color: var(--schwarz); }
    .body-text { font-size: 15px; font-weight: 300; line-height: 1.85; color: var(--text); margin-bottom: 24px; }
    .body-text strong { font-weight: 600; color: var(--schwarz); }
    .body-text a { color: var(--rot); border-bottom: 1px solid rgba(232,0,14,0.25); transition: border-color 0.2s; }
    .body-text a:hover { border-color: var(--rot); }
    .sec-eyebrow { font-size: 11px; font-weight: 600; letter-spacing: 0.14em; text-transform: uppercase; color: var(--rot); margin-bottom: 10px; }
    .sec-title { font-family: var(--font-head); font-size: clamp(26px, 3vw, 38px); color: var(--schwarz); margin-bottom: 16px; line-height: 1.1; }
    .sec-text { font-size: 15px; font-weight: 300; line-height: 1.8; color: var(--muted); margin-bottom: 32px; }

    /* USP GRID */
    .usp-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin: 40px 0 56px; }
    .usp-card { background: var(--bg2); border-radius: 12px; padding: 28px 24px; border: 1px solid var(--border); }
    .usp-num { font-family: var(--font-head); font-size: 40px; color: var(--bg3); line-height: 1; margin-bottom: 12px; }
    .usp-bar { width: 24px; height: 3px; background: var(--rot); margin-bottom: 12px; }
    .usp-title { font-size: 14px; font-weight: 600; color: var(--schwarz); margin-bottom: 8px; }
    .usp-desc { font-size: 13px; font-weight: 300; color: var(--muted); line-height: 1.65; }

    /* PRODUCT NAV: interne Links prominent oben */
    .product-nav { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin: 0 0 56px; }
    .product-nav-card { background: var(--bg2); border: 1px solid var(--border); border-radius: 10px; padding: 18px 16px; transition: all 0.2s; }
    .product-nav-card:hover { border-color: var(--rot); background: #fff; box-shadow: 0 4px 16px rgba(232,0,14,0.08); }
    .product-nav-label { font-size: 10px; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: var(--rot); margin-bottom: 6px; }
    .product-nav-name { font-size: 14px; font-weight: 600; color: var(--schwarz); margin-bottom: 4px; }
    .product-nav-desc { font-size: 12px; font-weight: 300; color: var(--muted); line-height: 1.5; }

    /* TABLES */
    .table-wrap { overflow-x: auto; margin: 32px 0 48px; border-radius: 12px; border: 1px solid var(--border); }
    .table-wrap { overflow-x: auto; margin: 32px 0 48px; border-radius: 12px; border: 1px solid var(--border); }
    .model-table { width: 100%; border-collapse: collapse; font-size: 14px; }
    .model-table thead tr { background: var(--schwarz); }
    .model-table thead th { padding: 14px 16px; text-align: left; font-size: 11px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: rgba(255,255,255,0.6); white-space: nowrap; }
    .model-table tbody tr { border-bottom: 1px solid var(--border); transition: background 0.2s; cursor: pointer; }
    .model-table tbody tr.group-label { cursor: default; }
    .model-table tbody tr:last-child { border-bottom: none; }
    .model-table tbody tr:not(.group-label):hover { background: var(--bg2); }
    .model-table td { padding: 14px 16px; color: var(--text); }
    .model-name { font-weight: 600; color: var(--schwarz); }
    .model-price { font-weight: 600; color: var(--rot); white-space: nowrap; }
    .tag-tan { display: inline-block; background: rgba(232,0,14,0.08); color: var(--rot); font-size: 11px; font-weight: 600; padding: 3px 8px; border-radius: 4px; }
    .tag-ein { display: inline-block; background: rgba(55,138,221,0.10); color: #185FA5; font-size: 11px; font-weight: 600; padding: 3px 8px; border-radius: 4px; }
    .tag-ung { display: inline-block; background: rgba(107,107,107,0.10); color: #4B4B4B; font-size: 11px; font-weight: 600; padding: 3px 8px; border-radius: 4px; }
    .group-label { background: var(--bg2) !important; }
    .group-label td { padding: 8px 16px; font-size: 12px; font-weight: 600; color: var(--muted); letter-spacing: 0.06em; text-transform: uppercase; }
    .comp-table { width: 100%; border-collapse: collapse; font-size: 14px; }
    .comp-table thead tr { background: var(--schwarz); }
    .comp-table thead th { padding: 14px 16px; text-align: left; font-size: 11px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: rgba(255,255,255,0.6); }
    .comp-table tbody tr { border-bottom: 1px solid var(--border); }
    .comp-table tbody tr:last-child { border-bottom: none; }
    .comp-table td { padding: 14px 16px; }
    .comp-yes { color: #16a34a; font-weight: 500; }
    .comp-no { color: var(--muted); }

    /* CTA BANNER */
    .cta-banner { background: var(--schwarz); background-image: url('engineer-bg.jpg'); background-size: cover; background-position: center; border-radius: 16px; padding: 48px; display: flex; justify-content: space-between; align-items: center; gap: 32px; flex-wrap: wrap; margin: 56px 0; position: relative; overflow: hidden; }
    .cta-banner::before { content: ''; position: absolute; inset: 0; background: linear-gradient(135deg, rgba(10,10,10,0.85) 0%, rgba(10,10,10,0.65) 100%); border-radius: 16px; pointer-events: none; z-index: 0; }
    .cta-banner > * { position: relative; z-index: 1; }
    .cta-title { font-family: var(--font-head); font-size: clamp(24px, 2.5vw, 32px); color: #fff; margin-bottom: 8px; }
    .cta-sub { font-size: 15px; font-weight: 300; color: rgba(255,255,255,0.45); line-height: 1.6; max-width: 420px; }
    .btn-cta { display: inline-flex; align-items: center; gap: 10px; background: var(--rot); color: #fff; font-size: 15px; font-weight: 600; padding: 16px 32px; border-radius: 8px; white-space: nowrap; transition: all 0.22s; }
    .btn-cta:hover { background: var(--rot-dark); transform: translateY(-2px); box-shadow: 0 8px 24px rgba(232,0,14,0.35); }

    /* FEATURE BOX (Radnabe) */
    .feature-box { background: var(--schwarz); border-radius: 16px; padding: 40px; margin: 40px 0 56px; position: relative; overflow: hidden; }
    .feature-box::after { content: ''; position: absolute; top: -30%; right: -5%; width: 40vw; height: 40vw; background: radial-gradient(circle, rgba(232,0,14,0.15) 0%, transparent 65%); pointer-events: none; }
    .feature-box-inner { position: relative; z-index: 1; }
    .feature-eyebrow { font-size: 11px; font-weight: 600; letter-spacing: 0.14em; text-transform: uppercase; color: var(--rot); margin-bottom: 12px; }
    .feature-title { font-family: var(--font-head); font-size: clamp(22px, 2.5vw, 30px); color: #fff; margin-bottom: 14px; line-height: 1.1; }
    .feature-text { font-size: 15px; font-weight: 300; color: rgba(255,255,255,0.6); line-height: 1.8; max-width: 580px; margin-bottom: 24px; }
    .feature-link { display: inline-flex; align-items: center; gap: 8px; color: #fff; font-size: 14px; font-weight: 600; border-bottom: 1px solid rgba(255,255,255,0.3); padding-bottom: 2px; transition: border-color 0.2s, color 0.2s; }
    .feature-link:hover { border-color: var(--rot); color: var(--rot); }
    .feature-pills { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 20px; }
    .feature-pill { background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.12); color: rgba(255,255,255,0.7); font-size: 12px; font-weight: 500; padding: 5px 12px; border-radius: 20px; }

    /* FAQ */
    .faq-section { margin: 56px 0; }
    .faq-grid { display: flex; flex-direction: column; gap: 0; margin-top: 32px; border-top: 1px solid var(--border); }
    .faq-item { border-bottom: 1px solid var(--border); }
    .faq-question { width: 100%; display: flex; justify-content: space-between; align-items: center; padding: 22px 0; background: none; border: none; cursor: pointer; font-family: var(--font-body); font-size: 15px; font-weight: 500; color: var(--text); text-align: left; gap: 24px; transition: color 0.2s; }
    .faq-question:hover { color: var(--rot); }
    .faq-icon { width: 24px; height: 24px; flex-shrink: 0; border-radius: 50%; border: 1.5px solid var(--border); display: flex; align-items: center; justify-content: center; transition: all 0.25s; }
    .faq-icon::before { content: '+'; font-size: 16px; color: var(--muted); line-height: 1; transition: transform 0.25s; }
    .faq-item.open .faq-icon { background: var(--rot); border-color: var(--rot); }
    .faq-item.open .faq-icon::before { color: #fff; transform: rotate(45deg); }
    .faq-answer { max-height: 0; overflow: hidden; transition: max-height 0.35s ease; }
    .faq-item.open .faq-answer { max-height: 800px; }
    .faq-answer-inner { padding: 4px 0 22px; font-size: 15px; font-weight: 300; line-height: 1.75; color: var(--muted); max-width: 720px; }
    .faq-answer-inner a { color: var(--rot); }

    /* INTERNAL LINKS */
    .internal-links { background: var(--bg2); border-radius: 12px; padding: 32px; margin: 48px 0 0; }
    .internal-links-title { font-size: 13px; font-weight: 600; color: var(--muted); letter-spacing: 0.08em; text-transform: uppercase; margin-bottom: 16px; }
    .link-list { display: flex; flex-wrap: wrap; gap: 10px; }
    .link-pill { display: inline-flex; align-items: center; gap: 6px; background: var(--bg); border: 1px solid var(--border); color: var(--text); font-size: 13px; font-weight: 500; padding: 8px 16px; border-radius: 20px; transition: all 0.2s; }
    .link-pill:hover { border-color: var(--rot); color: var(--rot); }

    /* FOOTER */
    footer { background: var(--schwarz); background-image: url('engineer-bg.jpg'); background-size: cover; background-position: center; padding: 68px 80px 32px; position: relative; }
    footer::before { content: ''; position: absolute; inset: 0; background: rgba(10,10,10,0.90); pointer-events: none; z-index: 0; }
    footer > * { position: relative; z-index: 1; }
    .ft { display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 40px; margin-bottom: 52px; }
    .ft-logo img { height: 26px; margin-bottom: 18px; width: auto; max-width: none; }
    .ft-desc { font-size: 13px; font-weight: 300; line-height: 1.7; color: rgba(255,255,255,0.3); margin-bottom: 20px; }
    .ft-contact { font-size: 13px; color: rgba(255,255,255,0.35); line-height: 2.1; }
    .ft-head { font-size: 11px; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; color: rgba(255,255,255,0.2); margin-bottom: 18px; }
    .ft-links { display: flex; flex-direction: column; gap: 10px; }
    .ft-links a { font-size: 13px; color: rgba(255,255,255,0.45); transition: color 0.2s; }
    .ft-links a:hover { color: #fff; }
    .ft-bottom { border-top: 1px solid rgba(255,255,255,0.06); padding-top: 24px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; }
    .ft-copy { font-size: 12px; color: rgba(255,255,255,0.18); }
    .ft-legal { display: flex; gap: 20px; }
    .ft-legal a { font-size: 12px; color: rgba(255,255,255,0.18); transition: color 0.2s; }
    .ft-legal a:hover { color: rgba(255,255,255,0.45); }
    .social-links { display: flex; gap: 12px; margin-top: 20px; }
    .social-link { width: 36px; height: 36px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.12); display: flex; align-items: center; justify-content: center; transition: border-color 0.2s, background 0.2s; }
    .social-link:hover { border-color: var(--rot); background: rgba(232,0,14,0.1); }
    .social-link svg { width: 16px; height: 16px; fill: rgba(255,255,255,0.45); transition: fill 0.2s; }
    .social-link:hover svg { fill: var(--rot); }

    /* REVEAL */
    .reveal { opacity: 0; transform: translateY(24px); transition: opacity 0.65s var(--ease), transform 0.65s var(--ease); }
    .reveal.visible { opacity: 1; transform: translateY(0); }

    @keyframes pulse-dot { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.5;transform:scale(1.3)} }

    /* RESPONSIVE */
    @media (max-width: 1024px) {
      nav { padding: 0 20px; }
      .nav-center { display: none; align-items: stretch; }
      .nav-burger { display: flex; }
      .page-header { padding: 56px 24px 40px; }
      .content-wrap { padding: 48px 24px; }
      .usp-grid { grid-template-columns: 1fr 1fr; }
      .product-nav { grid-template-columns: 1fr 1fr; }
      .ft { grid-template-columns: 1fr 1fr; }
      footer { padding: 52px 24px 28px; }
    }
    @media (max-width: 600px) {
      .usp-grid { grid-template-columns: 1fr; }
      .product-nav { grid-template-columns: 1fr 1fr; }
      .ft { grid-template-columns: 1fr; }
      .cta-banner { padding: 32px 24px; }
      .page-header-stats { gap: 28px; }
    }
  
    /* ===== PREISLISTEN-BLOECKE / Design: HEKU Preisliste 2026 ===== */
    :root { --pl-ink:#1C1C1E; --pl-ink2:#26282B; --pl-grau:#6B6E73; --pl-grau2:#8A8D92; --pl-rot:#D62E2D; --pl-line:#E5E5E7;
            --pl-mono:'IBM Plex Mono',ui-monospace,SFMono-Regular,monospace; --pl-serif:'Spectral',Georgia,serif; }
    .pl-sec { margin: 56px 0; }
    .pl-sec + .pl-sec { margin-top: 48px; }
    .pl-eyebrow { font-family:var(--pl-mono); font-size:11px; letter-spacing:.18em; text-transform:uppercase; color:var(--pl-rot); margin-bottom:14px; }
    .pl-head { display:flex; align-items:baseline; gap:16px; }
    .pl-num { font-family:var(--pl-mono); font-size:13px; color:var(--pl-rot); letter-spacing:.06em; }
    .pl-title { font-family:var(--pl-serif); font-weight:500; font-size:clamp(21px,2.4vw,28px); color:var(--pl-ink); line-height:1.15; }
    .pl-rule { flex:1; height:1px; background:var(--pl-ink); align-self:center; min-width:24px; }
    .pl-range { font-family:var(--pl-mono); font-size:12px; color:var(--pl-grau2); letter-spacing:.04em; white-space:nowrap; }
    .pl-lead { font-size:14px; line-height:1.75; color:var(--pl-grau); margin:14px 0 0; max-width:780px; }
    .pl-lead b, .pl-lead strong { color:var(--pl-ink); font-weight:600; }
    .pl-serie { border-top:1px solid var(--pl-line); padding-top:18px; margin:26px 0 0; }
    .pl-row { font-size:14px; line-height:1.8; color:var(--pl-grau); margin-bottom:10px; max-width:820px; }
    .pl-row:last-child { margin-bottom:0; }
    .pl-row b { color:var(--pl-ink); font-weight:600; }
    .pl-group { display:flex; align-items:baseline; gap:12px; margin:40px 0 0; }
    .pl-group-name { font-size:14px; font-weight:600; letter-spacing:.06em; text-transform:uppercase; color:var(--pl-ink); white-space:nowrap; }
    .pl-group-sub { font-family:var(--pl-serif); font-style:italic; font-size:13px; color:var(--pl-grau2); white-space:nowrap; }
    .pl-diamond { color:var(--pl-rot); font-size:10px; }
    .pl-tablewrap { overflow-x:auto; margin-top:8px; }
    .pl-table { width:100%; border-collapse:collapse; }
    .pl-table th { font-family:var(--pl-mono); font-size:10px; font-weight:400; letter-spacing:.1em; text-transform:uppercase;
                   color:var(--pl-grau2); padding:10px 12px 8px; text-align:left; border-bottom:1px solid var(--pl-ink); white-space:nowrap; }
    .pl-table th.pl-r, .pl-table td.pl-r { text-align:right; }
    .pl-table td { padding:11px 12px; font-size:14px; color:var(--pl-ink2); line-height:1.5; border-bottom:1px solid var(--pl-line); vertical-align:top; }
    .pl-table tbody tr:last-child td { border-bottom:none; }
    .pl-table td.pl-art { font-family:var(--pl-mono); font-size:11px; color:var(--pl-grau2); white-space:nowrap; }
    .pl-table td.pl-netto { font-family:var(--pl-mono); font-size:12px; color:var(--pl-grau); white-space:nowrap; }
    .pl-table td.pl-brutto { font-family:var(--pl-serif); font-weight:600; font-size:15px; color:var(--pl-rot); white-space:nowrap; }
    .pl-note { font-family:var(--pl-mono); font-size:11px; letter-spacing:.03em; color:var(--pl-grau2); line-height:1.8;
               margin-top:24px; padding-top:14px; border-top:1px solid var(--pl-line); }
    .pl-ask { font-size:14px; line-height:1.7; color:var(--pl-grau); margin-top:22px; }
    .pl-ask b { color:var(--pl-ink); font-weight:600; }
    .pl-ask a { color:var(--pl-rot); font-weight:500; }
    @media (max-width:640px) {
      .pl-head { flex-wrap:wrap; gap:8px; }
      .pl-rule { display:none; }
      .pl-group { flex-wrap:wrap; gap:8px; }
      .pl-table th:first-child, .pl-table td:first-child { display:none; }
      .pl-table td { font-size:13px; padding:10px 8px; }
    }
    /* Modellseiten (generiert aus content/modelle/modelle.json) */
    .badge-row { display: flex; flex-wrap: wrap; gap: 8px; margin: 0 0 28px; }
    .badge { display: inline-block; padding: 6px 12px; border: 1px solid rgba(255,255,255,0.35); border-radius: 999px; font-size: 13px; color: #fff; }
    .model-intro { display: grid; grid-template-columns: minmax(0,1.1fr) minmax(0,0.9fr); gap: 48px; align-items: start; margin-bottom: 64px; }
    .model-figure img { width: 100%; height: auto; border-radius: 12px; border: 1px solid var(--border); display: block; }
    .model-figure figcaption { font-size: 12px; color: var(--muted); margin-top: 8px; }
    .model-gallery { display: grid; grid-template-columns: repeat(auto-fit,minmax(120px,1fr)); gap: 10px; margin-top: 10px; }
    .model-section { margin-bottom: 64px; }
    .model-section ul { margin: 12px 0 0 20px; color: var(--text); font-size: 15px; line-height: 1.8; }
    .model-section ul a, .model-section p a { color: var(--rot); }
    /* Zurück-Link wie .nav-back auf agb/widerruf/datenschutz, Farben für den dunklen Seitenkopf */
    .nav-back { display: inline-flex; align-items: center; gap: 6px; font-size: 13px; font-weight: 500; color: rgba(255,255,255,0.75); margin-bottom: 14px; transition: color .2s; }
    .nav-back:hover, .nav-back:focus-visible { color: #fff; }
    .neighbors { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 16px; }
    @media (max-width: 900px) { .model-intro { grid-template-columns: 1fr; gap: 28px; } }
  </style>
  <link rel="stylesheet" href="/assets/css/whatsapp-contact.css">
  <script defer src="/assets/whatsapp-contact.js"></script>
</head>
<body>

  <nav id="nav">
    <a href="/" class="nav-logo"><img src="assets/img/heku-logo.svg" alt="HEKU Fahrzeugbau" width="1705" height="400"></a>
    <div class="nav-center">

      <!-- Produkte Dropdown -->
      <div class="nav-dropdown">
        <a href="bootstrailer.html" class="nav-dropdown-toggle active">Produkte ▾</a>
        <div class="nav-dropdown-menu">
          <a href="bootstrailer.html" class="active">Alle Bootsanhänger</a>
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

      <a href="shop.html">Shop</a>
      <a href="ueber-uns.html">Über uns</a>
      <a href="haendler.html">Partner werden</a>
      <a href="kontakt.html">Kontakt</a>

    </div>
    <div class="nav-right">
      <a href="{{INQUIRY_URL}}" class="btn-nav btn-outline">Anfrage</a>
      <a href="konfigurator.html" class="btn-nav btn-red">Konfigurator</a>
    </div>
    <div class="nav-burger" onclick="toggleMenu()"><span></span><span></span><span></span></div>
  </nav>

{{BODY}}

  <footer>
    <div class="ft">
      <div>
        <div class="ft-logo"><img src="assets/img/heku-logo-white.svg" alt="HEKU Fahrzeugbau" width="1705" height="400"></div>
        <p class="ft-desc">Familienunternehmen in der dritten Generation. Eigenentwickelte wasserdichte Radnabe. Einzelfertigung seit 1959.</p>
        <div class="ft-contact">Bunzlauer Str. 6 · 33719 Bielefeld<br>0521 200066<br><a href="mailto:info@heku-fahrzeugbau.de" style="color:inherit">info@heku-fahrzeugbau.de</a></div>
        <div class="social-links">
          <a href="https://www.instagram.com/heku_fahrzeugbau/" class="social-link" target="_blank" rel="noopener" aria-label="HEKU auf Instagram"><svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg></a>
          <a href="https://www.facebook.com/p/HEKU-Fahrzeugbau-GMBH-100050950194401/" class="social-link" target="_blank" rel="noopener" aria-label="HEKU auf Facebook"><svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg></a>
          <a href="https://www.linkedin.com/company/heku-fahrzeugbau-gmbh/" class="social-link" target="_blank" rel="noopener" aria-label="HEKU auf LinkedIn"><svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg></a>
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
          <a href="bootsanhaenger-bielefeld.html">Standort Bielefeld</a>
          <a href="haendler.html">Partner werden</a>
          <a href="kontakt.html">Kontakt</a>
        </div>
      </div>
      <div>
        <div class="ft-head">Service</div>
        <div class="ft-links">
          <a href="{{INQUIRY_URL}}">Anfrage stellen</a>
          <a href="faq.html">FAQ</a>
          <a href="ratgeber-bootsanhaenger.html">Ratgeber</a>
          <a href="wasserdichte-radnabe.html">Wasserdichte Radnabe</a>
        </div>
      </div>
    </div>
    <div class="ft-bottom">
      <span class="ft-copy">&#169; 2026 HEKU Fahrzeugbau GmbH</span>
      <div class="ft-legal" style="flex-wrap:wrap;row-gap:6px;"><a href="impressum.html">Impressum</a><a href="datenschutz.html">Datenschutz</a><a href="agb.html">AGB</a><a href="widerruf.html">Widerruf</a><a href="widerruf.html#vertrag-widerrufen">Vertrag widerrufen</a></div>
    </div>
  </footer>

  <script>
    window.addEventListener('scroll', () => {
      document.getElementById('nav').classList.toggle('scrolled', window.scrollY > 10);
    });
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e, i) => {
        if (e.isIntersecting) {
          setTimeout(() => e.target.classList.add('visible'), i * 90);
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
    function toggleFaq(btn) {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(el => el.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    }
    function toggleMenu() {
      const c = document.querySelector('.nav-center');
      const open = c.style.display === 'flex';
      c.style.cssText = open ? '' : 'display:flex;flex-direction:column;position:fixed;top:64px;left:0;right:0;background:#fff;padding:20px 24px;gap:16px;border-bottom:1px solid #E8E8E8;z-index:199;box-shadow:0 8px 24px rgba(0,0,0,0.07);';
    }
  </script>

<!-- ============================================================
     HEKU CONVERSION + GA4 TRACKING BLOCK
     Vor </body> auf JEDER Seite einfügen (einmal pro Seite).
     Abhaengigkeit: Der Consent-Manager gibt gtag.js erst nach Einwilligung frei.
     Setzt KEINE Events doppelt. Feuert qualify_lead nur bei
     echtem Nutzer-Klick (Telefon/E-Mail) bzw. echtem Submit.
     ============================================================ -->

<!-- Mobile Sticky-CTA (nur < 768px sichtbar) -->
<div class="heku-sticky-cta" role="navigation" aria-label="Schnellkontakt">
  <a href="tel:+49521200066" class="hsc-btn hsc-call" aria-label="HEKU anrufen">
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8a15.5 15.5 0 006.6 6.6l2.2-2.2a1 1 0 011-.24 11.4 11.4 0 003.5.56 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.2.2 2.4.56 3.5a1 1 0 01-.24 1z"/></svg>
    <span>Anrufen</span>
  </a>
  <a href="/{{INQUIRY_URL}}" class="hsc-btn hsc-inquiry">
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M4 4h16a1 1 0 011 1v14a1 1 0 01-1 1H4a1 1 0 01-1-1V5a1 1 0 011-1zm8 7L4.5 6.3 4 7l8 5 8-5-.5-.7z"/></svg>
    <span>Anfrage</span>
  </a>
  <a href="/konfigurator.html" class="hsc-btn hsc-config">
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M12 8a4 4 0 100 8 4 4 0 000-8zm9 4l-2 1.7.3 2.6-2.5.6-1 2.4L13 20l-1 .1L11 20l-1.8-1.1-2.5-.6L4 15.7 6 14v-.1L4 12l2-1.7L5.7 7l2.5-.6 1-2.4L13 4l1-.1L15 4l1.8 1.1 2.5.6.3 2.6L21 12z"/></svg>
    <span>Konfigurator</span>
  </a>
</div>

<style>
  .heku-sticky-cta{display:none;}
  @media(max-width:768px){
    .heku-sticky-cta{
      display:grid;grid-template-columns:1fr 1fr 1fr;gap:0;
      position:fixed;left:0;right:0;bottom:0;z-index:300;
      background:#0A0A0A;border-top:1px solid rgba(255,255,255,0.08);
      box-shadow:0 -6px 20px rgba(0,0,0,0.25);
      padding-bottom:env(safe-area-inset-bottom);
    }
    .hsc-btn{
      display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;
      padding:9px 4px 8px;font-family:'DM Sans',sans-serif;font-size:11px;font-weight:600;
      letter-spacing:.02em;color:#fff;text-decoration:none;line-height:1;
      border-right:1px solid rgba(255,255,255,0.08);
    }
    .hsc-btn:last-child{border-right:none;}
    .hsc-btn svg{opacity:.9;}
    .hsc-call{color:#fff;}
    .hsc-config{background:#E8000E;}
    .hsc-inquiry{color:#fff;}
    .hsc-btn:active{opacity:.75;}
    /* Platz schaffen, damit Footer nicht verdeckt wird */
    body{padding-bottom:60px;}
  }

  .nav-dropdown-menu a.active { color: var(--rot); }
</style>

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

<script>
/* Zurück zur Modellübersicht: kam der Besucher von bootstrailer.html, springt history.back() an die alte
   Scrollposition. Ohne JS oder bei anderem Einstieg gilt das normale href (bootstrailer.html#modelle). */
(function () {
  var link = document.querySelector('[data-back-to-overview]');
  if (!link) return;
  link.addEventListener('click', function (event) {
    try {
      var from = document.referrer ? new URL(document.referrer) : null;
      if (from && from.origin === location.origin && /\/produkte\.html$/.test(from.pathname) && history.length > 1) {
        event.preventDefault();
        history.back();
      }
    } catch (e) { /* href bleibt als Fallback */ }
  });
})();
</script>
</body>
</html>
