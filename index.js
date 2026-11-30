// 1. Mobile Menu Toggle Logic
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");

if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    // Mobile view par 'show' class toggle karega
    navLinks.classList.toggle("show");
  });
}

// 2. Smooth Form Submission Handling (Prevents alert popup)
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    // Default page refresh ko rokega
    event.preventDefault();

    // Inline success status message show karega
    formStatus.textContent = "Thank you! Your inquiry has been submitted successfully.";

    // Form inputs clear/reset karega
    contactForm.reset();
  });
}
