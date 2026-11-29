// Progressive enhancement: navigation stays visible without JavaScript.
const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#navigation");
const mobileViewport = window.matchMedia("(max-width: 42rem)");

// Reveal once per page load; reserved character space prevents layout shifts.
const nameVisual = document.querySelector(".name-visual");
const typingMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
if (nameVisual && !typingMotion.matches && !document.hidden && typeof Element.prototype.animate === "function") {
  const textNodes = [];
  const walker = document.createTreeWalker(nameVisual, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) textNodes.push(walker.currentNode);
  const letters = [];
  textNodes.forEach((node) => {
    const fragment = document.createDocumentFragment();
    Array.from(node.textContent).forEach((character) => {
      const letter = document.createElement("span");
      letter.textContent = character;
      fragment.append(letter);
      letters.push(letter);
    });
    node.replaceWith(fragment);
  });
  const animations = letters.map((letter, index) => {
    const animation = letter.animate([{ opacity: 0 }, { opacity: 1 }], {
      duration: 1,
      delay: 500 + index * 75,
      fill: "backwards",
    });
    animation.onfinish = () => animation.cancel();
    return animation;
  });
  const finishTyping = () => animations.forEach((animation) => animation.cancel());
  const onMotionChange = () => { if (typingMotion.matches) finishTyping(); };
  const onVisibilityChange = () => { if (document.hidden) finishTyping(); };
  typingMotion.addEventListener("change", onMotionChange);
  document.addEventListener("visibilitychange", onVisibilityChange);
  Promise.allSettled(animations.map((animation) => animation.finished)).then(() => {
    typingMotion.removeEventListener("change", onMotionChange);
    document.removeEventListener("visibilitychange", onVisibilityChange);
  });
}

// Short-lived pixels only: no idle animation, image filter, or continuous render loop.
const portrait = document.querySelector(".hero-portrait");
const shimmer = portrait?.querySelector(".portrait-shimmer");
const shimmerAllowed = window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 42.01rem) and (prefers-reduced-motion: no-preference)");

if (portrait && shimmer) {
  let lastShimmer = -Infinity;
  const clearShimmer = () => {
    shimmer.getAnimations({ subtree: true }).forEach((animation) => animation.cancel());
    shimmer.replaceChildren();
    lastShimmer = -Infinity;
  };
  shimmerAllowed.addEventListener("change", clearShimmer);
  portrait.addEventListener("pointermove", (event) => {
    if (!shimmerAllowed.matches || event.pointerType !== "mouse" || typeof Element.prototype.animate !== "function") return;
    const now = performance.now();
    if (now - lastShimmer < 85) return;
    lastShimmer = now;
    const bounds = portrait.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;
    // Keep shimmer off the central face, especially the eyes and mouth.
    if (x > bounds.width * 0.28 && x < bounds.width * 0.74 && y > bounds.height * 0.25 && y < bounds.height * 0.72) return;
    for (let index = 0; index < 4; index += 1) {
      if (shimmer.childElementCount >= 24) break;
      const pixel = document.createElement("span");
      pixel.className = "shimmer-pixel";
      pixel.style.left = `${Math.round((x + (Math.random() - 0.5) * 32) / 8) * 8}px`;
      pixel.style.top = `${Math.round((y + (Math.random() - 0.5) * 32) / 8) * 8}px`;
      pixel.style.background = index % 2 ? "var(--hotmag)" : "var(--aqua)";
      shimmer.append(pixel);
      const animation = pixel.animate([{ opacity: 0 }, { opacity: 0.32, offset: 0.18 }, { opacity: 0 }], { duration: 480, easing: "ease-out" });
      animation.onfinish = () => pixel.remove();
    }
  });
  window.addEventListener("blur", clearShimmer);
}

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
