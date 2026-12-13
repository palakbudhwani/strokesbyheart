(() => {
  const WHATSAPP_NUMBER = "919130867880";
  const STUDIO_EMAIL = "strokesbyheart@gmail.com";

  function openWhatsApp(text) {
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  // Dynamic footer year
  const yearEl = document.getElementById("yearNow");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Mobile navigation toggle
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Spotlight video play/pause toggle
  const coloringVideo = document.getElementById("coloringVideo");
  const videoToggleBtn = document.getElementById("videoToggleBtn");
  if (coloringVideo && videoToggleBtn) {
    const syncVideoLabel = () => {
      const paused = coloringVideo.paused;
      videoToggleBtn.textContent = paused ? "Play Reel" : "Pause Reel";
      videoToggleBtn.setAttribute(
        "aria-label",
        paused ? "Play flip-through video" : "Pause flip-through video"
      );
    };

    videoToggleBtn.addEventListener("click", () => {
      if (coloringVideo.paused) {
        coloringVideo.play().catch(() => {});
      } else {
        coloringVideo.pause();
      }
      syncVideoLabel();
    });

    coloringVideo.addEventListener("play", syncVideoLabel);
    coloringVideo.addEventListener("pause", syncVideoLabel);
  }

  // Portfolio category filter
  const filterBtns = document.querySelectorAll(".filter-btn");
  const artCards = document.querySelectorAll(".art-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");

      artCards.forEach((card) => {
        const categories = (card.dataset.category || "").split(/\s+/).filter(Boolean);
        const match = filter === "all" || categories.includes(filter);
        card.classList.toggle("is-hidden", !match);
      });
    });
  });

  // Lightbox Modal (supports images and fullscreen video)
  const lightbox = document.getElementById("lightbox");
  const lightboxMedia = document.getElementById("lightboxMedia");
  const lightboxCategory = document.getElementById("lightboxCategory");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxDesc = document.getElementById("lightboxDesc");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxInquireBtn = document.getElementById("lightboxInquireBtn");

  let activeLightboxTitle = "Custom Artwork";

  function openLightbox(trigger) {
    if (!lightbox || !lightboxMedia) return;
    const type = trigger.dataset.lightboxType || "image";
    const src = trigger.dataset.lightboxSrc || "";
    const category = trigger.dataset.lightboxCategory || "Portfolio";
    const title = trigger.dataset.lightboxTitle || "Artwork";
    const desc = trigger.dataset.lightboxDesc || "";

    activeLightboxTitle = title;
    lightboxCategory.textContent = category;
    lightboxTitle.textContent = title;
    lightboxDesc.textContent = desc;
    lightboxMedia.innerHTML = "";

    if (type === "video") {
      const vid = document.createElement("video");
      vid.src = src;
      vid.controls = true;
      vid.autoplay = true;
      vid.loop = true;
      vid.muted = true;
      vid.playsInline = true;
      lightboxMedia.appendChild(vid);
    } else {
      const img = document.createElement("img");
      img.src = src;
      img.alt = title;
      lightboxMedia.appendChild(img);
    }

    lightbox.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lightbox || !lightboxMedia) return;
    lightbox.classList.remove("is-open");
    lightboxMedia.innerHTML = "";
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-lightbox-src]").forEach((el) => {
    el.addEventListener("click", () => openLightbox(el));
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox(el);
      }
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox && lightbox.classList.contains("is-open")) {
      closeLightbox();
    }
  });

  // Pre-fill commission form when clicking "Inquire" on services or lightbox
  const artTypeSelect = document.getElementById("artType");
  const detailsTextarea = document.getElementById("details");
  const contactSection = document.getElementById("contact");

  function jumpToInquiry(subject) {
    if (artTypeSelect) {
      const matchOption = Array.from(artTypeSelect.options).find((opt) =>
        opt.value.toLowerCase().includes(subject.toLowerCase().split(" ")[0])
      );
      if (matchOption) artTypeSelect.value = matchOption.value;
    }
    if (detailsTextarea && !detailsTextarea.value.trim()) {
      detailsTextarea.value = `Hi StrokesByHeart! I would love to commission a ${subject}.`;
    }
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  }

  document.querySelectorAll("[data-inquire]").forEach((btn) => {
    btn.addEventListener("click", () => {
      jumpToInquiry(btn.dataset.inquire || "Custom Piece");
    });
  });

  if (lightboxInquireBtn) {
    lightboxInquireBtn.addEventListener("click", () => {
      closeLightbox();
      jumpToInquiry(activeLightboxTitle);
    });
  }

  // Copy email button
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(STUDIO_EMAIL);
        copyEmailBtn.textContent = "Copied!";
        setTimeout(() => {
          copyEmailBtn.textContent = "Copy";
        }, 2000);
      } catch {
        copyEmailBtn.textContent = STUDIO_EMAIL;
      }
    });
  }

  // Direct WhatsApp card button (keeps number private in UI)
  const directWhatsappBtn = document.getElementById("directWhatsappBtn");
  if (directWhatsappBtn) {
    directWhatsappBtn.addEventListener("click", () => {
      openWhatsApp("Hi StrokesByHeart! I'd love to commission a custom piece.");
    });
  }

  // Preferred vibe chip selector in commission form
  const vibeChips = document.querySelectorAll(".vibe-chip");
  const selectedVibeInput = document.getElementById("selectedVibe");
  vibeChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const alreadySelected = chip.classList.contains("is-selected");
      vibeChips.forEach((c) => c.classList.remove("is-selected"));
      if (!alreadySelected) {
        chip.classList.add("is-selected");
        if (selectedVibeInput) selectedVibeInput.value = chip.dataset.vibe || "";
      } else if (selectedVibeInput) {
        selectedVibeInput.value = "";
      }
    });
  });

  // Commission form -> WhatsApp or Email
  const commissionForm = document.getElementById("commissionForm");
  const sendEmailBtn = document.getElementById("sendEmailBtn");
  const formStatus = document.getElementById("formStatus");

  function buildCommissionText() {
    const name = (document.getElementById("clientName")?.value || "").trim();
    const artType = (document.getElementById("artType")?.value || "").trim();
    const occasion = (document.getElementById("occasion")?.value || "").trim();
    const vibe = (document.getElementById("selectedVibe")?.value || "").trim();
    const details = (document.getElementById("details")?.value || "").trim();

    if (!name || !details) return null;

    const lines = [
      `Hi StrokesByHeart! My name is ${name}.`,
      `I would like to inquire about: ${artType}.`,
      occasion ? `Occasion / Date: ${occasion}` : null,
      vibe ? `Preferred Vibe: ${vibe}` : null,
      `Details: ${details}`,
    ].filter(Boolean);

    return {
      subject: `Commission Inquiry: ${artType} (${name})`,
      body: lines.join("\n"),
    };
  }

  if (commissionForm) {
    commissionForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const payload = buildCommissionText();
      if (!payload) {
        if (formStatus) formStatus.textContent = "Please fill in your name and idea details.";
        return;
      }
      openWhatsApp(payload.body);
      if (formStatus) formStatus.textContent = "Opening WhatsApp with your commission brief...";
    });
  }

  if (sendEmailBtn) {
    sendEmailBtn.addEventListener("click", () => {
      const payload = buildCommissionText();
      if (!payload) {
        if (formStatus) formStatus.textContent = "Please fill in your name and idea details first.";
        return;
      }
      const mailto = `mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(payload.subject)}&body=${encodeURIComponent(payload.body)}`;
      window.location.href = mailto;
      if (formStatus) formStatus.textContent = "Opening your email app with your commission brief...";
    });
  }

  // WhatsApp Studio Concierge Widget
  const conciergeToggle = document.getElementById("conciergeToggle");
  const conciergePanel = document.getElementById("conciergePanel");
  const conciergeClose = document.getElementById("conciergeClose");
  const conciergeMessage = document.getElementById("conciergeMessage");
  const conciergeSendBtn = document.getElementById("conciergeSendBtn");

  function setConciergeOpen(open) {
    if (!conciergePanel || !conciergeToggle) return;
    conciergePanel.classList.toggle("is-open", open);
    conciergeToggle.setAttribute("aria-expanded", String(open));
  }

  if (conciergeToggle && conciergePanel) {
    conciergeToggle.addEventListener("click", () => {
      setConciergeOpen(!conciergePanel.classList.contains("is-open"));
    });
  }

  if (conciergeClose) {
    conciergeClose.addEventListener("click", () => setConciergeOpen(false));
  }

  document.querySelectorAll(".quick-prompt").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (conciergeMessage) {
        conciergeMessage.value = btn.dataset.prompt || "";
        conciergeMessage.focus();
      }
    });
  });

  if (conciergeSendBtn) {
    conciergeSendBtn.addEventListener("click", () => {
      const text = (conciergeMessage?.value || "").trim() || "Hi StrokesByHeart! I'd love to inquire about a custom artwork.";
      openWhatsApp(text);
      setConciergeOpen(false);
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && conciergePanel && conciergePanel.classList.contains("is-open")) {
      setConciergeOpen(false);
    }
  });
})();
