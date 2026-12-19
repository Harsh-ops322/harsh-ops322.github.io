const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const announce = document.getElementById("announce");
const announceClose = document.getElementById("announceClose");
if (announce && announceClose) {
  if (sessionStorage.getItem("announceDismissed") === "1") {
    announce.hidden = true;
  }
  announceClose.addEventListener("click", () => {
    announce.hidden = true;
    sessionStorage.setItem("announceDismissed", "1");
  });
}

const nav = document.querySelector(".nav");
if (nav) {
  const syncNav = () => nav.classList.toggle("is-stuck", window.scrollY > 8);
  syncNav();
  window.addEventListener("scroll", syncNav, { passive: true });
}

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
if (menuBtn && navLinks) {
  const setMenu = (open) => {
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    navLinks.classList.toggle("is-open", open);
  };
  menuBtn.addEventListener("click", () => {
    setMenu(menuBtn.getAttribute("aria-expanded") !== "true");
  });
  navLinks.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      setMenu(false);
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setMenu(false);
    }
  });
}

const rotator = document.getElementById("rotator");
if (rotator && !reducedMotion) {
  const word = rotator.querySelector(".rotator-word");
  const words = ["document intake", "software testing", "bookkeeping", "agent security", "travel planning"];
  let index = 0;
  setInterval(() => {
    word.classList.add("is-out");
    setTimeout(() => {
      index = (index + 1) % words.length;
      word.textContent = words[index];
      word.classList.remove("is-out");
    }, 360);
  }, 2600);
}

const revealTargets = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !reducedMotion) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
  );
  revealTargets.forEach((target) => observer.observe(target));
} else {
  revealTargets.forEach((target) => target.classList.add("in"));
}

const filters = document.querySelectorAll(".filter");
const projects = document.querySelectorAll("#projectGrid .project");
filters.forEach((button) => {
  button.addEventListener("click", () => {
    const wanted = button.dataset.filter;
    filters.forEach((other) => {
      const active = other === button;
      other.classList.toggle("is-active", active);
      other.setAttribute("aria-pressed", String(active));
    });
    projects.forEach((project) => {
      const categories = project.dataset.cat.split(" ");
      const show = wanted === "all" || categories.includes(wanted);
      project.classList.toggle("is-hidden", !show);
      if (show) {
        project.classList.add("in");
      }
    });
  });
});
