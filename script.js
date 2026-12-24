/* Sexy Solutions - Floating Island, Cinematic Depth, Dual Video & Blogs Controller */
(function () {
  const S = window.SexySolutionsStore;

  const SVG = {
    x: `<svg class="icon-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>`,
    globe: `<svg class="icon-svg" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>`,
    play: `<svg class="icon-svg" viewBox="0 0 24 24" aria-hidden="true" style="width:24px;height:24px;"><polygon points="8 5 19 12 8 19 8 5" fill="currentColor" stroke="none"/></svg>`
  };

  const ORDER_URL = "https://ufeelgreat.com/c/cristallebelo";

  const VIDEOS = {
    vid1: {
      title: "How did it help Cristalle?",
      subtitle: "Cristalle Belo shares how two daily habits steadied her days",
      poster: "assets/video-cristalle-poster.jpg",
      src: "https://drive.google.com/file/d/1SwI3HUqUT_d6KTRy34fNbVV2ZuP03mag/preview",
      viewUrl: "https://drive.google.com/file/d/1SwI3HUqUT_d6KTRy34fNbVV2ZuP03mag/view"
    },
    vid2: {
      title: "Inside the Feel Great ritual",
      subtitle: "A closer look at the morning mix and pre-meal pause",
      poster: "assets/studio-morning-mate.jpg",
      src: "https://drive.google.com/file/d/187zC3jIaa7B0WEEvQgrwYYcGhVijY4S9/preview",
      viewUrl: "https://drive.google.com/file/d/187zC3jIaa7B0WEEvQgrwYYcGhVijY4S9/view"
    }
  };

  function ensureToastRegion() {
    let el = document.getElementById("toast-region");
    if (!el) {
      el = document.createElement("div");
      el.id = "toast-region";
      el.className = "toast-region";
      el.setAttribute("aria-live", "polite");
      document.body.appendChild(el);
    }
    return el;
  }

  function showToast(message, opts = {}) {
    const region = ensureToastRegion();
    const toast = document.createElement("div");
    toast.className = "toast";
    const span = document.createElement("span");
    span.textContent = message;
    toast.appendChild(span);

    let timer = null;
    const dismiss = () => {
      toast.classList.remove("visible");
      setTimeout(() => toast.remove(), 220);
    };

    if (typeof opts.onUndo === "function") {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "toast-undo";
      btn.textContent = opts.undoLabel || "Undo";
      btn.addEventListener("click", () => {
        clearTimeout(timer);
        opts.onUndo();
        dismiss();
      });
      toast.appendChild(btn);
    }

    region.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add("visible"));
    timer = setTimeout(dismiss, opts.duration || 4200);
  }

  /* Cinematic Editorial Motion (Always Visible Default + Subtle GPU Scroll Parallax) */
  function initMotion() {
    const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    if ("IntersectionObserver" in window) {
      const targets = [...document.querySelectorAll(".reveal-copy, .reveal-media")];
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            io.unobserve(el);
            if (typeof el.animate !== "function") return;
            if (el.classList.contains("reveal-media")) {
              el.animate(
                [
                  { clipPath: "inset(4% 0 0 0 round 16px)", transform: "scale(1.02)" },
                  { clipPath: "inset(0 0 0 0 round 16px)", transform: "scale(1)" }
                ],
                { duration: 680, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
              );
            } else {
              el.animate(
                [
                  { opacity: 0.72, transform: "translateY(14px)" },
                  { opacity: 1, transform: "translateY(0)" }
                ],
                { duration: 500, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
              );
            }
          });
        },
        { threshold: 0.08 }
      );

      targets.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top > window.innerHeight * 0.92) io.observe(el);
      });
    }

    // Subtle GPU scroll parallax on desktop pointer devices
    const isDesktop = window.matchMedia && window.matchMedia("(min-width: 1081px)").matches;
    const parallaxNodes = [...document.querySelectorAll("[data-parallax]")];
    if (!isDesktop || parallaxNodes.length === 0) return;

    let ticking = false;
    function updateParallax() {
      ticking = false;
      const vh = window.innerHeight || 900;
      parallaxNodes.forEach((node) => {
        const speed = Number(node.dataset.parallax) || 14;
        const rect = node.getBoundingClientRect();
        if (rect.bottom < -120 || rect.top > vh + 120) return;
        const progress = (rect.top + rect.height * 0.5 - vh * 0.5) / vh;
        const shift = Math.max(-speed, Math.min(speed, progress * speed));
        node.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
      });
    }

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(updateParallax);
        }
      },
      { passive: true }
    );
    updateParallax();
  }

  function renderAnnouncement() {
    const slot = document.getElementById("announcement-slot");
    if (!slot) return;
    const cfg = S.getSettings();
    if (!cfg.announcementEnabled || !cfg.announcementText || sessionStorage.getItem("ss_ann_closed") === "1") {
      slot.innerHTML = "";
      return;
    }
    slot.innerHTML = `
      <div class="announcement" role="region" aria-label="Brand announcement">
        <div class="container announcement-inner">
          <p>${S.escapeHtml(cfg.announcementText)}</p>
          <button class="announcement-close" type="button" aria-label="Dismiss announcement">${SVG.x}</button>
        </div>
      </div>
    `;
    slot.querySelector(".announcement-close").addEventListener("click", () => {
      sessionStorage.setItem("ss_ann_closed", "1");
      slot.innerHTML = "";
    });
  }

  function syncCountryDisplays() {
    const pricing = S.getPricingFor();
    document.querySelectorAll("[data-country-pill]").forEach((el) => {
      el.innerHTML = `${SVG.globe}<span class="tabular">${S.escapeHtml(pricing.code)} (${S.escapeHtml(
        pricing.symbol
      )})</span>`;
    });
    document.querySelectorAll("[data-price-old]").forEach((el) => {
      el.textContent = S.formatMoney(pricing.symbol, pricing.oldPrice);
    });
    document.querySelectorAll("[data-price-now]").forEach((el) => {
      el.textContent = S.formatMoney(pricing.symbol, pricing.price);
    });
    document.querySelectorAll("[data-discount-label]").forEach((el) => {
      el.textContent = pricing.discountLabel;
    });
    document.querySelectorAll("[data-shipping-note]").forEach((el) => {
      el.textContent = `${pricing.country} - ${pricing.shipping} (${pricing.eta})`;
    });
  }

  function initChrome() {
    renderAnnouncement();
    syncCountryDisplays();

    const yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    const islandWrap = document.querySelector(".island-header-wrap");
    if (islandWrap) {
      const onScroll = () => islandWrap.classList.toggle("is-scrolled", window.scrollY > 28);
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }

    const menuBtn = document.querySelector(".menu-toggle");
    const nav = document.getElementById("site-nav");
    if (menuBtn && nav) {
      menuBtn.addEventListener("click", () => {
        const open = menuBtn.getAttribute("aria-expanded") !== "true";
        menuBtn.setAttribute("aria-expanded", String(open));
        nav.classList.toggle("is-open", open);
      });
      nav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          menuBtn.setAttribute("aria-expanded", "false");
          nav.classList.remove("is-open");
        });
      });
    }

    let dialog = document.getElementById("country-dialog");
    if (!dialog) {
      dialog = document.createElement("dialog");
      dialog.id = "country-dialog";
      dialog.className = "modal-dialog";
      dialog.setAttribute("aria-labelledby", "country-dialog-title");
      dialog.innerHTML = `
        <button class="modal-close" type="button" data-close-country aria-label="Close country selector">${SVG.x}</button>
        <h2 id="country-dialog-title" style="font-size:clamp(26px,3.6vw,34px); margin-bottom:10px;">Select your country</h2>
        <p style="margin-bottom:20px; color:var(--ink-muted); font-size:15px;">Available in 50 countries worldwide. View local pricing and delivery estimates for the Feel Great Duo.</p>
        <div class="field-group" style="margin-bottom:14px;">
          <label for="global-country-select">Country / Region</label>
          <select id="global-country-select" class="field-select">
            ${Object.keys(S.COUNTRIES)
              .map((c) => `<option value="${S.escapeHtml(c)}">${S.escapeHtml(c)}</option>`)
              .join("")}
          </select>
        </div>
        <p id="country-preview-note" class="tabular" style="font-size:14px; font-weight:600; color:var(--berry); margin-bottom:22px;"></p>
        <div style="display:flex; gap:12px; flex-wrap:wrap;">
          <a class="button button-dark sm" href="${ORDER_URL}" target="_blank" rel="noopener noreferrer">Shop the Duo</a>
          <button class="button button-outline sm" type="button" data-close-country>Done</button>
        </div>
      `;
      document.body.appendChild(dialog);
    }

    const select = dialog.querySelector("#global-country-select");
    const preview = dialog.querySelector("#country-preview-note");

    function updateDialogPreview() {
      const p = S.getPricingFor(select.value);
      preview.textContent = `${S.formatMoney(p.symbol, p.price)} (${p.discountLabel}) · ${p.shipping} · ${p.eta}`;
    }

    document.querySelectorAll("[data-open-country]").forEach((btn) => {
      btn.addEventListener("click", () => {
        select.value = S.getCountry();
        updateDialogPreview();
        dialog.showModal();
      });
    });

    select.addEventListener("change", () => {
      S.setCountry(select.value);
      updateDialogPreview();
      syncCountryDisplays();
      window.dispatchEvent(new CustomEvent("ss:countrychange"));
    });

    dialog.querySelectorAll("[data-close-country]").forEach((btn) => {
      btn.addEventListener("click", () => dialog.close());
    });
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) dialog.close();
    });

    document.querySelectorAll("[data-newsletter-form]").forEach((form) => {
      const input = form.querySelector("input[type='email']");
      const status = form.querySelector("[data-newsletter-status]");
      const source = form.dataset.newsletterSource || "Website";
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const res = S.addSubscriber(input.value, source);
        if (!res.ok) {
          if (status) {
            status.textContent = res.error;
            status.classList.add("error");
          }
          input.focus();
          return;
        }
        if (status) {
          status.classList.remove("error");
          status.textContent = res.duplicate
            ? res.message
            : "Thank you for joining. Expect seasonal launches and quiet blog notes only.";
        }
        input.value = "";
        showToast(res.duplicate ? "Already subscribed." : "Welcome to Sexy Solutions.");
      });
    });

    window.addEventListener("storage", () => {
      renderAnnouncement();
      syncCountryDisplays();
    });
  }

  /* --------------------------------------------------------------------------
   * 1. FLAGSHIP HOMEPAGE (index.html)
   * -------------------------------------------------------------------------- */
  function initHome() {
    initChrome();
    const cfg = S.getSettings();

    const hTop = document.getElementById("hero-line-top");
    const hBot = document.getElementById("hero-line-bottom");
    const hTag = document.getElementById("hero-tagline");
    if (hTop) hTop.textContent = cfg.heroLineTop;
    if (hBot) hBot.textContent = cfg.heroLineBottom;
    if (hTag) hTag.textContent = cfg.heroTagline;

    const offerTitle = document.getElementById("offer-title");
    const offerSummary = document.getElementById("offer-summary");
    if (offerTitle) {
      offerTitle.innerHTML = `${S.escapeHtml(cfg.offerTitleTop)} <span class="accent-tone">${S.escapeHtml(
        cfg.offerTitleEm
      )}</span>`;
    }
    if (offerSummary) offerSummary.textContent = cfg.offerSummary;

    // Interactive Flavour Spotlight (Crisp Full-Frame Studio Photography - Zero Floating Arms!)
    const FLAVORS = {
      berry: {
        heading: `Meet your <span class="accent-tone">berry moment.</span>`,
        copy: "Special Fiber Matrix now comes in Mixed Berry. The same simple pre-meal ritual, with a bright, refreshing berry pour over chilled water.",
        image: "assets/studio-berry-pour.jpg",
        alt: "Chilled Mixed Berry Special Fiber Matrix in a clear glass bottle with fresh raspberries"
      },
      classic: {
        heading: `Keep it crisp with <span class="accent-tone">Classic Citrus.</span>`,
        copy: "Our original Special Fiber Matrix brings a clean, light citrus taste before lunch or dinner - effortless to shake up in seconds.",
        image: "assets/studio-classic-citrus.jpg",
        alt: "Chilled Classic Citrus Special Fiber Matrix in a clear glass bottle with fresh lemon and orange slices"
      }
    };

    const berryTitle = document.getElementById("berry-title");
    const berryCopy = document.getElementById("berry-copy-text");
    const berryImg = document.getElementById("berry-img");
    document.querySelectorAll("[data-flavor-pick]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const data = FLAVORS[btn.dataset.flavorPick];
        if (!data) return;
        document.querySelectorAll("[data-flavor-pick]").forEach((b) =>
          b.setAttribute("aria-pressed", String(b === btn))
        );
        if (berryTitle) berryTitle.innerHTML = data.heading;
        if (berryCopy) berryCopy.textContent = data.copy;
        if (berryImg) {
          berryImg.style.opacity = "0.35";
          setTimeout(() => {
            berryImg.src = data.image;
            berryImg.alt = data.alt;
            berryImg.style.opacity = "1";
          }, 120);
        }
      });
    });

    // Live Stories Editorial Portrait Tiles + Full-Bleed Split Modal
    const storyGrid = document.getElementById("home-story-grid");
    const storyDialog = document.getElementById("story-dialog");
    const stories = S.getPublishedStories().slice(0, 4);
    if (storyGrid) {
      storyGrid.innerHTML = stories
        .map(
          (st) => `<button class="portrait-story" type="button" data-story-id="${S.escapeHtml(st.id)}">
            <img src="${S.escapeHtml(st.image)}" alt="${S.escapeHtml(st.name)} - ${S.escapeHtml(st.subtitle)}" loading="lazy" width="896" height="1152">
            <div class="portrait-story-meta">
              <span class="portrait-story-name">${S.escapeHtml(st.name)}</span>
              <span class="portrait-story-sub">${S.escapeHtml(st.subtitle)} · ${S.escapeHtml(st.location)}</span>
              <p class="portrait-story-excerpt">“${S.escapeHtml(st.quote)}”</p>
            </div>
          </button>`
        )
        .join("");

      storyGrid.addEventListener("click", (e) => {
        const card = e.target.closest("[data-story-id]");
        if (!card || !storyDialog) return;
        const st = stories.find((s) => s.id === card.dataset.storyId);
        if (!st) return;
        document.getElementById("story-dialog-body").innerHTML = `
          <div class="story-modal-grid">
            <div class="story-modal-photo">
              <img src="${S.escapeHtml(st.image)}" alt="${S.escapeHtml(st.name)}">
            </div>
            <div class="story-modal-body">
              <span class="story-modal-meta">${S.escapeHtml(st.tag)}</span>
              <h2 id="story-dialog-title">${S.escapeHtml(st.name)}</h2>
              <p class="story-modal-loc">${S.escapeHtml(st.subtitle)} · ${S.escapeHtml(st.location)}</p>
              <blockquote class="story-modal-quote">“${S.escapeHtml(st.quote)}”</blockquote>
              <p class="story-modal-routine"><strong>Daily rhythm:</strong> ${S.escapeHtml(st.routine)}</p>
              <div style="display:flex; align-items:center; gap:20px; flex-wrap:wrap;">
                <a class="button button-dark sm" href="${ORDER_URL}" target="_blank" rel="noopener noreferrer">Shop the Duo</a>
                <a class="text-link" href="stories.html">Read all stories</a>
              </div>
            </div>
          </div>
        `;
        storyDialog.showModal();
      });
    }

    if (storyDialog) {
      storyDialog.querySelectorAll("[data-close-story]").forEach((b) =>
        b.addEventListener("click", () => storyDialog.close())
      );
      storyDialog.addEventListener("click", (e) => {
        if (e.target === storyDialog) storyDialog.close();
      });
    }

    // Dual Video Cinema Switcher (Mobile-Responsive Virtual Viewport Scaling)
    const videoBox = document.getElementById("cinema-video-box");
    const videoMetaBar = document.getElementById("cinema-video-meta");
    let activeVid = "vid1";
    let videoPlaying = false;
    const VIRTUAL_W = 720;
    const VIRTUAL_H = 405;

    function syncVideoScale() {
      if (!videoBox) return;
      const frame = videoBox.querySelector(".video-embed-frame");
      if (!frame) return;
      const boxW = videoBox.clientWidth;
      const isFullscreen = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
      if (isFullscreen || boxW >= VIRTUAL_W || boxW <= 0) {
        frame.style.width = "100%";
        frame.style.height = "100%";
        frame.style.transform = "none";
      } else {
        const scale = boxW / VIRTUAL_W;
        frame.style.width = VIRTUAL_W + "px";
        frame.style.height = VIRTUAL_H + "px";
        frame.style.transform = `scale(${scale.toFixed(5)})`;
      }
    }

    function paintVideoBox(autoEmbed = false) {
      if (!videoBox) return;
      const v = VIDEOS[activeVid] || VIDEOS.vid1;
      if (videoMetaBar) {
        videoMetaBar.innerHTML = `
          <span>${S.escapeHtml(v.title)}</span>
          <a class="video-external-link" href="${S.escapeHtml(v.viewUrl)}" target="_blank" rel="noopener noreferrer">Open full screen ↗</a>
        `;
      }
      if (autoEmbed) {
        videoPlaying = true;
        videoBox.classList.add("is-playing");
        videoBox.innerHTML = `<iframe class="video-embed-frame" title="${S.escapeHtml(v.title)}" src="${S.escapeHtml(
          v.src
        )}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen webkitallowfullscreen mozallowfullscreen scrolling="no"></iframe>`;
        syncVideoScale();
      } else {
        videoPlaying = false;
        videoBox.classList.remove("is-playing");
        videoBox.innerHTML = `
          <img class="video-poster-img" src="${S.escapeHtml(v.poster)}" alt="${S.escapeHtml(v.title)}" loading="lazy" />
          <button class="video-play-btn" type="button" id="play-active-video" aria-label="Play ${S.escapeHtml(
            v.title
          )}">
            <span class="video-play-circle">${SVG.play}</span>
            <span class="video-play-title">${S.escapeHtml(v.title)}</span>
            <span class="video-play-sub">${S.escapeHtml(v.subtitle)}</span>
          </button>
        `;
        document.getElementById("play-active-video").addEventListener("click", () => paintVideoBox(true));
      }
    }

    if (videoBox) {
      if ("ResizeObserver" in window) {
        const ro = new ResizeObserver(syncVideoScale);
        ro.observe(videoBox);
      }
      window.addEventListener("resize", syncVideoScale, { passive: true });
      window.addEventListener("orientationchange", () => setTimeout(syncVideoScale, 150));
      document.addEventListener("fullscreenchange", syncVideoScale);
      document.addEventListener("webkitfullscreenchange", syncVideoScale);
    }

    document.querySelectorAll("[data-video-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeVid = btn.dataset.videoTab;
        document.querySelectorAll("[data-video-tab]").forEach((b) =>
          b.setAttribute("aria-pressed", String(b === btn))
        );
        paintVideoBox(videoPlaying);
      });
    });

    paintVideoBox(false);

    // Live Blogs Preview List
    const blogList = document.getElementById("home-blog-list");
    if (blogList) {
      const articles = S.getPublishedArticles().slice(0, 4);
      blogList.innerHTML = articles
        .map(
          (a) => `<a class="blog-row" href="blogs.html?slug=${encodeURIComponent(a.slug)}">
            <span class="blog-cat">${S.escapeHtml(a.category)}</span>
            <h3>${S.escapeHtml(a.title)}</h3>
            <p>${S.escapeHtml(a.summary)}</p>
            <span class="blog-read-label tabular">${a.minutes} min read</span>
          </a>`
        )
        .join("");
    }

    initMotion();
  }

  /* --------------------------------------------------------------------------
   * 2. THE ROUTINE PAGE (routine.html)
   * -------------------------------------------------------------------------- */
  function initRoutine() {
    initChrome();
    const wakeInput = document.getElementById("wake-time");
    const mealInput = document.getElementById("meal-time");
    const timelineEl = document.getElementById("planner-timeline");

    function fmt12(minsTotal) {
      const m = ((minsTotal % 1440) + 1440) % 1440;
      const h24 = Math.floor(m / 60);
      const mins = m % 60;
      const suffix = h24 >= 12 ? "PM" : "AM";
      const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
      return `${h12}:${String(mins).padStart(2, "0")} ${suffix}`;
    }

    function parseTime(str, fallbackMins) {
      const [h, m] = String(str || "").split(":").map(Number);
      if (Number.isNaN(h) || Number.isNaN(m)) return fallbackMins;
      return h * 60 + m;
    }

    function paintSchedule() {
      if (!timelineEl) return;
      const wake = parseTime(wakeInput.value, 7 * 60);
      const meal = parseTime(mealInput.value, 12 * 60 + 30);
      const mateTime = wake + 15;
      const fiberTime = meal - 15;
      const dinnerFiber = Math.min(20 * 60, meal + 360) - 15;

      timelineEl.innerHTML = `
        <div class="timeline-item">
          <div class="timeline-time">${fmt12(mateTime)}</div>
          <div>
            <strong>Step 1 - Morning Yerba Mate</strong>
            <p>Mix 1 sachet of Lemon Ginger Yerba Mate with warm or chilled water 15 minutes after waking. Sip slowly before opening messages.</p>
          </div>
        </div>
        <div class="timeline-item">
          <div class="timeline-time">${fmt12(fiberTime)}</div>
          <div>
            <strong>Step 2 - Pre-Meal Special Fiber Matrix</strong>
            <p>Shake 1 sachet (Mixed Berry or Classic Citrus) in 250–300 ml cold water 10–15 minutes before your first main meal and enjoy right away.</p>
          </div>
        </div>
        <div class="timeline-item">
          <div class="timeline-time">${fmt12(dinnerFiber)}</div>
          <div>
            <strong>Optional Second Pause - Before Dinner</strong>
            <p>On fuller dinner evenings, mix your second sachet 10–15 minutes before sitting down to eat.</p>
          </div>
        </div>
      `;
    }

    if (wakeInput && mealInput) {
      wakeInput.addEventListener("change", () => {
        document.querySelectorAll("[data-schedule-preset]").forEach((b) => b.setAttribute("aria-pressed", "false"));
        paintSchedule();
      });
      mealInput.addEventListener("change", () => {
        document.querySelectorAll("[data-schedule-preset]").forEach((b) => b.setAttribute("aria-pressed", "false"));
        paintSchedule();
      });
      document.querySelectorAll("[data-schedule-preset]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const [w, m] = (btn.dataset.schedulePreset || "07:00,12:30").split(",");
          wakeInput.value = w;
          mealInput.value = m;
          document.querySelectorAll("[data-schedule-preset]").forEach((b) =>
            b.setAttribute("aria-pressed", String(b === btn))
          );
          paintSchedule();
        });
      });
      paintSchedule();
    }
    initMotion();
  }

  /* --------------------------------------------------------------------------
   * 3. REAL STORIES PAGE (stories.html)
   * -------------------------------------------------------------------------- */
  function initStories() {
    initChrome();
    const grid = document.getElementById("stories-full-grid");
    const filterWrap = document.getElementById("stories-filters");
    let activeTag = "All";

    function paint() {
      const all = S.getPublishedStories();
      const tags = ["All", ...new Set(all.map((s) => s.tag))];
      if (filterWrap) {
        filterWrap.innerHTML = tags
          .map(
            (t) =>
              `<button class="flavor-btn" type="button" data-stag="${S.escapeHtml(t)}" aria-pressed="${
                activeTag === t
              }">${S.escapeHtml(t)}</button>`
          )
          .join("");
      }

      const items = activeTag === "All" ? all : all.filter((s) => s.tag === activeTag);
      grid.innerHTML = items
        .map(
          (st) => `<article class="story-spread">
            <figure class="story-spread-photo">
              <img src="${S.escapeHtml(st.image)}" alt="${S.escapeHtml(st.name)}" loading="lazy">
            </figure>
            <div>
              <div class="story-spread-kicker">${S.escapeHtml(st.tag)} · ${S.escapeHtml(st.location)}</div>
              <h2 style="font-size:34px; margin:0 0 4px;">${S.escapeHtml(st.name)}</h2>
              <p style="margin:0; font-size:14.5px; color:var(--ink-muted);">${S.escapeHtml(st.subtitle)}</p>
              <blockquote class="story-spread-quote">“${S.escapeHtml(st.quote)}”</blockquote>
              <p class="story-spread-routine"><strong>Her daily rhythm:</strong> ${S.escapeHtml(st.routine)}</p>
            </div>
          </article>`
        )
        .join("");
    }

    if (filterWrap) {
      filterWrap.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-stag]");
        if (!btn) return;
        activeTag = btn.dataset.stag;
        paint();
      });
    }

    const form = document.getElementById("share-story-form");
    const status = document.getElementById("share-story-status");
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = form.querySelector("#st-name").value.trim();
        const location = form.querySelector("#st-location").value.trim() || "Philippines";
        const tag = form.querySelector("#st-tag").value;
        const routine = form.querySelector("#st-routine").value.trim();
        const quote = form.querySelector("#st-quote").value.trim();
        if (!name || !quote) {
          status.textContent = "Please include your name and story.";
          status.classList.add("error");
          return;
        }
        S.upsertStory({
          name,
          subtitle: "Shared by the community",
          location,
          tag,
          routine: routine || "Morning Yerba Mate + Pre-meal Fiber Matrix",
          quote,
          image: "assets/cristalle-story.jpg",
          status: "pending"
        });
        status.classList.remove("error");
        status.textContent = "Thank you for sharing. Our editorial team reviews community submissions regularly.";
        form.reset();
        showToast("Story received. Thank you for sharing.");
      });
    }

    paint();
    initMotion();
  }

  /* --------------------------------------------------------------------------
   * 4. BLOGS ARCHIVE & READER (blogs.html)
   * -------------------------------------------------------------------------- */
  function initBlogs() {
    initChrome();
    const params = new URLSearchParams(location.search);
    const slug = params.get("slug");
    const previewDraft = params.get("preview") === "1";

    const archiveView = document.getElementById("blogs-archive-view");
    const readerView = document.getElementById("blogs-reader-view");

    if (slug) {
      const article = S.getArticleBySlug(slug, previewDraft);
      if (article) {
        archiveView.hidden = true;
        readerView.hidden = false;
        document.title = `${article.title} - Sexy Solutions Blogs`;
        const others = S.getPublishedArticles().filter((a) => a.slug !== article.slug).slice(0, 3);
        readerView.innerHTML = `
          <div class="container section-pad">
            <article class="article-reader">
              <div style="display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap; margin-bottom:20px;">
                <a class="text-link" href="blogs.html">All blog posts</a>
                <span class="pill-tag">${S.escapeHtml(article.category)}</span>
              </div>
              <h1>${S.escapeHtml(article.title)}</h1>
              <p class="tabular" style="color:var(--ink-muted); font-size:14.5px;">${S.fmtDate(article.date)} · ${
          article.minutes
        } min read</p>
              <img class="article-hero-img" src="${S.escapeHtml(article.image)}" alt="${S.escapeHtml(article.title)}">
              ${article.body}
              <div style="margin-top:44px; padding-top:28px; border-top:1px solid var(--line); display:flex; align-items:center; justify-content:space-between; gap:16px; flex-wrap:wrap;">
                <a class="button button-outline" href="blogs.html">Back to Blogs</a>
                <a class="button button-dark" href="${ORDER_URL}" target="_blank" rel="noopener noreferrer">Shop the Feel Great Duo</a>
              </div>
            </article>

            <section style="margin-top:72px;">
              <h2 style="font-size:32px; margin-bottom:24px;">More from the Blog</h2>
              <div class="blog-list">
                ${others
                  .map(
                    (a) => `<a class="blog-row" href="blogs.html?slug=${encodeURIComponent(a.slug)}">
                      <span class="blog-cat">${S.escapeHtml(a.category)}</span>
                      <h3>${S.escapeHtml(a.title)}</h3>
                      <p>${S.escapeHtml(a.summary)}</p>
                      <span class="blog-read-label tabular">${a.minutes} min read</span>
                    </a>`
                  )
                  .join("")}
              </div>
            </section>
          </div>
        `;
        return;
      }
    }

    const searchInput = document.getElementById("blog-search");
    const cardsEl = document.getElementById("blog-cards");

    function paintArchive() {
      const q = (searchInput ? searchInput.value : "").trim().toLowerCase();
      const articles = S.getPublishedArticles().filter(
        (a) => !q || `${a.title} ${a.summary} ${a.category}`.toLowerCase().includes(q)
      );
      cardsEl.innerHTML = articles.length
        ? articles
            .map(
              (a) => `<a class="blog-card" href="blogs.html?slug=${encodeURIComponent(a.slug)}">
                <div class="blog-card-media">
                  <img src="${S.escapeHtml(a.image)}" alt="${S.escapeHtml(a.title)}" loading="lazy">
                </div>
                <div class="blog-card-body">
                  <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
                    <span class="pill-tag">${S.escapeHtml(a.category)}</span>
                    <span class="tabular" style="font-size:13px; color:var(--ink-muted);">${a.minutes} min read</span>
                  </div>
                  <h3>${S.escapeHtml(a.title)}</h3>
                  <p style="margin:0; color:var(--ink-muted); font-size:15px;">${S.escapeHtml(a.summary)}</p>
                  <span class="text-link" style="margin-top:auto; align-self:flex-start;">Read post</span>
                </div>
              </a>`
            )
            .join("")
        : `<div class="card-panel" style="grid-column:1 / -1; text-align:center;"><p style="margin:0;">No blog posts match “${S.escapeHtml(
            q
          )}”.</p></div>`;
    }

    if (searchInput) searchInput.addEventListener("input", paintArchive);
    paintArchive();
  }

  window.SexySolutionsUI = { showToast, syncCountryDisplays, initChrome };

  document.addEventListener("DOMContentLoaded", () => {
    const page = document.body.dataset.page || "home";
    if (page === "routine") initRoutine();
    else if (page === "stories") initStories();
    else if (page === "blogs") initBlogs();
    else initHome();
  });
})();
