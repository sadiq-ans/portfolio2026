const $ = (s, p = document) => p.querySelector(s);
const $$ = (s, p = document) => [...p.querySelectorAll(s)];

/* =========================
   MOBILE NAVIGATION
========================= */

const header = $(".site-header");
const menu = $(".menu-toggle");
const nav = $(".nav");

menu?.addEventListener("click", () => {
  const open = nav.classList.toggle("mobile-open");

  menu.classList.toggle("menu-open", open);
  menu.setAttribute("aria-expanded", open);
});

$$(".nav a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("mobile-open");
    menu?.classList.remove("menu-open");
    menu?.setAttribute("aria-expanded", "false");
  });
});

/* =========================
   SCROLL REVEAL ANIMATION
========================= */

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12,
  }
);

$$(".reveal").forEach((element) => {
  observer.observe(element);
});


/* =========================
   ANIMATED COUNTERS
========================= */

const counters = $$(".metric strong[data-count]");

const countObserver = new IntersectionObserver(
  (entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const element = entry.target;
      const target = Number(element.dataset.count);

      const duration = 1200;
      const start = performance.now();

      const animateCounter = (currentTime) => {
        const progress = Math.min(
          (currentTime - start) / duration,
          1
        );

        // Ease-out animation
        const eased = 1 - Math.pow(1 - progress, 3);

        element.textContent = Math.floor(target * eased);

        if (progress < 1) {
          requestAnimationFrame(animateCounter);
        } else {
          element.textContent = target;
        }
      };

      requestAnimationFrame(animateCounter);

      obs.unobserve(element);
    });
  },
  {
    threshold: 0.6,
  }
);

counters.forEach((counter) => {
  countObserver.observe(counter);
});


/* =========================
   CUSTOM CURSOR
========================= */

const cursor = $(".cursor");
const follower = $(".cursor-follower");

let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;

let followX = mouseX;
let followY = mouseY;

window.addEventListener("mousemove", (event) => {
  mouseX = event.clientX;
  mouseY = event.clientY;

  if (cursor) {
    cursor.style.left = `${mouseX}px`;
    cursor.style.top = `${mouseY}px`;
  }
});

function animateCursor() {
  followX += (mouseX - followX) * 0.14;
  followY += (mouseY - followY) * 0.14;

  if (follower) {
    follower.style.left = `${followX}px`;
    follower.style.top = `${followY}px`;
  }

  requestAnimationFrame(animateCursor);
}

animateCursor();


/* =========================
   CURSOR HOVER EFFECT
========================= */

$$("a, button, input, textarea").forEach((element) => {
  element.addEventListener("mouseenter", () => {
    if (follower) {
      follower.style.width = "52px";
      follower.style.height = "52px";
    }
  });

  element.addEventListener("mouseleave", () => {
    if (follower) {
      follower.style.width = "34px";
      follower.style.height = "34px";
    }
  });
});


/* =========================
   MAGNETIC BUTTON EFFECT
========================= */

$$(".magnetic").forEach((element) => {
  element.addEventListener("mousemove", (event) => {
    if (!window.matchMedia("(pointer:fine)").matches) return;

    const rect = element.getBoundingClientRect();

    const x =
      event.clientX -
      rect.left -
      rect.width / 2;

    const y =
      event.clientY -
      rect.top -
      rect.height / 2;

    element.style.transform = `
      translate(
        ${x * 0.13}px,
        ${y * 0.13}px
      )
    `;
  });

  element.addEventListener("mouseleave", () => {
    element.style.transform = "";
  });
});


/* =========================
   CONTACT FORM
========================= */

const form = $("#contactForm");

form?.addEventListener("submit", (event) => {
  event.preventDefault();

  const status = $(".form-status", form);

  status.textContent =
    "Thanks — your inquiry is ready to send. Connect this form to your backend/API to receive submissions.";

  form.reset();
});


/* =========================
   HEADER SCROLL EFFECT
========================= */

window.addEventListener("scroll", () => {
  if (!header) return;

  if (window.scrollY > 20) {
    header.style.borderBottomColor =
      "rgba(255,255,255,.12)";
  } else {
    header.style.borderBottomColor =
      "rgba(255,255,255,.08)";
  }
});


/* =========================
   PROJECT 3D HOVER EFFECT
========================= */

$$(".project-visual").forEach((visual) => {
  visual.addEventListener("mousemove", (event) => {
    if (!window.matchMedia("(pointer:fine)").matches) {
      return;
    }

    const rect = visual.getBoundingClientRect();

    const x =
      (event.clientX - rect.left) /
        rect.width -
      0.5;

    const y =
      (event.clientY - rect.top) /
        rect.height -
      0.5;

    const child = visual.querySelector(
      ".browser-window, .phone, .terminal-window"
    );

    if (!child) return;

    child.style.transform = `
      rotateX(${y * -3}deg)
      rotateY(${x * 4}deg)
      translate(${x * 5}px, ${y * 5}px)
    `;
  });

  visual.addEventListener("mouseleave", () => {
    const child = visual.querySelector(
      ".browser-window, .phone, .terminal-window"
    );

    if (child) {
      child.style.transform = "";
    }
  });
});


/* =========================
   SMOOTH ANCHOR NAVIGATION
========================= */

$$('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href");

    if (!targetId || targetId === "#") return;

    const target = document.querySelector(targetId);

    if (!target) return;

    event.preventDefault();

    target.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  });
});


/* =========================
   PARALLAX HERO EFFECT
========================= */

const heroArt = $(".hero-art");

window.addEventListener("mousemove", (event) => {
  if (!heroArt) return;

  if (!window.matchMedia("(pointer:fine)").matches) {
    return;
  }

  const x =
    event.clientX / window.innerWidth - 0.5;

  const y =
    event.clientY / window.innerHeight - 0.5;

  const orbA = $(".orb-a");
  const orbB = $(".orb-b");

  if (orbA) {
    orbA.style.transform = `
      translate(
        ${x * 18}px,
        ${y * 18}px
      )
    `;
  }

  if (orbB) {
    orbB.style.transform = `
      translate(
        ${x * -25}px,
        ${y * -25}px
      )
    `;
  }
});


/* =========================
   PROJECT IMAGE TILT
========================= */

$$(".project").forEach((project) => {
  const visual = $(".project-visual", project);

  if (!visual) return;

  project.addEventListener("mouseenter", () => {
    project.classList.add("project-active");
  });

  project.addEventListener("mouseleave", () => {
    project.classList.remove("project-active");
  });
});


/* =========================
   KEYBOARD ACCESSIBILITY
========================= */

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    nav?.classList.remove("mobile-open");
    menu?.classList.remove("menu-open");
    menu?.setAttribute("aria-expanded", "false");
  }
});


/* =========================
   PAGE LOAD
========================= */

window.addEventListener("load", () => {
  document.body.classList.add("loaded");
});