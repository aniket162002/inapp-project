const themeToggle = document.getElementById("themeToggle");
const storageKey = "inapp_clone_theme";

function applyTheme(theme) {
  document.body.classList.toggle("light", theme === "light");
  localStorage.setItem(storageKey, theme);
}

const storedTheme = localStorage.getItem(storageKey);
if (storedTheme === "light") {
  applyTheme("light");
}

themeToggle?.addEventListener("click", () => {
  const isLight = document.body.classList.contains("light");
  applyTheme(isLight ? "dark" : "light");
});
