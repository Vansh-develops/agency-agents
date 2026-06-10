/* VardhmanAgro Industries — shared site behaviour */

document.addEventListener("DOMContentLoaded", function () {
  // Mobile navigation toggle
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", nav.classList.contains("open"));
    });
  }

  // Highlight the current page in the nav
  var page = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".main-nav a").forEach(function (link) {
    if (link.getAttribute("href") === page) link.classList.add("active");
  });

  // Footer year
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // RFQ / contact form validation + mailto handoff.
  // Replace the mailto handoff with your form backend (Formspree, Web3Forms,
  // Getform, or your own API endpoint) before go-live — see README.
  var form = document.getElementById("rfq-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var valid = true;

      form.querySelectorAll(".field").forEach(function (field) {
        var input = field.querySelector("input, select, textarea");
        if (!input) return;
        var required = input.hasAttribute("required");
        var value = input.value.trim();
        var bad = required && !value;

        if (!bad && input.type === "email" && value) {
          bad = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
        }
        if (!bad && input.name === "phone" && value) {
          bad = !/^[+\d][\d\s\-()]{6,16}$/.test(value);
        }

        field.classList.toggle("invalid", bad);
        if (bad) valid = false;
      });

      if (!valid) return;

      var data = new FormData(form);
      var lines = [];
      data.forEach(function (value, key) {
        if (value) lines.push(key.replace(/_/g, " ") + ": " + value);
      });

      var subject = "RFQ — " + (data.get("company") || "New enquiry") + " via website";
      var mailto =
        "mailto:sales@vardhmanagro.example.com" +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(lines.join("\n"));

      window.location.href = mailto;

      var success = document.getElementById("form-success");
      if (success) success.classList.add("visible");
      form.reset();
    });

    // Clear error state as the user types
    form.addEventListener("input", function (e) {
      var field = e.target.closest(".field");
      if (field) field.classList.remove("invalid");
    });
  }
});
