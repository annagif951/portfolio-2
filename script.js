// SECTION ANIMATION
const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add("show");
  });
}, { threshold: 0.2 });

sections.forEach(s => observer.observe(s));


// ACTIVE NAV (SMOOTH + OPTIMIZED)
const navLinks = document.querySelectorAll("nav .menu a");

function updateActiveNav() {
  let current = sections[0]?.id || "";

  sections.forEach(sec => {
    if (pageYOffset >= sec.offsetTop - 80) {
      current = sec.id;
    }
  });

  navLinks.forEach(link => {
    link.classList.toggle(
      "active",
      link.getAttribute("href") === "#" + current
    );
  });
}

window.addEventListener("scroll", updateActiveNav);
window.addEventListener("load", updateActiveNav);


// SKILLS (RUN ONCE ONLY)
const bars = document.querySelectorAll(".skill .bar span");

const skillObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      bars.forEach(bar => {
        bar.style.width = bar.dataset.width + "%";
      });
      skillObserver.disconnect();
    }
  });
}, { threshold: 0.4 });

skillObserver.observe(document.querySelector("#skills"));


// LIGHTBOX (ESC + CLICK OUTSIDE)
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

document.querySelectorAll(".gallery-img").forEach(img => {
  img.onclick = () => {
    lightbox.style.display = "flex";
    lightboxImg.src = img.dataset.full;
  };
});

document.querySelector(".close").onclick = closeLightbox;

function closeLightbox() {
  lightbox.style.display = "none";
}

lightbox.onclick = e => {
  if (e.target === lightbox) closeLightbox();
};

document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeLightbox();
});

// CONTACT FORM
const contactForm = document.getElementById("contact-form");
const contactStatus = document.getElementById("contact-status");

if (contactForm && contactStatus) {
  contactForm.addEventListener("submit", async event => {
    event.preventDefault();

    contactStatus.textContent = "Sending message...";
    contactStatus.className = "form-status";

    const formData = new FormData(contactForm);

    try {
      const response = await fetch(contactForm.action, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" }
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to send message.");
      }

      contactStatus.textContent = "Message sent! Thank you for reaching out.";
      contactStatus.classList.add("success");
      contactForm.reset();
    } catch (error) {
      contactStatus.textContent = "Form service failed, opening your mail app as fallback...";
      contactStatus.classList.add("error");
      console.error(error);

      const name = formData.get("Name")?.toString().trim();
      const email = formData.get("Email")?.toString().trim();
      const message = formData.get("Message")?.toString().trim();
      const recipient = "wairimumaryanne553@gmail.com";

      const subject = encodeURIComponent(`Portfolio message from ${name || "visitor"}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);

      window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
    }
  });
}

// MOBILE MENU
const hamburger = document.getElementById("hamburger");
const menu = document.getElementById("menu");

hamburger.onclick = () => {
  menu.classList.toggle("show");
};

// PROJECT OVERLAY TOUCH BEHAVIOR
(() => {
  const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  if (!isTouch) return; // desktops use :hover

  const links = document.querySelectorAll('.project-link');

  function hideAll() {
    document.querySelectorAll('.project-link .overlay.visible').forEach(o => o.classList.remove('visible'));
  }

  links.forEach(link => {
    const overlay = link.querySelector('.overlay');
    link.addEventListener('click', (e) => {
      // if overlay not visible, show it and prevent navigating on first tap
      if (overlay && !overlay.classList.contains('visible')) {
        e.preventDefault();
        hideAll();
        overlay.classList.add('visible');
        // focus for accessibility
        overlay.setAttribute('tabindex', '-1');
        overlay.focus?.();
      }
      // if already visible, allow link to open
    }, { passive: false });
  });

  // hide overlays when tapping outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.project-link')) hideAll();
  });
})();