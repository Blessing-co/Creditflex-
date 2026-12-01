/* VIEW: familiar mobile shell with four persistent primary destinations and a secondary More menu. */
const CF_PRIMARY_NAV = [
  ["collections", "Home", "account_balance_wallet"],
  ["pay", "Pay", "payments"],
  ["register", "Customers", "person_search"],
  ["catalogue", "Catalogue", "grid_view"]
];

function renderShell() {
  syncHistory();
  if (window.cfIdleStart) cfIdleStart();
  const admin = S.me.role === "admin";
  const par = parentOf(S.tab);
  const activePrimary = CF_PRIMARY_NAV.some(([k]) => k === S.tab)
    ? S.tab
    : (CF_PRIMARY_NAV.some(([k]) => k === par) ? par : null);
  const moreOn = !activePrimary;
  const items = menuRoutes(admin).filter(([k]) => !CF_PRIMARY_NAV.some(([primary]) => primary === k));
  const row = ([k, l, i]) => {
    const on = S.tab === k || par === k;
    return `<button data-t="${k}" type="button" role="menuitem" class="w-full flex items-center gap-3 px-4 min-h-[48px] text-left ${on ? "bg-primary-fixed text-on-primary-fixed font-extrabold" : "text-on-surface font-semibold"} active:bg-surface-container-high">${ic(i, "text-[22px] " + (on ? "fill" : ""))}<span class="text-label-lg">${l}</span></button>`;
  };
  const navItem = ([k, label, icon]) => {
    const on = activePrimary === k;
    return `<button data-primary="${k}" type="button" aria-label="${label}" aria-current="${on ? "page" : "false"}" class="min-h-[58px] flex flex-col items-center justify-center gap-1 px-1 rounded-xl ${on ? "text-primary font-extrabold" : "text-on-surface-variant font-semibold"} active:bg-surface-container-high">${ic(icon, "text-[22px]")}<span class="text-[11px] leading-tight">${label}</span></button>`;
  };

  $app.innerHTML = `
  <header class="fixed top-0 inset-x-0 z-50 bg-surface/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.06)]">
    <div class="h-16 max-w-2xl mx-auto px-4 flex items-center justify-between gap-2 relative">
      <div class="flex items-center gap-3 min-w-0">
        <div class="w-10 h-10 rounded-xl bg-primary-container text-on-primary flex items-center justify-center shrink-0">${ic("payments", "fill text-[22px]")}</div>
        <div class="min-w-0 leading-tight"><div class="text-label-lg text-on-surface">Creditflex</div><div class="text-label-md text-on-surface-variant truncate">${esc(S.me.full_name)} · ${esc(S.me.role)}</div></div>
      </div>
      <div class="flex items-center gap-2">${admin ? "" : `<button id="bellBtn" type="button" aria-label="Announcements" class="relative min-h-[48px] min-w-[48px] flex items-center justify-center rounded-xl bg-surface-container-high text-on-surface active:scale-95">${ic("notifications", "text-[24px]")}<span id="bellBadge" class="hidden absolute top-1.5 right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-error text-on-error text-[11px] font-bold leading-[18px] text-center"></span></button>`}
      <button id="menuBtn" type="button" aria-haspopup="true" aria-expanded="false" aria-label="Open More menu" class="min-h-[48px] min-w-[48px] px-3 flex items-center justify-center gap-1 rounded-xl ${moreOn ? "bg-primary-fixed text-on-primary-fixed" : "bg-surface-container-high text-on-surface"} active:scale-95">${ic("more_horiz", "text-[24px]")}<span class="text-label-md">More</span></button></div>
      <nav id="menuPanel" role="menu" aria-label="More pages" class="hidden absolute right-4 top-[60px] w-64 max-w-[calc(100vw-2rem)] max-h-[75vh] overflow-y-auto rounded-2xl bg-surface shadow-xl border border-outline-variant/50 py-2 z-50">
        ${items.map(row).join("")}
        <div class="my-1 border-t border-outline-variant/50"></div>
        <button id="lo" class="w-full flex items-center gap-3 px-4 min-h-[48px] text-left text-error active:bg-error-container/50" type="button">${ic("logout", "text-[22px]")}<span class="text-label-lg">Sign out</span></button>
      </nav>
    </div>
  </header>
  <div id="backbar" class="max-w-2xl mx-auto px-4 pt-20"></div><main id="view" class="max-w-2xl mx-auto px-4 pt-2 pb-28 space-y-4"></main>
  <nav id="primaryNav" aria-label="Primary navigation" class="fixed bottom-0 inset-x-0 z-40 bg-surface/95 backdrop-blur-xl border-t border-outline-variant/60 shadow-[0_-2px_12px_rgba(0,0,0,0.05)]" style="padding-bottom:max(0.5rem,env(safe-area-inset-bottom))">
    <div class="max-w-2xl mx-auto grid grid-cols-4 gap-1 px-2 pt-1">${CF_PRIMARY_NAV.map(navItem).join("")}</div>
  </nav>`;
  if (par) {
    const pl = (ROUTES[par] || {}).label || "Back";
    $("backbar").innerHTML = `<button id="back" type="button" class="min-h-[44px] flex items-center gap-1 text-label-lg text-primary">${ic("arrow_back", "text-[20px]")}<span>${pl}</span></button>`;
    $("back").onclick = () => goBack(par);
  } else $("backbar").style.paddingTop = "4.5rem";
  const panel = $("menuPanel"), mb = $("menuBtn");
  const close = () => { panel.classList.add("hidden"); mb.setAttribute("aria-expanded", "false"); };
  mb.onclick = e => { e.stopPropagation(); const open = panel.classList.toggle("hidden") === false; mb.setAttribute("aria-expanded", String(open)); };
  panel.onclick = e => e.stopPropagation();
  if (window.cfMenuClose) document.removeEventListener("click", window.cfMenuClose);
  window.cfMenuClose = close; document.addEventListener("click", close);
  $("lo").onclick = logout;
  if ($("bellBtn")) { $("bellBtn").onclick = () => go("inbox"); if (window.cfBellRefresh) cfBellRefresh(); }
  panel.querySelectorAll("button[data-t]").forEach(b => b.onclick = () => go(b.dataset.t));
  document.querySelectorAll("#primaryNav button[data-primary]").forEach(b => b.onclick = () => go(b.dataset.primary));
  drawRoute();
}
