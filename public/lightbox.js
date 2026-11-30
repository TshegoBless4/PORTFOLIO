// ============================================
// public/lightbox.js
// Click (or press Enter on) any case-study image to see it full size.
// Close with the X button, a click on the dark background, or the Escape key.
// Styles live in style.css under "IMAGE LIGHTBOX".
// ============================================
(function () {
  const IMAGE_SELECTOR = ".case-study .media-container img";

  // ---------- Build the overlay ----------
  const overlay = document.createElement("div");
  overlay.className = "lightbox-overlay";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-label", "Enlarged image");
  overlay.innerHTML = `
    <button type="button" class="lightbox-close" aria-label="Close image">&times;</button>
    <img class="lightbox-image" alt="">
  `;
  document.body.appendChild(overlay);

  const overlayImage = overlay.querySelector(".lightbox-image");
  const closeButton = overlay.querySelector(".lightbox-close");
  let lastFocused = null;

  function isOpen() {
    return overlay.classList.contains("is-open");
  }

  function openLightbox(img) {
    lastFocused = document.activeElement;
    overlayImage.src = img.currentSrc || img.src;
    overlayImage.alt = img.alt || "";
    overlay.classList.add("is-open");
    document.body.classList.add("lightbox-locked");
    closeButton.focus();
  }

  function closeLightbox() {
    overlay.classList.remove("is-open");
    document.body.classList.remove("lightbox-locked");
    if (lastFocused) lastFocused.focus();
  }

  // ---------- Make case-study images keyboard-friendly ----------
  // Case studies are loaded after the password check, so watch for new images.
  function prepareImages() {
    document.querySelectorAll(IMAGE_SELECTOR).forEach((img) => {
      if (img.dataset.lightboxReady) return;
      img.dataset.lightboxReady = "true";
      img.setAttribute("tabindex", "0");
      img.setAttribute("role", "button");
      img.setAttribute("aria-label", `View full size: ${img.alt || "image"}`);
    });
  }

  const detail = document.getElementById("caseStudyDetail");
  if (detail) {
    new MutationObserver(prepareImages).observe(detail, {
      childList: true,
      subtree: true,
    });
  }
  prepareImages();

  // ---------- Events ----------
  document.addEventListener("click", (event) => {
    const img = event.target.closest(IMAGE_SELECTOR);
    if (img) openLightbox(img);
  });

  document.addEventListener("keydown", (event) => {
    if (isOpen()) {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "Tab") {
        event.preventDefault(); // keep focus inside the lightbox
        closeButton.focus();
      }
      return;
    }

    const img = event.target.closest && event.target.closest(IMAGE_SELECTOR);
    if (img && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      openLightbox(img);
    }
  });

  // Click anywhere except the image itself to close
  overlay.addEventListener("click", (event) => {
    if (event.target !== overlayImage) closeLightbox();
  });
})();