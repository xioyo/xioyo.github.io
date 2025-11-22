// ---------- Navbar Highlight on Scroll ----------
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 80;
    const sectionHeight = section.clientHeight;

    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});

// ---------- Hamburger Toggle with Animation ----------
const menuToggle = document.getElementById("menu-toggle");
const navLinksContainer = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
  menuToggle.classList.toggle("active");
  navLinksContainer.classList.toggle("show");
});

// Close menu when clicking a link (Mobile UX)
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.classList.remove("active");
    navLinksContainer.classList.remove("show");
  });
});

// ---------- Logo Click → Scroll to Top ----------
const logo = document.getElementById("site-logo");

logo.addEventListener("click", function (e) {
  e.preventDefault();

  // Add click animation
  logo.classList.add("clicked");
  setTimeout(() => logo.classList.remove("clicked"), 200);

  // Smooth scroll to top with easing
  const duration = 800; // total scroll time in ms
  const start = window.scrollY;
  const startTime = performance.now();

  function scrollStep(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);

    // Ease-out cubic for smoothness
    const ease = 1 - Math.pow(1 - progress, 3);

    window.scrollTo(0, start * (1 - ease));

    if (progress < 1) {
      requestAnimationFrame(scrollStep);
    }
  }

  requestAnimationFrame(scrollStep);
});

// ---------- Project Slider ----------
let slideIndex = 0;
const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.remove("active");
    dots[i].classList.remove("active");

    if (i === index) {
      slide.classList.add("active");
      dots[i].classList.add("active");
    }
  });

  document.querySelector(".slider").style.transform = `translateX(${-index * 100}%)`;
}

function nextSlide() {
  slideIndex = (slideIndex + 1) % slides.length;
  showSlide(slideIndex);
}

// Dots click control
dots.forEach((dot, i) => {
  dot.addEventListener("click", () => {
    slideIndex = i;
    showSlide(i);
  });
});

// Auto slide every 5 seconds
setInterval(nextSlide, 5000);

// Initialize first slide
showSlide(slideIndex);

document.getElementById("year").textContent = new Date().getFullYear();