// ===============================
// ✅ Menu Toggle
// ===============================
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');
 menuIcon.addEventListener("click", () => {
  navbar.classList.toggle("active");
});

// ===============================
// ✅ Typing Animation
// ===============================
document.addEventListener("DOMContentLoaded", () => {
  const typedText = document.querySelector(".typed-text");
  const words = ["Developer", "Programmer", "Coder"];
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function type() {
    const currentWord = words[wordIndex];
    typedText.textContent = currentWord.substring(0, charIndex);

    if (!isDeleting && charIndex < currentWord.length) {
      charIndex++;
      setTimeout(type, 150);
    } else if (isDeleting && charIndex > 0) {
      charIndex--;
      setTimeout(type, 100);
    } else {
      isDeleting = !isDeleting;
      if (!isDeleting) {
        wordIndex = (wordIndex + 1) % words.length;
      }
      setTimeout(type, 1000);
    }
  }

  type();
});

// ===============================
// ✅ Skills Section Animation
// ===============================
document.addEventListener("DOMContentLoaded", () => {
  const progressBars = document.querySelectorAll(".progress");
  const circles = document.querySelectorAll(".circle");
  let animated = false; // Prevent re-triggering

  function animateSkills() {
    if (animated) return; // Run only once
    animated = true;

    // Animate progress bars (linear)
    progressBars.forEach(bar => {
      let percent = bar.getAttribute("data-percent");
      bar.style.width = percent + "%";
    });

    // Animate circles (circular)
    circles.forEach(circle => {
      let percent = parseInt(circle.getAttribute("data-percent"), 10);
      let current = 0;

      let interval = setInterval(() => {
        if (current >= percent) {
          clearInterval(interval);
        } else {
          current++;
          circle.style.background = `conic-gradient(var(--main-color) ${current}%, #111 ${current}%)`;
          circle.querySelector("span").textContent = current + "%";
        }
      }, 20); // 100% in ~2 seconds (20ms * 100 steps)
    });
  }

  // Intersection Observer → triggers when skills section is visible
  const skillsSection = document.querySelector("#skills");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateSkills();
      }
    });
  }, { threshold: 0.5 }); // 50% visible

  if (skillsSection) {
    observer.observe(skillsSection);
  }
});
