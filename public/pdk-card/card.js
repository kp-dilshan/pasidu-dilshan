/* PDK contact card. A standalone custom element for /card or a portfolio section. */
(() => {
  'use strict';
  if (customElements.get('pdk-business-card')) return;

  const fullName = 'Pasidu Dilshan Kariyawasam';
  const home = 'https://pasidu-dilshan.vercel.app/';
  const email = 'kariyawasampasidu@gmail.com';
  const telephone = '+94756438176';
  const linkedin = 'https://lk.linkedin.com/in/kariyawasam-pasidu-3b7167338';
  const github = 'https://github.com/kp-dilshan';
  const assets = {
    "front": "/pdk-card/front.webp",
    "back": "/pdk-card/back.webp",
    "mobile": "/pdk-card/mobile.webp",
    "mobileBack": "/pdk-card/mobile-back.webp",
    "contact": "/pdk-card/contact.vcf",
    "download": "/pdk-card/PDK_Business_Card_Both_Sides.zip"
};
  const css = `
:host {
  display: block;
  position: relative;
  isolation: isolate;
  color-scheme: dark;
  font-family: var(--font-inter, Inter), "Segoe UI", system-ui, -apple-system, sans-serif;
  font-size: 16px;
  font-weight: 450;
  letter-spacing: normal;
  line-height: 1.4;
  text-align: left;
  --fg: #faf7f5;
  --muted: #c6bec2;
  --surface: #0d0c0f;
  --glass: #ffffff08;
  --edge: #ffffff29;
  --hover: #ffffff14;
  --shadow: #0009;
  --accent: #d71937;
  --accent-hover: #b8132d;
  --glow: #7a142837;
  --focus: #fd7d90;
  --panel: #211e23;
}
:host([appearance=light]) {
  color-scheme: light;
  --fg: #19151a;
  --muted: #544b52;
  --surface: #f4f2ef;
  --glass: #ffffff8c;
  --edge: #2a1f272d;
  --hover: #ffffffdb;
  --shadow: #23000a2e;
  --accent: #bc0b2c;
  --accent-hover: #a20f29;
  --glow: #d3193912;
  --focus: #b50a27;
  --panel: #fff;
}
*, *::before, *::after { box-sizing: border-box }
[hidden] { display: none !important }
a, button, input { -webkit-tap-highlight-color: transparent; font: inherit; color: inherit; letter-spacing: inherit }
button, a { display: inline-flex; justify-content: center; align-items: center; text-decoration: none; gap: .56em; cursor: pointer; touch-action: manipulation; background: none; border: 0; padding: 0; margin: 0; transition: color .2s, background-color .2s, border-color .2s, transform .2s }
a:focus-visible, button:focus-visible, input:focus-visible { outline: 3px solid var(--focus); outline-offset: 4px }
a:active:not(.hot),button:active:not(.hot) { transform: scale(.98) }
svg { width: 1.26em; height: 1.26em; display: block; flex: 0 0 auto }
.page {
  display: grid; align-content: center; justify-items: center; min-height: 100svh;
  padding: max(22px, env(safe-area-inset-top)) clamp(14px,4vw,44px) max(26px,env(safe-area-inset-bottom));
  color: var(--fg); background: radial-gradient(ellipse at 68% 25%,var(--glow),transparent 61%),var(--surface);
}
:host([embedded]) .page { min-height: 0; padding: 8px 0; background: transparent }
:host([embedded]) .toolbar { justify-content: flex-end }
:host([embedded]) .toolbar .small, :host([embedded]) .toolbar .appearance { display: none }
:host([embedded]) .download { width: auto; gap: 8px; padding-inline: 14px; border-radius: 10px }
.wrap { width: min(100%, 824px); min-width: 0; container-type: inline-size; }
.toolbar { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: clamp(16px,2.8vh,28px) }
.toolbar nav { display:flex; gap:10px }
.small, .circle, .text-link, .action { font-size: 15px; font-weight: 570; letter-spacing: -.018em; min-height: 44px; line-height: 1.1 }
.small { color: var(--fg); gap: 10px; padding-inline: 4px; font-size: 16px }
.small svg { transition: transform .22s ease }
.circle { width: 44px; background: var(--glass); border-radius: 50%; border: 1px solid var(--edge) }
.circle svg { width: 19px; height: 19px }
.stage { width: 100%; perspective: 1800px; margin: 0 auto; }
.rotor { width: 100%; position: relative; aspect-ratio: 1080/600; transform-style: preserve-3d; transition: transform .57s cubic-bezier(.21,.73,.23,1); border-radius: clamp(15px, 2.4cqw, 23px); box-shadow: 0 23px 52px -15px var(--shadow),0 4px 12px -4px var(--shadow); }
.rotor.turned { transform: rotateY(180deg) }
.side { position: absolute; inset: 0; border-radius: inherit; overflow: hidden; backface-visibility: hidden; -webkit-backface-visibility: hidden; background: #0a0a0f; transform: rotateY(0deg) translateZ(.5px) }
.side::after { content: ""; position: absolute; inset: 0; border-radius: inherit; border: 1px solid #ffffff2b; pointer-events: none }
.reverse { transform: rotateY(180deg) translateZ(.5px); background: #f7f3ef }
.side[aria-hidden=true] { pointer-events: none }
.art { display: block; position: absolute; inset: 0; width: 100%; height: 100%; object-fit: fill; }
.hot { position: absolute; border-radius: 6px; border: 1px solid transparent; transition: background .22s, border-color .22s; }
.hot:focus-visible { outline-offset: 0; outline-color: #ff8394 }
.tel,.mail,.url { left: 22.6%; height: 9.3%; }
.tel { width: 27%; top: 64.3% }
.mail { width: 42%; top: 73.65% }
.url { width: 37%; top: 83% }
.qr { left: 5%; width: 16.45%; top: 63.33%; height: 29.6%; border-radius: 5% }
.reverse .hot { inset: 0; border-radius: inherit }
.reverse .hot:focus-visible { outline-offset: -6px }
.actions { display: grid; grid-template-columns: 1.34fr 1fr 1fr; gap: 12px; margin-top: clamp(22px,3.6vh,34px) }
.action { min-height: 54px; border-radius: 14px; border: 1px solid var(--edge); background: var(--glass); font-size: 16px; font-weight: 600 }
.action svg { height: 20px; width: 20px }
.primary { color: white; background: var(--accent); border-color: transparent }
.socials { margin: 20px auto 0; display: flex; flex-wrap: wrap; align-items: center; justify-content: center; column-gap: clamp(20px,5vw,44px); color: var(--muted) }
.text-link { font-size: 14px; font-weight: 500; gap: 8px }
.text-link svg { width: 17px; height: 17px }
.text-link svg.arrow { opacity: .7; width: 14px; height: 14px; margin-left:-5px }
.sr { position: absolute !important; height: 1px; width: 1px; padding: 0; margin:-1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; border: 0 }
.status { position: fixed; left: 50%; bottom: max(20px, env(safe-area-inset-bottom)); transform: translateX(-50%); background: var(--fg); color: var(--surface); padding: 12px 20px; min-width: max-content; max-width: 90vw; font-size: 14px; font-weight: 600; box-shadow: 0 4px 32px var(--shadow); border-radius: 14px; z-index: 3; pointer-events: none }
.status:empty { display: none }
dialog { border: 1px solid var(--edge); padding: 24px; border-radius: 22px; max-width: min(440px,93vw); width: 100%; background: var(--panel); color: var(--fg); margin: auto; box-shadow: 0 28px 80px var(--shadow) }
dialog::backdrop { background:#060408a1; backdrop-filter:blur(8px) }
dialog header { display: flex; align-items: center; justify-content: space-between; gap: 18px; margin-bottom: 22px }
dialog h2 { font-size: 21px; line-height: 1.2; margin: 0; font-weight: 650; letter-spacing: -.03em }
dialog input { width: 100%; font-size: 15px; padding: 15px 12px; background: var(--glass); border: 1px solid var(--edge); border-radius: 10px; margin: 0 0 15px }
dialog .action { width: 100%; margin-top: 6px }
dialog .email-share { display:flex; margin-top:10px }
dialog .message { color: var(--muted); font-size:14px; margin: 10px 0 0 }
@media (hover:hover) and (pointer:fine) {
  .circle:hover,.action:not(.primary):hover { background:var(--hover);border-color:var(--muted) }
  .primary:hover { background:var(--accent-hover) }
  .text-link:hover { color:var(--fg) }
  .small:hover svg { transform:translateX(-4px) }
  .front .hot:not(.qr):hover { background:#ffffff10; border-color:#ffffff26 }
  .qr:hover { outline:2px solid #ff6376;outline-offset:4px }
}
@container (max-width: 619px) {
  .inner { width: min(100%, 430px); margin-inline:auto }
  .rotor { aspect-ratio: 800/1060; border-radius: 20px; }
  .qr { left: 72.75%; top: 3.9623%; width: 21.5%; height: 16.2264% }
  .tel,.mail,.url { left: 5%; width: 90%; height: 8.85% }
  .tel { top:71.1% } .mail { top:79.96% } .url { top:88.84% }
  .toolbar { margin-bottom: 14px }
  .actions { gap: 8px; grid-template-columns: 1.35fr 1.02fr .9fr; margin-top: 20px }
  .action { font-size: clamp(12px,3.65cqw,15px); min-height: 50px; gap: 6px; border-radius: 12px }
  .action svg { width: 17px; height: 17px }
  .socials { column-gap: clamp(10px,5.6cqw,27px); margin-top: 14px }
  .text-link {font-size: clamp(12px,3.6cqw,14px); gap:6px}
  .text-link svg.arrow {display:none}
  .small {font-size:15px}
}
@container (max-width: 322px) {
  .action { flex-direction: column; padding-block: 7px; gap: 3px; min-height: 57px }
  .text-link { font-size: 12px }
  .text-link svg { width: 14px; height:14px }
}
@media (min-width: 850px) and (max-height: 790px) { .wrap {width:min(100%, max(630px, (100svh - 258px)*1.8))} .socials {margin-top:14px} .toolbar {margin-bottom:14px} .actions {margin-top:22px} }
@media (max-width: 560px) and (max-height: 790px) { .page {padding-block:14px} .socials { margin-top: 8px } }
@media (prefers-reduced-motion: reduce) { *,*::before,*::after { transition: none !important; animation: none !important } }
@media print { .page { display:block; min-height:0; padding:0; background:none } .wrap,.inner,.stage,.rotor {width:90mm!important; height:50mm!important; margin:0; padding:0; max-width:none; border-radius:0; transform:none!important; box-shadow:none; container-type:normal} .stage{perspective:none} .front { position:static; display:block;transform:none; width:90mm;height:50mm } .front .art {width:90mm;height:50mm; position:static} .side:after,.reverse, .toolbar,.actions,.socials,.status,.hot,dialog {display:none!important} }
`;
  const symbols = {
    back:'<path d="M20 12H4m7 7-7-7 7-7"/>',
    arrow:'<path d="M5 19 19 5M6 5h13v13"/>',
    down:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>',
    sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
    moon:'<path d="M20.7 14.1A9 9 0 0 1 9.9 3.3a9 9 0 1 0 10.8 10.8Z"/>',
    contact:'<circle cx="9" cy="7" r="4"/><path d="M2 21v-1c0-3.4 2.7-6 6-6h2c3.3 0 6 2.6 6 6v1m3-14v6m-3-3h6"/>',
    qr:'<path d="M3 3h6v6H3zM15 3h6v6h-6zM3 15h6v6H3zM14 14h3v3h4v4m-7 0h2m5-7v.05M9 12h3V9m0-6v1M3 12h1"/>',
    flip:'<rect x="2.5" y="4.5" width="19" height="15" rx="3"/><circle cx="8.3" cy="10" r="1.9"/><path d="M5.5 16c.2-3.3 5.4-3.3 5.5 0m3-6h4m-4 4h3"/>',
    share:'<circle cx="18" cy="5" r="3"/><circle cx="18" cy="19" r="3"/><circle cx="6" cy="12" r="3"/><path d="M8.7 10.5 15.3 6.5M8.7 13.5l6.6 4"/>',
    copy:'<rect x="8" y="8" width="13" height="13" rx="3"/><path d="M15 5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2"/>',
    link:'<path d="M9.8 13.7a5 5 0 0 0 7.2.2l3-3a5 5 0 0 0-7.1-7.1l-1.7 1.7m1.9 4.9a5 5 0 0 0-7.2-.2l-3 3a5 5 0 0 0 7.1 7.1l1.7-1.7"/>',
    linkedin:'<rect x="2" y="2" width="20" height="20" rx="3"/><path d="M7 10.5v6.8m0-10.7v.3m4 3.6v6.8m0-3.5c0-4.8 6-4.8 6 0v3.5" stroke-width="2.2"/>',
    github:'<path d="M9 21.5v-3c0-.9.3-1.7.7-2.2C5.4 15.9 3 14 3 10.2c0-1.4.5-2.8 1.6-3.8-.3-1-.4-2.2.1-3.6 1.7.1 3.1.9 4.1 1.5a13 13 0 0 1 6.4 0c1-.6 2.4-1.4 4.1-1.5.5 1.4.4 2.6.1 3.6 1.1 1 1.6 2.4 1.6 3.8 0 3.8-2.4 5.7-6.7 6.1.4.5.7 1.3.7 2.2v3M9 19c-5 1.7-4.2-2-7-2.5"/>',
    x:'<path d="m6 6 12 12m0-12L6 18"/>',
    mail:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="M3 6l9 7 9-7"/>'
  };
  const icon = name => '<svg class="'+name+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+symbols[name]+'</svg>';

  class PDKCard extends HTMLElement {
    connectedCallback() {
      if (this.ctrl) return;
      this.ctrl = new AbortController();
      const listen = (el,type,fn) => el.addEventListener(type,fn,{signal:this.ctrl.signal});
      const root = this.shadowRoot || this.attachShadow({mode:'open'});
      root.innerHTML = `
        <style>${css}</style>
        <section class="page" aria-label="Digital business card">
          <div class="wrap"><div class="inner">
            <header class="toolbar">
              <a class="small" href="${home}">${icon('back')}Portfolio</a>
              <nav aria-label="Card options">
                <a class="circle download" title="Download business card (front and back PNGs in one ZIP)" aria-label="Download business card (front and back PNGs in one ZIP)" download="PDK_Business_Card_Both_Sides.zip" href="${assets.download}">${icon('down')}${this.hasAttribute('embedded') ? 'Download Business Card' : ''}</a>
                <button class="circle appearance" type="button" aria-label="Switch to light mode">${icon('sun')}</button>
              </nav>
            </header>
            <div class="stage">
              <div class="rotor">
                <div class="side front" aria-hidden="false">
                  <img class="art" alt="Pasidu Dilshan Kariyawasam. Instrumentation and Automation Undergraduate, University of Colombo. IoT, PLC and web design." decoding="async" fetchpriority="high">
                  <button type="button" class="hot qr" title="Enlarge portfolio QR code" aria-label="Enlarge portfolio QR code"></button>
                  <a class="hot tel" href="tel:${telephone}" aria-label="Call +94 75 643 8176" title="Call +94 75 643 8176"></a>
                  <a class="hot mail" href="mailto:${email}" aria-label="Email ${email}" title="Email ${email}"></a>
                  <a class="hot url" href="${home}" title="Open portfolio" aria-label="Open portfolio at pasidu-dilshan.vercel.app"></a>
                </div>
                <div class="side reverse" aria-hidden="true" inert>
                  <img class="art" alt="Scan to open Pasidu Dilshan Kariyawasam’s portfolio" decoding="async">
                  <a class="hot" href="${home}" title="Open portfolio" aria-label="Open pasidu-dilshan.vercel.app"></a>
                </div>
              </div>
            </div>
            <div class="actions">
              <a class="action primary" href="${this.hasAttribute('embedded') ? '/card/contact' : assets.contact}" download title="Save contact as vCard">${icon('contact')}Save contact</a>
              <button class="action flip" type="button" aria-pressed="false">${icon('qr')}Show QR</button>
              <button class="action share" type="button" title="Share portfolio">${icon('share')}Share</button>
            </div>
            <nav class="socials" aria-label="Profile links">
              <a class="text-link" href="${linkedin}" target="_blank" rel="noopener noreferrer">${icon('linkedin')}LinkedIn${icon('arrow')}</a>
              <a class="text-link" href="${github}" target="_blank" rel="noopener noreferrer">${icon('github')}GitHub${icon('arrow')}</a>
              <button class="text-link copy" type="button" aria-label="Copy portfolio link">${icon('link')}Copy link</button>
            </nav>
            <div class="status" role="status" aria-live="polite"></div>
            <dialog aria-labelledby="share-title">
              <header><h2 id="share-title">Share portfolio</h2><button class="circle close" type="button" aria-label="Close">${icon('x')}</button></header>
              <input readonly value="${home}" aria-label="Portfolio URL">
              <button class="action primary copy-dialog" type="button">${icon('copy')}Copy portfolio link</button>
              <a class="action email-share" href="mailto:?subject=${encodeURIComponent(fullName+' — Portfolio')}&amp;body=${encodeURIComponent(home)}">${icon('mail')}Share by email</a>
              <p class="message" role="status" hidden></p>
            </dialog>
          </div></div>
        </section>`;
      const $ = selector => root.querySelector(selector);
      const wrap=$('.wrap'), rotor=$('.rotor'), front=$('.front'), back=$('.reverse');
      const flip=$('.flip'), theme=$('.appearance'), dialog=$('dialog'), linkInput=$('input');
      const setMode = light => {
        this.setAttribute('appearance', light ? 'light' : 'dark');
        theme.innerHTML = icon(light?'moon':'sun');
        const label=light?'Switch to dark mode':'Switch to light mode';
        theme.setAttribute('aria-label',label);
        theme.title=label;
      };
      if (this.hasAttribute('embedded')) {
        const syncTheme = () => setMode(document.documentElement.dataset.theme === 'light');
        syncTheme();
        listen(window, 'pdk-theme-change', syncTheme);
      } else {
        let mode = this.getAttribute('appearance') || 'dark';
        try { mode = localStorage.getItem('pdk-card-appearance') || mode; } catch {}
        setMode(mode === 'light');
        listen(theme, 'click', () => {
          setMode(this.getAttribute('appearance') !== 'light');
          try { localStorage.setItem('pdk-card-appearance', this.getAttribute('appearance')); } catch {}
        });
      }
      let compact;
      const draw = (small) => {
        if (small===compact) return;
        compact=small;
        $('.front img').src = small ? assets.mobile : assets.front;
        $('.reverse img').src = small ? assets.mobileBack : assets.back;
      };
      const adapt=()=>draw(wrap.getBoundingClientRect().width<=619);
      adapt();
      this.resize = new ResizeObserver(adapt);
      this.resize.observe(wrap);
      listen(window,'beforeprint',()=>draw(false));
      listen(window,'afterprint',adapt);
      const toggle = turned => {
        rotor.classList.toggle('turned',turned);
        front.inert=turned; back.inert=!turned;
        front.setAttribute('aria-hidden',String(turned));
        back.setAttribute('aria-hidden',String(!turned));
        flip.setAttribute('aria-pressed',String(turned));
        flip.innerHTML=turned?icon('flip')+'Details':icon('qr')+'Show QR';
      };
      listen(flip,'click',()=>toggle(!rotor.classList.contains('turned')));
      listen($('.qr'),'click',()=>{flip.focus({preventScroll:true});toggle(true)});
      listen(root,'keydown',e=>{
        if(e.key==='Escape'&&!dialog.open&&rotor.classList.contains('turned')){
          toggle(false);
          flip.focus({preventScroll:true});
        }
      });
      const notify = msg => {
        clearTimeout(this.timer);
        $('.status').textContent=msg;
        this.timer=setTimeout(()=>{ $('.status').textContent=''; },2300);
      };
      const openShare = (manual=false) => {
        $('.message').hidden=!manual;
        $('.message').textContent=manual?'Select and copy the link above.':'';
        if(!dialog.open) dialog.showModal();
        linkInput.focus(); linkInput.select();
      };
      const copy = async () => {
        try {
          await navigator.clipboard.writeText(home);
          if(dialog.open) dialog.close();
          notify('Portfolio link copied');
        } catch {
          openShare(true);
          let success=false;
          try { success=document.execCommand('copy'); } catch {}
          if(success){ dialog.close(); notify('Portfolio link copied'); }
        }
      };
      listen($('.copy'),'click',copy);
      listen($('.copy-dialog'),'click',copy);
      listen($('.close'),'click',()=>dialog.close());
      listen(linkInput,'click',()=>linkInput.select());
      listen(dialog,'click',e=>{
        const r=dialog.getBoundingClientRect();
        if(e.target===dialog&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))dialog.close();
      });
      listen($('.share'),'click',async()=>{
        if(typeof navigator.share==='function'){
          try {
            await navigator.share({title:fullName, text:fullName+' — Instrumentation & Automation',url:home});
            return;
          } catch(e) { if(e && e.name==='AbortError')return; }
        }
        openShare();
      });
    }
    disconnectedCallback() {
      this.ctrl?.abort();
      this.ctrl=null;
      this.resize?.disconnect();
      clearTimeout(this.timer);
    }
  }
  customElements.define('pdk-business-card',PDKCard);
})();
