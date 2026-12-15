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
    // STATIC_LAYOUT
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
    // BENCH_ENGINE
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
