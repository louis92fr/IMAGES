{
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* announcement bar */
  const msgs = ["nothing ends. it changes form.", "denim collection · coming soon", "one of one pieces · reworked from vintage denim"];
  const annMsg = $("#annMsg");
  let ai = 0, annTimer;
  const showAnn = (d) => {
    ai = (ai + d + msgs.length) % msgs.length;
    annMsg.style.opacity = 0;
    setTimeout(() => { annMsg.textContent = msgs[ai]; annMsg.style.opacity = 1; }, 200);
  };
  const startAnn = () => { clearInterval(annTimer); if (!calm) annTimer = setInterval(() => showAnn(1), 5000); };
  $("#annPrev")?.addEventListener("click", () => { showAnn(-1); startAnn(); });
  $("#annNext")?.addEventListener("click", () => { showAnn(1); startAnn(); });
  startAnn();

  /* header */
  const header = $("#header"), burger = $("#burger"), drawer = $("#drawer");
  let menuOpen = false;
  const annBar = $(".announce");
  const syncHeader = () => {
    const stuck = scrollY > annBar.offsetHeight;
    header.classList.toggle("stuck", stuck);
    header.classList.toggle("solid", menuOpen || stuck);
  };
  addEventListener("scroll", syncHeader, { passive: true });
  syncHeader();
  const setMenu = (open) => {
    menuOpen = open;
    drawer.classList.toggle("open", open);
    burger.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", open);
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.classList.toggle("lock", open);
    syncHeader();
  };
  burger.addEventListener("click", () => setMenu(!menuOpen));
  $$("a", drawer).forEach((a) => a.addEventListener("click", () => setMenu(false)));
  addEventListener("keydown", (e) => { if (e.key === "Escape" && menuOpen) setMenu(false); });

  /* carousels: arrows and progress bars */
  const bars = [];
  const bind = (track, bar) => {
    const upd = () => {
      const max = track.scrollWidth - track.clientWidth;
      const w = Math.min(100, (track.clientWidth / track.scrollWidth) * 100);
      bar.style.width = w + "%";
      bar.style.left = (max > 0 ? (track.scrollLeft / max) * (100 - w) : 0) + "%";
      $$(`.car-arrow[data-for="${track.id}"]`).forEach((b) => {
        b.disabled = max <= 2 || (+b.dataset.dir < 0 ? track.scrollLeft < 4 : track.scrollLeft > max - 4);
      });
    };
    track.addEventListener("scroll", upd, { passive: true });
    bars.push(upd);
  };
  $$("[data-bar]").forEach((bar) => { const t = document.getElementById(bar.dataset.bar); if (t) bind(t, bar); });
  const tt = $("#tilesTrack"), tb = $("#tilesBar");
  if (tt && tb) bind(tt, tb);
  const updateAll = () => bars.forEach((f) => f());
  addEventListener("resize", updateAll);
  addEventListener("load", updateAll);
  updateAll();
  $$("[data-for]").forEach((b) => b.addEventListener("click", () => {
    const t = document.getElementById(b.dataset.for);
    t.scrollBy({ left: +b.dataset.dir * t.clientWidth * 0.8, behavior: calm ? "auto" : "smooth" });
  }));

  /* category filter */
  const label = $("#filterLabel"), showAll = $("#showAll"), prodTrack = $("#prodTrack");
  const names = { minis: "Minis", maxis: "Maxis", jeans: "Jeans" };
  const filter = (cat) => {
    $$(".pcard").forEach((c) => { c.hidden = cat !== "all" && c.dataset.cat !== cat; });
    label.textContent = cat === "all" ? "" : "· " + names[cat];
    showAll.hidden = cat === "all";
    prodTrack.scrollLeft = 0;
    updateAll();
  };
  $$("[data-filter]").forEach((el) => el.addEventListener("click", (e) => {
    e.preventDefault();
    filter(el.dataset.filter);
    $("#collection").scrollIntoView({ behavior: calm ? "auto" : "smooth" });
  }));
  showAll.addEventListener("click", () => filter("all"));

  /* product sheet */
  const sheet = $("#sheet"), P = window.PRODUCTS || [];
  $$(".pcard-btn").forEach((btn) => btn.addEventListener("click", () => {
    const p = P[+btn.dataset.i];
    if (!p) return;
    const img = $("img", btn).cloneNode();
    img.loading = "eager";
    img.sizes = "(max-width: 720px) 100vw, 440px";
    $("#sheetImg").replaceChildren(img);
    $("#sheetName").textContent = p.name;
    $("#sheetMeta").textContent = p.meta;
    $("#sheetText").textContent = p.text;
    sheet.showModal();
    sheet.scrollTop = 0;
  }));
  $("#sheetClose").addEventListener("click", () => sheet.close());
  sheet.addEventListener("click", (e) => { if (e.target === sheet) sheet.close(); });
  $("#sheetBtn").addEventListener("click", (e) => {
    e.preventDefault();
    sheet.close();
    $("#join").scrollIntoView({ behavior: calm ? "auto" : "smooth" });
    setTimeout(() => $("#newsForm input")?.focus({ preventScroll: true }), 600);
  });

  /* footer columns: open on desktop, accordions on phone */
  const mq = matchMedia("(max-width: 720px)");
  const syncCols = () => $$(".foot-col").forEach((d) => { d.open = !mq.matches; });
  mq.addEventListener("change", syncCols);
  syncCols();
  $$(".foot-col summary").forEach((s) => s.addEventListener("click", (e) => { if (!mq.matches) e.preventDefault(); }));

  /* newsletter */
  const form = $("#newsForm");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    form.hidden = true;
    $("#newsOk").hidden = false;
  });
}
