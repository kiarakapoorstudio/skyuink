
/* ==========================================
   SKYUINK — MAIN JAVASCRIPT
   ========================================== */

document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  // Main website elements
  const header = document.querySelector(".site-header");
  const logo = document.querySelector(".logo");

  // Cart counter will be connected to the real cart later.
  const cartButton = document.querySelector(".icon-button");

  // Keep a consistent active state for all interactive buttons.
  document.querySelectorAll("a, button").forEach((element) => {
    element.addEventListener("click", () => {
      element.classList.add("is-active");

      window.setTimeout(() => {
        element.classList.remove("is-active");
      }, 180);
    });
  });

  // Logo always returns visitors to the homepage.
  if (logo) {
    logo.addEventListener("click", (event) => {
      const isHomePage =
        window.location.pathname.endsWith("/") ||
        window.location.pathname.endsWith("/index.html");

      if (isHomePage) {
        event.preventDefault();
        window.scrollTo({
          top: 0,
          behavior: "smooth"
        });
      }
    });
  }

  // Header shadow appears when scrolling.
  if (header) {
    const updateHeader = () => {
      header.classList.toggle(
        "is-scrolled",
        window.scrollY > 10
      );
    };

    window.addEventListener("scroll", updateHeader, {
      passive: true
    });

    updateHeader();
  }

  // Cart placeholder: real cart data will be connected later.
  if (cartButton) {
    cartButton.setAttribute("aria-label", "Shopping cart");
  }

  console.log("Skyuink is ready.");
});

console.log("Supabase connection setup:", typeof supabaseClient !== "undefined");

supabaseClient
  .from("shops")
  .select("id, name, slug")
  .limit(1)
  .then(({ data, error }) => {
    if (error) {
      console.error("Supabase database test failed:", error.message);
    } else {
      console.log("Supabase shops table connected:", data);
    }
  });
