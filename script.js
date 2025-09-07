const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
const img = document.querySelector(".image");
const mq = window.matchMedia("(max-width: 640px)");

function handleWidthChange(e) {
  if (!img) return; // Prevent errors if image not found
  if (e.matches) {
    img.src = "./assets/images/image-web-3-mobile.jpg";
  } else {
    img.src = "./assets/images/image-web-3-desktop.jpg";
  }
}

// Initial check
handleWidthChange(mq);

// Watch for changes
mq.addEventListener("change", handleWidthChange);


menuBtn.addEventListener("click", () => {
  menuBtn.classList.toggle("active");
  navLinks.classList.toggle("active");
});