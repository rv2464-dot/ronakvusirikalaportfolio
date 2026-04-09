/* Small, intentional interactions. No frameworks required. */

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

function setProgress() {
  const bar = document.getElementById("progressBar");
  if (!bar) return;
  const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
  const max = (document.documentElement.scrollHeight || 1) - window.innerHeight;
  const pct = max <= 0 ? 0 : (scrollTop / max) * 100;
  bar.style.width = `${clamp(pct, 0, 100)}%`;
}

function attachGlowToggle() {
  const btn = document.getElementById("themeToggle");
  if (!btn) return;

  const KEY = "rv_glow";
  const saved = localStorage.getItem(KEY);
  if (saved === "on") document.documentElement.dataset.glow = "on";
  btn.setAttribute("aria-pressed", saved === "on" ? "true" : "false");

  btn.addEventListener("click", () => {
    const on = document.documentElement.dataset.glow !== "on";
    if (on) document.documentElement.dataset.glow = "on";
    else delete document.documentElement.dataset.glow;

    localStorage.setItem(KEY, on ? "on" : "off");
    btn.setAttribute("aria-pressed", on ? "true" : "false");
  });
}

function attachMailtoForm() {
  const form = document.getElementById("mailtoForm");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const subject = String(data.get("subject") || "").trim();
    const body = String(data.get("body") || "").trim();
    const mail = new URL("mailto:ronak.vusirikala@nyu.edu");
    if (subject) mail.searchParams.set("subject", subject);
    if (body) mail.searchParams.set("body", body);
    window.location.href = mail.toString();
  });
}

function attachTiltCard() {
  const card = document.getElementById("tiltCard");
  if (!card) return;

  const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
  if (prefersReduced) return;

  let raf = 0;
  const onMove = (ev) => {
    const rect = card.getBoundingClientRect();
    const x = clamp((ev.clientX - rect.left) / rect.width, 0, 1);
    const y = clamp((ev.clientY - rect.top) / rect.height, 0, 1);

    const rx = (0.5 - y) * 8;
    const ry = (x - 0.5) * 10;

    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-1px)`;
      card.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
      card.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
    });
  };

  const onLeave = () => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      card.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)";
      card.style.setProperty("--mx", "30%");
      card.style.setProperty("--my", "20%");
    });
  };

  card.addEventListener("mousemove", onMove);
  card.addEventListener("mouseleave", onLeave);
}

function attachButtonShine() {
  const buttons = document.querySelectorAll(".btn--primary");
  buttons.forEach((btn) => {
    const shine = btn.querySelector(".btn__shine");
    if (!shine) return;

    btn.addEventListener("pointermove", (e) => {
      const r = btn.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      shine.style.transform = `translate3d(${x - 60}px, ${y - 60}px, 0)`;
    });
  });
}

setProgress();
window.addEventListener("scroll", setProgress, { passive: true });
window.addEventListener("resize", setProgress);

attachGlowToggle();
attachMailtoForm();
attachTiltCard();
attachButtonShine();

