const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
});

document.querySelectorAll(".nav a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

// Modo claro / escuro
const themeButton = document.getElementById("theme-toggle");
function aplicarTema(tema) {
  if (tema === "light") {
    document.documentElement.dataset.theme = "light";
    themeButton.textContent = "🌙";
  } else {
    delete document.documentElement.dataset.theme;
    themeButton.textContent = "☀️";
  }
  try { localStorage.setItem("theme", tema); } catch (e) {}
}
aplicarTema(document.documentElement.dataset.theme === "light" ? "light" : "dark");
themeButton.addEventListener("click", () => {
  aplicarTema(document.documentElement.dataset.theme === "light" ? "dark" : "light");
});

// Português / English
const langButton = document.getElementById("lang-toggle");
const elementosTraduziveis = document.querySelectorAll("[data-en]");
elementosTraduziveis.forEach((el) => { el.dataset.pt = el.innerHTML; });
function aplicarIdioma(idioma) {
  elementosTraduziveis.forEach((el) => {
    el.innerHTML = idioma === "en" ? el.dataset.en : el.dataset.pt;
  });
  document.documentElement.lang = idioma === "en" ? "en" : "pt-BR";
  document.title = idioma === "en"
    ? "Arthur Gonçalves | Developer in training"
    : "Arthur Gonçalves | Desenvolvedor em formação";
  langButton.textContent = idioma === "en" ? "PT" : "EN";
  try { localStorage.setItem("lang", idioma); } catch (e) {}
}
let idiomaSalvo = "pt";
try { idiomaSalvo = localStorage.getItem("lang") || "pt"; } catch (e) {}
aplicarIdioma(idiomaSalvo);
langButton.addEventListener("click", () => {
  aplicarIdioma(document.documentElement.lang === "en" ? "pt" : "en");
});
