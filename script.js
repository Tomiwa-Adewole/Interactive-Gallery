// Original gallery filter logic
const filterButtons = document.querySelectorAll(".filter-btn");
const galleryItems = document.querySelectorAll(".gallery-item");

function applyFilter(filter) {
  // Make only the clicked button look active
  filterButtons.forEach((btn) => {
    const isActive = btn.dataset.filter === filter;
    btn.classList.toggle("active", isActive);
  });

  // Show or hide each item based on its category
  galleryItems.forEach((item) => {
    const category = item.dataset.category;
    const matches = filter === "all" || category === filter;
    item.classList.toggle("hidden", !matches);
  });

  // Keep the lightbox list in sync with the filtered gallery view
  if (typeof updateLightboxItems === "function") {
    updateLightboxItems();
  }
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    applyFilter(filter);
  });
});

// Lightbox logic merged into the original script
const lightboxState = { items: [], currentIndex: 0, dom: null };

function getVisibleGalleryImages() {
  return Array.from(
    document.querySelectorAll(".gallery-item:not(.hidden) img"),
  );
}

function updateLightboxItems() {
  const visibleImgs = getVisibleGalleryImages();
  lightboxState.items = visibleImgs.map((img) => ({
    src: img.src,
    alt: img.alt || "",
    caption: img.getAttribute("data-caption") || "",
  }));

  if (lightboxState.currentIndex >= lightboxState.items.length) {
    lightboxState.currentIndex = 0;
  }
}

function createLightboxDOM() {
  const overlay = document.createElement("div");
  overlay.className = "lightbox-overlay";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.style.display = "none";

  const content = document.createElement("div");
  content.className = "lightbox-content";

  const img = document.createElement("img");
  img.className = "lightbox-img";
  img.alt = "";

  const caption = document.createElement("div");
  caption.className = "lightbox-caption";

  const closeBtn = document.createElement("button");
  closeBtn.className = "lightbox-close";
  closeBtn.textContent = "Close";

  const prevBtn = document.createElement("button");
  prevBtn.className = "lightbox-prev";
  prevBtn.textContent = "‹";

  const nextBtn = document.createElement("button");
  nextBtn.className = "lightbox-next";
  nextBtn.textContent = "›";

  content.appendChild(img);
  content.appendChild(caption);
  overlay.appendChild(content);
  overlay.appendChild(closeBtn);
  overlay.appendChild(prevBtn);
  overlay.appendChild(nextBtn);
  document.body.appendChild(overlay);

  return { overlay, img, caption, closeBtn, prevBtn, nextBtn };
}

function openLightbox(index) {
  const s = lightboxState;
  if (!s.items || s.items.length === 0) return;

  s.currentIndex = Math.max(0, Math.min(index, s.items.length - 1));
  const item = s.items[s.currentIndex];
  const { overlay, img, caption } = s.dom;

  img.src = item.src;
  img.alt = item.alt || "";
  caption.textContent = item.caption || "";
  overlay.style.display = "flex";

  const next = (s.currentIndex + 1) % s.items.length;
  const preload = new Image();
  preload.src = s.items[next].src;
}

function closeLightbox() {
  if (lightboxState.dom && lightboxState.dom.overlay) {
    lightboxState.dom.overlay.style.display = "none";
  }
}

function showPrev() {
  if (!lightboxState.items.length) return;
  const index =
    (lightboxState.currentIndex - 1 + lightboxState.items.length) %
    lightboxState.items.length;
  openLightbox(index);
}

function showNext() {
  if (!lightboxState.items.length) return;
  const index = (lightboxState.currentIndex + 1) % lightboxState.items.length;
  openLightbox(index);
}

function initLightbox() {
  lightboxState.dom = createLightboxDOM();
  updateLightboxItems();

  const allImgs = document.querySelectorAll(".gallery-item img");
  allImgs.forEach((img) => {
    img.style.cursor = "zoom-in";
    img.addEventListener("click", (event) => {
      const visibleImgs = getVisibleGalleryImages();
      const clickedIndex = visibleImgs.indexOf(event.currentTarget);

      if (clickedIndex === -1) return;

      lightboxState.items = visibleImgs.map((item) => ({
        src: item.src,
        alt: item.alt || "",
        caption: item.getAttribute("data-caption") || "",
      }));

      openLightbox(clickedIndex);
    });
  });

  lightboxState.dom.closeBtn.addEventListener("click", closeLightbox);
  lightboxState.dom.prevBtn.addEventListener("click", showPrev);
  lightboxState.dom.nextBtn.addEventListener("click", showNext);

  document.addEventListener("keydown", (event) => {
    if (
      !lightboxState.dom ||
      lightboxState.dom.overlay.style.display === "none"
    )
      return;

    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") showPrev();
    if (event.key === "ArrowRight") showNext();
  });
}

initLightbox();

// Optional: this commented-out version is the older simple display-only approach
// function filterGallery(category) {
//   const items = document.querySelectorAll(".gallery-item");
//   items.forEach((item) => {
//     const isMatch = category === "all" || item.dataset.category === category;
//     item.style.display = isMatch ? "block" : "none";
//   });
// }
