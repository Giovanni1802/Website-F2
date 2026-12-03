
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const html = document.documentElement;

function setTheme(theme) {
    html.setAttribute("data-bs-theme", theme);

    localStorage.setItem("theme", theme);

    if (theme === "dark") {
        themeIcon.textContent = "☾";
        themeToggle.setAttribute("aria-label", "Schakel naar lichte modus");
    } else {
        themeIcon.textContent = "☼";
        themeToggle.setAttribute("aria-label", "Schakel naar donkere modus");
    }
}

const savedTheme = localStorage.getItem("theme") || "light";

setTheme(savedTheme);

themeToggle.addEventListener("click", () => {
    const currentTheme = html.getAttribute("data-bs-theme");

    setTheme(currentTheme === "light" ? "dark" : "light");
});
