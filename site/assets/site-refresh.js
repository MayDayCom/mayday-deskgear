// One theme control updates all previews. Installation stays in the original modules.
const themeButtons = [...document.querySelectorAll("[data-theme]")];
const heroImage = document.querySelector("#hero-screen");
const gallery = [...document.querySelectorAll("[data-gallery-image]")];
const imageLinks = [...document.querySelectorAll("[data-enlarge-screen]")];
const hashTheme =
  typeof location === "object"
    ? Number(location.hash.match(/^#pxl([1-5])$/)?.[1])
    : 0;
let theme = hashTheme || 5;
const assetBase = new URL(".", import.meta.url);
const en = document.documentElement.lang === "en";
const names = en
  ? {
      clock: "Clock",
      weather: "Weather",
      timer: "Timer",
      pomodoro: "Focus timer",
      market: "Stocks & crypto",
      youtube: "YouTube",
    }
  : {
      clock: "시계",
      weather: "날씨",
      timer: "타이머",
      pomodoro: "집중 타이머",
      market: "주식·코인",
      youtube: "유튜브",
    };
const imageURL = (screen) =>
  new URL(`pxl${theme}-${screen}.png`, assetBase).href;
const choice = document.querySelector("#themeChoice");
const modes = [...document.querySelectorAll("[data-screen]")];
let screen = "clock";
function render() {
  if (!heroImage) return;
  heroImage.src = imageURL(screen);
  choice.value = String(theme);
  modes.forEach((b) =>
    b.setAttribute("aria-pressed", String(b.dataset.screen === screen)),
  );
  const style = themeButtons.find((b) => Number(b.dataset.theme) === theme);
  document.querySelector("#theme-name").textContent =
    "PXL" + theme + " · " + style.dataset.name + " · " + names[screen];
  heroImage.alt = `PXL${theme} · ${names[screen]}`;
  themeButtons.forEach((b) =>
    b.setAttribute("aria-pressed", String(Number(b.dataset.theme) === theme)),
  );
  gallery.forEach((img) => {
    img.src = imageURL(img.dataset.galleryImage);
    img.alt = `PXL${theme} · ${names[img.dataset.galleryImage]}`;
  });
  imageLinks.forEach((a) => {
    a.href = imageURL(a.dataset.enlargeScreen);
  });
}
themeButtons.forEach((b) =>
  b.addEventListener("click", () => {
    theme = Number(b.dataset.theme);
    render();
  }),
);
choice.addEventListener("change", () => {
  theme = Number(choice.value);
  render();
});
modes.forEach((b) =>
  b.addEventListener("click", () => {
    screen = b.dataset.screen;
    render();
  }),
);
render();
