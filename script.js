// ===== FOOTER YEAR =====
// Puts the current year in the footer so you never have to update it.
document.getElementById("year").textContent = new Date().getFullYear();

// ===== MOBILE MENU =====
// On small screens the links hide behind the ☰ button. Clicking it toggles
// the "open" class, and style.css shows the menu when that class is there.
const toggle = document.querySelector(".menu-toggle");
const links = document.querySelector(".nav-links");

toggle.addEventListener("click", () => {
  const isOpen = links.classList.toggle("open");
  toggle.setAttribute("aria-expanded", isOpen);
  toggle.textContent = isOpen ? "✕" : "☰";
});

// Close the menu after tapping a link
links.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => {
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", false);
    toggle.textContent = "☰";
  })
);

// ===== CONTACT FORM =====
// GitHub Pages can't receive messages by itself (it only serves files).
// For now, the form opens the visitor's email app with the message filled in.
// Put the address you want messages sent to between the quotes below.
const CONTACT_EMAIL = "";

const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");

form.addEventListener("submit", (event) => {
  event.preventDefault(); // stop the page from reloading

  if (!CONTACT_EMAIL) {
    status.textContent = "The contact form isn't connected yet. Find me on GitHub below!";
    return;
  }

  const data = new FormData(form);
  const subject = encodeURIComponent("Message from " + data.get("name"));
  const body = encodeURIComponent(data.get("message") + "\n\nFrom: " + data.get("email"));
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  status.textContent = "Opening your email app…";
});
