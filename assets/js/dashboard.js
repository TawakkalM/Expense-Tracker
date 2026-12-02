const hamburgerBtn = document.getElementById("hamburgerBtn");
const mobileMenu = document.getElementById("mobileMenu");
const iconOpen = document.getElementById("iconOpen");
const iconClose = document.getElementById("iconClose");
const header = hamburgerBtn.closest("header");

let isMenuOpen = false;

function toggleMobileMenu(forceClose = false) {
  isMenuOpen = forceClose ? false : !isMenuOpen;

  // 1. Animasi Panel Dropdown (Fade & Slide)
  mobileMenu.classList.toggle("invisible", !isMenuOpen);
  mobileMenu.classList.toggle("pointer-events-none", !isMenuOpen);
  mobileMenu.classList.toggle("opacity-0", !isMenuOpen);
  mobileMenu.classList.toggle("-translate-y-2", !isMenuOpen);

  mobileMenu.classList.toggle("visible", isMenuOpen);
  mobileMenu.classList.toggle("pointer-events-auto", isMenuOpen);
  mobileMenu.classList.toggle("opacity-100", isMenuOpen);
  mobileMenu.classList.toggle("translate-y-0", isMenuOpen);

  // 2. Animasi Pergantian Ikon Hamburger <-> X
  iconOpen.classList.toggle("opacity-0", isMenuOpen);
  iconOpen.classList.toggle("rotate-90", isMenuOpen);
  iconOpen.classList.toggle("scale-75", isMenuOpen);
  iconOpen.classList.toggle("opacity-100", !isMenuOpen);
  iconOpen.classList.toggle("rotate-0", !isMenuOpen);
  iconOpen.classList.toggle("scale-100", !isMenuOpen);

  iconClose.classList.toggle("opacity-100", isMenuOpen);
  iconClose.classList.toggle("rotate-0", isMenuOpen);
  iconClose.classList.toggle("scale-100", isMenuOpen);
  iconClose.classList.toggle("opacity-0", !isMenuOpen);
  iconClose.classList.toggle("-rotate-90", !isMenuOpen);
  iconClose.classList.toggle("scale-75", !isMenuOpen);

  // 3. Aksesibilitas Screen Reader
  hamburgerBtn.setAttribute("aria-expanded", String(isMenuOpen));
  hamburgerBtn.setAttribute(
    "aria-label",
    isMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi",
  );
}

hamburgerBtn.addEventListener("click", () => toggleMobileMenu());

// Tutup menu otomatis saat klik di luar navbar
document.addEventListener("click", (event) => {
  if (isMenuOpen && !header.contains(event.target)) {
    toggleMobileMenu(true);
  }
});

// Tutup menu saat menekan tombol Escape
document.addEventListener("keydown", (event) => {
  if (isMenuOpen && event.key === "Escape") {
    toggleMobileMenu(true);
  }
});
