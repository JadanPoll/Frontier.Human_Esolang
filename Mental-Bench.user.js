// ==UserScript==
// @name         Mental Bench · Quick practice
// @namespace    https://github.com/JadanPoll/Frontier.Human_Esolang
// @version      0.9.1
// @description  Tap ∑ for a short mental drill without leaving the page.
// @match        https://*/*
// @match        http://*/*
// @exclude      https://raw.githack.com/JadanPoll/Frontier.Human_Esolang/*
// @run-at       document-idle
// @inject-into  content
// @grant        GM.getValue
// @grant        GM.setValue
// @grant        GM_getValue
// @grant        GM_setValue
// @noframes
// @updateURL    https://raw.githubusercontent.com/JadanPoll/Frontier.Human_Esolang/main/Mental-Bench.user.js
// @downloadURL  https://raw.githubusercontent.com/JadanPoll/Frontier.Human_Esolang/main/Mental-Bench.user.js
// ==/UserScript==
// Generated from Overlay.js and Bench.html with Build.py.
(() => {
  "use strict";
  if (top !== self || !document.body || document.getElementById("human-bench"))
    return;
  const host = document.createElement("div");
  host.id = "human-bench";
  host.style.cssText =
    "all:initial!important;position:fixed!important;inset:0 auto auto 0!important;width:0!important;height:0!important;margin:0!important;padding:0!important;border:0!important;background:transparent!important;overflow:visible!important;z-index:2147483647!important";
  const root = host.attachShadow({ mode: "closed" });
  const style = document.createElement("style");
  style.textContent = `
    :host{color-scheme:light}
    #open{border-radius:50%;position:fixed;left:12px;bottom:max(18px,env(safe-area-inset-bottom));width:42px;height:42px;box-shadow:0 2px 12px #1233;touch-action:none;padding:0;opacity:.68} #open:hover,#open:focus-visible,#open:active{opacity:1}
    dialog{position:fixed;inset:12px 12px auto auto;margin:0;border:none;padding:0;width:min(474px,calc(100vw - 24px));max-width:none;border-radius:16px;box-shadow:0 16px 70px #1233;color:#182f30;background:rgba(248,250,248,.87);-webkit-backdrop-filter:blur(5px);backdrop-filter:blur(5px);overflow:hidden;overscroll-behavior:contain;max-height:calc(100dvh - 24px)}
    dialog::backdrop{background:#102a300e}
    dialog iframe{display:block;width:100%;border:none;background:transparent;height:310px;max-height:calc(100dvh - 24px)}
  `;
  // Keep the very first pointer event in a separate document too. A shadow
  // root alone would still expose the composed click to document capture.
  const dock = document.createElement("iframe");
  dock.id = "open";
  dock.title = "Quick practice";
  dock.style.border = "0";
  root.append(style, dock);
  // Same non-modal browser top-layer launcher as Pocket. Do not reparent
  // the live host: doing so can reload the isolated practice/launcher iframes.
  document.documentElement.append(host);
  function raiseLauncher() {
    if (typeof host.showPopover !== "function") return;
    try {
      host.setAttribute("popover", "manual");
      if (!host.matches(":popover-open")) host.showPopover();
    } catch {
      host.removeAttribute("popover");
    }
  }
  raiseLauncher();
  window.addEventListener("pageshow", raiseLauncher);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) raiseLauncher();
  });
  const iconDoc = dock.contentDocument;
  iconDoc.body.style.cssText =
    "margin:0;overflow:hidden;background:transparent";
  const launcher = iconDoc.createElement("button");
  launcher.style.cssText =
    "display:block;width:42px;height:42px;font:600 19px system-ui;color:#065948;background:#e8f6ef;border:0;border-radius:50%;cursor:pointer;touch-action:none;user-select:none;-webkit-user-select:none";
  iconDoc.body.append(launcher);
  launcher.textContent = "∑";
  launcher.title = "Mental Bench · tap to practice, drag to move";
  launcher.setAttribute("aria-label", "Start Mental Bench");

  let drag,
    moved = false,
    previous;
  launcher.onpointerdown = (e) => {
    previous = document.activeElement;
    e.preventDefault();
    const r = dock.getBoundingClientRect();
    drag = { x: e.screenX, y: e.screenY, l: r.left, t: r.top };
    moved = false;
    launcher.setPointerCapture(e.pointerId);
  };
  launcher.onpointermove = (e) => {
    if (!drag) return;
    const dx = e.screenX - drag.x,
      dy = e.screenY - drag.y;
    if (!moved && Math.hypot(dx, dy) < 7) return;
    moved = true;
    Object.assign(dock.style, {
      bottom: "auto",
      left: Math.max(0, Math.min(innerWidth - 42, drag.l + dx)) + "px",
      top: Math.max(0, Math.min(innerHeight - 42, drag.t + dy)) + "px",
    });
  };
  launcher.onlostpointercapture = () => {
    drag = null;
  };
  window.addEventListener("resize", () => {
    if (
      dock.style.top &&
      (parseFloat(dock.style.top) > innerHeight - 42 ||
        parseFloat(dock.style.left) > innerWidth - 42)
    )
      Object.assign(dock.style, { top: "", left: "", bottom: "" });
  });
  // Load only preferences ahead of a tap so iOS can focus the answer synchronously.
  const read =
    typeof GM_getValue === "function"
      ? GM_getValue
      : typeof GM !== "undefined" && GM.getValue
        ? GM.getValue.bind(GM)
        : null;
  let initialPrefs,
    prefsRevision = 0;
  function refreshPrefs() {
    const revision = ++prefsRevision;
    if (read)
      Promise.resolve()
        .then(() => read("JadanPoll.HumanBench.v1.prefs"))
        .then((value) => {
          if (revision === prefsRevision) initialPrefs = value;
        })
        .catch(() => {});
  }
  refreshPrefs();
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) refreshPrefs();
  });
  window.addEventListener("pageshow", (e) => {
    if (e.persisted) refreshPrefs();
  });
  let launch;
  launcher.onclick = (e) => {
    if (moved && e.detail) {
      moved = false;
      return;
    }
    if (!launch) launch = mount();
    launch();
  };
  function mount() {
    const dialog = document.createElement("dialog");
    dialog.setAttribute("aria-label", "Mental Bench");
    root.append(dialog);
    // A blank browsing context isolates key events even from page capture listeners.
    // It never loads a remote URL or runs a script supplied by the host page.
    const frame = document.createElement("iframe");
    frame.title = "Mental Bench practice";
    dialog.append(frame);
    const doc = frame.contentDocument;
    doc.documentElement.style.cssText =
      "background:transparent;overscroll-behavior:contain;color-scheme:light";
    doc.body.style.cssText = "background:transparent;margin:0";
    const app = doc.body.attachShadow({ mode: "closed" });
    const nav = doc.createElement("nav");
    const title = document.createElement("span");
    const close = document.createElement("button");
    const settings = doc.createElement("button");
    settings.textContent = "⚙";
    settings.title = "Practice settings";
    settings.setAttribute("aria-label", "Practice settings");
    title.textContent = "Mental Bench · 0.9.1";
    close.textContent = "×";
    close.setAttribute("aria-label", "Return to page");
    nav.append(title, settings, close);
    app.append(nav);
    
    function appendLayout(parent,children){
      for(const child of children){
        if(typeof child==='string'){parent.append(child);continue}
        const [tag,attrs,nested]=child,el=document.createElement(tag);
        for(const [key,value] of Object.entries(attrs))el.setAttribute(key,value);
        appendLayout(el,nested);parent.append(el);
      }
    }
    appendLayout(app, [["style", {}, ["\n    * {\n      box-sizing: border-box;\n    }\n    :host {\n      margin: 0;\n      background: #f8faf8;\n      color: #182f30;\n      font: 17px system-ui;\n      font-variant-numeric: tabular-nums;\n    }\n    main {\n      width: min(92%, 510px);\n      margin: clamp(22px, 12vh, 120px) auto 32px;\n    }\n    h1 {\n      font-size: 38px;\n      letter-spacing: -1.7px;\n      margin: 12px 0 28px;\n    }\n    small,\n    summary,\n    #hint,\n    footer {\n      font-size: 14px;\n      color: #536969;\n    }\n    small {\n      display: block;\n    }\n    button,\n    select,\n    input,\n    textarea {\n      border: 1px solid #cddbd7;\n      border-radius: 12px;\n      padding: 12px;\n      font: inherit;\n      background: white;\n      color: inherit;\n      min-width: 0;\n    }\n    button,\n    summary,\n    select {\n      cursor: pointer;\n      touch-action: manipulation;\n    }\n    button:active {\n      transform: translateY(1px);\n    }\n    button.primary {\n      background: #006651;\n      color: white;\n      border-color: #006651;\n      font-weight: 600;\n      flex: 1;\n    }\n    label,\n    header,\n    form,\n    .row {\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n      gap: 9px;\n      margin: 12px 0;\n    }\n    select {\n      width: 62%;\n    }\n    summary {\n      padding: 10px 0;\n    }\n    details {\n      margin: 14px 0;\n    }\n    #start {\n      width: 100%;\n    }\n    footer {\n      text-align: center;\n      margin-top: 18px;\n    }\n    header {\n      font-weight: 600;\n    }\n    #adjust {\n      display: flex;\n      justify-content: center;\n      flex-wrap: wrap;\n      gap: 4px 14px;\n      margin: 4px 0;\n      color: #536969;\n      font-size: 13px;\n    }\n    #adjust span {\n      display: inline-flex;\n      align-items: center;\n      gap: 4px;\n    }\n    #adjust button {\n      padding: 4px 8px;\n      min-width: 32px;\n      min-height: 36px;\n      background: transparent;\n      font-size: 17px;\n    }\n    #clock {\n      color: #006651;\n    }\n    #question {\n      font: 600 clamp(24px, 6vw, 36px) / 1.32 system-ui;\n      white-space: pre-wrap;\n      margin: 12px 0;\n      overflow-wrap: anywhere;\n    }\n    #question.code {\n      font: 600 19px/1.28 monospace;\n      text-align: left;\n      display: inline-block;\n    }\n    #stage {\n      text-align: center;\n      margin: 6vh 0 20px;\n    }\n    #ask {\n      font-weight: 600;\n    }\n    #answer {\n      width: 100%;\n      font-size: 24px;\n      text-align: center;\n    }\n    #submit {\n      flex: 0 0 48px;\n      font-size: 22px;\n    }\n    main:has(#play.touch:not([hidden])) {\n      margin: 8px auto;\n    }\n    #play.touch #stage {\n      margin: 8px 0;\n    }\n    #play.touch #hint {\n      margin: 6px 0;\n    }\n    #play.touch #question {\n      margin: 6px 0;\n    }\n    #play.touch #form {\n      margin: 8px 0;\n    }\n    #play.touch #keys:not(:empty) {\n      margin-top: 6px;\n    }\n    #pad {\n      display: grid;\n      grid-template-columns: repeat(3, 1fr);\n      gap: 6px;\n    }\n    #pad button,\n    #keys button {\n      user-select: none;\n      -webkit-user-select: none;\n      -webkit-touch-callout: none;\n    }\n    #pad button {\n      height: clamp(46px, 8vh, 68px);\n      font: 500 25px system-ui;\n      padding: 0;\n    }\n    #pad button:active,\n    #keys button:active {\n      background: #d4eee5;\n    }\n    #pad button:last-child,\n    #pad button[data-key=\"Clear\"],\n    #pad button[data-key=\".\"] {\n      color: #006651;\n      background: #eaf4f0;\n    }\n    #pad button[data-key=\"Clear\"] {\n      font-size: 17px;\n    }\n    #pad[aria-disabled=\"true\"] {\n      opacity: 0.45;\n    }\n    #keys {\n      display: flex;\n      gap: 5px;\n      justify-content: center;\n    }\n    #keys button {\n      flex: 1;\n    }\n    #keys:empty {\n      display: none;\n    }\n    #hint {\n      text-align: center;\n      min-height: 1.5em;\n    }\n    #finish {\n      border: 0;\n      background: none;\n      color: #536969;\n      font-size: 14px;\n    }\n    article {\n      border-top: 1px solid #dbe4df;\n      padding: 12px 0;\n      white-space: pre-wrap;\n      overflow-wrap: anywhere;\n    }\n    textarea {\n      width: 100%;\n      min-height: 85px;\n      margin: 10px 0;\n    }\n    a {\n      color: #006651;\n    }\n    @media (max-height: 650px) {\n      main {\n        margin-top: 10px;\n      }\n      #stage {\n        margin: 8px 0;\n      }\n      #question.code {\n        font-size: 16px;\n      }\n    }\n    [hidden] {\n      display: none !important;\n    }\n    :focus-visible {\n      outline: 2px solid #00826d;\n      outline-offset: 3px;\n    }\n    main:has(#setup:not([hidden])) {\n      width: 100%;\n      margin: 0;\n    }\n    #setup {\n      display: grid;\n      grid-template-columns: clamp(188px, 22vw, 248px) minmax(0, 1fr);\n      height: 100vh;\n      height: 100dvh;\n      background: white;\n      color: #193330;\n      font-size: 16px;\n    }\n    #setup aside {\n      padding: 24px 14px;\n      overflow: auto;\n      background: #f3f6f5;\n      border-right: 1px solid #dfe7e4;\n      overscroll-behavior: contain;\n    }\n    .brand,\n    .heading,\n    .actions,\n    #families button {\n      display: flex;\n      align-items: center;\n    }\n    .brand {\n      gap: 10px;\n      font-size: 17px;\n      letter-spacing: -0.5px;\n      margin: 0 8px 28px;\n    }\n    .brand b {\n      display: grid;\n      place-items: center;\n      color: #fff;\n      background: #066652;\n      border-radius: 9px;\n      width: 31px;\n      height: 31px;\n      font-size: 18px;\n    }\n    #families button {\n      border: 0;\n      border-radius: 8px;\n      background: transparent;\n      color: #445956;\n      font-size: 15px;\n      text-align: left;\n      width: 100%;\n      padding: 0 11px;\n      min-height: 44px;\n      gap: 10px;\n      margin: 2px 0;\n    }\n    #families button:hover {\n      background: #e9efed;\n    }\n    #families button[aria-current=\"true\"] {\n      background: #dceee7;\n      color: #005a44;\n      font-weight: 650;\n    }\n    #families i {\n      width: 20px;\n      text-align: center;\n      font:\n        600 15px ui-monospace,\n        monospace;\n      opacity: 0.85;\n    }\n    #families span {\n      margin-left: auto;\n      font-size: 12px;\n      color: #006651;\n      font-weight: 650;\n    }\n    #families #tab-timing {\n      margin-top: 24px;\n    }\n    #bar #mix {\n      max-height: 4.2em;\n      overflow: auto;\n    }\n    #setup #history button {\n      border: 0;\n      border-bottom: 1px solid #e4ebe7;\n      border-radius: 0;\n      background: transparent;\n    }\n    #setup #history button:hover {\n      background: #f2f8f5;\n    }\n    #setup #history small {\n      margin-top: 4px;\n    }\n    #workspace {\n      display: flex;\n      flex-direction: column;\n      min-width: 0;\n      min-height: 0;\n    }\n    #workspaceBody {\n      overflow: auto;\n      overscroll-behavior: contain;\n      flex: 1;\n      padding: clamp(20px, 6vh, 65px) clamp(18px, 5vw, 80px) 30px;\n    }\n    .heading,\n    #familyBody,\n    #bar > * {\n      max-width: 640px;\n      margin-inline: auto;\n    }\n    .heading {\n      justify-content: space-between;\n      gap: 8px;\n      margin-bottom: 26px;\n    }\n    #familyTitle {\n      font-size: clamp(23px, 3vw, 32px);\n      line-height: 1.15;\n      letter-spacing: -1px;\n      margin: 0;\n    }\n    #clear {\n      padding: 6px 0;\n      border: 0;\n      background: none;\n      color: #096651;\n      font-size: 14px;\n      min-height: 38px;\n      flex-shrink: 0;\n    }\n    #clear:disabled {\n      opacity: 0.45;\n    }\n    #setup label {\n      margin: 12px 0;\n      min-height: 40px;\n    }\n    #setup .choices {\n      display: flex;\n      flex-wrap: wrap;\n      gap: 6px 18px;\n    }\n    #setup .choices label {\n      justify-content: flex-start;\n      cursor: pointer;\n      gap: 8px;\n      margin: 0;\n      min-height: 40px;\n      touch-action: manipulation;\n    }\n    #setup .choices label:has(:checked) {\n      font-weight: 600;\n      color: #006651;\n    }\n    #setup input[type=\"checkbox\"] {\n      width: 19px;\n      height: 19px;\n      margin: 0;\n      padding: 0;\n      accent-color: #006651;\n    }\n    #setup .bounds {\n      display: grid;\n      grid-template-columns: 1fr auto 1fr auto 1fr auto 1fr;\n      gap: 7px;\n      align-items: center;\n      max-width: 430px;\n      margin: 8px 0;\n      color: #607571;\n    }\n    #setup .bounds b {\n      color: #193330;\n      font-size: 20px;\n      text-align: center;\n    }\n    #setup .bounds input,\n    #setup select {\n      font-size: 16px;\n      border-radius: 7px;\n      min-height: 38px;\n      padding: 5px 8px;\n    }\n    #setup .bounds input {\n      text-align: center;\n      width: 100%;\n      appearance: textfield;\n      padding-inline: 1px;\n    }\n    #setup .bounds input::-webkit-inner-spin-button {\n      appearance: none;\n    }\n    .rule {\n      margin: 20px 0 12px;\n      border-top: 1px solid #e6ebe9;\n    }\n    #setup select {\n      width: auto;\n      max-width: 67%;\n    }\n    #setup small {\n      line-height: 1.5;\n      margin-top: 14px;\n    }\n    #bar {\n      border-top: 1px solid #e4ebe7;\n      padding: 14px clamp(18px, 5vw, 80px)\n        max(18px, env(safe-area-inset-bottom));\n      background: #fff;\n    }\n    #mix {\n      font-size: 14px;\n      line-height: 1.4;\n      color: #526964;\n      margin-bottom: 10px;\n      overflow-wrap: anywhere;\n    }\n    #mix:empty,\n    #intro:empty {\n      display: none;\n    }\n    #setup #intro {\n      font-size: 14px;\n      color: #924110;\n      margin-block: 0 8px;\n    }\n    #setup input:invalid {\n      border-color: #ad4820;\n    }\n    #setup .actions {\n      justify-content: space-between;\n      gap: 12px;\n    }\n    #setup #durationRow {\n      margin: 0;\n      font-size: 14px;\n    }\n    #setup #duration {\n      max-width: none;\n    }\n    #setup #start {\n      flex: 0 1 158px;\n      min-height: 44px;\n      padding: 10px;\n      border-radius: 9px;\n    }\n    #start:disabled {\n      opacity: 0.45;\n      cursor: default;\n    }\n    #version {\n      font-size: 12px;\n    }\n    #warning:not(:empty) {\n      padding: 8px;\n      background: #fff1d8;\n      color: #694400;\n    }\n    #hint.good {\n      color: #006651;\n    }\n    #hint.miss,\n    .incorrect {\n      color: #9a4419;\n    }\n    #play #keys button {\n      min-height: 44px;\n    }\n    #play.operators #answer,\n    #play.operators #submit {\n      position: absolute;\n      opacity: 0;\n      width: 1px;\n      height: 1px;\n      padding: 0;\n      border: none;\n      pointer-events: none;\n    }\n    #play.operators #form {\n      margin: 0;\n      justify-content: center;\n      order: 2;\n    }\n    #play.operators #skip {\n      background: transparent;\n      border: none;\n      color: #536969;\n    }\n    #play.operators #keys {\n      font-size: 24px;\n    }\n    #play.operators {\n      display: flex;\n      flex-direction: column;\n    }\n    #play.operators #hint {\n      order: 3;\n    }\n    #done h1 {\n      margin: 8px 0;\n    }\n    #done details {\n      border-top: 1px solid #dce5e0;\n      margin: 4px 0;\n    }\n    #done summary {\n      color: #23443c;\n      font-size: 16px;\n      padding: 13px 0;\n    }\n    #done #review .row button {\n      font-size: 14px;\n      padding: 9px;\n    }\n    #items small {\n      margin-top: 4px;\n    }\n    #history button {\n      text-align: left;\n      margin: 4px 0;\n      width: 100%;\n      font-size: 15px;\n    }\n    #history small {\n      margin-top: 4px;\n    }\n    @media (max-width: 670px) {\n      #setup {\n        grid-template-columns: 108px minmax(0, 1fr);\n        font-size: 15px;\n      }\n      #setup aside {\n        padding: 12px 5px;\n      }\n      .brand {\n        font-size: 13px;\n        margin: 4px 2px 18px;\n        justify-content: center;\n      }\n      .brand b,\n      #families i {\n        display: none;\n      }\n      #families button {\n        font-size: 13px;\n        padding: 0 5px;\n        gap: 2px;\n        line-height: 1.2;\n      }\n      #families span {\n        font-size: 11px;\n      }\n      #workspaceBody {\n        padding: 14px 12px 20px;\n      }\n      .heading {\n        margin-bottom: 14px;\n        flex-wrap: wrap;\n        gap: 2px 7px;\n      }\n      #familyTitle {\n        font-size: 20px;\n      }\n      #clear {\n        font-size: 13px;\n      }\n      #setup .choices {\n        gap: 0 12px;\n      }\n      #setup .bounds {\n        gap: 3px;\n      }\n      #setup label:not(#durationRow) {\n        flex-wrap: wrap;\n        gap: 5px;\n      }\n      #setup select:not(#duration) {\n        max-width: 100%;\n        width: 100%;\n      }\n      #bar {\n        padding: 10px 12px max(12px, env(safe-area-inset-bottom));\n      }\n      #setup #durationRow {\n        font-size: 0;\n        gap: 0;\n      }\n      #mix {\n        font-size: 12px;\n        max-height: 3em;\n        overflow: auto;\n      }\n      #setup #start {\n        flex: 1;\n      }\n    }\n    @media (max-width: 400px) {\n      #setup {\n        grid-template-columns: 94px minmax(0, 1fr);\n      }\n      #families button {\n        font-size: 12px;\n        padding-inline: 3px;\n      }\n      #setup .bounds {\n        grid-template-columns: 1fr auto 1fr;\n      }\n      #setup .bounds b {\n        grid-column: 1/-1;\n        font-size: 15px;\n      }\n      #setup .bounds input {\n        min-height: 32px;\n      }\n      .rule {\n        margin: 10px 0 6px;\n      }\n    }\n    #setup .moneyHeader {\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n      color: #536969;\n      font-size: 14px;\n    }\n    #setup #allMoney {\n      color: #006651;\n      border: 0;\n      padding: 8px 0;\n      background: none;\n    }\n    #setup #moneyTypes {\n      display: block;\n    }\n    #setup #moneyTypes label {\n      display: grid;\n      grid-template-columns: auto 1fr auto;\n      gap: 3px 10px;\n      border-bottom: 1px solid #e5ece9;\n      min-height: 45px;\n      padding: 6px 0;\n    }\n    #setup #moneyTypes small {\n      margin: 0;\n      font-weight: 400;\n      font-size: 13px;\n    }\n    @media (max-width: 670px) {\n      #setup #moneyTypes label {\n        grid-template-columns: auto 1fr;\n      }\n      #moneyTypes input {\n        grid-row: 1/3;\n      }\n      #moneyTypes small {\n        grid-column: 2;\n      }\n    }\n    #beats {\n      display: flex;\n      gap: 5px;\n      justify-content: center;\n    }\n    #beats:not(:empty) {\n      margin: 12px auto 18px;\n    }\n    #beats i {\n      width: 26px;\n      height: 5px;\n      border-radius: 4px;\n      background: #dbe4e2;\n    }\n    #beats i.seen {\n      background: #99c9bb;\n    }\n    #beats i.active {\n      background: #006651;\n      transform: scaleY(1.7);\n    }\n    #question.gap {\n      visibility: hidden;\n    }\n    #question.answerPhase {\n      color: #006651;\n    }\n    #setup .variants {\n      margin: 14px 0 0;\n      border-top: 1px solid #dbe4e2;\n      padding-top: 10px;\n    }\n    #setup .variants small {\n      margin: 0 0 6px;\n    }\n    #setup .variants div {\n      display: flex;\n      gap: 6px;\n      flex-wrap: wrap;\n    }\n    #setup .variants button {\n      padding: 6px 11px;\n      min-height: 37px;\n      border-radius: 8px;\n      font-size: 14px;\n    }\n    #setup .variants button[aria-pressed=\"true\"] {\n      color: #005741;\n      background: #dceee7;\n      border-color: #94c5b5;\n      font-weight: 600;\n    }\n    #setup .variants button[aria-pressed=\"true\"]::before {\n      content: \"✓ \";\n      font-size: 12px;\n    }\n    @media (prefers-reduced-motion: no-preference) {\n      #question.arrive {\n        animation: arrive 0.14s ease-out;\n      }\n      @keyframes arrive {\n        from {\n          opacity: 0.32;\n          transform: translateY(4px);\n        }\n        to {\n          opacity: 1;\n          transform: none;\n        }\n      }\n    }\n  "]], ["main", {}, [["section", {"id": "setup"}, [["aside", {}, [["div", {"class": "brand"}, [["b", {}, ["∑"]], ["strong", {}, ["Mental Bench"]]]], ["div", {"id": "families", "role": "navigation", "aria-label": "Practice families"}, []]]], ["div", {"id": "workspace"}, [["div", {"id": "workspaceBody"}, [["div", {"class": "heading"}, [["h1", {"id": "familyTitle"}, ["Arithmetic"]], ["button", {"id": "clear", "type": "button"}, ["Clear mix"]]]], ["div", {"id": "familyBody"}, [["section", {"id": "pane-math", "hidden": ""}, [["div", {"class": "choices"}, [["label", {}, [["input", {"type": "checkbox", "id": "add", "value": "Add", "checked": ""}, []], "Add"]], ["label", {}, [["input", {"type": "checkbox", "id": "sub", "value": "Subtract", "checked": ""}, []], "Subtract"]]]], ["div", {"class": "bounds", "id": "aBounds"}, [["input", {"type": "number", "inputmode": "numeric", "min": "0", "max": "99999", "step": "1", "required": "", "id": "a0", "aria-label": "+ left minimum", "value": "2"}, []], "–", ["input", {"type": "number", "inputmode": "numeric", "min": "0", "max": "99999", "step": "1", "required": "", "id": "a1", "aria-label": "+ left maximum", "value": "100"}, []], ["b", {}, ["+"]], ["input", {"type": "number", "inputmode": "numeric", "min": "0", "max": "99999", "step": "1", "required": "", "id": "a2", "aria-label": "+ right minimum", "value": "2"}, []], "–", ["input", {"type": "number", "inputmode": "numeric", "min": "0", "max": "99999", "step": "1", "required": "", "id": "a3", "aria-label": "+ right maximum", "value": "100"}, []]]], ["div", {"class": "rule"}, []], ["div", {"class": "choices"}, [["label", {}, [["input", {"type": "checkbox", "id": "mul", "value": "Multiply", "checked": ""}, []], "Multiply"]], ["label", {}, [["input", {"type": "checkbox", "id": "div", "value": "Divide", "checked": ""}, []], "Divide"]]]], ["div", {"class": "bounds", "id": "mBounds"}, [["input", {"type": "number", "inputmode": "numeric", "min": "0", "max": "99999", "step": "1", "required": "", "id": "m0", "aria-label": "× left minimum", "value": "12"}, []], "–", ["input", {"type": "number", "inputmode": "numeric", "min": "0", "max": "99999", "step": "1", "required": "", "id": "m1", "aria-label": "× left maximum", "value": "20"}, []], ["b", {}, ["×"]], ["input", {"type": "number", "inputmode": "numeric", "min": "1", "max": "99999", "step": "1", "required": "", "id": "m2", "aria-label": "× right minimum", "value": "2"}, []], "–", ["input", {"type": "number", "inputmode": "numeric", "min": "1", "max": "99999", "step": "1", "required": "", "id": "m3", "aria-label": "× right maximum", "value": "12"}, []]]], ["small", {"id": "reverse"}, []]]], ["section", {"id": "pane-money", "hidden": ""}, [["div", {"class": "moneyHeader"}, ["Question types", ["button", {"id": "allMoney", "type": "button"}, ["Select all"]]]], ["div", {"class": "choices", "id": "moneyTypes"}, [["label", {}, [["input", {"type": "checkbox", "id": "cash0", "value": "Convert units"}, []], ["span", {}, ["Convert units"]], ["small", {}, ["$1.2B → M"]]]], ["label", {}, [["input", {"type": "checkbox", "id": "cash1", "value": "Percent of amount"}, []], ["span", {}, ["Percent of amount"]], ["small", {}, ["15% of $80M"]]]], ["label", {}, [["input", {"type": "checkbox", "id": "cash2", "value": "Find the percent"}, []], ["span", {}, ["Find the percent"]], ["small", {}, ["$7M out of $2B"]]]], ["label", {}, [["input", {"type": "checkbox", "id": "cash3", "value": "Per person"}, []], ["span", {}, ["Per person"]], ["small", {}, ["$3B ÷ 150M people"]]]], ["label", {}, [["input", {"type": "checkbox", "id": "cash4", "value": "Add mixed units"}, []], ["span", {}, ["Add mixed units"]], ["small", {}, ["$2.4B + $85M"]]]], ["label", {}, [["input", {"type": "checkbox", "id": "cash5", "value": "Before growth"}, []], ["span", {}, ["Before growth"]], ["small", {}, ["$96M after +20%"]]]], ["label", {}, [["input", {"type": "checkbox", "id": "cash6", "value": "Fractional percent"}, []], ["span", {}, ["Fractional percent"]], ["small", {}, ["0.4% of $3B"]]]]]], ["small", {}, ["Use the requested unit or type K, M or B. For $2M, enter 2M,\n                2000k or 0.002b."]]]], ["section", {"id": "pane-memory", "hidden": ""}, [["div", {"class": "choices"}, [["label", {}, [["input", {"type": "checkbox", "id": "chain", "value": "Chain"}, []], "Chain"]], ["label", {}, [["input", {"type": "checkbox", "id": "register", "value": "Registers"}, []], "Registers"]]]], ["label", {"id": "chainSetRow"}, ["Chain", ["select", {"id": "chainSet"}, [["option", {"value": "1"}, ["2 updates"]], ["option", {"value": "2", "selected": ""}, ["3 updates"]], ["option", {"value": "3"}, ["4 updates"]]]]]], ["label", {"id": "regSetRow"}, ["Registers", ["select", {"id": "regSet"}, [["option", {"value": "1"}, ["2 values · 2 updates"]], ["option", {"value": "2", "selected": ""}, ["2 values · 3 updates"]], ["option", {"value": "3"}, ["3 values · 4 updates"]]]]]], ["label", {"id": "opsRow"}, ["Updates", ["select", {"id": "ops"}, [["option", {"value": "+", "selected": ""}, ["Add"]], ["option", {"value": "−", "selected": ""}, ["Subtract"]], ["option", {"value": "×", "selected": ""}, ["Double"]]]]]], ["small", {"id": "sequenceHelp"}, []], ["small", {}, ["Chain updates one value. Registers asks you to track\n                several."]]]], ["section", {"id": "pane-puzzles", "hidden": ""}, [["div", {"class": "choices"}, [["label", {}, [["input", {"type": "checkbox", "id": "op", "value": "Missing operator"}, []], "Missing operator"]], ["label", {}, [["input", {"type": "checkbox", "id": "make", "value": "Make 24"}, []], "Make\n                  24"]]]], ["label", {"id": "opSetRow"}, ["Clue", ["select", {"id": "opSet"}, [["option", {"value": "1"}, ["Small · full result"]], ["option", {"value": "2", "selected": ""}, ["Up to 100 · last digit"]], ["option", {"value": "3"}, ["Up to 1000 · last two digits"]]]]]], ["label", {"id": "missingRow"}, ["Missing signs", ["select", {"id": "missing"}, [["option", {"value": "+", "selected": ""}, ["+"]], ["option", {"value": "−", "selected": ""}, ["−"]], ["option", {"value": "×", "selected": ""}, ["×"]], ["option", {"value": "÷", "selected": ""}, ["÷"]]]]]], ["label", {"id": "makeSetRow"}, ["Make 24", ["select", {"id": "makeSet"}, [["option", {"value": "1"}, ["Sums & products"]], ["option", {"value": "2", "selected": ""}, ["Grouping & subtraction"]], ["option", {"value": "3"}, ["Fractional steps"]]]]]], ["small", {}, ["For Make 24, use each of the four numbers once."]]]], ["section", {"id": "pane-code", "hidden": ""}, [["div", {"class": "choices"}, [["label", {}, [["input", {"type": "checkbox", "id": "rv", "value": "RISC-V"}, []], "RISC-V"]], ["label", {}, [["input", {"type": "checkbox", "id": "intel", "value": "x86"}, []], "x86"]], ["label", {}, [["input", {"type": "checkbox", "id": "mos", "value": "6502"}, []], "6502"]]]], ["label", {"id": "wordSetRow"}, ["RISC-V", ["select", {"id": "wordSet"}, [["option", {"value": "1"}, ["Two registers"]], ["option", {"value": "2", "selected": ""}, ["Shifts & XOR"]], ["option", {"value": "3"}, ["Loops · 2–5 passes"]]]]]], ["label", {"id": "x86SetRow"}, ["x86", ["select", {"id": "x86Set"}, [["option", {"value": "1"}, ["Two registers"]], ["option", {"value": "2", "selected": ""}, ["Shifts & XOR"]], ["option", {"value": "3"}, ["Loops · 2–5 passes"]]]]]], ["label", {"id": "byteSetRow"}, ["6502", ["select", {"id": "byteSet"}, [["option", {"value": "1"}, ["A & X"]], ["option", {"value": "2", "selected": ""}, ["XOR & carry"]], ["option", {"value": "3"}, ["Loops · 2–6 passes"]]]]]], ["small", {}, ["Enter registers in hex and carry as 0 or 1."]]]], ["section", {"id": "pane-hex", "hidden": ""}, [["div", {"class": "choices"}, [["label", {}, [["input", {"type": "checkbox", "id": "hexMode", "value": "Hex"}, []], "Hex"]]]], ["label", {"id": "hexSetRow"}, ["Decimal range", ["select", {"id": "hexSet"}, [["option", {"value": "1"}, ["1–15"]], ["option", {"value": "2", "selected": ""}, ["1–255"]], ["option", {"value": "3"}, ["1–4095"]]]]]], ["label", {"id": "directionRow"}, ["Direction", ["select", {"id": "direction"}, [["option", {"value": "1", "selected": ""}, ["Hex → decimal"]], ["option", {"value": "2", "selected": ""}, ["Decimal → hex"]]]]]], ["small", {}, ["Choose one or both directions."]]]], ["section", {"id": "pane-timing", "hidden": ""}, [["label", {"id": "flashRow"}, ["Default prompt exposure", ["select", {"id": "flash"}, [["option", {"value": "0"}, ["Until answered"]], ["option", {"value": "3000"}, ["3 s"]], ["option", {"value": "1500"}, ["1.5 s"]], ["option", {"value": "750"}, ["750 ms"]], ["option", {"value": "400"}, ["400 ms"]]]]]], ["label", {}, ["Default sequence pace", ["select", {"id": "stepMs"}, [["option", {"value": "3000"}, ["3 s"]], ["option", {"value": "1500", "selected": ""}, ["1.5 s"]], ["option", {"value": "750"}, ["750 ms"]], ["option", {"value": "400"}, ["400 ms"]]]]]], ["label", {}, ["Default operand size", ["select", {"id": "width"}, [["option", {"value": "0"}, ["Use drill settings"]], ["option", {"value": "1"}, ["1 digit"]], ["option", {"value": "2"}, ["2 digits"]], ["option", {"value": "3"}, ["3 digits"]]]]]], ["label", {"id": "lagRow"}, ["Recall lag", ["select", {"id": "lag"}, [["option", {"value": "0", "selected": ""}, ["None"]], ["option", {"value": "1"}, ["1 answer back"]], ["option", {"value": "2"}, ["2 answers back"]], ["option", {"value": "3"}, ["Mix 1 and 2 back"]]]]]], ["details", {"id": "savedDrills", "hidden": ""}, [["summary", {}, ["Drill adjustments"]], ["div", {"id": "savedList"}, []]]], ["small", {"id": "recallHelp"}, []], ["small", {}, ["Flash and recall apply across your mix. Clear all modes and set\n                a lag for recall alone."]]]], ["section", {"id": "pane-past", "hidden": ""}, [["div", {"id": "history"}, []], ["small", {"id": "emptyHistory"}, ["Your last 20 rounds will appear here."]], ["small", {"id": "version"}, []]]]]]]], ["div", {"id": "bar"}, [["p", {"id": "intro", "role": "status"}, []], ["div", {"id": "mix"}, []], ["div", {"class": "actions"}, [["label", {"id": "durationRow"}, ["Duration", ["select", {"id": "duration"}, [["option", {"value": "30"}, ["30 s"]], ["option", {"value": "60"}, ["60 s"]], ["option", {"selected": "", "value": "120"}, ["120 s"]], ["option", {"value": "300"}, ["300 s"]]]]]], ["button", {"class": "primary", "id": "start"}, ["Start"]]]]]]]]]], ["section", {"hidden": "", "id": "play"}, [["header", {}, [["span", {"id": "clock"}, []], ["button", {"id": "finish"}, ["End round"]], ["span", {"id": "score"}, []]]], ["div", {"id": "adjust"}, [["span", {}, [["button", {"type": "button", "id": "slower", "aria-label": "Slower"}, ["−"]], ["output", {"id": "paceLabel"}, []], ["button", {"type": "button", "id": "faster", "aria-label": "Faster"}, ["+"]]]], ["span", {"id": "sizeControls"}, [["button", {"type": "button", "id": "smaller", "aria-label": "Smaller operands"}, ["−"]], ["output", {"id": "sizeLabel"}, []], ["button", {"type": "button", "id": "larger", "aria-label": "Larger operands"}, ["+"]]]]]], ["div", {"id": "stage"}, [["small", {"id": "kind"}, []], ["div", {"id": "beats", "aria-hidden": "true"}, []], ["div", {"id": "question"}, []], ["div", {"id": "ask"}, []]]], ["form", {"id": "form"}, [["input", {"id": "answer", "aria-label": "Answer", "autocomplete": "off", "autocorrect": "off", "spellcheck": "false", "enterkeyhint": "go"}, []], ["button", {"id": "submit", "hidden": "", "aria-label": "Submit"}, ["↵"]], ["button", {"type": "button", "id": "skip"}, ["Skip"]]]], ["div", {"id": "pad", "role": "group", "aria-label": "Number pad", "hidden": ""}, []], ["div", {"id": "keys"}, []], ["p", {"id": "hint", "role": "status"}, []]]], ["section", {"hidden": "", "id": "done"}, [["small", {"id": "label"}, []], ["h1", {"id": "total"}, []], ["p", {"id": "summary"}, []], ["div", {"class": "row"}, [["button", {"class": "primary", "id": "again"}, ["Play again"]], ["button", {"id": "back"}, ["Settings"]]]], ["details", {"id": "review"}, [["summary", {}, ["What did you notice?"]], ["textarea", {"id": "note", "placeholder": "What did it feel like? Where, if anywhere, was there friction?"}, []], ["div", {"class": "row"}, [["button", {"id": "copy"}, ["Copy .human"]], ["button", {"id": "save"}, ["Save round (.json)"]]]], ["small", {"id": "status"}, []]]], ["details", {"id": "attempts"}, [["summary", {"id": "attemptTitle"}, ["Review answers"]], ["label", {"id": "missFilter", "hidden": ""}, [["input", {"id": "missOnly", "type": "checkbox"}, []], "Missed and skipped only"]], ["div", {"id": "items"}, []]]]]], ["small", {"id": "warning"}, []]]]]);
    const compact = document.createElement("style");
    compact.textContent =
      ":host{background:transparent}nav{display:flex;align-items:center;gap:6px;padding:6px 10px;font:13px system-ui;color:#425b57}nav button{padding:7px 12px;background:#e8f6ef;color:#065948;border:0}nav span{flex:1}main{margin:0 auto;padding:4px 0 16px}main:has(#setup:not([hidden])){padding:0;margin:0}#setup{height:var(--available,430px);background:transparent}#setup aside{background:#edf4f1ab}#setup .brand{display:none}#bar{background:#ffffff91}#setup #familyTitle{font-size:19px}#stage{margin:8px 0}#play header{gap:8px}#play.touch #stage{margin:8px 0}#play #hint{min-height:1.2em}h1{font-size:26px;margin:8px 0}#question{font-size:25px}#question.code{font-size:16px}#hint{margin:6px 0}#keys button{padding:9px 4px}#pad button{height:48px}select{width:60%}";
    app.append(compact);
    const size = () => {
      if (!dialog.open) return;
      const viewport = window.visualViewport;
      const cap = Math.max(
        120,
        Math.floor((viewport?.height || innerHeight) - 24),
      );
      dialog.style.top = 12 + (viewport?.offsetTop || 0) + "px";
      const available = Math.max(90, cap - nav.offsetHeight - 2);
      doc.body.style.setProperty("--available", available + "px");
      if (!app.getElementById("setup").hidden) {
        frame.style.height = cap + "px";
        return;
      }
      const h = Math.min(
        cap,
        Math.ceil(
          nav.offsetHeight + app.querySelector("main").offsetHeight + 2,
        ),
      );
      if (h > 0) frame.style.height = h + "px";
    };
    const observer = new ResizeObserver(size);
    observer.observe(app.querySelector("main"));
    new MutationObserver(size).observe(app.getElementById("setup"), {
      attributes: true,
      attributeFilter: ["hidden"],
    });
    window.visualViewport?.addEventListener("resize", size);
    window.addEventListener("resize", size);
    doc.addEventListener(
      "keydown",
      (e) => {
        if (e.key === "Escape" && !e.isComposing) {
          e.preventDefault();
          exit();
          return;
        }
        if (e.key === "Tab") {
          const list = [
            ...app.querySelectorAll(
              "input,textarea,button,select,summary,a[href]",
            ),
          ].filter(
            (el) =>
              !el.disabled && el.tabIndex >= 0 && el.getClientRects().length,
          );
          const idx = list.indexOf(app.activeElement);
          if (
            list.length &&
            (idx < 0 ||
              (e.shiftKey && idx === 0) ||
              (!e.shiftKey && idx === list.length - 1))
          ) {
            e.preventDefault();
            list[e.shiftKey ? list.length - 1 : 0].focus();
          }
        }
      },
      true,
    );
    app.addEventListener("pointerdown", (e) => {
      if (
        running &&
        ready &&
        !e
          .composedPath()
          .some((el) => el.matches?.("input,textarea,button,select,a,summary"))
      ) {
        e.preventDefault();
        input.focus();
      }
    });
    for (const type of [
      "keydown",
      "keypress",
      "keyup",
      "beforeinput",
      "input",
      "paste",
      "copy",
      "click",
      "pointerdown",
    ])
      dialog.addEventListener(type, (e) => e.stopPropagation());
    const cache = new Map();
    let restorePending = false;
    if (initialPrefs) cache.set("JadanPoll.HumanBench.v1.prefs", initialPrefs);
    const storage = {
      getItem: (key) => cache.get(key),
      setItem(key, value) {
        cache.set(key, value);
        if (key === prefix + "prefs") {
          prefsRevision++;
          initialPrefs = value;
        }
        // Do not overwrite shared history before an asynchronous manager read.
        if (key === prefix + "rounds" && restorePending) return;
        if (typeof GM_setValue === "function") GM_setValue(key, value);
        else if (typeof GM !== "undefined" && GM.setValue)
          Promise.resolve(GM.setValue(key, value)).catch(() => {
            $("warning").textContent =
              "Save unavailable. Export before leaving.";
          });
        else $("warning").textContent = "Session only · export before leaving.";
      },
    };
        const $ = (id) => app.getElementById(id),
      rand = (a, b) => a + Math.floor(Math.random() * (b - a + 1)),
      pick = (a) => a[rand(0, a.length - 1)],
      digits = (n) => String(n).length;
    const hex = (n) => n.toString(16).toUpperCase().padStart(2, "0"),
      version = "0.9.0";
    $("version").textContent =
      "v" + version + "   ·   " + ("installed" || "direct copy");
    const cashIds = Array.from({ length: 7 }, (_, i) => "cash" + i);
    const cashModes = cashIds.map((id) => $(id).value);
    const choices = [
      "add",
      "sub",
      "mul",
      "div",
      ...cashIds,
      "hexMode",
      "op",
      "make",
      "chain",
      "register",
      "rv",
      "intel",
      "mos",
    ];
    const tuning = {
      hexSet: ["hexMode"],
      opSet: ["op"],
      missing: ["op"],
      makeSet: ["make"],
      chainSet: ["chain"],
      regSet: ["register"],
      wordSet: ["rv"],
      x86Set: ["intel"],
      direction: ["hexMode"],
      ops: ["chain", "register"],
      byteSet: ["mos"],
    };
    const ranges = ["a0", "a1", "a2", "a3", "m0", "m1", "m2", "m3"];
    const controls = ["duration", "flash", "stepMs", "width", "lag", ...ranges];
    const checked = () =>
      choices.filter((id) => $(id).checked).map((id) => $(id).value);
    // Preserve old single selections, then shuffle each active set independently.
    const variants = {};
    function selectVariants(key, values) {
      const group = variants[key],
        valid = group.buttons.filter((b) => values.includes(b.value));
      for (const b of group.buttons)
        b.setAttribute(
          "aria-pressed",
          String((valid.length ? valid : group.defaults).includes(b)),
        );
    }
    function selected(key) {
      return variants[key].buttons
        .filter((b) => b.getAttribute("aria-pressed") === "true")
        .map((b) => b.value);
    }
    for (const key of Object.keys(tuning)) {
      const src = $(key),
        row = $(key + "Row"),
        panel = doc.createElement("div"),
        title = doc.createElement("small"),
        line = doc.createElement("div");
      panel.className = "variants";
      panel.id = row.id;
      panel.setAttribute("role", "group");
      title.textContent = row.firstChild.textContent.trim();
      title.id = key + "Title";
      panel.setAttribute("aria-labelledby", title.id);
      const buttons = [],
        defaults = [];
      variants[key] = { buttons, defaults };
      for (const choice of src.options) {
        const b = doc.createElement("button");
        b.type = "button";
        b.textContent = choice.textContent;
        b.value = choice.value;
        if (choice.defaultSelected) defaults.push(b);
        b.setAttribute("aria-pressed", String(choice.defaultSelected));
        b.onclick = () => {
          const list = selected(key);
          if (list.length === 1 && list[0] === b.value) return;
          b.setAttribute("aria-pressed", String(!list.includes(b.value)));
        };
        buttons.push(b);
        line.append(b);
      }
      panel.append(title, line);
      row.replaceWith(panel);
    }
    let bag = [],
      pools = new Map(),
      activeLag = 0;
    function draw(key, values) {
      if (!pools.get(key)?.length) pools.set(key, [...values]);
      const pool = pools.get(key);
      return pool.splice(rand(0, pool.length - 1), 1)[0];
    }
    function nextLag(cfg) {
      return +cfg.lag === 3 ? draw("lag", [1, 2]) : +cfg.lag;
    }

    let historyList = [],
      current,
      q,
      memory = [],
      running = false,
      timer,
      reveal,
      started,
      deadline,
      roundStarted,
      ready,
      answerOpened;
    const prefix = "JadanPoll.HumanBench.v1.";
    function persist(key, data) {
      try {
        storage.setItem(prefix + key, JSON.stringify(data));
      } catch {
        $("warning").textContent =
          "Local save unavailable. Export your round before leaving.";
      }
    }
    // Defaults come from setup. Live adjustments belong to a single drill.
    let drillSettings = {};
    function settingsFor(mode, config) {
      return { ...config, ...config.drills?.[mode] };
    }
    function renderDrillSettings() {
      const list = $("savedList");
      list.replaceChildren();
      $("savedDrills").hidden = !Object.keys(drillSettings).length;
      for (const [mode, overrides] of Object.entries(drillSettings)) {
        const row = doc.createElement("div"),
          label = doc.createElement("span"),
          reset = doc.createElement("button");
        row.className = "row";
        label.textContent =
          mode +
          " · " +
          Object.entries(overrides)
            .map(([id, value]) => {
              const option = Array.from($(id).options).find(
                (o) => o.value === value,
              );
              return (
                (id === "stepMs" ? "Step " : id === "flash" ? "Show " : "") +
                (option?.textContent || value)
              );
            })
            .join(" · ");
        reset.type = "button";
        reset.textContent = "Use defaults";
        reset.onclick = () => {
          delete drillSettings[mode];
          describe();
        };
        row.append(label, reset);
        list.append(row);
      }
    }
    function applyConfig(config) {
      drillSettings = structuredClone(config.drills || {});
      const old = !Array.isArray(config.modes);
      const legacy = {
        "All assembly": ["6502", "RISC-V", "x86"],
        "RISC-V + x86": ["RISC-V", "x86"],
        "12–20 × 2–12": ["Multiply"],
        Mixed: [
          "Add",
          "Subtract",
          "Multiply",
          "Divide",
          "Money",
          "Hex",
          "RISC-V",
          "x86",
          "6502",
          "Missing operator",
        ],
        Recall: [],
      };
      const modes = old ? legacy[config.mode] || [config.mode] : config.modes;
      const oldMoney = { 1: [0, 1], 2: [1, 2, 3, 4], 3: [2, 3, 4, 5, 6] }[
        config.moneySet ?? config.level
      ] || [1, 2, 3, 4];
      for (const id of choices)
        $(id).checked =
          modes.includes($(id).value) ||
          (modes.includes("Money") && oldMoney.includes(cashIds.indexOf(id)));
      for (const id of controls) {
        const el = $(id);
        if (ranges.includes(id)) {
          el.value = config[id] ?? el.defaultValue;
          continue;
        }
        let v = config[id];
        if (id === "stepMs")
          v = config.stepMs || (+config.flash ? config.flash : "1500");
        if (id === "width") v = config.width || "0";
        if (old && id === "lag" && config.mode !== "Recall") v = "0";

        if ([...el.options].some((o) => o.value === String(v))) el.value = v;
      }
      for (const key of Object.keys(tuning)) {
        const v =
          config[key] ??
          (key === "x86Set" ? config.wordSet : undefined) ??
          (old && !["ops", "direction", "missing"].includes(key)
            ? config.level
            : undefined);
        selectVariants(key, [v].flat().map(String));
      }
      showFamily(
        Object.keys(groups).find((key) =>
          groups[key][2].some((id) => $(id).checked),
        ) || "timing",
      );
      describe();
    }
    let cleared = null;
    const groups = {
      math: ["Arithmetic", "±", ["add", "sub", "mul", "div"]],
      money: ["Money", "$", cashIds],
      memory: ["Memory", "↺", ["chain", "register"]],
      puzzles: ["Puzzles", "?", ["op", "make"]],
      code: ["Assembly", "<>", ["rv", "intel", "mos"]],
      hex: ["Hex", "0x", ["hexMode"]],
      timing: ["Round settings", "◷", []],
      past: ["History", "≡", []],
    };
    function showFamily(key) {
      for (const id of Object.keys(groups)) {
        $("pane-" + id).hidden = id !== key;
        $("tab-" + id).setAttribute("aria-current", String(id === key));
      }
      $("familyTitle").textContent = groups[key][0];
      $("workspaceBody").scrollTop = 0;
      $("clear").hidden = key === "past";
    }
    for (const [key, [title, symbol]] of Object.entries(groups)) {
      const button = doc.createElement("button"),
        icon = doc.createElement("i"),
        count = doc.createElement("span");
      button.id = "tab-" + key;
      button.type = "button";
      button.setAttribute("aria-controls", "pane-" + key);
      icon.textContent = symbol;
      icon.setAttribute("aria-hidden", "true");
      count.id = "count-" + key;
      button.append(icon, title, count);
      button.onclick = () => showFamily(key);
      $("families").append(button);
    }
    showFamily("math");
    function describe() {
      renderDrillSettings();
      const modes = checked(),
        flash = +$("flash").value,
        lag = +$("lag").value;
      for (const [key, [title, , ids]] of Object.entries(groups)) {
        const n = ids.filter((id) => $(id).checked).length;
        $("count-" + key).textContent =
          key === "timing" ? (lag || flash ? "●" : "") : n || "";
        $("tab-" + key).setAttribute(
          "aria-label",
          title + (n ? ", " + n + " selected" : ""),
        );
      }
      // These drills sample an explicit range or a fixed deck in setup.
      const fixedSize = [
        "Add",
        "Subtract",
        "Multiply",
        "Divide",
        "Hex",
        "Missing operator",
        "Make 24",
      ];
      const canAdjustSize =
        lag > 0 || modes.some((mode) => !fixedSize.includes(mode));
      $("width").disabled = !canAdjustSize;
      $("width").closest("label").hidden = !canAdjustSize;
      const cashCount = cashIds.filter((id) => $(id).checked).length;
      $("allMoney").textContent =
        cashCount === cashIds.length ? "Deselect all" : "Select all";
      $("mix").textContent = [
        ...modes.filter((m) => !cashModes.includes(m)),
        cashCount ? "Money (" + cashCount + ")" : "",
        flash ? "Flash " + $("flash").selectedOptions[0].textContent : "",
        canAdjustSize && +$("width").value
          ? $("width").selectedOptions[0].textContent
          : "",
        lag
          ? lag === 3
            ? "Recall 1 or 2 back"
            : "Recall " + lag + " back"
          : "",
      ]
        .filter(Boolean)
        .join(" · ");
      $("clear").textContent = cleared ? "Undo clear" : "Clear mix";
      $("clear").disabled = !cleared && !modes.length && !lag;
      $("start").textContent = "Start →";
      $("aBounds").hidden = !$("add").checked && !$("sub").checked;
      $("mBounds").hidden = !$("mul").checked && !$("div").checked;
      const examples = [];
      if ($("sub").checked) {
        const a = +$("a1").value,
          b = +$("a2").value;
        examples.push("Subtract  " + (a + b) + " − " + b);
      }
      if ($("div").checked) {
        const a = +$("m0").value,
          b = +$("m3").value;
        examples.push("Divide  " + a * b + " ÷ " + b);
      }
      $("reverse").textContent =
        (examples.length === 1 ? "Example" : "Examples") +
        " · " +
        examples.join("   ·   ");
      $("sequenceHelp").textContent = ["Chain", "Registers"]
        .filter((mode) => modes.includes(mode))
        .map(
          (mode) =>
            mode +
            " · " +
            Number(drillSettings[mode]?.stepMs || $("stepMs").value) / 1000 +
            " s per step",
        )
        .join(" / ");
      $("recallHelp").textContent = modes.length
        ? "Reuse the answer " +
          (lag === 1
            ? "one turn"
            : lag === 3
              ? "one or two turns"
              : "two turns") +
          " back. A miss or skip resets recall."
        : "Recall only · Start with a sum, then reuse earlier answers.";
      for (const [key, ids] of Object.entries(tuning))
        $(key + "Row").hidden = !ids.some((id) => $(id).checked);
      $("sequenceHelp").hidden = !$("chain").checked && !$("register").checked;
      $("recallHelp").hidden = $("lag").value === "0";
      let problem = "";
      if (!modes.length && !+$("lag").value)
        problem = "Select a practice mode or turn on recall.";
      for (const g of ["a", "m"]) {
        if ($(g + "Bounds").hidden) continue;
        for (const i of [0, 2]) {
          const lo = $(g + i),
            hi = $(g + (i + 1));
          if (!lo.validity.valid || !hi.validity.valid)
            problem =
              "Use whole numbers up to 99,999. The right factor must be positive.";
          else if (+lo.value > +hi.value)
            problem = "Put the smaller number first in each range.";
        }
      }
      $("reverse").hidden = !!problem || !examples.length;
      $("intro").textContent =
        problem && modes.length ? "Arithmetic · " + problem : problem;
      $("start").disabled = !!problem;
      return !problem;
    }
    try {
      const prefs = JSON.parse(
        storage.getItem(prefix + "prefs") || "null",
      );
      if (prefs) applyConfig(prefs);
      historyList = JSON.parse(storage.getItem(prefix + "rounds") || "[]");
      if (!Array.isArray(historyList)) historyList = [];
    } catch {
      $("warning").textContent = "History unavailable.";
    }
    for (const id of [...choices, ...controls])
      $(id).oninput = $(id).onchange = () => {
        if (choices.includes(id) || id === "lag") cleared = null;
        describe();
      };
    $("allMoney").onclick = () => {
      const on = !cashIds.every((id) => $(id).checked);
      cashIds.forEach((id) => ($(id).checked = on));
      cleared = null;
      describe();
    };
    $("clear").onclick = () => {
      if (cleared) {
        for (const id of choices) $(id).checked = cleared.ids.includes(id);
        $("lag").value = cleared.lag;
        cleared = null;
      } else {
        cleared = {
          ids: choices.filter((id) => $(id).checked),
          lag: $("lag").value,
        };
        for (const id of choices) $(id).checked = false;
        $("lag").value = "0";
      }
      describe();
    };
    describe();
    function item(prompt, answer, cost, work, extra = {}) {
      return {
        prompt,
        answer: String(answer),
        points: Math.max(1, Math.round(cost)),
        work,
        ask: "",
        ...extra,
      };
    }
    // Follow one decimal column at a time. The trace starts with the units column.
    function columns(a, b, sub = false) {
      let carry = 0,
        count = 0,
        trace = "",
        run = 0,
        longest = 0;
      while (a || b) {
        const x = a % 10,
          y = b % 10,
          g = sub ? x < y : x + y >= 10,
          p = sub ? x === y : x + y === 9;
        trace += g ? "G" : p ? "P" : "K";
        carry = Number(g || (p && carry));
        count += carry;
        run = carry ? run + 1 : 0;
        longest = Math.max(longest, run);
        a = Math.floor(a / 10);
        b = Math.floor(b / 10);
      }
      return { trace, count, longest };
    }
    function product(a, b, divide = false) {
      let subtotal = 0,
        carries = 0,
        place = 1;
      for (const d of [...String(b)].reverse()) {
        let c = 0;
        for (const x of [...String(a)].reverse()) {
          c = Math.floor((Number(x) * Number(d) + c) / 10);
          if (c) carries++;
        }
        const row = a * Number(d) * place;
        carries += columns(subtotal, row).count;
        subtotal += row;
        place *= 10;
      }
      const cells = digits(a) * digits(b);
      return item(
        divide ? subtotal + " ÷ " + b : a + " × " + b,
        divide ? a : subtotal,
        cells + digits(b) - 1 + carries * 0.5 + Number(divide),
        cells +
          " digit products · " +
          carries +
          " carries" +
          (divide ? " · inverse" : ""),
      );
    }
    function money(kind, operand) {
      const u = ["", "K", "M", "B"],
        k = rand(1, 3),
        a = operand(11, 98),
        rate = pick([2, 3, 5, 8, 12, 15, 20, 25]);
      const p = a * rate;
      switch (kind) {
        case 0:
          return item(
            "$" + a / 10 + u[k],
            a * 100,
            2,
            "Move one group of three places",
            {
              unit: u[k - 1],
              ask: "How many " + (u[k - 1] || "dollars") + "?",
            },
          );
        case 1:
          return item(
            rate + "% of $" + a + u[k],
            p / 100,
            product(a, rate).points + 1,
            "Multiply by " + rate + " and divide by 100",
            { unit: u[k], ask: "Answer in $" + u[k] },
          );
        case 2: {
          const b = pick([1, 2, 4]);
          return item(
            "$" + a + "M out of $" + b + "B",
            a / (10 * b),
            5,
            "Convert B to M, divide, multiply by 100",
            { unit: "%", ask: "What percent?" },
          );
        }
        case 3:
          return item(
            "$" + p / 100 + "B ÷ " + rate + "M people",
            a * 10,
            5,
            "B ÷ M introduces a factor of 1000",
            { unit: "", ask: "Dollars per person?" },
          );
        case 4:
          return item(
            "$" + a / 10 + "B + $" + p + "M",
            a * 100 + p,
            4,
            "Align B and M before adding",
            { unit: "M", ask: "Answer in $M" },
          );
        case 5:
          return item(
            "$" + (a * (100 + rate)) / 100 + "M after " + rate + "% growth",
            a,
            7,
            "Divide by " + (100 + rate) / 100,
            { unit: "M", ask: "Original in $M?" },
          );
        case 6:
          return item(
            rate / 10 + "% of $" + a / 10 + "B",
            p / 10,
            product(a, rate).points + 3,
            "Percent and scale shifts",
            { unit: "M", ask: "Answer in $M" },
          );
      }
    }
    // One representation for execution and disassembly. Only the listed opcodes are generated.
    function execute(program) {
      let A = 0,
        X = 0,
        C = 0,
        Z = 0,
        pc = 0,
        cycles = 0;
      while (pc < program.length) {
        if (++cycles > 100) throw Error("Unbounded trace");
        const [op, n] = program[pc++];
        switch (op) {
          case "LDA":
            A = n;
            Z = +(A === 0);
            break;
          case "LDX":
            X = n;
            Z = +(X === 0);
            break;
          case "CLC":
            C = 0;
            break;
          case "ADC":
            A += n + C;
            C = +(A > 255);
            A &= 255;
            Z = +(A === 0);
            break;
          case "EOR":
            A ^= n;
            Z = +(A === 0);
            break;
          case "TAX":
            X = A;
            Z = +(X === 0);
            break;
          case "INX":
            X = (X + 1) & 255;
            Z = +(X === 0);
            break;
          case "DEX":
            X = (X - 1) & 255;
            Z = +(X === 0);
            break;
          case "BNE":
            if (!Z) pc = n;
            break;
          default:
            throw Error(op);
        }
      }
      return { A, X, C, Z, cycles };
    }
    function assembly(l, operand) {
      const iterations = l === 3 ? rand(2, 6) : 1,
        b = operand(1, 20, Math.floor(255 / iterations));
      // Sample both sides of the last addition's carry boundary.
      const boundary = 256 - iterations * b;
      const a =
        l === 1
          ? rand(0, 30)
          : rand(0, 1)
            ? rand(boundary, boundary + b - 1)
            : rand(0, boundary - 1);
      const program =
        l === 3
          ? [
              ["LDA", a],
              ["LDX", iterations],
              ["CLC"],
              ["ADC", b],
              ["DEX"],
              ["BNE", 2],
              ["EOR", rand(1, 15)],
            ]
          : [
              ["LDA", a],
              ["CLC"],
              ["ADC", b],
              ["TAX"],
              ["INX"],
              ...(l === 2 ? [["EOR", rand(1, 63)]] : []),
            ];
      const state = execute(program),
        target = pick(
          l === 1 ? ["A", "X"] : l === 2 ? ["A", "X", "C"] : ["A", "A", "C"],
        );
      const listing = program
        .map(
          ([op, n], i) =>
            (l === 3 && i === 2 ? "loop: " : "      ") +
            op +
            (op === "BNE" ? " loop" : n === undefined ? "" : " #$" + hex(n)),
        )
        .join("\n");
      return item(
        listing,
        target === "C" ? state.C : hex(state[target]),
        state.cycles / 2,
        state.cycles +
          " instructions · A=$" +
          hex(state.A) +
          " X=$" +
          hex(state.X) +
          " C=" +
          state.C,
        {
          ask: target + (target === "C" ? " = ?" : " = $ ?"),
          type: target === "C" ? "number" : "hex",
        },
      );
    }
    function sequence(l, registers, operations, operand, width) {
      const names = registers ? "ABC".slice(0, l === 3 ? 3 : 2) : "A";
      const data = {},
        steps = [];
      for (const n of names) {
        data[n] = operand(l + 2, l * 12, 999, l + 2);
        steps.push(n + " = " + data[n]);
      }
      // Touch every displayed register before repeating one. Reserve one unit
      // for each remaining subtraction so selected operations never change.
      const remaining = [...names];
      for (let i = 0; i <= l; i++) {
        const n = remaining.length
          ? remaining.splice(rand(0, remaining.length - 1), 1)[0]
          : pick(names);
        const sign = pick(operations);
        const limit = width ? 10 ** width - 1 : 9;
        const maxUpdate =
          sign === "−" ? Math.min(limit, data[n] - (l - i)) : limit;
        const minUpdate = width ? Math.min(maxUpdate, 10 ** (width - 1)) : 1;
        const v = sign === "×" ? 2 : rand(minUpdate, maxUpdate);
        data[n] =
          sign === "+" ? data[n] + v : sign === "×" ? data[n] * v : data[n] - v;
        steps.push(n + " ← " + n + " " + sign + " " + v);
      }
      const target = pick(names),
        sum = registers && l > 1 && rand(0, 1);
      const pair = sum ? pick(l === 3 ? ["AB", "AC", "BC"] : ["AB"]) : null;
      return item(
        steps.join(" → "),
        sum ? data[pair[0]] + data[pair[1]] : data[target],
        steps.length + Number(sum),
        JSON.stringify(data),
        {
          steps,
          ask: sum ? pair[0] + " + " + pair[1] + " = ?" : target + " = ?",
        },
      );
    }
    // Evaluate arithmetic using a small grammar, without executing input as JavaScript.
    function expression(s, numbers) {
      const tokens =
        s
          .replace(/\s/g, "")
          // Juxtaposed factors have the same precedence as explicit products.
          .replace(/[0-9)](?=\()|\)(?=\d)/g, "$&*")
          .replace(/[×xX·⋅]/g, "*")
          .replace(/÷/g, "/")
          .replace(/[−–—]/g, "-")
          .match(/\d+|./g) || [];
      let i = 0;
      const used = [];
      function atom() {
        const t = tokens[i++];
        if (t === "(") {
          const v = sum();
          if (tokens[i++] !== ")") throw Error();
          return v;
        }
        if (!/^[1-9]$/.test(t)) throw Error();
        used.push(+t);
        return +t;
      }
      function term() {
        let v = atom();
        while (["*", "/"].includes(tokens[i])) {
          const op = tokens[i++],
            n = atom();
          if (op === "/" && n === 0) throw Error();
          v = op === "*" ? v * n : v / n;
        }
        return v;
      }
      function sum() {
        let v = term();
        while (["+", "-"].includes(tokens[i])) {
          const op = tokens[i++],
            n = term();
          v = op === "+" ? v + n : v - n;
        }
        return v;
      }
      try {
        return (
          Math.abs(sum() - 24) < 1e-8 &&
          i === tokens.length &&
          used.sort().join() === [...numbers].sort().join()
        );
      } catch {
        return false;
      }
    }
    // Keep one witness per multiset. Levels constrain the generated solution path.
    // Some cards also admit easier paths, which are always accepted.
    const decks = [[], [], []];
    function buildDecks() {
      const seen = new Set();
      function add(level, numbers, solution) {
        const key = [...numbers].sort().join(" ");
        if (seen.has(key) || !expression(solution, numbers)) return;
        seen.add(key);
        decks[level - 1].push({ numbers, solution });
      }
      for (let level = 1; level <= 3; level++)
        for (let a = 1; a <= 9; a++)
          for (let b = 1; b <= 9; b++)
            for (let c = 1; c <= 9; c++)
              for (let d = 1; d <= 9; d++) {
                const n = [a, b, c, d];
                if (level === 1) {
                  if (a * b + c + d === 24)
                    add(1, n, a + "*" + b + "+" + c + "+" + d);
                  if ((a + b) * (c + d) === 24)
                    add(1, n, "(" + a + "+" + b + ")*(" + c + "+" + d + ")");
                } else if (level === 2) {
                  if ((a * b - c) * d === 24)
                    add(2, n, "(" + a + "*" + b + "-" + c + ")*" + d);
                  if ((a + b) * c - d === 24)
                    add(2, n, "(" + a + "+" + b + ")*" + c + "-" + d);
                } else if (c % d) {
                  if (a * d === 24 * (b * d - c))
                    add(3, n, a + "/(" + b + "-" + c + "/" + d + ")");
                  if (a * d === 24 * (c - b * d))
                    add(3, n, a + "/(" + c + "/" + d + "-" + b + ")");
                  if (a * (b * d - c) === 24 * d)
                    add(3, n, a + "*(" + b + "-" + c + "/" + d + ")");
                }
              }
    }
    function make24(l) {
      if (!decks[0].length) buildDecks();
      const deck = decks[l - 1],
        idx = rand(1, deck.length - 1);
      [deck[0], deck[idx]] = [deck[idx], deck[0]];
      const { numbers, solution } = deck[0];
      return item(
        [...numbers].sort().join("   "),
        solution,
        4 * l,
        "One solution shown. Other valid expressions count.",
        { numbers, type: "expr", ask: "Use each digit once" },
      );
    }
    // Generated, bounded register-only programs. Operands are 32-bit unsigned
    // words. A branch inspects a register on RV32I and the last ZF on x86.
    function wordTrace(level, isa, operand) {
      const rv = isa === "RISC-V",
        a = rv ? "t0" : "eax",
        b = rv ? "t1" : "ecx",
        c = rv ? "t2" : "edx";
      const imm = rand(1, 15),
        mask = rand(1, 31),
        seed = operand(1, 31);
      const init = (r, n) => (rv ? ["addi", r, "zero", n] : ["mov", r, n]);
      const code = [init(a, seed)];
      let target = a;
      if (level === 1) {
        code.push(rv ? ["addi", b, a, imm] : ["mov", b, a]);
        if (!rv) code.push(["add", b, imm]);
        code.push(rv ? ["xori", a, b, mask] : ["xor", a, mask]);
        target = pick([a, b]);
      } else if (level === 2) {
        code.push(init(b, rand(1, 31)));
        if (rv) {
          code.push(
            ["slli", c, a, rand(1, 3)],
            ["xor", a, c, b],
            ["addi", b, a, imm],
          );
        } else {
          code.push(
            ["mov", c, a],
            ["shl", c, rand(1, 3)],
            ["xor", c, b],
            ["add", b, c],
          );
        }
        target = pick(rv ? [a, b, c] : [b, c]);
      } else {
        code.push(init(b, rand(2, 5)), init(c, imm));
        if (rv)
          code.push(
            ["add", a, a, c],
            ["addi", c, c, 1],
            ["addi", b, b, -1],
            ["bne", b, "zero", "loop"],
          );
        else code.push(["add", a, c], ["inc", c], ["dec", b], ["jnz", "loop"]);
        target = pick([a, a, c]);
      }
      const regs = { zero: 0 };
      const read = (x) => (typeof x === "number" ? x : regs[x]);
      let pc = 0,
        count = 0,
        zf = false;
      while (pc < code.length) {
        if (++count > 64) throw Error("Loop bound");
        const [op, d, x, y] = code[pc++];
        let v;
        switch (op) {
          case "mov":
            v = read(x);
            break;
          case "addi":
            v = read(x) + y;
            break;
          case "add":
            v = rv ? read(x) + read(y) : read(d) + read(x);
            break;
          case "xor":
            v = rv ? read(x) ^ read(y) : read(d) ^ read(x);
            break;
          case "xori":
            v = read(x) ^ y;
            break;
          case "slli":
            v = read(x) << y;
            break;
          case "shl":
            v = read(d) << x;
            break;
          case "inc":
            v = read(d) + 1;
            break;
          case "dec":
            v = read(d) - 1;
            break;
          case "jnz":
            if (!zf) pc = 3;
            continue;
          case "bne":
            if (read(d) !== read(x)) pc = 3;
            continue;
          default:
            throw Error(op);
        }
        regs[d] = v >>> 0;
        if (!rv && op !== "mov") zf = regs[d] === 0;
      }
      const listing = code
        .map(
          ([op, ...args], i) =>
            (level === 3 && i === 3 ? "loop:\n" : "") +
            op +
            " " +
            args.join(", "),
        )
        .join("\n");
      return item(
        listing,
        hex(regs[target]),
        count / 2,
        count +
          " instructions · " +
          [a, b, c]
            .filter((r) => r in regs)
            .map((r) => r + "=0x" + hex(regs[r]))
            .join(" "),
        { ask: target + " = 0x ?", type: "hex" },
      );
    }

    function operationResults(left, right) {
      return {
        "+": left + right,
        "−": left - right,
        "×": left * right,
        "÷": left / right,
      };
    }

    // Larger cards hide magnitude. All four operations remain legal, and
    // each must yield a different visible ending, even in a filtered mix.
    const endingCards = new Map();
    function missingOperator(level, sign) {
      let left, right;
      const places = level - 1,
        modulus = 10 ** places;
      if (level === 1) {
        const candidates = [];
        for (let x = 3; x <= 10; x++)
          for (let y = 2; y <= 9; y++) {
            const a = sign === "÷" ? x * y : x,
              results = operationResults(a, y);
            if (
              Object.values(results).filter((n) => n === results[sign])
                .length === 1
            )
              candidates.push([a, y]);
          }
        [left, right] = pick(candidates);
      } else {
        if (!endingCards.has(level)) {
          const cards = [];
          for (let y = 2; y <= 9; y++) {
            for (let a = y * Math.ceil(modulus / y); a <= 10 ** level; a += y) {
              const endings = Object.values(operationResults(a, y)).map(
                (n) => n % modulus,
              );
              if (new Set(endings).size === 4) cards.push([a, y]);
            }
          }
          endingCards.set(level, cards);
        }
        [left, right] = pick(endingCards.get(level));
      }
      const result = operationResults(left, right)[sign];
      const clue = places
        ? "…" + String(result % modulus).padStart(places, "0")
        : String(result);
      const calculation = left + " " + sign + " " + right + " = " + result;
      return item(
        left + " ? " + right + (places ? " → " : " = ") + clue,
        sign,
        level + 1,
        calculation,
        {
          type: "op",
          ask:
            places === 1
              ? "Match the last digit"
              : places === 2
                ? "Match the last two digits"
                : "Choose the missing operator",
        },
      );
    }
    function generate(mode, cfg) {
      const key = Object.keys(tuning).find((key) =>
        tuning[key].some((id) => $(id).value === mode),
      );
      const l = key ? Number(draw(key, cfg[key])) : 2;
      let defaultDigits = 0,
        defaultRange = "";
      function operand(low, high, cap = 99999, minimum = 1) {
        defaultDigits = String(high).length;
        defaultRange = low === high ? String(low) : low + "–" + high;
        const width = Math.min(Number(cfg.width), mode === "6502" ? 2 : 3);
        if (!width) return rand(low, high);
        // Respect instruction bounds and the subtraction reserve in sequences.
        const upper = Math.min(10 ** width - 1, cap);
        return rand(
          Math.min(upper, Math.max(minimum, 10 ** (width - 1))),
          upper,
        );
      }
      if (cashModes.includes(mode))
        return {
          ...money(cashModes.indexOf(mode), operand),
          mode,
          defaultDigits,
          defaultRange,
        };
      const lag = activeLag;
      let t;
      switch (mode) {
        case "Add":
        case "Subtract": {
          const sub = mode === "Subtract",
            a = rand(+cfg.a0, +cfg.a1),
            b = rand(+cfg.a2, +cfg.a3),
            x = sub ? a + b : a,
            y = b,
            c = columns(x, y, sub);
          t = item(
            x + (sub ? " − " : " + ") + y,
            sub ? x - y : x + y,
            Math.max(digits(x), digits(y)) +
              c.count * 0.5 +
              Math.max(0, c.longest - 1) * 0.5,
            c.trace +
              " units first · " +
              c.count +
              (sub ? " borrows" : " carries") +
              " · longest run " +
              c.longest,
          );
          break;
        }
        case "Multiply":
        case "Divide":
          t = product(
            rand(+cfg.m0, +cfg.m1),
            rand(+cfg.m2, +cfg.m3),
            mode === "Divide",
          );
          break;

        case "Hex": {
          const n = rand(1, [0, 15, 255, 4095][l]);
          t =
            draw("direction", cfg.direction) === "1"
              ? item("$" + hex(n), n, l + 1, "Base 16 to 10", {
                  ask: "Decimal?",
                })
              : item(n + "", hex(n), l + 1, "Base 10 to 16", {
                  ask: "Hex? $",
                  type: "hex",
                });
          break;
        }
        case "RISC-V":
        case "x86":
          t = wordTrace(l, mode, operand);
          break;
        case "6502":
          t = assembly(l, operand);
          break;
        case "Registers":
        case "Chain":
          t = sequence(l, mode === "Registers", cfg.ops, operand, +cfg.width);
          break;
        case "Recall": {
          const v =
            memory.length < lag ||
            !["expr", "op"].includes(memory.at(-lag)?.type)
              ? operand(2, 9 * l)
              : 0;
          if (memory.length < lag) {
            const seed = rand(1, 29);
            t = item(v + " + " + seed, v + seed, 2, "Seed answer");
          } else {
            const previous = memory.at(-lag),
              label = "ANS[−" + lag + "]";
            if (previous.type === "op") {
              t = item(label, previous.answer, lag + 2, "Recall the operator", {
                type: "op",
                ask: "Which operator?",
              });
            } else if (previous.type === "expr") {
              t = item(
                label,
                previous.response,
                lag + 2,
                "Reconstruct a solution with the same four digits",
                {
                  type: "expr",
                  numbers: previous.numbers,
                  ask: "Make 24 again using the same four digits",
                },
              );
            } else {
              const base16 = previous.type === "hex",
                old = base16
                  ? parseInt(previous.answer, 16)
                  : Number(previous.answer);
              const minus = old > v && rand(0, 1),
                answer = Number((minus ? old - v : old + v).toFixed(6));
              t = item(
                label + (minus ? " − " : " + ") + (base16 ? "0x" + hex(v) : v),
                base16 ? hex(answer) : answer,
                lag + 2,
                "Recalled " + previous.answer,
                base16
                  ? { type: "hex", ask: "Hex? 0x" }
                  : previous.unit !== undefined
                    ? {
                        unit: previous.unit,
                        ask:
                          "Use " +
                          (previous.unit || "dollars") +
                          " for both terms",
                      }
                    : {},
              );
            }
          }
          break;
        }
        case "Missing operator":
          t = missingOperator(l, draw("missing", cfg.missing));
          break;
        case "Make 24":
          t = make24(l);
          break;
        default:
          throw Error(mode);
      }
      return {
        ...t,
        mode,
        defaultDigits,
        defaultRange,
        variant: key ? l : undefined,
      };
    }
    // Compare decimal strings at a common scale without floating-point rounding.
    function scaledDecimal(text, unit) {
      const [whole, frac = ""] = text.replace(",", ".").split(".");
      const shift = { "": 0, K: 3, M: 6, B: 9, "%": 0 }[unit];
      const digits = (whole + frac).replace(/^0+/, "");
      if (!digits) return "0";
      const mantissa = digits.replace(/0+$/, "");
      return (
        mantissa + "e" + (shift - frac.length + digits.length - mantissa.length)
      );
    }
    function validMoney(t, s) {
      const m = s.match(/^(\$)?\s*(\d+(?:[.,]\d+)?|[.,]\d+)\s*([kmb%]?)$/i);
      if (!m) return false;
      const suffix = m[3].toUpperCase();
      if (t.unit === "%" ? m[1] || (suffix && suffix !== "%") : suffix === "%")
        return false;
      const unit = suffix || (m[1] ? "" : t.unit);
      return scaledDecimal(m[2], unit) === scaledDecimal(t.answer, t.unit);
    }
    function valid(t, s) {
      s = s.trim();
      if (t.unit !== undefined) return validMoney(t, s);
      if (t.type === "expr") return expression(s, t.numbers);
      if (t.type === "op")
        return (
          s.replace("-", "−").replace(/[x*]/i, "×").replace("/", "÷") ===
          t.answer
        );
      if (t.type === "hex")
        return (
          /^(?:0x|\$)?[\da-f]+$/i.test(s) &&
          parseInt(s.replace("$", ""), 16) === parseInt(t.answer, 16)
        );
      return (
        /^([0-9]+([.,][0-9]*)?|[.,][0-9]+)$/.test(s) &&
        Number(s.replace(",", ".")) === Number(t.answer)
      );
    }
    function screen(name) {
      for (const id of ["setup", "play", "done"]) $(id).hidden = name !== id;
      frame.contentWindow.scrollTo(0, 0);
    }
    const input = $("answer");
    let pendingUnit, pendingQuestion;
    function acceptAnswer(event) {
      clearTimeout(pendingUnit);
      pendingQuestion = null;
      if (!running || !ready || event.isComposing) return;
      if (!valid(q, input.value)) return;
      // A bare coefficient may still grow into another equivalent unit.
      if (
        q.unit !== undefined &&
        event.type !== "submit" &&
        !/[kmb%]$/i.test(input.value.trim())
      ) {
        const question = q;
        if (performance.now() < deadline) pendingQuestion = q;
        pendingUnit = setTimeout(
          () => {
            if (running && ready && q === question && valid(q, input.value))
              submit(false);
          },
          Math.min(320, Math.max(0, deadline - performance.now() - 50)),
        );
      } else submit(false);
    }
    // Keep the keyboard open across timed steps without accepting early answers.
    input.addEventListener("beforeinput", (e) => {
      if (!ready) e.preventDefault();
    });
    input.addEventListener("input", acceptAnswer);
    input.addEventListener("compositionend", acceptAnswer);
    // Keep the digit buttons mounted between questions, including rapid double taps.
    const touch =
      navigator.maxTouchPoints > 0 ||
      window.matchMedia("(any-pointer: coarse)").matches;
    const pad = $("pad");
    $("play").classList.toggle("touch", touch);
    function editAnswer(key) {
      if (!running || !ready) return;
      let start = input.selectionStart,
        end = input.selectionEnd;
      if (key === "Clear") {
        start = 0;
        end = input.value.length;
        key = "";
      } else if (key === "⌫") {
        if (start === end) start = Math.max(0, start - 1);
        key = "";
      }
      input.setRangeText(key, start, end, "end");
      input.focus({ preventScroll: true });
      // setRangeText does not fire input. Use the same scoring path as typing.
      acceptAnswer({ type: "keypad" });
    }
    for (const key of [..."123456789", "Clear", ".", "0", "⌫"]) {
      const button = doc.createElement("button");
      button.type = "button";
      button.dataset.key = key;
      button.textContent = key;
      if (key === "⌫") button.setAttribute("aria-label", "Backspace");
      button.onpointerdown = (e) => e.preventDefault();
      button.onclick = () => editAnswer(key);
      pad.append(button);
    }
    const decimal = pad.querySelector('[data-key="."]');
    // Round controls modify future stimuli. A displayed question keeps its answer.
    function paceControl() {
      return $(q.steps ? "stepMs" : "flash");
    }
    function showAdjustments(changed) {
      const effective = settingsFor(q.mode, current.config);
      const pace = paceControl();
      const options = Array.from(pace.options);
      const index = options.findIndex(
        (option) => option.value === effective[pace.id],
      );
      $("slower").disabled = index <= 0;
      $("faster").disabled = index === options.length - 1;
      const prefix =
        changed === pace.id
          ? q.steps && !ready
            ? "Next step "
            : "Next " + q.mode + " · "
          : q.steps
            ? "Step "
            : "Show ";
      $("paceLabel").textContent =
        prefix + (options[index]?.textContent || "Until answered");
      $("sizeControls").hidden = !q.defaultDigits;
      const maximum = q.mode === "6502" ? 2 : 3;
      const width = Math.min(Number(effective.width), maximum);
      $("sizeLabel").textContent = width
        ? (width !== Number(q.width) ? "Next " + q.mode + " · " : "") +
          width +
          (width === 1 ? " digit" : " digits")
        : "Size " + q.defaultRange;
      $("smaller").disabled = (width || q.defaultDigits) <= 1;
      $("larger").disabled = (width || q.defaultDigits) >= maximum;
    }
    function changeSetting(el, value) {
      if (!running) return;
      const mode = q.mode;
      const values = (drillSettings[mode] ??= {});
      if (String(value) === current.config[el.id]) delete values[el.id];
      else values[el.id] = String(value);
      if (!Object.keys(values).length) delete drillSettings[mode];
      current.config.drills = structuredClone(drillSettings);
      current.changes.push({
        item: current.rows.length + 1,
        mode,
        setting: el.id,
        value: String(value),
        itemElapsedMs: Math.round(performance.now() - started),
      });

      persist("prefs", current.config);
      showAdjustments(el.id);
      input.focus({ preventScroll: true });
    }
    function changePace(delta) {
      const el = paceControl(),
        index = Array.from(el.options).findIndex(
          (option) =>
            option.value === settingsFor(q.mode, current.config)[el.id],
        ),
        option = el.options[index + delta];
      if (option) changeSetting(el, option.value);
    }
    function changeWidth(delta) {
      if (!q.defaultDigits) return;
      const width = Math.min(
        Number(settingsFor(q.mode, current.config).width) || q.defaultDigits,
        q.mode === "6502" ? 2 : 5,
      );
      changeSetting($("width"), Math.max(1, Math.min(3, width + delta)));
    }
    $("slower").onclick = () => changePace(-1);
    $("faster").onclick = () => changePace(1);
    $("smaller").onclick = () => changeWidth(-1);
    $("larger").onclick = () => changeWidth(1);
    function next() {
      clearTimeout(pendingUnit);
      pendingQuestion = null;
      $("finish").textContent = current.rows.length ? "End round" : "Settings";
      const { modes } = current.config;
      const lag = activeLag;
      let mode;
      if (!modes.length || (+lag && memory.length >= +lag)) mode = "Recall";
      else {
        if (!bag.length) bag = [...modes];
        mode = bag.splice(rand(0, bag.length - 1), 1)[0];
      }
      const effective = settingsFor(mode, current.config),
        flash = effective.flash;
      q = generate(mode, effective);
      q.width = q.defaultDigits
        ? String(Math.min(+effective.width, mode === "6502" ? 2 : 3))
        : "0";
      q.exposureMs = Number(q.steps ? effective.stepMs : flash);
      answerOpened = null;
      showAdjustments();
      ready = false;
      started = performance.now();
      $("play").classList.toggle("operators", q.type === "op");
      const question = $("question"),
        beats = $("beats");
      beats.replaceChildren();
      const kind =
        "#" +
        (current.rows.length + 1) +
        " · " +
        q.mode +
        " · " +
        q.points +
        (q.points === 1 ? " pt" : " pts");
      $("kind").textContent = kind;
      input.placeholder = q.steps
        ? "Watch the steps"
        : q.type === "hex"
          ? "Hex answer"
          : q.type === "expr"
            ? "Expression"
            : "Answer";
      $("submit").disabled = !!q.steps;
      input.tabIndex = q.type === "op" ? -1 : 0;
      $("question").className = ["6502", "RISC-V", "x86"].includes(q.mode)
        ? "code"
        : "";
      $("ask").textContent = "";
      input.value = "";
      input.readOnly = false;
      input.inputMode =
        touch || q.type === "op"
          ? "none"
          : q.type === "expr" || q.type === "hex"
            ? "text"
            : "decimal";
      pad.hidden = !touch || q.type === "op";
      decimal.hidden = q.unit === undefined;
      pad.querySelector('[data-key="Clear"]').hidden = !decimal.hidden;
      pad.setAttribute("aria-disabled", String(!!q.steps));
      $("keys").replaceChildren();
      for (const key of q.unit !== undefined
        ? q.unit === "%"
          ? "%"
          : "KMB"
        : q.type === "op"
          ? " +−×÷".trim()
          : q.type === "hex"
            ? "ABCDEF"
            : q.type === "expr"
              ? "()+−×÷"
              : "") {
        const button = doc.createElement("button");
        button.textContent = key;
        button.onpointerdown = (e) => e.preventDefault();
        button.onclick = () => {
          if (!running || !ready) return;
          if (q.type === "op") {
            input.value = key;
            submit(false);
            return;
          }
          if (q.unit !== undefined) {
            if (!input.value.trim() || /^[kmb%]$/i.test(input.value.trim())) {
              input.value = key;
              input.focus();
              input.setSelectionRange(0, 0);
              return;
            }
            input.value = input.value.trim().replace(/[kmb%]$/i, "") + key;
            input.focus();
            acceptAnswer({ type: "suffix" });
            return;
          }
          editAnswer(key);
        };
        $("keys").append(button);
      }
      const enable = () => {
        ready = true;
        answerOpened = performance.now();
        pad.setAttribute("aria-disabled", "false");
        input.value = "";
        $("submit").disabled = false;
        if (q.steps) {
          input.placeholder = "Answer";
          $("kind").textContent = kind;
        }
        $("ask").textContent =
          q.ask || (q.type === "op" ? "Choose the missing operator" : "");
        input.focus();
      };
      if (q.steps) {
        input.focus();
        const dots = q.steps.map(() => doc.createElement("i"));
        beats.append(...dots);
        let i = 0;
        const step = () => {
          if (!running) return;
          if (i === q.steps.length) {
            question.className = "answerPhase";
            question.textContent = q.ask;
            enable();
            $("ask").textContent = "";
            return;
          }
          $("kind").textContent =
            q.mode + " · Step " + (i + 1) + " of " + q.steps.length;
          question.textContent = q.steps[i];
          question.className = "arrive";
          dots[i].className = "active";
          showAdjustments();
          const stepDuration = Number(settingsFor(mode, current.config).stepMs);
          (q.stepDurationsMs ??= []).push(stepDuration);
          reveal = setTimeout(() => {
            question.className = "gap";
            dots[i++].className = "seen";
            reveal = setTimeout(step, 100);
          }, stepDuration);
        };
        step();
      } else {
        question.textContent = q.prompt;
        // Restart the cue even if a fixed range produced the identical prompt.
        void question.offsetWidth;
        question.classList.add("arrive");
        enable();
        if (+flash)
          reveal = setTimeout(() => {
            $("question").textContent = "•••";
          }, +flash);
      }
    }
    function tick() {
      if (!Number.isFinite(deadline)) {
        $("clock").textContent = Math.floor((performance.now() - roundStarted) / 1000) + "s";
        return;
      }
      const left = deadline - performance.now();
      if (left <= 0) return finish();
      $("clock").textContent = Math.ceil(left / 1000) + "s";
    }
    function start() {
      if (!$("pane-past").hidden)
        showFamily(
          Object.keys(groups).find((k) =>
            groups[k][2].some((id) => $(id).checked),
          ) || "timing",
        );
      if (!describe()) {
        screen("setup");
        return;
      }
      const config = Object.fromEntries(
        controls.map((id) => [id, $(id).value]),
      );
      for (const key of Object.keys(tuning)) config[key] = selected(key);
      config.drills = structuredClone(drillSettings);
      config.modes = checked();
      config.mode = [
        ...config.modes,
        ...(+config.lag
          ? [+config.lag === 3 ? "Recall 1 or 2 back" : "Recall −" + config.lag]
          : []),
      ].join(" · ");
      cleared = null;
      bag = [];
      pools.clear();
      activeLag = nextLag(config);
      persist("prefs", config);
      current = {
        version,
        revision: "installed" || "direct",
        date: new Date().toISOString(),
        config,
        startingConfig: structuredClone(config),
        changes: [],
        points: 0,
        rows: [],
        note: "",
      };
      memory = [];
      running = true;
      roundStarted = performance.now();
      deadline = +config.duration ? roundStarted + 1000 * config.duration : Infinity;
      screen("play");
      browsing = false;
      $("hint").textContent = "";
      $("score").textContent = "0 pts";
      tick();
      timer = setInterval(tick, 100);
      next();
    }
    function submit(skip) {
      if (!running) return;
      if (performance.now() >= deadline) return finish();
      if (!skip && (!ready || !input.value.trim())) return;
      clearTimeout(reveal);
      const response = input.value.trim(),
        ok = !skip && valid(q, response);
      recordAnswer(response, ok, skip);
      if (ok) {
        if (!+current.config.lag) memory = [];
        else if (q.mode === "Recall" && current.config.modes.length)
          memory = [];
        else memory = [...memory, current.rows.at(-1)].slice(-2);
      } else memory = [];
      if ((q.mode === "Recall" && q.prompt.startsWith("ANS[")) || !ok)
        activeLag = nextLag(current.config);
      $("score").textContent = current.points + " pts";
      $("hint").className = ok ? "good" : skip ? "" : "miss";
      $("hint").textContent = ok
        ? "✓ +" + q.points
        : skip
          ? "Skipped"
          : "Incorrect";
      next();
    }
    function recordAnswer(response, ok, skipped = false) {
      current.rows.push({
        ...q,
        response,
        ok,
        skipped,
        ms: Math.round(performance.now() - started),
        answerMs:
          answerOpened === null
            ? null
            : Math.round(performance.now() - answerOpened),
      });
      if (ok) current.points += q.points;
    }
    function summary(r) {
      const n = r.rows.filter((x) => x.ok).length;
      return (
        n +
        " / " +
        r.rows.length +
        " correct · " +
        r.elapsed +
        "s · " +
        r.config.mode
      );
    }
    function renderHistory() {
      $("history").replaceChildren();
      historyList.forEach((r, i) => {
        const b = doc.createElement("button");
        b.textContent =
          r.points + " pts · " + new Date(r.date).toLocaleString();
        const detail = doc.createElement("small");
        detail.textContent = r.config.mode;
        b.append(detail);
        b.onclick = () => {
          current = historyList[i];
          result(true);
        };
        $("history").append(b);
      });
      $("emptyHistory").hidden = !!historyList.length;
    }
    function finish() {
      if (!running) return;
      if (pendingQuestion === q && ready && valid(q, input.value))
        recordAnswer(input.value.trim(), true);
      running = false;
      clearTimeout(pendingUnit);
      pendingQuestion = null;
      clearInterval(timer);
      clearTimeout(reveal);
      input.blur();
      current.elapsed = Math.min(
        +current.config.duration || Infinity,
        Math.round((performance.now() - roundStarted) / 1000),
      );
      if (current.rows.length || +current.config.duration) {
        historyList = [current, ...historyList].slice(0, 20);
        persist("rounds", historyList);
      }
      result();
    }
    let browsing = false;
    function result(fromHistory = false) {
      browsing = fromHistory;
      $("again").textContent = fromHistory
        ? current.startingConfig
          ? "Replay starting settings"
          : "Replay saved settings"
        : "Play again";
      $("back").textContent = fromHistory ? "Back to history" : "Settings";
      const missed = current.rows.filter((row) => !row.ok).length;
      $("attempts").hidden = !current.rows.length;
      $("attemptTitle").textContent =
        "Review answers" +
        (missed ? " · " + missed + " missed or skipped" : "");

      screen("done");
      $("total").textContent = current.points + " pts";
      $("label").textContent = new Date(current.date).toLocaleString();
      $("summary").textContent = summary(current);
      $("review").open = false;
      $("review").querySelector("summary").textContent = current.note
        ? "Your notes"
        : "What did you notice?";
      $("attempts").open = false;
      $("missFilter").hidden = !missed || missed === current.rows.length;
      $("missOnly").checked = false;
      $("items").replaceChildren();
      $("note").value = current.note;
      $("status").textContent = "";
      current.rows.forEach((x, i) => {
        const el = doc.createElement("article");
        el.textContent =
          i +
          1 +
          ". " +
          x.prompt +
          " " +
          x.ask +
          "\n" +
          (x.ok
            ? "✓ " + x.response
            : (x.skipped || !x.response ? "Skipped" : "×") +
              " " +
              (x.response || "") +
              " → " +
              x.answer) +
          " · " +
          (x.ms / 1000).toFixed(2) +
          "s · +" +
          (x.ok ? x.points : 0);
        if (!x.ok) el.className = "incorrect";
        const small = doc.createElement("small");
        small.textContent = x.work;
        if (x.steps && x.answerMs != null)
          small.textContent +=
            " · " +
            (x.answerMs / 1000).toFixed(2) +
            " s to answer after the last step";
        el.append(small);
        $("items").append(el);
      });
    }
    $("missOnly").onchange = () => {
      for (const el of $("items").children)
        el.hidden =
          $("missOnly").checked && !el.classList.contains("incorrect");
    };
    $("note").oninput = () => {
      current.note = $("note").value;
      persist("rounds", historyList);
    };
    $("copy").onclick = async () => {
      const data = [
        "# " + current.date + " · " + summary(current),
        "# Personal account",
        current.note,
        "# Later interpretation (optional)",
        "",
        "# Observed attempts",
        ...current.rows.map(
          (r, i) =>
            "# " +
            (i + 1) +
            " " +
            r.prompt.replaceAll("\n", " / ") +
            " " +
            r.ask +
            " → " +
            (r.response || "skip") +
            " · " +
            (r.ok ? "correct" : "expected " + r.answer) +
            " · " +
            r.ms +
            " ms",
        ),
      ].join("\n");
      try {
        await navigator.clipboard.writeText(data);
        $("status").textContent = "Copied. Paste into a .human file.";
      } catch {
        download(data, "human", "text/plain");
        $("status").textContent =
          "Clipboard unavailable. Requested a .human download.";
      }
    };
    function download(data, ext, mime) {
      const a = doc.createElement("a");
      a.href = URL.createObjectURL(new Blob([data], { type: mime }));
      a.download = "Bench." + current.date.replace(/[:]/g, "-") + "." + ext;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 30000);
    }
    $("save").onclick = () =>
      download(JSON.stringify(current, null, 2), "json", "application/json");
    input.onkeydown = (e) => {
      if (
        ready &&
        q.type === "op" &&
        !e.metaKey &&
        !e.ctrlKey &&
        !e.altKey &&
        /^[+×÷−*/xX-]$/.test(e.key)
      ) {
        e.preventDefault();
        if (!e.repeat) {
          input.value = e.key;
          submit(false);
        }
      }
    };
    $("form").onsubmit = (e) => {
      e.preventDefault();
      acceptAnswer(e);
    };
    $("skip").onclick = () => submit(true);
    $("finish").onclick = () => {
      if (current.rows.length || pendingQuestion === q) return finish();
      running = false;
      clearTimeout(pendingUnit);
      pendingQuestion = null;
      clearInterval(timer);
      clearTimeout(reveal);
      input.blur();
      $("back").click();
    };
    $("again").onclick = () => {
      if (browsing) {
        cleared = null;
        applyConfig(current.startingConfig || current.config);
      }
      start();
    };
    $("start").onclick = start;
    $("back").onclick = () => {
      renderHistory();
      screen("setup");
      describe();
      if (browsing) {
        showFamily("past");
      }
      browsing = false;
    };
    document.addEventListener("visibilitychange", () => {
      if (document.hidden && running) finish();
    });
    renderHistory();

    const untimed = doc.createElement("option");
    untimed.value = "0";
    untimed.textContent = "Until dismissed";
    $("duration").prepend(untimed);
    $("duration").value = "0";
    if (initialPrefs) {
      try { applyConfig(JSON.parse(initialPrefs)); }
      catch { $("warning").textContent = "Could not restore previous settings."; }
    }
    $("durationRow").firstChild.textContent = "Practice ";
    describe();
    const latest = document.createElement("a");
    latest.href =
      "https://raw.githack.com/JadanPoll/Frontier.Human_Esolang/main/Bench.html";
    latest.target = "_blank";
    latest.rel = "noopener noreferrer";
    latest.textContent = "Latest standalone ↗";
    $("version").replaceChildren(latest);
    let restoreRevision = 0;
    const restore = async () => {
      if (!read || restorePending) return;
      const revision = ++restoreRevision,
        before = historyList;
      restorePending = true;
      try {
        const rounds = await read(prefix + "rounds");
        if (revision !== restoreRevision) return;
        const saved = rounds ? JSON.parse(rounds) : [];
        if (!Array.isArray(saved)) throw new Error("Invalid history");
        const changed = before !== historyList;
        const recent = changed ? historyList.filter((r) => !before.includes(r)) : [];
        historyList = [
          ...recent,
          ...saved.filter((r) => !recent.some((x) => x.date === r.date)),
        ].slice(0, 20);
        restorePending = false;
        if (changed) persist("rounds", historyList);
        renderHistory();
      } catch {
        $("warning").textContent = "Could not restore round history.";
      } finally {
        restorePending = false;
      }
    };
    const stopPractice = () => {
      if (running && (current.rows.length || pendingQuestion === q)) finish();
      else if (running) {
        running = false;
        clearTimeout(pendingUnit);
        pendingQuestion = null;
        clearInterval(timer);
        clearTimeout(reveal);
        input.blur();
      }
    };
    settings.onclick = () => {
      if (!$("setup").hidden) return;
      stopPractice();
      browsing = false;
      screen("setup");
      renderHistory();
      describe();
      size();
    };
    const exit = () => {
      stopPractice();
      dialog.close();
      if (
        previous?.isConnected &&
        previous !== document.body &&
        previous !== host
      )
        previous.focus({ preventScroll: true });
    };
    close.onclick = exit;
    dialog.oncancel = (e) => {
      e.preventDefault();
      exit();
    };
    dialog.onclick = (e) => {
      if (e.target !== dialog) return;
      const r = dialog.getBoundingClientRect();
      if (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      )
        exit();
    };
    return () => {
      if (initialPrefs && initialPrefs !== cache.get(prefix + "prefs")) {
        try {
          applyConfig(JSON.parse(initialPrefs));
        } catch {
          $("warning").textContent = "Could not restore previous settings.";
        }
      }
      dialog.showModal();
      frame.contentWindow.focus();
      restore();
      start();
      size();
    };
  }
})();
