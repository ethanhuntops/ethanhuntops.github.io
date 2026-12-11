// Mobile navigation
const toggle = document.querySelector(".nav-toggle");
const links = document.getElementById("nav-links");
toggle.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});
links.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  })
);

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Reveal sections on scroll
const revealEls = document.querySelectorAll(".reveal");
document.documentElement.classList.add("js");
// Failsafe: never leave content hidden, even if the observer misbehaves
setTimeout(() => revealEls.forEach((el) => el.classList.add("visible")), 2500);
if (reduceMotion || !("IntersectionObserver" in window)) {
  revealEls.forEach((el) => el.classList.add("visible"));
} else {
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          io.unobserve(e.target);
        }
      }),
    { threshold: 0.12 }
  );
  revealEls.forEach((el) => io.observe(el));
}

// Terminal typing effect (static text stays if motion is reduced)
const term = document.getElementById("terminal-body");
if (term && !reduceMotion) {
  const lines = [
    { cmd: "whoami", out: "sushil_bhojwani: product security engineer" },
    { cmd: "cat certs.txt", out: "OSCP  CRTP  CEH" },
    { cmd: "uptime --in-security", out: "8+ years, 5 organisations, 100s of assessments" },
  ];
  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  let html = "";
  const cursor = '<span class="cursor">▋</span>';
  const render = (extra = "") => (term.innerHTML = html + extra);
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  (async () => {
    render('<span class="t-prompt">$</span> ' + cursor);
    await sleep(600);
    for (const { cmd, out } of lines) {
      let typed = "";
      for (const ch of cmd) {
        typed += ch;
        render('<span class="t-prompt">$</span> ' + esc(typed) + cursor);
        await sleep(55 + Math.random() * 45);
      }
      await sleep(250);
      html += '<span class="t-prompt">$</span> ' + esc(cmd) + "\n";
      html += '<span class="t-out">' + esc(out) + "</span>\n";
      render('<span class="t-prompt">$</span> ' + cursor);
      await sleep(500);
    }
  })();
}
