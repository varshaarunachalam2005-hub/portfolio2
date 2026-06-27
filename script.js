const showBtn = document.getElementById("showBtn");
const moreInfo = document.getElementById("moreInfo");
const themeBtn = document.getElementById("themeBtn");

if (showBtn && moreInfo) {
  showBtn.addEventListener("click", () => {
    const isExpanded = moreInfo.style.display === "block";
    moreInfo.style.display = isExpanded ? "none" : "block";
    showBtn.textContent = isExpanded ? "Show more" : "Show less";
  });
}

if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    const isDark = document.body.classList.contains("dark-mode");
    themeBtn.textContent = isDark ? "☀️ Light mode" : "🌙 Dark mode";
  });
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", function (e) {
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

const contactForm = document.querySelector(".contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const button = contactForm.querySelector("button[type='submit']");
    if (!button) return;

    const originalText = button.textContent;
    button.textContent = "Message Sent! ✓";
    button.classList.add("sent");

    setTimeout(() => {
      button.textContent = originalText;
      button.classList.remove("sent");
      contactForm.reset();
    }, 2500);
  });
}