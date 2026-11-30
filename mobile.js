/* =====================================================================
   AI Verse — simple mobile navigation for the AI apps
   On phones (whenever an app would show its bottom tab bar) this:
   - gives every app the same black and white, spacious, app-like look
   - replaces the crowded tab bar with a floating tab pill (4 main tabs with
     icons and names) and a round More button
   - puts the other sections, Settings and Back to AI Verse in a More sheet
   - shows a simple app bar (name + settings), hides the AIV copilot button
     and the uses counter, and tidies the AIV key banner
   Add to each app:  <script src="../mobile.js" defer></script>
   ===================================================================== */
(function () {
  'use strict';
  if (window.__aivMobile) return; window.__aivMobile = true;

  var MAX_MAIN = 4;
  var css = "html.aivm .aivl-foot,html.aivm footer.aivl-foot{display:none!important}html.aivm.aivm-embed{height:100%!important;overflow:hidden!important;background:var(--bg)!important;overscroll-behavior:none}html.aivm.aivm-embed body{height:100%!important;min-height:0!important;overflow-x:hidden!important;overflow-y:auto!important;-webkit-overflow-scrolling:touch;overscroll-behavior:none;margin:0!important;padding-bottom:calc(68px + env(safe-area-inset-bottom))!important}html.aivm.aivm-embed footer,html.aivm.aivm-embed .foot,html.aivm.aivm-embed .footer{margin-bottom:0!important;padding-bottom:0!important}html.aivm.aivm-embed .shell,html.aivm.aivm-embed main{padding-bottom:0!important;margin-bottom:0!important;min-height:0!important}html.aivm .aivm-sub{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;margin:2px 0 12px;padding:2px 0}html.aivm .aivm-sub::-webkit-scrollbar{display:none}html.aivm .aivm-sub[hidden]{display:none}html.aivm .aivm-sub button{flex:none;font:inherit;font-size:13.5px;font-weight:600;border:1px solid var(--line,#ececee);background:var(--bg,#fff);color:var(--muted,#6e6e73);border-radius:999px;padding:8px 16px;min-height:36px;cursor:pointer;white-space:nowrap}html.aivm .aivm-sub button.on{background:var(--ink,#0b0b0c);border-color:var(--ink,#0b0b0c);color:var(--bg,#fff)}.aivm-sub{display:none}html.aivm .aivm-grouped .aivm-tabs{justify-content:space-between;padding:5px 8px}html.aivm .aivm-grouped .aivm-it{flex:1 1 0;max-width:none}.aivm-setx{display:none}html.aivm .aivm-setx{display:flex;flex-direction:column;gap:0;margin:0 0 16px;border:1px solid var(--line,#ececee);border-radius:16px;overflow:hidden}html.aivm .aivm-setx a,html.aivm .aivm-setx button{display:flex;align-items:center;gap:12px;padding:14px 16px;font:inherit;font-size:15px;font-weight:500;color:var(--ink,#0b0b0c);background:var(--bg,#fff);border:0;border-bottom:1px solid var(--line,#ececee);text-decoration:none;text-align:left;cursor:pointer}html.aivm .aivm-setx>*:last-child{border-bottom:0}html.aivm .aivm-setx .i{display:flex;width:20px;height:20px}html.aivm .aivm-setx svg{width:20px;height:20px}.aivm-gear{display:none}html.aivm .aivm-gear{display:grid;place-items:center;flex:none;width:40px;height:40px;border-radius:50%;border:1px solid var(--line,#ececee);background:var(--bg,#fff);color:var(--ink,#0b0b0c);cursor:pointer;padding:0;margin-left:6px}html.aivm .aivm-gear svg{width:19px;height:19px}html.aivm{--bg:#fff;--card:#f5f5f6;--box:#fff;--line:#ececee;--ink:#0b0b0c;--muted:#6e6e73;--soft:#a0a0a6;--btn:#0b0b0c;--btn-ink:#fff;--r:20px;--kcal:var(--ink);--pro:var(--ink);--carb:var(--ink);--fat:var(--ink);--sleep:var(--ink);--lift:var(--ink);--water:var(--ink);--good:var(--ink);--good-bg:var(--card);--warn:var(--ink);--warn-bg:var(--card);--med:var(--muted);--panel:#fff;--panel2:#f5f5f6;--accent:#0b0b0c;--accent2:#f0f0f1;--accent-ink:#fff;--low:#6e6e73;--ok:#0b0b0c;--shadow:none;-webkit-text-size-adjust:100%;-webkit-tap-highlight-color:transparent}@media (prefers-color-scheme:dark){html.aivm{--bg:#0b0b0c;--card:#18181a;--box:#0b0b0c;--line:#26262a;--ink:#f4f4f5;--muted:#9c9ca3;--soft:#6f6f76;--btn:#f4f4f5;--btn-ink:#0b0b0c;--panel:#0b0b0c;--panel2:#18181a;--accent:#f4f4f5;--accent2:#1f1f22;--accent-ink:#0b0b0c;--low:#9c9ca3;--ok:#f4f4f5}}html.aivm body{background:var(--bg)!important;color:var(--ink);font-family:-apple-system,BlinkMacSystemFont,\"SF Pro Text\",Inter,\"Segoe UI\",Roboto,system-ui,sans-serif!important;font-size:15px;line-height:1.5;padding-bottom:calc(104px + env(safe-area-inset-bottom))!important}html.aivm h1,html.aivm h2,html.aivm h3,html.aivm .stat b,html.aivm #gate h3,html.aivm .logo{font-family:inherit!important}html.aivm a{color:inherit}html.aivm nav.tabs,html.aivm .mtabs,html.aivm #btnMenu,html.aivm #btnConnect,html.aivm #aivx-panel-host{display:none!important}html.aivm .badge:not(.off):not(.pill),html.aivm #aiBadge:not(.off){display:none!important}html.aivm #aiBadge.off{font-size:12px!important;padding:7px 12px!important;border-radius:999px;background:var(--card)!important;color:var(--muted)!important;border:0!important}html.aivm .shell{padding:0 24px 24px!important;margin:0 auto!important;border:0!important;max-width:640px}html.aivm main{padding:0 24px 24px!important}html.aivm .app{display:block!important}html.aivm header.top{position:sticky;top:0;z-index:20;display:flex!important;flex-direction:row!important;align-items:center!important;justify-content:space-between!important;gap:12px!important;margin:0 -24px 20px!important;padding:calc(16px + env(safe-area-inset-top)) 24px 12px!important;background:color-mix(in srgb,var(--bg) 86%,transparent);-webkit-backdrop-filter:saturate(1.6) blur(16px);backdrop-filter:saturate(1.6) blur(16px)}html.aivm header.top h1{font-size:21px!important;line-height:1.15!important;font-weight:700!important;letter-spacing:-.025em!important;margin:0!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}html.aivm header.top>div:first-child{min-width:0}html.aivm header.top .sub{display:none!important}html.aivm header.top .hdr-r{display:flex;align-items:center;gap:8px;flex:none}html.aivm .icon-btn{width:36px!important;height:36px!important;border:0!important;background:var(--card)!important;color:var(--ink)!important}html.aivm .topbar{margin:0 -24px 14px!important;padding:calc(14px + env(safe-area-inset-top)) 24px 10px!important;gap:10px!important;flex-wrap:nowrap!important;background:color-mix(in srgb,var(--bg) 86%,transparent)!important}html.aivm .cmd{border:0!important;background:var(--card)!important;box-shadow:none!important;border-radius:14px!important;min-height:44px;padding:3px 5px 3px 14px!important}html.aivm .cmd input{min-height:36px!important;background:none!important;padding:0!important}html.aivm .vh{margin:8px 0 28px!important;align-items:center!important}html.aivm .vh h1{font-size:24px!important;line-height:1.15!important;font-weight:700!important;letter-spacing:-.025em!important}html.aivm .vh .sub,html.aivm .sub{font-size:14px}html.aivm h2{font-size:16px!important;line-height:1.25!important;font-weight:650!important;letter-spacing:-.01em!important;margin:40px 0 16px!important}html.aivm .view>h2:first-child,html.aivm header.top+.view h2:first-child{margin-top:10px!important}html.aivm h3{font-size:15px!important;font-weight:600!important;letter-spacing:-.01em}html.aivm h4{font-size:12px!important;letter-spacing:.06em!important;margin:20px 0 8px!important}html.aivm .muted,html.aivm .hint,html.aivm .m,html.aivm .note{color:var(--muted)!important}html.aivm .grid,html.aivm .grid2,html.aivm .grid3,html.aivm .stats,html.aivm .tool-tiles{gap:16px!important}html.aivm .grid2,html.aivm .stats{margin-bottom:20px!important}html.aivm .stat,html.aivm .tile{background:var(--card)!important;border:0!important;border-radius:18px!important;padding:14px 14px 13px!important;box-shadow:none!important}html.aivm .stat b{font-size:24px!important;font-weight:700!important;letter-spacing:-.03em!important;line-height:1.1!important;margin-top:10px!important}html.aivm .acts .stat b,html.aivm .tile b{font-size:14px!important;letter-spacing:-.01em!important;margin-top:8px!important}html.aivm .stat .ic,html.aivm .tile .ic{width:18px!important;height:18px!important}html.aivm .stat .ic{color:var(--ink)!important;opacity:.9}html.aivm .stat>span:last-child,html.aivm .tile>span:last-child{font-size:12px!important;line-height:1.35!important;color:var(--muted)!important}html.aivm .box,html.aivm .card{background:var(--bg)!important;border:1px solid var(--line)!important;border-radius:18px!important;padding:16px!important;box-shadow:none!important}html.aivm .soft{background:var(--card)!important;border:0!important;border-radius:18px!important;padding:16px!important}html.aivm .card{margin-bottom:20px!important}html.aivm .box+.box,html.aivm .soft+.soft,html.aivm .box+.soft,html.aivm .soft+.box{margin-top:16px!important}html.aivm .item{border:0!important;background:var(--card)!important;border-radius:14px!important;padding:12px 14px!important}html.aivm .list{gap:12px!important}html.aivm .pill,html.aivm .chip{border-radius:999px!important}html.aivm .chips{gap:10px!important}html.aivm button.chip{min-height:32px;padding:5px 12px!important;font-size:13px!important;background:var(--bg);border:1px solid var(--line);color:var(--ink)}html.aivm .seg{padding:4px!important;gap:6px!important;border-radius:12px!important;margin-bottom:18px!important}html.aivm .seg button{font-size:12.5px!important;padding:6px 12px!important;border-radius:9px!important}html.aivm .row{gap:10px}html.aivm .row.wrap{row-gap:12px}html.aivm .btn{min-height:40px;border-radius:12px!important;padding:0 16px!important;font-size:14px!important;font-weight:600!important;border-color:var(--line)!important}html.aivm .btn.primary{background:var(--ink)!important;border-color:var(--ink)!important;color:var(--bg)!important}html.aivm .btn.sm{min-height:32px;border-radius:10px!important;padding:0 12px!important;font-size:13px!important}html.aivm .btn.ghost{border-color:transparent!important;background:transparent!important}html.aivm input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=file]):not([type=color]),html.aivm select,html.aivm textarea{font-size:16px!important;border-radius:12px!important;border:1px solid transparent!important;background-color:var(--card)!important;color:var(--ink)!important;box-shadow:none!important}html.aivm input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=file]):not([type=color]),html.aivm select{min-height:44px;padding:0 14px!important}html.aivm textarea{padding:13px 14px!important}html.aivm input:focus,html.aivm select:focus,html.aivm textarea:focus{border-color:var(--ink)!important;outline:0}html.aivm .cmd input,html.aivm .addbar input{background:none!important;border:0!important}html.aivm .mic-btn{width:34px!important;height:34px!important;border:0!important;background:var(--bg)!important;color:var(--ink)!important}html.aivm label{font-size:12.5px;margin-bottom:16px}html.aivm label.check{margin-bottom:12px}html.aivm dialog h2{margin-top:0!important}html.aivm dialog{border:0!important;border-radius:26px 26px 0 0!important;width:100vw!important;max-width:100vw!important;margin:auto 0 0!important;max-height:92vh;box-shadow:0 -12px 48px rgba(0,0,0,.22)!important}html.aivm dialog[open]{animation:aivm-up .26s cubic-bezier(.2,.8,.2,1)}html.aivm .dlg-b{padding:18px 20px calc(22px + env(safe-area-inset-bottom))!important}html.aivm .dlg-h{padding:18px 20px 12px!important;border:0!important}html.aivm .fd-in{padding:28px 22px calc(24px + env(safe-area-inset-bottom))!important}html.aivm .view.on{animation:aivm-in .22s ease!important}@keyframes aivm-in{from{opacity:0;transform:translateY(6px)}}@keyframes aivm-up{from{transform:translateY(40px);opacity:0}}html.aivm header.top h1{font-size:18px!important}html.aivm .vh h1{font-size:22px!important}html.aivm h2{font-size:15px!important;margin:32px 0 12px!important}html.aivm .grid:has(>.stat:nth-child(4):last-child),html.aivm .stats:has(>.stat:nth-child(4):last-child){grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:8px!important}html.aivm .grid:has(>.stat:nth-child(4):last-child)>.stat,html.aivm .stats>.stat{background:transparent!important;border:1px solid var(--line)!important;border-radius:14px!important;padding:9px 8px 8px!important;min-width:0}html.aivm .grid:has(>.stat:nth-child(4):last-child)>.stat b,html.aivm .stats>.stat b{font-size:17px!important;margin-top:6px!important;line-height:1.15!important}html.aivm .grid:has(>.stat:nth-child(4):last-child)>.stat b small{font-size:11px!important}html.aivm .grid:has(>.stat:nth-child(4):last-child)>.stat>span:last-child,html.aivm .stats>.stat>span{display:block;font-size:10.5px!important;line-height:1.25!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}html.aivm .grid:has(>.stat:nth-child(4):last-child)>.stat .ic{width:15px!important;height:15px!important}html.aivm .grid:has(>.stat:nth-child(4):last-child)>.stat .tiny{font-size:10px!important}html.aivm .soft .coach-head{margin-bottom:12px!important;font-size:14px}html.aivm body{font-size:13px!important;padding-bottom:calc(76px + env(safe-area-inset-bottom))!important}html.aivm .shell,html.aivm main{padding:0 14px 14px!important}html.aivm header.top{margin:0 -14px 10px!important;padding:calc(8px + env(safe-area-inset-top)) 14px 6px!important}html.aivm .topbar{margin:0 -14px 8px!important;padding:calc(8px + env(safe-area-inset-top)) 14px 6px!important}html.aivm header.top h1{font-size:15px!important}html.aivm .vh{margin:4px 0 14px!important}html.aivm .vh h1{font-size:17px!important}html.aivm .vh .sub,html.aivm .sub{font-size:12px!important}html.aivm .icon-btn{width:28px!important;height:28px!important}html.aivm .icon-btn .ic{width:15px!important;height:15px!important}html.aivm h2{font-size:13px!important;margin:18px 0 8px!important}html.aivm h3{font-size:13px!important}html.aivm h4{font-size:10.5px!important;margin:10px 0 4px!important}html.aivm .muted,html.aivm .hint,html.aivm .m,html.aivm .note,html.aivm .small{font-size:11.5px!important}html.aivm .box,html.aivm .card,html.aivm .soft{padding:8px 9px!important;border-radius:10px!important;font-size:12.5px}html.aivm .card{margin-bottom:8px!important}html.aivm .box+.box,html.aivm .soft+.soft,html.aivm .box+.soft,html.aivm .soft+.box{margin-top:6px!important}html.aivm .box h3,html.aivm .card h3,html.aivm .soft h3,html.aivm .card-h h3{font-size:12.5px!important}html.aivm .card-h{margin-bottom:4px!important}html.aivm .grid,html.aivm .grid2,html.aivm .grid3,html.aivm .stats,html.aivm .tool-tiles{gap:6px!important}html.aivm .grid2,html.aivm .stats{margin-bottom:10px!important}html.aivm .stat,html.aivm .tile{padding:6px 7px!important;border-radius:9px!important}html.aivm .stat b,html.aivm .tile b{font-size:12px!important;margin-top:3px!important;line-height:1.2!important}html.aivm .stat>span:last-child,html.aivm .tile>span:last-child,html.aivm .stats>.stat>span{font-size:10px!important;line-height:1.25!important}html.aivm .stat .ic,html.aivm .tile .ic{width:12px!important;height:12px!important}html.aivm .grid:has(>.stat:nth-child(4):last-child),html.aivm .stats:has(>.stat:nth-child(4):last-child){gap:5px!important}html.aivm .grid:has(>.stat:nth-child(4):last-child)>.stat,html.aivm .stats>.stat{padding:5px 6px!important;border-radius:9px!important}html.aivm .grid:has(>.stat:nth-child(4):last-child)>.stat b,html.aivm .stats>.stat b{font-size:13px!important;margin-top:3px!important}html.aivm .grid:has(>.stat:nth-child(4):last-child)>.stat .ic{width:11px!important;height:11px!important}html.aivm .item{padding:6px 8px!important;border-radius:8px!important;font-size:12.5px}html.aivm .list{gap:5px!important}html.aivm .btn{min-height:26px!important;border-radius:7px!important;padding:0 9px!important;font-size:11.5px!important;gap:4px!important}html.aivm .btn.sm{min-height:22px!important;border-radius:6px!important;padding:0 7px!important;font-size:11px!important}html.aivm .btn .ic{width:12px!important;height:12px!important}html.aivm input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=file]):not([type=color]),html.aivm select{min-height:28px!important;padding:0 8px!important;border-radius:7px!important}html.aivm input:not([type=checkbox]):not([type=radio]),html.aivm select,html.aivm textarea{font-size:13px!important}html.aivm textarea{padding:6px 8px!important;border-radius:7px!important}html.aivm label{margin-bottom:7px!important;font-size:11px!important}html.aivm label.check{margin-bottom:6px!important}html.aivm .cmd{min-height:30px!important;border-radius:8px!important;padding:1px 3px 1px 9px!important}html.aivm .cmd input{min-height:26px!important}html.aivm .mic-btn,html.aivm .askbar .icon-btn{width:24px!important;height:24px!important}html.aivm .askbar{gap:5px!important}html.aivm button.chip{min-height:20px!important;padding:1px 7px!important;font-size:10.5px!important}html.aivm .chips{gap:4px!important}html.aivm .pill{font-size:10px!important;padding:0 6px!important}html.aivm .coach-head,html.aivm .soft .coach-head{font-size:12px!important;margin-bottom:5px!important}html.aivm .seg{padding:2px!important;gap:3px!important;margin-bottom:9px!important;border-radius:7px!important}html.aivm .seg button{font-size:10.5px!important;padding:3px 7px!important;border-radius:5px!important}html.aivm ul.ex li,html.aivm .box li{margin:0;font-size:12px}html.aivm .aivpromo.aivp-sm{margin:16px auto 4px!important;padding:3px 3px 3px 10px!important;font-size:11px}html.aivm .aivpromo.aivp-sm .t b{font-size:11px!important}html.aivm .aivpromo.aivp-sm a.go{padding:3px 8px!important;font-size:10.5px!important}html.aivm dialog{border-radius:16px 16px 0 0!important}html.aivm .dlg-b{padding:10px 12px calc(12px + env(safe-area-inset-bottom))!important}html.aivm .dlg-h{padding:10px 12px 6px!important}html.aivm .row{gap:6px}html.aivm .acts .stat b,html.aivm .grid3 .stat b{font-size:12px!important;margin-top:3px!important}html.aivm .empty,html.aivm .kv,html.aivm td,html.aivm th,html.aivm .t{font-size:12.5px!important}html.aivm table td,html.aivm table th{padding-top:4px!important;padding-bottom:4px!important}html.aivm .demobar{padding:8px 10px!important;border-radius:10px!important;margin:0 0 8px!important}html.aivm .demobar .h{font-size:12.5px!important}html.aivm .demobar .acts{margin-top:6px!important;gap:6px!important}html.aivm .demobar .acts button{font-size:11.5px!important;padding:3px 10px!important}html.aivm .aivl-foot{font-size:10.5px!important;margin-top:16px!important}html.aivm input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=file]):not([type=color]),html.aivm select,html.aivm textarea,html.aivm .cmd input,html.aivm .askbar input{font-size:13px!important}html.aivm.aivm-embed header.top{display:none!important}html.aivm.aivm-embed .shell,html.aivm.aivm-embed main{padding-top:12px!important}html.aivm h2{margin:30px 0 12px!important}html.aivm .view>h2:first-child{margin-top:6px!important}html.aivm .grid,html.aivm .grid2,html.aivm .grid3,html.aivm .stats,html.aivm .tool-tiles{gap:10px!important}html.aivm .grid2,html.aivm .stats,html.aivm .view>.grid{margin-bottom:22px!important}html.aivm .card,html.aivm .view>.box,html.aivm .view>.soft{margin-bottom:18px!important}html.aivm .box+.box,html.aivm .soft+.soft,html.aivm .box+.soft,html.aivm .soft+.box{margin-top:16px!important}html.aivm .box,html.aivm .card,html.aivm .soft{padding:12px 13px!important}html.aivm .list{gap:8px!important}html.aivm .kv{row-gap:8px!important}html.aivm .row{gap:8px}html.aivm .view>.row,html.aivm .view>.acts{margin:4px 0 22px!important}html.aivm label{margin-bottom:12px!important}html.aivm .aivr{margin:22px 0 30px!important}html.aivm .demobar{margin-bottom:18px!important}html.aivm h2{margin:26px 0 10px!important}html.aivm .view>h2:first-child{margin-top:8px!important}html.aivm .grid2,html.aivm .stats,html.aivm .view>.grid,html.aivm .view>.grid3,html.aivm .view>.tool-tiles{margin-bottom:0!important}html.aivm .card,html.aivm .view>.box,html.aivm .view>.soft,html.aivm .view>.hero-ask,html.aivm .view>.list,html.aivm .view>.empty{margin-bottom:0!important}html.aivm .view>h2+.box,html.aivm .view>h2+.soft,html.aivm .view>h2+.card{margin-top:0!important}html.aivm .box+.box,html.aivm .soft+.soft,html.aivm .box+.soft,html.aivm .soft+.box,html.aivm .card+.card{margin-top:0!important}html.aivm .view>.row,html.aivm .view>.acts{margin:4px 0 0!important}html.aivm .aivr{margin:16px 0 0!important}html.aivm .aivr{padding-top:4px!important;padding-bottom:4px!important}html.aivm .aivr-box{width:min(88%,320px)!important}html.aivm .demobar{margin-bottom:0!important}html.aivm .view>*:last-child{margin-bottom:24px!important}html.aivm .view>*+*:not(.aivr){margin-top:22px!important}html.aivm .view>:is(h2,h3,.aivm-sub)+*:not(.aivr):not(h2){margin-top:10px!important}html.aivm .hero-ask h2{margin:0 0 6px!important;font-size:17px!important;line-height:1.25!important}html.aivm .hero-ask{padding:14px 14px!important}html.aivm .view>:is(h2,h3,.seg)+*{margin-top:12px!important}html.aivm .view>div:not([class])>:is(.box,.card,.soft,.grid,.grid2,.list,details)+:is(.box,.card,.soft,.grid,.grid2,.list,details,h2,h3){margin-top:22px!important}html.aivm :is(#ivBody,#grBody,#rsBody,#cBody,#trBody)>*+*{margin-top:22px!important}html.aivm :is(#ivBody,#grBody,#rsBody,#cBody,#trBody)>:is(h2,h3,.seg)+*{margin-top:12px!important}html.aivm .cal-wrap>*+*{margin-top:22px!important}html.aivm .grid2:has(>.card),html.aivm .grid2:has(>.box){row-gap:14px!important}html.aivm .view>.seg{margin-bottom:0!important}html.aivm h2{font-size:19px!important;font-weight:700!important;letter-spacing:-.02em!important;line-height:1.2!important}html.aivm .card-h h3,html.aivm .box>h3:first-child,html.aivm .card>h3:first-child{font-size:15.5px!important;font-weight:650!important}html.aivm .coach-head,html.aivm .soft .coach-head{font-size:14px!important}html.aivm .aivm-bar{height:44px!important;left:14px!important;right:14px!important;gap:8px!important;bottom:calc(10px + env(safe-area-inset-bottom))!important}html.aivm .aivm-tabs{height:44px!important;padding:3px 6px!important;gap:3px!important}html.aivm .aivm-it{height:36px!important;flex:0 1 44px!important;gap:2px!important;font-size:8.5px!important;border-radius:10px!important}html.aivm .aivm-it .i,html.aivm .aivm-it .i svg{width:15px!important;height:15px!important}html.aivm .aivm-more{flex:0 0 44px!important;width:44px!important;height:44px!important;border-radius:50%!important}html.aivm .aivm-more .i,html.aivm .aivm-more .i svg{width:16px!important;height:16px!important}html.aivm .aivm-row{min-height:36px!important;font-size:13px!important;margin:2px 0!important}html.aivm .aivm-row .i,html.aivm .aivm-row .i svg{width:15px!important;height:15px!important}.aivm-sheet{border-radius:16px 16px 0 0!important;padding:6px 10px calc(10px + env(safe-area-inset-bottom))!important}.aivr{display:none}html.aivm .aivr{display:block;margin:14px 0 22px}html.aivm .aivr-box{position:relative;width:min(100%,64vh);aspect-ratio:1;margin:0 auto}html.aivm .aivr svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}html.aivm .aivr .trk{fill:none;stroke:color-mix(in srgb,var(--ink) 9%,var(--bg));stroke-width:7;stroke-linecap:round}html.aivm .aivr .val{fill:none;stroke:var(--ink);stroke-width:7;stroke-linecap:round}html.aivm .aivr-c{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);text-align:center;pointer-events:none}html.aivm .aivr-c b{display:block;font-size:44px;font-weight:700;letter-spacing:-.04em;line-height:1}html.aivm .aivr-c span{display:block;margin-top:6px;font-size:12px;color:var(--muted);letter-spacing:.06em;text-transform:uppercase}html.aivm .aivr-l{position:absolute;display:flex;flex-direction:column;align-items:center;gap:1px;max-width:24%;padding:2px 4px;border:0;background:none;color:var(--ink);font:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}html.aivm .aivr-l:disabled{cursor:default}html.aivm .aivr-l b{font-size:14px;font-weight:700;letter-spacing:-.02em;white-space:nowrap}html.aivm .aivr-l b small{font-size:10px;font-weight:600;color:var(--muted)}html.aivm .aivr-l span{font-size:10px;color:var(--muted);text-align:center;line-height:1.2}html.aivm .aivr-t{transform:translate(-50%,-50%)}html.aivm .aivr-b{transform:translate(-50%,-50%)}html.aivm .aivr-l.aivr-l{transform:translate(-50%,-50%)}html.aivm .aivr-h{margin-top:14px!important}.aivm-bar{display:none}html.aivm .aivm-bar{display:flex;position:fixed;left:20px;right:20px;bottom:calc(14px + env(safe-area-inset-bottom));z-index:60;height:56px;gap:14px;align-items:center;font-family:inherit;pointer-events:none}.aivm-tabs{flex:1 1 auto;min-width:0;display:flex;align-items:center;justify-content:space-around;gap:6px;height:56px;padding:5px 10px;border-radius:999px;background:color-mix(in srgb,var(--bg,#fff) 84%,transparent);-webkit-backdrop-filter:saturate(1.8) blur(20px);backdrop-filter:saturate(1.8) blur(20px);border:1px solid var(--line,#ececee);box-shadow:0 10px 30px rgba(0,0,0,.10),0 1px 3px rgba(0,0,0,.05);pointer-events:auto}.aivm-it{flex:0 1 54px;min-width:0;height:46px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;border:0;border-radius:14px;background:transparent;color:var(--muted,#6e6e73);text-decoration:none;cursor:pointer;font-family:inherit;font-size:9.5px;font-weight:600;line-height:1;letter-spacing:.01em;padding:0 2px;transition:background .18s,color .18s,transform .12s;-webkit-tap-highlight-color:transparent}.aivm-it:active{transform:scale(.94)}.aivm-it .i{display:flex;width:19px;height:19px;flex:none;align-items:center;justify-content:center}.aivm-it .i svg{width:19px;height:19px}.aivm-it .l{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.aivm-it.on{background:var(--card,#f5f5f6);color:var(--ink,#0b0b0c)}.aivm-it:focus-visible{outline:2px solid var(--ink,#111);outline-offset:2px}.aivm-more{flex:0 0 56px;width:56px;height:56px;border-radius:50%!important;background:var(--ink,#0b0b0c)!important;color:var(--bg,#fff)!important;box-shadow:0 10px 26px rgba(0,0,0,.22);pointer-events:auto}.aivm-more .i,.aivm-more .i svg{width:20px;height:20px}.aivm-more .l{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}.aivm-scrim{position:fixed;inset:0;z-index:70;background:rgba(0,0,0,.38);opacity:0;pointer-events:none;transition:opacity .2s}.aivm-scrim.open{opacity:1;pointer-events:auto}.aivm-sheet{position:fixed;left:0;right:0;bottom:0;z-index:71;background:var(--bg,#fff);color:var(--ink,#111);border-radius:26px 26px 0 0;padding:10px 14px calc(18px + env(safe-area-inset-bottom));transform:translateY(105%);transition:transform .26s cubic-bezier(.2,.8,.2,1);max-height:82vh;overflow:auto;box-shadow:0 -12px 48px rgba(0,0,0,.2);font-family:inherit}.aivm-sheet.open{transform:none}.aivm-grab{width:38px;height:5px;border-radius:9px;background:var(--line,#e7e5e1);margin:2px auto 12px}html.aivm .aivm-sheet h2{font-family:inherit;font-size:12px!important;font-weight:600!important;line-height:1!important;letter-spacing:.07em!important;text-transform:uppercase;color:var(--muted,#6e6e73);margin:8px 10px 8px!important}.aivm-row{display:flex;align-items:center;gap:14px;width:100%;min-height:46px;margin:4px 0;padding:0 12px;border:0;border-radius:14px;background:transparent;color:inherit;text-decoration:none;font-family:inherit;font-size:15px;font-weight:500;line-height:1.2;text-align:left;cursor:pointer}.aivm-row:active,.aivm-row.on{background:var(--card,rgba(0,0,0,.05))}.aivm-row .i{display:flex;width:19px;height:19px;flex:none;align-items:center;justify-content:center}.aivm-row .i svg{width:19px;height:19px}.aivm-sep{height:1px;background:var(--line,#e7e5e1);margin:8px 10px}.aivpromo.aivp-sm{display:flex;flex-wrap:nowrap!important;align-items:center;gap:8px!important;max-width:560px;margin:32px auto 8px!important;padding:6px 6px 6px 16px!important;border-radius:999px!important;background:var(--card,#f4f3f1)!important;color:var(--ink,#111)!important;border:0;font-size:13px}.aivpromo.aivp-sm[hidden]{display:none!important}.aivpromo.aivp-sm .t{flex:1 1 auto!important;min-width:0!important;font-size:13px!important;line-height:1.3!important}.aivpromo.aivp-sm .t b{display:block;font-size:13px!important;font-weight:500!important;margin:0!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.aivpromo.aivp-sm .t span{display:none!important}.aivpromo.aivp-sm a.go{background:var(--ink,#111)!important;color:var(--bg,#fff)!important;font-size:12.5px!important;padding:8px 14px!important;border-radius:99px!important;white-space:nowrap}.aivpromo.aivp-sm .add{font-size:12px!important;white-space:nowrap;color:inherit!important;opacity:.7;background:none!important;border:0!important;padding:4px!important;text-decoration:underline;cursor:pointer}.aivpromo.aivp-sm .x{color:inherit!important;opacity:.55;background:none!important;border:0!important;font-size:16px!important;padding:2px 6px!important;cursor:pointer}@media (max-width:420px){.aivpromo.aivp-sm .add{display:none!important}}@media (max-width:374px){.aivpromo.aivp-sm .t b{white-space:normal}html.aivm .aivm-bar{left:12px;right:12px;gap:10px}html.aivm .shell,html.aivm main{padding-left:18px!important;padding-right:18px!important}html.aivm header.top,html.aivm .topbar{margin-left:-18px!important;margin-right:-18px!important;padding-left:18px!important;padding-right:18px!important}.aivm-tabs{padding:5px 6px}}@media (prefers-reduced-motion:reduce){.aivm-it,.aivm-sheet,.aivm-scrim{transition:none}html.aivm .view.on,html.aivm dialog[open]{animation:none!important}}html.aivm .aivr{overflow:hidden;padding:18px 0}html.aivm .aivr-box{width:min(100%,62svh,62vh)!important}html.aivm .aivr-l.aivr-l{max-width:none;padding:0}html.aivm .aivr-l b{white-space:normal!important;overflow-wrap:normal;word-break:keep-all;font-size:clamp(11px,3.6vw,14px)!important;line-height:1.15;text-align:center}html.aivm .aivr-l span{overflow-wrap:anywhere}html.aivm .aivr-l.aivr-pl{left:0!important;width:17%;transform:translateY(-50%)!important}html.aivm .aivr-l.aivr-pr{left:auto!important;right:0;width:17%;transform:translateY(-50%)!important}html.aivm .aivr-l.aivr-pt,html.aivm .aivr-l.aivr-pb{width:44%;transform:translate(-50%,-50%)!important}html.aivm,html.aivm body{overflow-x:hidden!important;overscroll-behavior-x:none;max-width:100%}html.aivm body{overflow-x:clip!important;touch-action:pan-y pinch-zoom;position:relative}html.aivm .view,html.aivm .shell,html.aivm main,html.aivm .app{max-width:100%;min-width:0;overflow-x:clip}html.aivm img,html.aivm video,html.aivm canvas,html.aivm svg,html.aivm iframe{max-width:100%}html.aivm table{display:block;max-width:100%;overflow-x:auto;-webkit-overflow-scrolling:touch}html.aivm pre,html.aivm code{white-space:pre-wrap;overflow-wrap:anywhere}html.aivm .md,html.aivm .msg,html.aivm .item,html.aivm .kv,html.aivm .box,html.aivm .card,html.aivm .soft{overflow-wrap:anywhere;min-width:0}html.aivm .seg,html.aivm .chips{max-width:100%}html.aivm *{-webkit-touch-callout:none}html.aivm input,html.aivm textarea,html.aivm [contenteditable]{-webkit-touch-callout:default}html.aivm a,html.aivm button{touch-action:manipulation}html.aivm .aivm-ask{position:sticky;top:var(--aivm-hh,0px);z-index:19;display:flex;align-items:center;gap:8px;margin:0 -14px 18px;padding:8px 14px 10px;background:color-mix(in srgb,var(--bg) 88%,transparent);-webkit-backdrop-filter:saturate(1.6) blur(16px);backdrop-filter:saturate(1.6) blur(16px)}html.aivm .aivm-ask[hidden]{display:none!important}html.aivm .aivm-ask::before{content:'';position:absolute;left:14px;right:14px;top:8px;bottom:10px;border:1px solid var(--line);border-radius:14px;background:var(--box,var(--bg));z-index:-1}html.aivm .aivm-ask-ic{display:inline-flex;flex:none;margin-left:12px;color:var(--muted)}html.aivm #aivmAsk input{flex:1;min-width:0;min-height:44px!important;padding:0!important;border:0!important;background:transparent!important;background-color:transparent!important;box-shadow:none!important;font-size:16px!important;color:var(--ink)!important}html.aivm .aivm-ask button{flex:none;margin-right:6px;border:0;border-radius:99px;padding:8px 16px;min-height:36px;background:var(--ink);color:var(--bg);font:inherit;font-size:13.5px;font-weight:600;cursor:pointer}html.aivm.aivm-sticky .view>.soft:has(#askForm):not(:has(.msg)),html.aivm.aivm-sticky .view>.card:has(#askForm):not(:has(.msg)),html.aivm.aivm-sticky .view>.box:has(#askForm):not(:has(.msg)){display:none!important}html.aivm.aivm-sticky .view #askForm{display:none!important}html.aivm.aivm-sticky .view>h2.aiv-hometitle{display:none!important}html.aivm.aivm-sticky .view>.aiv-ask:not(:has(.aiv-out)){display:none!important}html.aivm.aivm-sticky .view>.aiv-ask>form,html.aivm.aivm-sticky .view>.aiv-ask>.aiv-sug{display:none!important}html.aivm.aivm-sticky .view>.aiv-ask .aiv-out{border-top:0;padding-top:0;margin-top:2px}html.aivm.aivm-sticky .view>.soft:has(#askForm),html.aivm.aivm-sticky .view>.aiv-ask{scroll-margin-top:calc(var(--aivm-hh,0px) + 76px)}html.aivm.aivm-sticky .view>.soft:has(#askForm):not(:has(.msg))+*,html.aivm.aivm-sticky .view>.aiv-ask:not(:has(.aiv-out))+*{margin-top:0!important}html.aivm.aivm-sticky .view>.aivr:first-child,html.aivm.aivm-sticky .view>.soft:has(#askForm):not(:has(.msg))+.aivr{margin-top:0!important}";

  var ICON_MORE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="5" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="19" cy="12" r="1.4"/></svg>';
  var ICON_PLUG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 2v5M15 2v5"/><path d="M6 7h12v4a6 6 0 0 1-12 0V7z"/><path d="M12 17v5"/></svg>';
  var ICON_GEAR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>';
  var ICON_BACK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>';
  var ICON_X = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4l16 16M20 4L4 20"/></svg>';

  var items = [], bar, sheet, scrim, moreBtn, origNav;

  function txt(el) { var c = el.cloneNode(true); c.querySelectorAll('.ico,svg').forEach(function (x) { x.remove(); }); c.querySelectorAll('*').forEach(function (x) { if (/^\s*\d+\s*$/.test(x.textContent)) x.remove(); }); return c.textContent.replace(/\s+/g, ' ').trim(); }
  function icon(el) { var i = el.querySelector('.ico'); return i ? i.innerHTML : ''; }
  function short(s) { s = String(s); return s.length > 11 ? s.split(/[\s&]+/)[0] : s; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function collect() {
    var seen = {}, out = [];
    var list = Array.prototype.slice.call(document.querySelectorAll('.mtabs a[data-nav]')).concat(Array.prototype.slice.call(document.querySelectorAll('a[data-nav]')));
    list.forEach(function (a) {
      var k = a.getAttribute('data-nav');
      if (!k || seen[k]) { if (k && seen[k] && !seen[k].icon) seen[k].icon = icon(a); return; }
      if (a.closest('.aivm-bar,.aivm-sheet')) return;
      var it = { key: k, label: txt(a), icon: icon(a), href: a.getAttribute('href') || ('#' + k) };
      seen[k] = it; out.push(it);
    });
    return out;
  }

  function go(key) {
    var o = document.querySelector('a[data-nav="' + key + '"]:not(.aivm-it)');
    if (o) { o.click(); } else { location.hash = '#' + key; }
    setTimeout(sync, 30);
  }
  function openSettings() {
    var b = document.getElementById('btnSettings');
    if (b) b.click(); else go('settings');
  }

  function activeKey() {
    var on = document.querySelector('a[data-nav].on:not(.aivm-it), a[data-nav][aria-current="page"]:not(.aivm-it)');
    if (on) return on.getAttribute('data-nav');
    var h = (location.hash || '').slice(1);
    return h || (items[0] && items[0].key);
  }

  /* Every section fits in the 4 bottom tabs: related sections share a tab and switch with a small row of
     sub-tabs at the top of the page. Settings is the 5th tab; Connections and Back to AI Verse live in Settings. */
  var GROUPS = {
    'ai-career': [['home', 'Home', ['home']], ['resume', 'Resume', ['resume', 'interview']], ['jobs', 'Jobs', ['jobs', 'tracker']], ['growth', 'Growth', ['growth']]],
    'ai-health-and-fitness': [['home', 'Home', ['home', 'analytics']], ['training', 'Training', ['training']], ['nutrition', 'Nutrition', ['nutrition']], ['body', 'Body', ['body', 'wellness']]],
    'ai-music': [['home', 'Home', ['home', 'foryou']], ['create', 'Create', ['create', 'blend']], ['playlists', 'Playlists', ['playlists']], ['discover', 'Discover', ['discover']]],
    'ai-personal-assistant': [['today', 'Today', ['today', 'habits', 'notes']], ['planner', 'Plan', ['planner', 'calendar', 'travel']], ['tasks', 'Tasks', ['tasks', 'reminders']], ['inbox', 'Inbox', ['inbox', 'compose', 'meetings']]],
    'ai-photo': [['home', 'Home', ['home', 'library']], ['edit', 'Edit', ['edit', 'collage', 'portrait']], ['create', 'Create', ['create', 'social']], ['video', 'Video', ['video']]],
    'ai-stock-and-finance': [['home', 'Home', ['home']], ['markets', 'Markets', ['markets', 'research', 'predict']], ['portfolio', 'Portfolio', ['portfolio']], ['budget', 'Budget', ['budget']]],
    'ai-study-and-research': [['home', 'Home', ['home']], ['learn', 'Learn', ['learn', 'sets']], ['papers', 'Research', ['papers', 'methods']], ['writing', 'Writing', ['writing']]]
  };
  var SHORT = { home: 'Home', foryou: 'For you', analytics: 'Progress', interview: 'Interview', tracker: 'Tracker', resume: 'Resume', jobs: 'Jobs', training: 'Training', body: 'Body', wellness: 'Wellness', create: 'Create', blend: 'Blend', today: 'Today', habits: 'Habits', notes: 'Notes', planner: 'Planner', calendar: 'Calendar', travel: 'Travel', tasks: 'Tasks', reminders: 'Reminders', inbox: 'Inbox', compose: 'Write', meetings: 'Meetings', library: 'Library', edit: 'Edit', collage: 'Collage', portrait: 'Portrait', markets: 'Markets', research: 'Research', predict: 'Predict', learn: 'Learn', sets: 'Study sets', papers: 'Papers', methods: 'Methods', writing: 'Writing' };
  var groups = null, lastIn = {}, sub = null;
  function slug() { var m = location.pathname.match(/(ai-[a-z-]+?)(\.desktop)?\.html/); return m ? m[1] : ''; }
  function groupOf(k) { if (!groups) return null; for (var i = 0; i < groups.length; i++) if (groups[i].keys.indexOf(k) >= 0) return groups[i]; return null; }
  function buildGroups() {
    var def = GROUPS[slug()]; if (!def) return null;
    var byKey = {}; items.forEach(function (i) { byKey[i.key] = i; });
    var used = {}, out = def.map(function (g) {
      var keys = g[2].filter(function (k) { return byKey[k]; }); keys.forEach(function (k) { used[k] = 1; });
      var first = byKey[g[0]] || byKey[keys[0]];
      return { key: g[0], label: g[1], keys: keys, icon: first ? first.icon : '', href: first ? first.href : '#' + g[0] };
    }).filter(function (g) { return g.keys.length; });
    // any section not listed joins the last tab, so nothing is ever hidden
    items.forEach(function (i) { if (!used[i.key] && i.key !== 'settings' && out.length) out[out.length - 1].keys.push(i.key); });
    return out.length ? out : null;
  }
  function paintSub() {
    var root = document.documentElement;
    if (!groups || !root.classList.contains('aivm')) { if (sub) sub.hidden = true; return; }
    var k = activeKey(), g = groupOf(k);
    if (!sub) {
      sub = document.createElement('div'); sub.id = 'aivmSub'; sub.className = 'aivm-sub'; sub.setAttribute('role', 'tablist');
      sub.addEventListener('click', function (e) { var b = e.target.closest('[data-k]'); if (!b) return; e.preventDefault(); go(b.getAttribute('data-k')); });
    }
    var firstView = document.querySelector('.view');
    if (firstView && sub.nextElementSibling !== firstView) firstView.parentNode.insertBefore(sub, firstView);
    if (!g || g.keys.length < 2) { sub.hidden = true; return; }
    lastIn[g.key] = k;
    var html = g.keys.map(function (x) { var it = items.filter(function (i) { return i.key === x; })[0]; return '<button type="button" role="tab" data-k="' + esc(x) + '" class="' + (x === k ? 'on' : '') + '" aria-selected="' + (x === k) + '">' + esc(SHORT[x] || (it ? it.label : x)) + '</button>'; }).join('');
    if (sub.getAttribute('data-h') !== g.key + ':' + k) { sub.innerHTML = html; sub.setAttribute('data-h', g.key + ':' + k); }
    sub.hidden = false;
  }
  function settingsExtras() {
    var root = document.documentElement, v = document.getElementById('v-settings');
    if (v && !document.getElementById('aivmSetX')) {
      var box = document.createElement('div'); box.id = 'aivmSetX'; box.className = 'aivm-setx';
      box.innerHTML = (document.querySelector('script[src*="connect.js"]') ? '<button type="button" data-x="connect"><span class="i" aria-hidden="true">' + ICON_PLUG + '</span>Connections</button>' : '') +
        '<a href="../index.html"><span class="i" aria-hidden="true">' + ICON_BACK + '</span>Back to AI Verse</a>';
      var h = v.querySelector('header,.vh,.row.between,h1,h2'); if (h && h.parentNode === v) v.insertBefore(box, h.nextSibling); else v.insertBefore(box, v.firstChild);
      box.addEventListener('click', function (e) { var b = e.target.closest('[data-x="connect"]'); if (!b) return; e.preventDefault(); if (window.AIVConnect) window.AIVConnect.open(); else { var c = document.getElementById('btnConnect'); if (c) c.click(); } });
    }
    // apps without a visible settings button get a gear next to their command bar
    var own = document.getElementById('btnSettings');
    if (!own && !document.getElementById('aivmGear')) {
      var tb = document.querySelector('main .topbar') || document.querySelector('header.top');
      if (tb) { var gb = document.createElement('button'); gb.type = 'button'; gb.id = 'aivmGear'; gb.className = 'aivm-gear'; gb.setAttribute('aria-label', 'Settings'); gb.innerHTML = ICON_GEAR; gb.onclick = function () { go('settings'); }; tb.appendChild(gb); }
    }
  }

  function build() {
    items = collect();
    if (!items.length) return false;
    groups = buildGroups();
    if (groups) {
      bar = document.createElement('nav');
      bar.className = 'aivm-bar aivm-grouped'; bar.setAttribute('aria-label', 'App sections');
      bar.innerHTML = '<div class="aivm-tabs">' + groups.map(function (g) {
        return '<a class="aivm-it" href="' + esc(g.href) + '" data-k="' + esc(g.key) + '"><span class="i" aria-hidden="true">' + g.icon + '</span><span class="l">' + esc(g.label) + '</span></a>';
      }).join('') + (document.getElementById('v-settings') ? '<a class="aivm-it" href="#settings" data-k="settings"><span class="i" aria-hidden="true">' + ICON_GEAR + '</span><span class="l">Settings</span></a>' : '') + '</div>';
      document.body.appendChild(bar);
      bar.addEventListener('click', function (e) {
        var a = e.target.closest('.aivm-it'); if (!a) return; e.preventDefault();
        if (a.getAttribute('data-k') === 'settings') { go('settings'); return; }
        var g = groups.filter(function (x) { return x.key === a.getAttribute('data-k'); })[0]; if (!g) return;
        var cur = activeKey(), target = g.keys.indexOf(cur) >= 0 ? g.keys[0] : (lastIn[g.key] || g.keys[0]);
        if (g.keys.indexOf(cur) >= 0 && cur === g.keys[0]) { try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (x) {} }
        go(target);
      });
      try { settingsExtras(); } catch (e) {}
      return true;
    }
    var main = items.filter(function (i) { return i.key !== 'settings'; }).slice(0, MAX_MAIN);
    var mainKeys = main.map(function (i) { return i.key; });
    var rest = items.filter(function (i) { return mainKeys.indexOf(i.key) < 0 && i.key !== 'settings'; });
    var hasSettings = !!(document.getElementById('btnSettings') || document.getElementById('v-settings') || items.some(function (i) { return i.key === 'settings'; }));

    bar = document.createElement('nav');
    bar.className = 'aivm-bar'; bar.setAttribute('aria-label', 'App sections');
    bar.innerHTML = '<div class="aivm-tabs">' + main.map(function (i) {
      return '<a class="aivm-it" href="' + esc(i.href) + '" data-k="' + esc(i.key) + '"><span class="i" aria-hidden="true">' + i.icon + '</span><span class="l">' + esc(short(i.label)) + '</span></a>';
    }).join('') + '</div><button type="button" class="aivm-it aivm-more" data-k="__more" aria-label="More" aria-haspopup="dialog" aria-expanded="false"><span class="i" aria-hidden="true">' + ICON_MORE + '</span><span class="l">More</span></button>';
    document.body.appendChild(bar);
    moreBtn = bar.querySelector('[data-k="__more"]');

    scrim = document.createElement('div'); scrim.className = 'aivm-scrim';
    sheet = document.createElement('div'); sheet.className = 'aivm-sheet';
    sheet.setAttribute('role', 'dialog'); sheet.setAttribute('aria-modal', 'true'); sheet.setAttribute('aria-label', 'More');
    var rows = rest.map(function (i) {
      return '<button type="button" class="aivm-row" data-k="' + esc(i.key) + '"><span class="i" aria-hidden="true">' + i.icon + '</span>' + esc(i.label) + '</button>';
    }).join('');
    sheet.innerHTML = '<div class="aivm-grab" aria-hidden="true"></div>' +
      (rows ? '<h2>More sections</h2>' + rows + '<div class="aivm-sep"></div>' : '') +
      (hasSettings ? '<button type="button" class="aivm-row" data-k="__settings"><span class="i" aria-hidden="true">' + ICON_GEAR + '</span>Settings</button>' : '') +
      (document.querySelector('script[src*="connect.js"]') ? '<button type="button" class="aivm-row" data-k="__connect"><span class="i" aria-hidden="true">' + ICON_PLUG + '</span>Connections</button>' : '') +
      '<a class="aivm-row" href="../index.html"><span class="i" aria-hidden="true">' + ICON_BACK + '</span>Back to AI Verse</a>' +
      '<button type="button" class="aivm-row" data-k="__close"><span class="i" aria-hidden="true">' + ICON_X + '</span>Close</button>';
    document.body.appendChild(scrim); document.body.appendChild(sheet);

    bar.addEventListener('click', function (e) {
      var a = e.target.closest('.aivm-it'); if (!a) return;
      e.preventDefault();
      var k = a.getAttribute('data-k');
      if (k === '__more') { toggleSheet(true); return; }
      go(k);
    });
    sheet.addEventListener('click', function (e) {
      var r = e.target.closest('.aivm-row'); if (!r) return;
      var k = r.getAttribute('data-k');
      if (!k) return; // plain link (Back to AI Verse)
      e.preventDefault();
      toggleSheet(false);
      if (k === '__close') return;
      if (k === '__settings') { openSettings(); return; }
      if (k === '__connect') { if (window.AIVConnect) window.AIVConnect.open(); return; }
      go(k);
    });
    scrim.addEventListener('click', function () { toggleSheet(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && sheet.classList.contains('open')) toggleSheet(false); });
    return true;
  }

  function toggleSheet(open) {
    if (!sheet || !moreBtn) return;
    sheet.classList.toggle('open', open); scrim.classList.toggle('open', open);
    document.documentElement.classList.toggle('aivm-open', open);
    moreBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) { var f = sheet.querySelector('.aivm-row'); if (f) setTimeout(function () { f.focus(); }, 60); }
    else moreBtn.focus({ preventScroll: true });
  }

  /* ---------- Ask AI bar that stays at the top while you scroll (like AI Personal Assistant) ---------- */
  var SPARK_SVG = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/></svg>';
  function stickyAsk() {
    var root = document.documentElement;
    var phone = root.classList.contains('aivm');
    var own = document.querySelector('.topbar .cmd, #cmdForm');            // AI Personal Assistant already has one
    var bar = document.getElementById('aivmAsk');
    if (!phone || own) { root.classList.remove('aivm-sticky'); if (bar) bar.hidden = true; return; }
    var firstView = document.querySelector('.view'); if (!firstView) return;
    if (!bar) {
      bar = document.createElement('form'); bar.id = 'aivmAsk'; bar.className = 'aivm-ask'; bar.setAttribute('autocomplete', 'off'); bar.setAttribute('role', 'search');
      bar.innerHTML = '<span class="aivm-ask-ic">' + SPARK_SVG + '</span><input type="text" enterkeyhint="send" aria-label="Ask AI"><button type="submit">Ask</button>';
      firstView.parentNode.insertBefore(bar, firstView);
      bar.addEventListener('submit', function (e) {
        e.preventDefault();
        var inp = bar.querySelector('input'), q = inp.value.trim(); if (!q) { inp.focus(); return; }
        var view = document.querySelector('.view.on');
        var ownIn = view && (view.querySelector('#askIn') || [].filter.call(view.querySelectorAll('input,textarea'), function (i) { return i.form && !i.closest('.aiv-ask') && /^ask\b/i.test(i.getAttribute('placeholder') || ''); })[0]);
        if (ownIn && ownIn.form) {
          ownIn.value = q; inp.value = '';
          if (ownIn.form.requestSubmit) ownIn.form.requestSubmit(); else ownIn.form.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
          var card = ownIn.closest('.soft,.card,.box');
          setTimeout(function () { if (card) card.scrollIntoView({ block: 'start', behavior: 'smooth' }); }, 120);
        } else if (window.AIVAsk) {
          inp.value = ''; window.AIVAsk.run(q);
          setTimeout(function () { var b = view && view.querySelector(':scope > .aiv-ask'); if (b) b.scrollIntoView({ block: 'start', behavior: 'smooth' }); }, 120);
        }
        inp.blur();
      });
    }
    bar.hidden = false; root.classList.add('aivm-sticky');
    var hdr = document.querySelector('header.top'), hh = hdr && getComputedStyle(hdr).display !== 'none' ? hdr.offsetHeight : 0;
    root.style.setProperty('--aivm-hh', hh + 'px');
    var NICKS = { 'ai-career': 'Climb', 'ai-health-and-fitness': 'Pulse', 'ai-music': 'Riff', 'ai-photo': 'Prism', 'ai-stock-and-finance': 'Ticker', 'ai-study-and-research': 'Sage', 'ai-personal-assistant': 'Orbit' };
    var nick = NICKS[(location.pathname.split('/').pop() || '').replace(/\.desktop\.html$|\.html$/, '')] || 'AI';
    var ph = 'Ask ' + nick + ' anything', inp = bar.querySelector('input');
    if (inp.placeholder !== ph) { inp.placeholder = ph; inp.setAttribute('aria-label', ph); }
  }
  function sync() {
    try { stickyAsk(); } catch (e) {}
    if (!bar) return;
    var k = activeKey(), inMain = false, gk = groups ? (groupOf(k) || {}).key : null;
    try { paintSub(); } catch (e) {}
    try { if (groups) settingsExtras(); } catch (e) {}
    bar.querySelectorAll('.aivm-it').forEach(function (a) {
      var on = a.getAttribute('data-k') === (gk || k); if (on) inMain = true;
      a.classList.toggle('on', on);
      if (a.tagName === 'A') { if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); }
    });
    if (sheet) sheet.querySelectorAll('.aivm-row[data-k]').forEach(function (r) { r.classList.toggle('on', r.getAttribute('data-k') === k); });
  }

  /* Turn on only when the app itself is in phone layout (its own bar sits at the bottom). */
  function phoneMode() {
    if (!origNav) return false;
    var root = document.documentElement, had = root.classList.contains('aivm');
    root.classList.remove('aivm');
    var s = getComputedStyle(origNav), r = origNav.getBoundingClientRect();
    var bottomBar = s.display !== 'none' && s.position === 'fixed' && r.top > innerHeight * 0.5 && r.width > innerWidth * 0.6;
    if (had && !bottomBar) root.classList.remove('aivm');
    return bottomBar;
  }
  var EMBED = (function () { try { return window.self !== window.top; } catch (e) { return true; } })();
  /* Inside AIV X on a phone, the app scrolls inside a fixed-size box like a native app screen:
     no extra room past the end, no white bounce, and the tab bar stays on screen. */
  function embedScroller() {
    if (!EMBED || window.__aivmBox) return; window.__aivmBox = true;
    var r = document.documentElement, b = function () { return document.body; }, on = function () { return r.classList.contains('aivm'); };
    var wTo = window.scrollTo.bind(window), wBy = window.scrollBy ? window.scrollBy.bind(window) : null;
    window.scrollTo = function (x, y) { if (!on() || !b()) return wTo.apply(window, arguments); if (x && typeof x === 'object') b().scrollTo(x); else b().scrollTo(+x || 0, +y || 0); };
    if (wBy) window.scrollBy = function (x, y) { if (!on() || !b()) return wBy.apply(window, arguments); if (x && typeof x === 'object') b().scrollBy(x); else b().scrollBy(+x || 0, +y || 0); };
    ['scrollY', 'pageYOffset'].forEach(function (k) { try { var d = Object.getOwnPropertyDescriptor(window, k) || Object.getOwnPropertyDescriptor(Window.prototype, k); Object.defineProperty(window, k, { configurable: true, get: function () { return on() && b() ? b().scrollTop : (d && d.get ? d.get.call(window) : 0); } }); } catch (e) {} });
    var hook = function () { if (b()) b().addEventListener('scroll', function () { try { window.dispatchEvent(new Event('scroll')); } catch (e) {} }, { passive: true }); };
    if (document.body) hook(); else document.addEventListener('DOMContentLoaded', hook);
  }
  function apply() { var r = document.documentElement; r.classList.toggle('aivm', phoneMode()); r.classList.toggle('aivm-embed', EMBED); try { embedScroller(); } catch (e) {} sync(); }


  /* Move the "Get AIV key" banner below the page content and make it a small strip. */
  function promoToBottom() {
    var p = document.getElementById('aivPromo'); if (!p) return;
    var v = document.querySelector('.view'); var box = v && v.parentElement;
    if (box) box.appendChild(p);
    p.classList.add('aivp-sm');
    var b = p.querySelector('.t b'); if (b) b.textContent = 'Unlock full-strength AI';
  }
  /* iOS zooms into inputs smaller than 16px unless the page sets maximum-scale; pinch zoom still works */
  /* behave like a phone app: a sideways drag never pans the page (it only scrolls things built to scroll sideways) */
  function noSideways() {
    if (window.__aivmNoSide) return; window.__aivmNoSide = 1;
    var x0 = 0, y0 = 0, lock = null, scroller = null;
    function sideScroller(el) {
      for (; el && el !== document.body && el !== document.documentElement; el = el.parentElement) {
        var cs = getComputedStyle(el);
        if (/(auto|scroll)/.test(cs.overflowX) && el.scrollWidth > el.clientWidth + 1) return el;
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.type === 'range') return el;
      }
      return null;
    }
    document.addEventListener('touchstart', function (e) {
      if (e.touches.length !== 1) { lock = 'multi'; return; }
      x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; lock = null; scroller = sideScroller(e.target);
    }, { passive: true });
    document.addEventListener('touchmove', function (e) {
      if (lock === 'multi' || e.touches.length !== 1) return;
      var dx = e.touches[0].clientX - x0, dy = e.touches[0].clientY - y0;
      if (!lock && (Math.abs(dx) > 6 || Math.abs(dy) > 6)) lock = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
      if (lock === 'x' && !scroller && e.cancelable) e.preventDefault();
    }, { passive: false });
    if (window.scrollX) window.scrollTo(0, window.scrollY);
    window.addEventListener('scroll', function () { if (window.scrollX) window.scrollTo(0, window.scrollY); }, { passive: true });
  }
  function noInputZoom() {
    var m = document.querySelector('meta[name=viewport]'); if (!m) return;
    var c = m.getAttribute('content') || '';
    if (!/maximum-scale/.test(c)) m.setAttribute('content', c + ', maximum-scale=1');
  }

  /* ---------- phone home: stat boxes, then the AI chat, then a big progress circle ---------- */
  var RING = {
    'ai-career': { word: 'Career', goals: { 'Applied': 10, 'Interviews': 3, 'Skill gaps': -10 } },
    'ai-health-and-fitness': { word: 'Progression', goals: { 'Sleep': 8 } },
    'ai-music': { word: 'Taste', goals: { 'Saved songs': 25, 'Playlists': 5, 'Songs heard recently': 50 } },
    'ai-personal-assistant': { word: 'Today', goals: { 'Events': 5, 'Due': 5, 'Reminders': 5, 'Dates': 3 } },
    'ai-photo': { word: 'Creations', goals: { 'Saved': 10, 'Edits': 10, 'Generated': 10, 'Library': 51200 } },
    'ai-stock-and-finance': { word: 'Portfolio', finance: true },
    'ai-study-and-research': { word: 'Learning', goals: { 'Quizzes': 5 } }
  };
  function appKey() { var m = location.pathname.match(/(ai-[a-z-]+)\.html/); return m ? m[1] : ''; }
  function num(s) { var m = String(s).replace(/,/g, '').match(/-?\d+(\.\d+)?/); return m ? parseFloat(m[0]) : null; }
  function frac(label, value, goals) {
    var v = String(value).replace(/\s+/g, ' ').trim();
    if (!v || v === '—' || v === '-') return 0;
    var ab = v.replace(/,/g, '').match(/(-?\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)/);
    if (ab) return +ab[2] ? Math.min(1, +ab[1] / +ab[2]) : 0;
    if (/%/.test(v)) return Math.max(0, Math.min(1, num(v) / 100));
    var hm = v.match(/(\d+)h\s*(\d+)?m?/);
    var g = goals && goals[label];
    if (hm) return Math.min(1, (+hm[1] + (+hm[2] || 0) / 60) / (Math.abs(g || 8)));
    var n = num(v); if (n == null) return 0;
    if (/KB|MB|GB/i.test(v)) { n = /MB/i.test(v) ? n * 1024 : /GB/i.test(v) ? n * 1048576 : n; }
    if (!g) return n > 0 ? 1 : 0;
    if (g < 0) return Math.max(0, 1 - n / -g);
    return Math.max(0, Math.min(1, n / g));
  }
  function metrics(view, cfg) {
    var out = [];
    var grid = view.querySelector(':scope > .grid, :scope > .stats, :scope > #stats');
    if (grid) {
      var tiles = Array.prototype.filter.call(grid.children, function (x) { return x.classList.contains('stat'); });
      if (tiles.length >= 3) tiles.slice(0, 4).forEach(function (t) {
        var b = t.querySelector('b'), sp = t.querySelectorAll('span'), l = sp.length ? sp[sp.length - 1].textContent.trim() : '';
        out.push({ label: l, value: b ? b.textContent.replace(/\s+/g, ' ').trim() : '', el: t });
      });
    }
    if (!out.length) {
      var kv = view.querySelector('.kv');
      if (kv) { var s = kv.querySelectorAll(':scope > span'); for (var i = 0; i + 1 < s.length && out.length < 4; i += 2) out.push({ label: s[i].textContent.trim(), value: s[i + 1].textContent.trim(), el: null }); }
    }
    if (cfg.finance && out.length === 4) {
      var nw = num(out[0].value) || 0, pf = num(out[1].value) || 0, rate = /%/.test(out[3].value) ? num(out[3].value) / 100 : null;
      out[0].f = nw > 0 ? 1 : 0; out[1].f = nw > 0 ? Math.min(1, pf / nw) : 0;
      out[2].f = rate != null ? Math.max(0, Math.min(1, 1 - rate)) : 0; out[3].f = rate != null ? Math.max(0, Math.min(1, rate)) : 0;
    } else out.forEach(function (m) { m.f = frac(m.label, m.value, cfg.goals); });
    return out;
  }
  function arc(cx, cy, r, a0, a1) {
    var p0 = [cx + r * Math.cos(a0), cy + r * Math.sin(a0)], p1 = [cx + r * Math.cos(a1), cy + r * Math.sin(a1)];
    return 'M' + p0[0].toFixed(2) + ' ' + p0[1].toFixed(2) + 'A' + r + ' ' + r + ' 0 ' + (a1 - a0 > Math.PI ? 1 : 0) + ' 1 ' + p1[0].toFixed(2) + ' ' + p1[1].toFixed(2);
  }
  function ringHTML(ms, cfg) {
    var N = ms.length, R = 29, W = 7, gap = 0.16, svg = '', labels = '';
    var dirs = N === 4 ? [180, 270, 0, 90] : ms.map(function (_, i) { return -90 + i * 360 / N; });
    var span = 2 * Math.PI / N;
    var avg = ms.reduce(function (s, m) { return s + m.f; }, 0) / Math.max(1, N);
    ms.forEach(function (m, i) {
      var c = dirs[i] * Math.PI / 180, a0 = c - span / 2 + gap / 2, a1 = c + span / 2 - gap / 2;
      svg += '<path d="' + arc(50, 50, R, a0, a1) + '" class="trk"/>';
      if (m.f > 0.004) svg += '<path d="' + arc(50, 50, R, a0, a0 + (a1 - a0) * Math.min(1, m.f)) + '" class="val"/>';
      var lx = 50 + 44 * Math.cos(c), ly = 50 + 44 * Math.sin(c);
      var pos = Math.abs(Math.cos(c)) > 0.7 ? (Math.cos(c) > 0 ? 'r' : 'l') : (Math.sin(c) > 0 ? 'b' : 't');
      labels += '<button type="button" class="aivr-l aivr-p' + pos + '" data-i="' + i + '" style="left:' + lx.toFixed(1) + '%;top:' + ly.toFixed(1) + '%"><b>' + esc(m.value || '—').replace(/([,\/])/g, '$1<wbr>') + '</b><span>' + esc(m.label) + '</span></button>';
    });
    return '<div class="aivr-box"><svg viewBox="0 0 100 100" aria-hidden="true">' + svg + '</svg>' + labels +
      '<div class="aivr-c"><b>' + Math.round(avg * 100) + '%</b><span>' + esc(cfg.word) + '</span></div></div>';
  }
  var ringBusy = false, ringSig = '';
  function layoutHome() {
    if (ringBusy) return;
    var key = appKey(), cfg = RING[key];
    var view = document.querySelector('.view.on');
    if (!cfg || !view || !document.documentElement.classList.contains('aivm')) return;
    var first = document.querySelector('.view'); if (!/home|today/.test(view.id || '') ) { return; }
    ringBusy = true;
    try {
      var grid = view.querySelector(':scope > .grid, :scope > #stats');
      var chat = view.querySelector(':scope > .soft .askbar, :scope > .hero-ask');
      chat = chat ? (chat.classList.contains('hero-ask') ? chat : chat.closest('.soft')) : null;
      // the Ask AI box (and its title) sits at the very top of Home; the stats and the circle graph follow it
      if (chat) {
        var h = chat.previousElementSibling && chat.previousElementSibling.tagName === 'H2' ? chat.previousElementSibling : null;
        var top = h || chat;
        if (view.firstElementChild !== top || (h && h.nextElementSibling !== chat)) { view.prepend(chat); if (h) { h.classList.remove('aivr-h'); view.prepend(h); } }
      }
      var ask2 = view.querySelector(':scope > .aiv-ask');
      if (ask2 && chat && chat.nextElementSibling !== ask2) chat.after(ask2);
      var anchor = grid || ask2 || chat; if (!anchor) return;
      var ms = metrics(view, cfg); if (!ms.length) return;
      var sig = ms.map(function (m) { return m.label + '=' + m.value; }).join('|');
      var box = view.querySelector(':scope > .aivr');
      if (box && box.previousElementSibling === anchor && sig === ringSig) return;
      ringSig = sig;
      if (!box) { box = document.createElement('section'); box.className = 'aivr'; box.setAttribute('aria-label', cfg.word + ' progress'); }
      box.innerHTML = ringHTML(ms, cfg);
      box.querySelectorAll('.aivr-l').forEach(function (b) { var m = ms[+b.getAttribute('data-i')]; if (m && m.el) b.addEventListener('click', function () { m.el.click(); }); else b.disabled = true; });
      if (box.previousElementSibling !== anchor) anchor.after(box);
    } finally { setTimeout(function () { ringBusy = false; }, 0); }
  }
  function watchHome() {
    var t; var mo = new MutationObserver(function () { if (ringBusy) return; clearTimeout(t); t = setTimeout(layoutHome, 40); });
    document.querySelectorAll('.view').forEach(function (v) { mo.observe(v, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['class'] }); });
    window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(layoutHome, 150); });
    layoutHome();
  }
  function init() {
    try { noInputZoom(); } catch (e) {}
    try { noSideways(); } catch (e) {}

    try { promoToBottom(); } catch (e) {}
    var st = document.createElement('style'); st.textContent = css + '.aivpromo{display:none!important}'; document.head.appendChild(st);
    origNav = document.querySelector('.mtabs') || document.querySelector('nav.tabs');
    if (!origNav) return;
    if (!build()) return;
    apply();
    var t; window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(apply, 120); });
    window.addEventListener('hashchange', function () { setTimeout(sync, 30); });
    var mo = new MutationObserver(function () { sync(); });
    var list = Array.prototype.slice.call(document.querySelectorAll('.mtabs a[data-nav]')).concat(Array.prototype.slice.call(document.querySelectorAll('a[data-nav]')));
    list.forEach(function (a) { if (!a.closest('.aivm-bar')) mo.observe(a, { attributes: true, attributeFilter: ['class', 'aria-current'] }); });
    try { watchHome(); } catch (e) {}
  }
  if (document.readyState === 'complete') setTimeout(init, 0);
  else window.addEventListener('load', function () { setTimeout(init, 0); });
})();
