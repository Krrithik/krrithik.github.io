// Progressive enhancement: navigation stays visible without JavaScript.
const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#navigation");
const mobileViewport = window.matchMedia("(max-width: 42rem)");

if (menuToggle && navigation) {
  const setMenuOpen = (open) => {
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.textContent = open ? "Close" : "Menu";
    navigation.hidden = mobileViewport.matches && !open;
  };
  const syncViewport = () => {
    const focusWasInNavigation = navigation.contains(document.activeElement);
    const focusWasOnToggle = document.activeElement === menuToggle;
    menuToggle.hidden = !mobileViewport.matches;
    setMenuOpen(false);
    if (mobileViewport.matches && focusWasInNavigation) menuToggle.focus();
    if (!mobileViewport.matches && focusWasOnToggle) navigation.querySelector("a").focus();
  };
  document.documentElement.classList.add("menu-enhanced");
  menuToggle.addEventListener("click", () => {
    setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
  });
  navigation.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (link && mobileViewport.matches) {
      const target = document.querySelector(link.hash);
      setMenuOpen(false);
      // Focus the selected section instead of leaving focus on a hidden link.
      if (target) {
        target.tabIndex = -1;
        target.focus({ preventScroll: true });
      }
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && mobileViewport.matches && menuToggle.getAttribute("aria-expanded") === "true") {
      setMenuOpen(false);
      menuToggle.focus();
    }
  });
  mobileViewport.addEventListener("change", syncViewport);
  syncViewport();
}

// Links still open the original local images when dialog support is unavailable.
const imageDialog = document.querySelector("#image-dialog");
if (imageDialog && typeof imageDialog.showModal === "function") {
  const enlargedImage = document.querySelector("#image-dialog-image");
  const imageTitle = document.querySelector("#image-dialog-title");
  const originalLink = document.querySelector("#image-original-link");
  const closeButton = imageDialog.querySelector(".image-dialog-close");
  let imageTrigger = null;

  document.querySelectorAll("[data-image-preview]").forEach((preview) => {
    preview.setAttribute("aria-haspopup", "dialog");
    preview.addEventListener("click", (event) => {
      // Preserve browser shortcuts such as Ctrl/Cmd-click to open the original.
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      imageTrigger = preview;
      enlargedImage.src = preview.href;
      enlargedImage.alt = preview.querySelector("img").alt;
      imageTitle.textContent = preview.dataset.imageTitle;
      originalLink.href = preview.href;
      imageDialog.showModal();
      document.documentElement.classList.add("image-modal-open");
    });
  });

  closeButton.addEventListener("click", () => imageDialog.close());
  imageDialog.addEventListener("click", (event) => {
    if (event.target === imageDialog) imageDialog.close();
  });
  // Native dialog supplies Escape dismissal, focus containment, and inert background.
  imageDialog.addEventListener("close", () => {
    document.documentElement.classList.remove("image-modal-open");
    enlargedImage.removeAttribute("src");
    imageTrigger?.focus({ preventScroll: true });
  });
}
