document.addEventListener("DOMContentLoaded", function () {

  const navbar = document.querySelector(".navbar");
  const header = document.querySelector("header");

  function onScrollNav() {
    if (!navbar || !header) return;

    const headerBottom = header.offsetTop + header.offsetHeight;

    if (window.scrollY >= headerBottom - 10) {
      navbar.classList.add("center-nav");
    } else {
      navbar.classList.remove("center-nav");
    }
  }

  window.addEventListener("scroll", onScrollNav);
  onScrollNav();

  const scroller = document.getElementById("infiniteGallery");

  if (scroller) {
    const items = Array.from(scroller.children);
    items.forEach(item => scroller.appendChild(item.cloneNode(true)));

    let speed = 0.5;
    let isPaused = false;
    let lastTimestamp = null;

    function step(timestamp) {
      if (lastTimestamp === null) lastTimestamp = timestamp;
      const delta = timestamp - lastTimestamp;
      lastTimestamp = timestamp;

      if (!isPaused) {
        scroller.scrollLeft += speed * (delta / (1000 / 60));

        const halfWidth = scroller.scrollWidth / 2;

        if (scroller.scrollLeft >= halfWidth) {
          scroller.scrollLeft -= halfWidth;
        }

        if (scroller.scrollLeft <= 0) {
          scroller.scrollLeft += halfWidth;
        }
      }

      requestAnimationFrame(step);
    }

    requestAnimationFrame(step);

    scroller.addEventListener("mouseenter", () => isPaused = true);
    scroller.addEventListener("mouseleave", () => {
      isPaused = false;
      lastTimestamp = null;
    });
  }

  const toggleBtn = document.getElementById("themeToggle");
  const body = document.body;

  if (toggleBtn) {
    const savedTheme = localStorage.getItem("site-theme");

    if (savedTheme === "dark") {
      body.classList.add("dark-theme");
      toggleBtn.textContent = "☀️";
    } else {
      toggleBtn.textContent = "🌙";
    }

    toggleBtn.addEventListener("click", function () {
      const isDark = body.classList.toggle("dark-theme");

      if (isDark) {
        toggleBtn.textContent = "☀️";
        localStorage.setItem("site-theme", "dark");
      } else {
        toggleBtn.textContent = "🌙";
        localStorage.setItem("site-theme", "light");
      }
    });
  }

});