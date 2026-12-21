// 1. Typing Effect
const roles = [
  "Business Analyst.",
  "Quality Assurance.",
  "UI/UX Designer."
];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingTarget = document.getElementById("typed-role");

function handleTyping() {
  const fullText = roles[roleIndex];

  if (isDeleting) {
    typingTarget.textContent = fullText.substring(0, charIndex--);
  } else {
    typingTarget.textContent = fullText.substring(0, charIndex++);
  }

  let typingSpeed = isDeleting ? 40 : 85;

  if (!isDeleting && charIndex > fullText.length) {
    typingSpeed = 1600; // Pause at end of word
    isDeleting = true;
  } else if (isDeleting && charIndex < 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    typingSpeed = 400; // Pause before next word
  }

  setTimeout(handleTyping, typingSpeed);
}
handleTyping();

// 2. Scroll Progress & Active Nav Indicator
const scrollProgress = document.querySelector(".scroll-progress");
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  // Update top progress bar
  const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
  if (totalHeight > 0) {
    const progress = (window.scrollY / totalHeight) * 100;
    scrollProgress.style.width = `${progress}%`;
  }

  // Active section indicator
  let activeSectionId = "home";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 160;
    if (window.scrollY >= sectionTop) {
      activeSectionId = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${activeSectionId}`) {
      link.classList.add("active");
    }
  });
});

// 3. Audio Player Widget
const audioTrack = document.getElementById("music-track");
const toggleBtn = document.getElementById("music-toggle");
const volSlider = document.getElementById("vol-slider");
const visualizer = document.querySelector(".widget-visualizer");

audioTrack.volume = volSlider.value;

toggleBtn.addEventListener("click", () => {
  if (audioTrack.paused) {
    audioTrack.play().then(() => {
      toggleBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
      visualizer.classList.add("playing");
    }).catch(err => {
      console.log("Audio play prevented: ", err);
    });
  } else {
    audioTrack.pause();
    toggleBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
    visualizer.classList.remove("playing");
  }
});

volSlider.addEventListener("input", (e) => {
  audioTrack.volume = e.target.value;
});