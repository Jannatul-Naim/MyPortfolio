"use strict";

// ----- Light / dark theme -----
const root = document.documentElement;
const themeBtn = document.querySelector("[data-theme-btn]");

function applyTheme(theme) {
  root.dataset.theme = theme;
  themeBtn.setAttribute(
    "aria-label",
    theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
  );
}

applyTheme(root.dataset.theme === "dark" ? "dark" : "light");

themeBtn.addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(next);
  try {
    localStorage.setItem("theme", next);
  } catch (e) {
    // storage blocked (private mode) — theme still switches for this visit
  }
});

// ----- Mobile menu -----
const menuBtn = document.querySelector("[data-menu-btn]");
const nav = document.querySelector("[data-nav]");

menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", String(open));
});

// close the menu after picking a link
nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuBtn.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

// ----- Footer year -----
document.querySelector("[data-year]").textContent = new Date().getFullYear();

// ----- Contact form -----
// Uses Web3Forms when an access key is set in index.html,
// otherwise falls back to opening the visitor's email app.
const MY_EMAIL = "naim191073@gmail.com";
const form = document.querySelector("[data-form]");
const formBtn = document.querySelector("[data-form-btn]");
const formStatus = document.querySelector("[data-form-status]");

function setStatus(text, type) {
  formStatus.textContent = text;
  formStatus.className = "form-status" + (type ? " " + type : "");
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const data = new FormData(form);
  const key = data.get("access_key");

  // No key yet: open a pre-filled email instead.
  if (!key || key === "YOUR_WEB3FORMS_ACCESS_KEY") {
    const subject = encodeURIComponent("Portfolio message from " + data.get("name"));
    const body = encodeURIComponent(
      data.get("message") + "\n\n— " + data.get("name") + " (" + data.get("email") + ")"
    );
    window.location.href = `mailto:${MY_EMAIL}?subject=${subject}&body=${body}`;
    return;
  }

  formBtn.disabled = true;
  setStatus("Sending…");

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { Accept: "application/json" },
      body: data,
    });
    const result = await response.json();

    if (result.success) {
      form.reset();
      setStatus("Thanks! Your message was sent.", "ok");
    } else {
      throw new Error(result.message || "Request failed");
    }
  } catch (error) {
    setStatus(`Sorry, that didn't work. Please email me at ${MY_EMAIL}.`, "error");
  } finally {
    formBtn.disabled = false;
  }
});
