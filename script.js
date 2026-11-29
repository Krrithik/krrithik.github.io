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
