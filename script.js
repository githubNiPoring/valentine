const audio = document.getElementById("bgm");
audio.volume = 0.35;
audio.muted = true;

// Floating hearts
function createHeart() {
  const heart = document.createElement("div");
  heart.className = "heart-float";
  heart.textContent = ["❤️", "💗", "💕", "💖", "🩷", "💞"][
    Math.floor(Math.random() * 6)
  ];
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = Math.random() * 8 + 12 + "s";
  heart.style.animationDelay = Math.random() * 4 + "s";
  heart.style.fontSize = Math.random() * 1.5 + 1.2 + "rem";
  document.getElementById("hearts").appendChild(heart);
  setTimeout(() => heart.remove(), 20000);
}
setInterval(createHeart, 700);

// Page navigation
const pages = document.querySelectorAll(".page");

function showPage(id) {
  pages.forEach((p) => p.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

// Interaction: heart → love confession → valentine question
const heartBtn = document.getElementById("heart");
const msg1 = document.getElementById("msg1");
const msg2 = document.getElementById("msg2");
const final = document.getElementById("final");
const musicNote = document.querySelector(".music-note");

heartBtn.addEventListener("click", () => {
  audio.muted = false;
  audio.play().catch(() => {});

  msg1.classList.add("hidden");
  heartBtn.classList.add("hidden");
  musicNote.classList.add("hidden");

  setTimeout(() => {
    msg2.classList.remove("hidden");
    msg2.style.opacity = "1";
  }, 800);

  setTimeout(() => {
    msg2.style.opacity = "0";
    setTimeout(() => {
      msg2.classList.add("hidden");
      final.classList.remove("hidden");
      final.style.animation = "fadeIn 1.5s forwards";

      // Auto go to page 2 after love confession
      setTimeout(() => showPage("page2"), 3000);
    }, 1400);
  }, 3800);
});

// Yes / No buttons
document.getElementById("yesBtn").addEventListener("click", () => {
  showPage("galleryPage");
  startGallery();
});

const noBtn = document.getElementById("noBtn");

noBtn.addEventListener("click", (e) => {
  e.preventDefault();
  noBtn.classList.add("clicked");

  setTimeout(() => {
    alert(
      "Wait... the No disappeared? 😭\nGuess you only have one choice now haha 💗\nReload if you want to play around~",
    );
  }, 500);
});

// Disappear on touch too (mobile-friendly)
noBtn.addEventListener("touchstart", () => {
  noBtn.classList.add("clicked");
});
// Simple gallery carousel
let currentIndex = 0;
const images = document.querySelectorAll("#gallery img");

function showImage(index) {
  images.forEach((img, i) => {
    img.classList.toggle("active", i === index);
  });
}

function startGallery() {
  showImage(currentIndex);
  setInterval(() => {
    currentIndex = (currentIndex + 1) % images.length;
    showImage(currentIndex);
  }, 5000); // auto slide every 5s
}

document.getElementById("prev").addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  showImage(currentIndex);
});

document.getElementById("next").addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % images.length;
  showImage(currentIndex);
});

// Optional: swipe support for gallery (basic)
let touchStartX = 0;
document.getElementById("gallery").addEventListener("touchstart", (e) => {
  touchStartX = e.changedTouches[0].screenX;
});
document.getElementById("gallery").addEventListener("touchend", (e) => {
  const touchEndX = e.changedTouches[0].screenX;
  if (touchStartX - touchEndX > 50) {
    document.getElementById("next").click();
  } else if (touchEndX - touchStartX > 50) {
    document.getElementById("prev").click();
  }
});
