
document.addEventListener("DOMContentLoaded", () => {

  // 1. NAVBAR
  const menuBtn = document.getElementById("menuBtn");
  const navMenu = document.getElementById("navMenu");

  if (menuBtn && navMenu) {

    menuBtn.addEventListener("click", () => {
      const opened = navMenu.classList.toggle("open");

      menuBtn.classList.toggle("active", opened);
      menuBtn.setAttribute("aria-expanded", String(opened));
    });

    navMenu.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("open");
        menuBtn.classList.remove("active");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }


  // 2. WHATSAPP CONTACT FORM
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");
  const submitBtn = document.getElementById("submitBtn");

  // YOUR WHATSAPP NUMBER
  const myWhatsApp = "918875663076";

  if (form && submitBtn) {

    form.addEventListener("submit", (event) => {

      event.preventDefault();

      // Validate form
      if (!form.reportValidity()) return;

      if (submitBtn.disabled) return;

      // Get form data
      const data = new FormData(form);

      const firstName = data.get("First Name") || "";
      const lastName = data.get("Last Name") || "";
      const email = data.get("Email") || "";
      const phone = data.get("Phone") || "";
      const message = data.get("Message") || "";

      // Create WhatsApp message
      const whatsappText = `
NEW PORTFOLIO CONTACT MESSAGE

Name: ${firstName} ${lastName}
Email: ${email}
Phone: ${phone}

Message:
${message}

-------------------------
Message from RV Portfolio
      `.trim();

      // WhatsApp URL
      const whatsappURL =
        `https://wa.me/${myWhatsApp}?text=${encodeURIComponent(whatsappText)}`;

      // Open WhatsApp
      const whatsappWindow = window.open(
        whatsappURL,
        "_blank"
      );

      if (whatsappWindow) {

        if (status) {
          status.textContent =
            "✓ WhatsApp opened! Please press SEND to deliver your message.";

          status.style.color = "#25D366";
        }

        submitBtn.textContent = "WhatsApp Opened ✓";

        setTimeout(() => {
          submitBtn.textContent = "Send Message →";
        }, 3000);

      } else {

        if (status) {
          status.textContent =
            "Please allow pop-ups to open WhatsApp.";

          status.style.color = "#ff4545";
        }
      }

    });
  }


  // 3. OPTIONAL WHATSAPP BUTTON
  const whatsappBtn = document.getElementById("whatsappBtn");

  if (whatsappBtn && form) {

    whatsappBtn.addEventListener("click", () => {

      form.requestSubmit();

    });
  }


  // 4. FOOTER YEAR
  const footerYear = document.getElementById("footerYear");

  if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
  }


  // 5. 3D CUSTOM CURSOR
  const cursor = document.querySelector(".rv-cursor");

  if (cursor && window.matchMedia("(pointer: fine)").matches) {

    document.addEventListener("mousemove", (e) => {
      cursor.style.left = e.clientX + "px";
      cursor.style.top = e.clientY + "px";
    });

    document.querySelectorAll(
      "a, button, .skill-card, .project-card"
    ).forEach(element => {

      element.addEventListener("mouseenter", () => {
        cursor.classList.add("hover");
      });

      element.addEventListener("mouseleave", () => {
        cursor.classList.remove("hover");
      });

    });
  }

});
