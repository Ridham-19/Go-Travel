window.addEventListener("scroll", function () {
    const navbar = document.querySelector(".navbar");
    const headerHeight = document.querySelector("header").offsetHeight;

    if (window.scrollY > headerHeight - 50) {
        navbar.classList.add("center-nav");
    } else {
        navbar.classList.remove("center-nav");
    }
});
(function () {
  const navbar = document.querySelector('.navbar');
  const header = document.querySelector('header');

  function setNavbarHeight() {
    if (!navbar) return;
    document.documentElement.style.setProperty('--navbar-height', navbar.offsetHeight + 'px');
  }

  function onScroll() {
    if (!navbar || !header) return;
    const headerBottom = header.offsetTop + header.offsetHeight;
    if (window.scrollY >= headerBottom - 10) {
      navbar.classList.add('center-nav');
    } else {
      navbar.classList.remove('center-nav');
    }
  }

  window.addEventListener('load', () => { setNavbarHeight(); onScroll(); });
  window.addEventListener('resize', setNavbarHeight);
  window.addEventListener('scroll', onScroll);
})();

const gallery = document.getElementById("autoScrollGallery");

let scrollSpeed = 1;  
let autoScroll = setInterval(() => {
    gallery.scrollLeft += scrollSpeed;

    
    if (gallery.scrollLeft + gallery.clientWidth >= gallery.scrollWidth) {
        gallery.scrollLeft = 0;
    }
}, 20);

gallery.addEventListener("mouseenter", () => {
    clearInterval(autoScroll);
});

gallery.addEventListener("mouseleave", () => {
    autoScroll = setInterval(() => {
        gallery.scrollLeft += scrollSpeed;
        if (gallery.scrollLeft + gallery.clientWidth >= gallery.scrollWidth) {
            gallery.scrollLeft = 0;
        }
    }, 20);
});
(function () {
  const scroller = document.getElementById('infiniteGallery');
  if (!scroller) return;

  const items = Array.from(scroller.children);
  items.forEach(item => scroller.appendChild(item.cloneNode(true)));

  let speed = 0.5;      
  let rafId = null;
  let isPaused = false;
  let lastTimestamp = null;

  function step(timestamp) {
    if (lastTimestamp === null) lastTimestamp = timestamp;
    const delta = timestamp - lastTimestamp;
    lastTimestamp = timestamp;

    if (!isPaused) {
      scroller.scrollLeft += speed * (delta / (1000 / 60));
      const totalScrollWidth = scroller.scrollWidth;
      const halfWidth = totalScrollWidth / 2;
      if (scroller.scrollLeft >= halfWidth) {
        scroller.scrollLeft -= halfWidth;
      }
      if (scroller.scrollLeft <= 0) {
        scroller.scrollLeft += halfWidth;
      }
    }

    rafId = window.requestAnimationFrame(step);
  }

  rafId = window.requestAnimationFrame(step);

  scroller.addEventListener('mouseenter', () => { isPaused = true; });
  scroller.addEventListener('mouseleave', () => { isPaused = false; lastTimestamp = null; });

  scroller.addEventListener('touchstart', () => { isPaused = true; });
  scroller.addEventListener('touchend', () => { isPaused = false; lastTimestamp = null; });

  let isDown = false, startX, scrollLeftStart;
  scroller.addEventListener('mousedown', (e) => {
    isDown = true;
    isPaused = true;
    startX = e.pageX - scroller.offsetLeft;
    scrollLeftStart = scroller.scrollLeft;
    scroller.classList.add('dragging');
  });
  window.addEventListener('mouseup', () => {
    isDown = false;
    isPaused = false;
    scroller.classList.remove('dragging');
    lastTimestamp = null;
  });
  scroller.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - scroller.offsetLeft;
    const walk = (x - startX) * 1.5; 
    scroller.scrollLeft = scrollLeftStart - walk;
  });

  let wheelTimeout = null;
  scroller.addEventListener('wheel', () => {
    isPaused = true;
    clearTimeout(wheelTimeout);
    wheelTimeout = setTimeout(() => { isPaused = false; lastTimestamp = null; }, 800);
  });
  window.__infiniteGallery = {
    setSpeed: (s) => { speed = s; },
    stop: () => { isPaused = true; },
    play: () => { isPaused = false; lastTimestamp = null; }
  };
})();