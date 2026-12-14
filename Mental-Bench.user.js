// ==UserScript==
// @name         Mental Bench · Zetamac launcher
// @namespace    https://github.com/JadanPoll/Frontier.Human_Esolang
// @version      0.1.0
// @description  Launch an independent drill that checks GitHub main on each open.
// @match        https://arithmetic.zetamac.com/*
// @run-at       document-idle
// @grant        none
// @noframes
// @updateURL    https://raw.githubusercontent.com/JadanPoll/Frontier.Human_Esolang/main/Mental-Bench.user.js
// @downloadURL  https://raw.githubusercontent.com/JadanPoll/Frontier.Human_Esolang/main/Mental-Bench.user.js
// ==/UserScript==
(() => {
  if (window.top !== window || document.getElementById("mental-bench-link"))
    return;
  const link = document.createElement("a");
  link.id = "mental-bench-link";
  link.href =
    "https://raw.githack.com/JadanPoll/Frontier.Human_Esolang/main/Bench.html";
  link.textContent = "Mental Bench ↗";
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.style.cssText =
    "position:fixed;left:12px;bottom:max(12px,env(safe-area-inset-bottom));z-index:99999;background:#ecf6f1;color:#065948;font:600 14px system-ui;padding:10px 14px;border-radius:24px;text-decoration:none";
  document.body.append(link);
})();
