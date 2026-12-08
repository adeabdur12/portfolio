const root = document.documentElement;
const toggle = document.getElementById("theme-toggle");

const savedTheme = localStorage.getItem("theme");
if (savedTheme) {
  root.setAttribute("data-theme", savedTheme);
}

function updateIcon() {
  toggle.textContent = root.getAttribute("data-theme") === "light" ? "☾" : "☀";
}

toggle.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
  root.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
  updateIcon();
});

updateIcon();
document.getElementById("year").textContent = new Date().getFullYear();
