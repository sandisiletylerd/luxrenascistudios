const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#site-navigation");
const metalLogo = document.querySelector(".metal-logo");

function closeMenu() {
  if (menuButton && navigation) {
    menuButton.setAttribute("aria-expanded", "false");
    navigation.classList.remove("is-open");
  }
}

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isExpanded));
    navigation.classList.toggle("is-open", !isExpanded);
  });

  navigation.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      closeMenu();
    }
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMenu();
  }
});

if (metalLogo) {
  metalLogo.addEventListener("pointermove", (event) => {
    const rect = metalLogo.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    metalLogo.style.setProperty("--tilt-x", `${(-y * 12).toFixed(2)}deg`);
    metalLogo.style.setProperty("--tilt-y", `${(x * 18).toFixed(2)}deg`);
  });

  metalLogo.addEventListener("pointerleave", () => {
    metalLogo.style.setProperty("--tilt-x", "0deg");
    metalLogo.style.setProperty("--tilt-y", "0deg");
  });

  metalLogo.addEventListener("focus", () => {
    metalLogo.style.setProperty("--tilt-x", "8deg");
    metalLogo.style.setProperty("--tilt-y", "12deg");
  });

  metalLogo.addEventListener("blur", () => {
    metalLogo.style.setProperty("--tilt-x", "0deg");
    metalLogo.style.setProperty("--tilt-y", "0deg");
  });
}

document.querySelectorAll("[data-app-link]").forEach((link) => {
  link.addEventListener("click", (event) => {
    const appLink = link.dataset.appLink;
    const webLink = link.dataset.webLink || link.href;

    if (!appLink) return;

    window.location.href = appLink;
    window.setTimeout(() => {
      window.location.href = webLink;
    }, 900);

    event.preventDefault();
  });
});

const inquiryForm = document.getElementById("inquiry-form");

if (inquiryForm) {
  inquiryForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const submitButton = inquiryForm.querySelector("button[type='submit']");
    const formData = new FormData(inquiryForm);
    const name = (formData.get("name") || "").toString().trim();

    try {
      const response = await fetch(inquiryForm.action, {
        method: "POST",
        headers: {
          Accept: "application/json"
        },
        body: formData
      });

      if (response.ok) {
        inquiryForm.reset();
        if (submitButton) {
          submitButton.textContent = "Sent";
          submitButton.disabled = true;
        }
        return;
      }
    } catch (error) {
      // fallback to email if the form service is unavailable
    }

    const email = (formData.get("email") || "").toString().trim();
    const phone = (formData.get("phone") || "").toString().trim();
    const projectType = (formData.get("project-type") || "").toString().trim();
    const message = (formData.get("message") || "").toString().trim();

    const subject = encodeURIComponent(`New inquiry from ${name || "client"}`);
    const body = encodeURIComponent(
      `Name: ${name}\n` +
      `Email: ${email}\n` +
      `Phone: ${phone || "Not provided"}\n` +
      `Project type: ${projectType || "Not specified"}\n\n` +
      `Project details:\n${message}`
    );

    window.location.href = `mailto:luxrenascistudios@gmail.com?subject=${subject}&body=${body}`;
    inquiryForm.reset();
  });
}

