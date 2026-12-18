(function () {
  "use strict";

  const DATA = window.ANJALI_SITE_DATA;
  if (!DATA) return;

  const state = {
    activeFilter: "all",
    activePeriod: "30d",
    briefCategory: DATA.briefOptions.categories[0],
    briefFormat: DATA.briefOptions.formats[0],
    briefModel: DATA.briefOptions.models[0],
    brandName: "",
    targetWindow: ""
  };

  /* -----------------------------------------------------------------------
     Utilities
  ----------------------------------------------------------------------- */
  function showToast(message) {
    const region = document.getElementById("toast-region");
    if (!region) return;
    region.innerHTML = "";
    const pill = document.createElement("div");
    pill.className = "toast-pill";
    pill.textContent = message;
    region.appendChild(pill);
    window.clearTimeout(showToast._timer);
    showToast._timer = window.setTimeout(function () {
      region.innerHTML = "";
    }, 2600);
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        function () { showToast(successMsg); },
        function () { fallbackCopy(text, successMsg); }
      );
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand("copy");
      showToast(successMsg);
    } catch (_) {
      showToast("Copy unavailable — email: " + DATA.profile.email);
    }
    document.body.removeChild(area);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* -----------------------------------------------------------------------
     Copy Email Buttons (Nav, IG Card, Brief Builder, Footer)
  ----------------------------------------------------------------------- */
  document.addEventListener("click", function (event) {
    const copyBtn = event.target.closest("[data-copy-email]");
    if (copyBtn) {
      copyText(DATA.profile.email, "Copied " + DATA.profile.email);
      return;
    }

    const jumpBtn = event.target.closest("[data-filter-jump]");
    if (jumpBtn) {
      const cat = jumpBtn.getAttribute("data-filter-jump");
      if (cat) {
        setFormatFilter(cat);
        const target = document.getElementById("formats");
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      return;
    }

    const playPitchTrigger = event.target.closest("[data-play-pitch]");
    if (playPitchTrigger) {
      window.setTimeout(function () {
        triggerPitchPlay(true);
      }, 260);
    }
  });

  /* -----------------------------------------------------------------------
     Optional Hero Collage MP4 Auto-Upgrade (silent poster fallback)
  ----------------------------------------------------------------------- */
  const heroVideo = document.querySelector(".hero-collage-video");
  if (heroVideo) {
    heroVideo.addEventListener("loadeddata", function () {
      heroVideo.classList.add("is-ready");
      heroVideo.play().catch(function () {});
    });
    heroVideo.load();
  }

  /* -----------------------------------------------------------------------
     30s Pitch Video Player & Interactive Storyboard Drawer
  ----------------------------------------------------------------------- */
  const pitchVideo = document.getElementById("pitch-video-el");
  const pitchPlayBtn = document.getElementById("pitch-play-btn");
  const pitchDrawer = document.getElementById("pitch-beat-drawer");
  const pitchDrawerClose = document.getElementById("pitch-drawer-close");
  const pitchBeatsList = document.getElementById("pitch-beats-list");
  const pitchSoundToggle = document.getElementById("pitch-sound-toggle");
  let pitchVideoAvailable = false;

  if (pitchBeatsList && DATA.videos.pitch30s.beats) {
    pitchBeatsList.innerHTML = DATA.videos.pitch30s.beats
      .map(function (beat) {
        return (
          "<li><strong>" + escapeHtml(beat.time) + " · " + escapeHtml(beat.label) + "</strong>" +
          escapeHtml(beat.line) + "</li>"
        );
      })
      .join("");
  }

  if (pitchVideo) {
    pitchVideo.addEventListener("canplay", function () {
      pitchVideoAvailable = true;
    });
    pitchVideo.addEventListener("error", function () {
      pitchVideoAvailable = false;
    });
    pitchVideo.load();
  }

  function triggerPitchPlay(openDrawerIfMissing) {
    if (!pitchVideo || !pitchPlayBtn) return;
    if (pitchVideoAvailable) {
      if (pitchVideo.paused) {
        pitchVideo.classList.add("is-playing");
        pitchVideo.play().catch(function () {});
        pitchPlayBtn.innerHTML = "<span>Pause Pitch Video</span>";
        if (pitchSoundToggle) pitchSoundToggle.hidden = false;
      } else {
        pitchVideo.pause();
        pitchPlayBtn.innerHTML = "<span>Resume Pitch Video</span>";
      }
      return;
    }

    if (pitchDrawer && openDrawerIfMissing !== false) {
      const isHidden = pitchDrawer.hasAttribute("hidden");
      if (isHidden) {
        pitchDrawer.removeAttribute("hidden");
        pitchPlayBtn.setAttribute("aria-expanded", "true");
      } else {
        pitchDrawer.setAttribute("hidden", "");
        pitchPlayBtn.setAttribute("aria-expanded", "false");
      }
    }
  }

  if (pitchPlayBtn) {
    pitchPlayBtn.addEventListener("click", function () {
      triggerPitchPlay(true);
    });
  }

  if (pitchDrawerClose && pitchDrawer && pitchPlayBtn) {
    pitchDrawerClose.addEventListener("click", function () {
      pitchDrawer.setAttribute("hidden", "");
      pitchPlayBtn.setAttribute("aria-expanded", "false");
    });
  }

  if (pitchSoundToggle && pitchVideo) {
    pitchSoundToggle.addEventListener("click", function () {
      pitchVideo.muted = !pitchVideo.muted;
      pitchSoundToggle.textContent = pitchVideo.muted ? "Unmute" : "Mute";
    });
  }

  /* -----------------------------------------------------------------------
     Format Lab Cards & Filtering
  ----------------------------------------------------------------------- */
  const formatsGrid = document.getElementById("formats-grid");
  const filterBar = document.getElementById("format-filter-bar");

  function setFormatFilter(category) {
    state.activeFilter = category;
    if (filterBar) {
      filterBar.querySelectorAll(".filter-pill").forEach(function (btn) {
        const active = btn.getAttribute("data-filter") === category;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", active ? "true" : "false");
      });
    }
    renderFormatCards();
  }

  function renderFormatCards() {
    if (!formatsGrid) return;
    const list = DATA.formatCards.filter(function (item) {
      return state.activeFilter === "all" || item.category === state.activeFilter;
    });

    formatsGrid.innerHTML = list
      .map(function (card) {
        return (
          '<article class="format-card" data-card-id="' + escapeHtml(card.id) + '">' +
            '<div class="format-media-wrap">' +
              '<img src="' + escapeHtml(card.poster) + '" alt="' + escapeHtml(card.title) + '">' +
              '<video playsinline muted loop preload="none" poster="' + escapeHtml(card.poster) + '">' +
                '<source src="' + escapeHtml(card.videoSrc) + '" type="video/mp4">' +
              "</video>" +
              '<div class="format-top-badges">' +
                '<span class="format-badge">' + escapeHtml(card.duration) + "</span>" +
                '<span class="format-badge format-badge--outcome">' + escapeHtml(card.outcome) + "</span>" +
              "</div>" +
              '<button type="button" class="format-play-btn" data-toggle-card-video="' + escapeHtml(card.id) + '">' +
                '<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="7,4 20,12 7,20"></polygon></svg>' +
                "<span>Preview Hook</span>" +
              "</button>" +
            "</div>" +
            '<div class="format-body">' +
              '<h3 class="format-title">' + escapeHtml(card.title) + "</h3>" +
              '<span class="format-cat-line">' + escapeHtml(card.categoryLabel) + " · " + escapeHtml(card.deliverableTag) + "</span>" +
              '<div class="hook-box"><strong>0–3s Hook:</strong>' + escapeHtml(card.hook03s) + "</div>" +
              '<p class="format-fit"><strong>Best for:</strong> ' + escapeHtml(card.bestFor) + "</p>" +
              '<button type="button" class="format-use-btn" data-select-format="' + escapeHtml(card.title) + '">Use this format in brief</button>' +
            "</div>" +
          "</article>"
        );
      })
      .join("");
  }

  if (filterBar) {
    filterBar.addEventListener("click", function (event) {
      const btn = event.target.closest("[data-filter]");
      if (!btn) return;
      setFormatFilter(btn.getAttribute("data-filter"));
    });
  }

  if (formatsGrid) {
    formatsGrid.addEventListener("click", function (event) {
      const useBtn = event.target.closest("[data-select-format]");
      if (useBtn) {
        const formatTitle = useBtn.getAttribute("data-select-format");
        if (formatTitle.indexOf("UGC") !== -1) state.briefFormat = "Pure UGC 3-Hook Pack";
        else if (formatTitle.indexOf("YouTube") !== -1) state.briefFormat = "YouTube + IG Bundle";
        else if (formatTitle.indexOf("Storytime") !== -1 || formatTitle.indexOf("Mini-Series") !== -1) state.briefFormat = "Storytime Integration";
        else state.briefFormat = "Organic Reel + Stories";
        renderBriefChips();
        updateBriefPreview();
        const builder = document.getElementById("brief-builder");
        if (builder) builder.scrollIntoView({ behavior: "smooth", block: "start" });
        showToast("Selected format: " + state.briefFormat);
        return;
      }

      const playBtn = event.target.closest("[data-toggle-card-video]");
      if (playBtn) {
        const cardEl = playBtn.closest(".format-card");
        const videoEl = cardEl ? cardEl.querySelector("video") : null;
        if (!videoEl) return;
        videoEl.addEventListener("error", function () {
          const title = cardEl.querySelector(".format-title").textContent;
          showToast("MP4 slot ready (" + title + ") — read 0–3s hook below");
        }, { once: true });
        if (videoEl.readyState >= 2) {
          if (videoEl.paused) {
            videoEl.classList.add("is-playing");
            videoEl.play().catch(function () {});
            playBtn.lastElementChild.textContent = "Pause Clip";
          } else {
            videoEl.pause();
            playBtn.lastElementChild.textContent = "Preview Hook";
          }
        } else {
          videoEl.load();
          videoEl.addEventListener("canplay", function () {
            videoEl.classList.add("is-playing");
            videoEl.play().catch(function () {});
            playBtn.lastElementChild.textContent = "Pause Clip";
          }, { once: true });
        }
      }
    });
  }

  /* -----------------------------------------------------------------------
     Accessible Custom SVG Data Visualizations
  ----------------------------------------------------------------------- */
  function renderDonutChart(nonFollowerPct) {
    const wrap = document.getElementById("svg-reach-donut");
    if (!wrap) return;
    const radius = 56;
    const circumference = 2 * Math.PI * radius;
    const coldLen = (nonFollowerPct / 100) * circumference;

    wrap.innerHTML =
      '<svg viewBox="0 0 160 160" width="160" height="160" aria-hidden="true">' +
        '<circle cx="80" cy="80" r="' + radius + '" fill="none" stroke="#d5c4ae" stroke-width="18"></circle>' +
        '<circle cx="80" cy="80" r="' + radius + '" fill="none" stroke="#561918" stroke-width="18" ' +
          'stroke-dasharray="' + coldLen.toFixed(1) + " " + circumference.toFixed(1) + '" ' +
          'stroke-linecap="round" transform="rotate(-90 80 80)"></circle>' +
        '<text x="80" y="77" text-anchor="middle" font-family="Philosopher, Georgia, serif" font-weight="700" font-size="25" fill="#561918">' + nonFollowerPct.toFixed(1) + "%</text>" +
        '<text x="80" y="96" text-anchor="middle" font-family="DM Sans, sans-serif" font-weight="600" font-size="11" fill="#392816">Non-Followers</text>' +
      "</svg>";
  }

  function renderHorizontalBarSvg(containerId, title, rows) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const rowsHtml = rows
      .map(function (r) {
        const w = Math.max(4, Math.min(100, r.pct));
        const fill = r.highlight ? "#561918" : "#8d7b63";
        return (
          '<div class="bar-row">' +
            '<span class="bar-row-lbl">' + escapeHtml(r.label) + "</span>" +
            '<svg class="bar-svg" viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true">' +
              '<rect x="0" y="0" width="200" height="12" rx="6" fill="#dfd0be"></rect>' +
              '<rect x="0" y="0" width="' + (w * 2).toFixed(1) + '" height="12" rx="6" fill="' + fill + '"></rect>' +
            "</svg>" +
            '<span class="bar-row-val tabular">' + r.pct.toFixed(1) + "%</span>" +
          "</div>"
        );
      })
      .join("");

    container.innerHTML =
      '<div class="demo-block-title">' + escapeHtml(title) + "</div>" +
      rowsHtml;
  }

  function renderVelocitySvg() {
    const wrap = document.getElementById("svg-reels-bars");
    if (!wrap) return;
    const reels = DATA.insights.topReels;
    const maxViews = Math.max.apply(null, reels.map(function (r) { return r.views; }));

    const rowsHtml = reels
      .map(function (reel, idx) {
        const pct = Math.max(4, (reel.views / maxViews) * 100);
        const fill = idx === 0 || idx === 1 ? "#561918" : "#7b433b";
        return (
          '<div class="velocity-row">' +
            '<div class="velocity-meta">' +
              "<strong>" + escapeHtml(reel.title) + "</strong>" +
              "<span>" + escapeHtml(reel.detail) + "</span>" +
            "</div>" +
            '<svg class="velocity-svg" viewBox="0 0 400 14" preserveAspectRatio="none" aria-hidden="true">' +
              '<rect x="0" y="0" width="400" height="14" rx="7" fill="#dfd0be"></rect>' +
              '<rect x="0" y="0" width="' + (pct * 4).toFixed(1) + '" height="14" rx="7" fill="' + fill + '"></rect>' +
            "</svg>" +
            '<span class="velocity-val tabular">' + escapeHtml(reel.viewsLabel) + "</span>" +
          "</div>"
        );
      })
      .join("");

    wrap.innerHTML = '<div class="velocity-list">' + rowsHtml + "</div>";
  }

  function updateInsightsPeriod(periodKey) {
    state.activePeriod = periodKey;
    const p = DATA.insights.periods[periodKey];
    if (!p) return;

    document.querySelectorAll("[data-period]").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.getAttribute("data-period") === periodKey);
    });

    const map = {
      views: p.viewsDisplay,
      window: p.window,
      uniqueViewers: p.uniqueViewersDisplay,
      interactions: p.interactionsDisplay,
      profileVisits: p.profileVisitsDisplay,
      growth: p.followerGrowthPct,
      netFollows: p.netFollows
    };

    Object.keys(map).forEach(function (key) {
      document.querySelectorAll('[data-kpi="' + key + '"]').forEach(function (el) {
        el.textContent = map[key];
      });
    });

    const noteEl = document.getElementById("reels-mix-note");
    if (noteEl) noteEl.textContent = p.reelsNote;

    const winLabel = document.getElementById("audit-window-label");
    if (winLabel) winLabel.textContent = p.window;

    renderDonutChart(p.nonFollowerShare);
  }

  document.querySelectorAll("[data-period]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      updateInsightsPeriod(btn.getAttribute("data-period"));
    });
  });

  function renderAllInsightsCharts() {
    updateInsightsPeriod(state.activePeriod);

    renderHorizontalBarSvg(
      "svg-gender-bars",
      "Gender Split",
      DATA.insights.demographics.gender.map(function (g, i) {
        return { label: g.label, pct: g.pct, highlight: i === 0 };
      })
    );

    renderHorizontalBarSvg(
      "svg-age-bars",
      "Age Groups (63.2% Aged 18–34)",
      DATA.insights.demographics.ages.map(function (a) {
        return { label: a.range, pct: a.pct, highlight: a.core };
      })
    );

    renderHorizontalBarSvg(
      "svg-geo-bars",
      "Top Audience Markets",
      DATA.insights.demographics.countries.slice(0, 3).map(function (c, i) {
        return { label: c.name, pct: c.pct, highlight: i === 0 };
      })
    );

    renderVelocitySvg();
  }

  /* -----------------------------------------------------------------------
     Collaboration Cards
  ----------------------------------------------------------------------- */
  const collabGrid = document.getElementById("collab-grid");
  function renderCollaborationCards() {
    if (!collabGrid) return;
    collabGrid.innerHTML = DATA.collaborationFormats
      .map(function (tier, idx) {
        const cls = idx === 1 ? "collab-card collab-card--highlight" : "collab-card";
        const btnCls = idx === 1 ? "btn-outline collab-select-btn" : "btn-burgundy collab-select-btn";
        return (
          '<article class="' + cls + '">' +
            "<h3>" + escapeHtml(tier.title) + "</h3>" +
            '<span class="collab-tier-pill">' + escapeHtml(tier.badge) + "</span>" +
            '<p class="collab-summary">' + escapeHtml(tier.summary) + "</p>" +
            '<ul class="collab-points">' +
              tier.points.map(function (pt) { return "<li>" + escapeHtml(pt) + "</li>"; }).join("") +
            "</ul>" +
            '<button type="button" class="' + btnCls + '" data-pick-collab="' + escapeHtml(tier.id) + '">Select in Brief Builder</button>' +
          "</article>"
        );
      })
      .join("");

    collabGrid.addEventListener("click", function (event) {
      const btn = event.target.closest("[data-pick-collab]");
      if (!btn) return;
      const id = btn.getAttribute("data-pick-collab");
      if (id === "paid-organic") {
        state.briefFormat = "Organic Reel + Stories";
        state.briefModel = "Paid Collaboration";
      } else if (id === "ugc-ad-pack") {
        state.briefFormat = "Pure UGC 3-Hook Pack";
        state.briefModel = "Paid Collaboration";
      } else {
        state.briefFormat = "Organic Reel + Stories";
        state.briefModel = "Aligned Barter / Seeding";
      }
      renderBriefChips();
      updateBriefPreview();
      const target = document.getElementById("brief-builder");
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      showToast("Brief builder updated");
    });
  }

  /* -----------------------------------------------------------------------
     3-Tap Collab Brief Builder
  ----------------------------------------------------------------------- */
  function renderChipGroup(containerId, items, activeVal, onSelect) {
    const el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = items
      .map(function (item) {
        const isSel = item === activeVal;
        return (
          '<button type="button" class="brief-chip' + (isSel ? " is-selected" : "") + '" ' +
            'aria-pressed="' + (isSel ? "true" : "false") + '" data-chip-val="' + escapeHtml(item) + '">' +
            escapeHtml(item) +
          "</button>"
        );
      })
      .join("");

    el.onclick = function (event) {
      const btn = event.target.closest("[data-chip-val]");
      if (!btn) return;
      onSelect(btn.getAttribute("data-chip-val"));
    };
  }

  function renderBriefChips() {
    renderChipGroup("brief-categories", DATA.briefOptions.categories, state.briefCategory, function (val) {
      state.briefCategory = val;
      renderBriefChips();
      updateBriefPreview();
    });
    renderChipGroup("brief-formats", DATA.briefOptions.formats, state.briefFormat, function (val) {
      state.briefFormat = val;
      renderBriefChips();
      updateBriefPreview();
    });
    renderChipGroup("brief-models", DATA.briefOptions.models, state.briefModel, function (val) {
      state.briefModel = val;
      renderBriefChips();
      updateBriefPreview();
    });
  }

  function buildPitchStrings() {
    const brandText = state.brandName.trim() || "[Brand / SKU Name]";
    const windowText = state.targetWindow.trim() || "Flexible / This month";
    const subject = "Collab Brief: " + brandText + " × @anjalis_core (" + state.briefFormat + ")";
    const body =
      "Hi Anjali,\n\n" +
      "We are reaching out from " + brandText + " regarding a " + state.briefModel.toLowerCase() + ".\n" +
      "• Category: " + state.briefCategory + "\n" +
      "• Preferred Format: " + state.briefFormat + "\n" +
      "• Target Timeline: " + windowText + "\n\n" +
      "Please share availability and next steps for our SKU.\n\nBest regards,\n[Your Name]";

    const slackSummary =
      "Creator Shortlist: Anjali (@anjalis_core) — India-based Hinglish GRWM & Storytime UGC | " +
      "2.65M views in 30d (97.3% non-followers), 885.8K unique viewers, 72.5% women (63.2% aged 18–34), 80.9% India | " +
      "Proposed: " + state.briefFormat + " (" + state.briefModel + ") for " + brandText + " · Contact: " + DATA.profile.email;

    return { subject: subject, body: body, slackSummary: slackSummary };
  }

  function updateBriefPreview() {
    const s = buildPitchStrings();
    const subjEl = document.getElementById("brief-subject-preview");
    const bodyEl = document.getElementById("brief-body-preview");
    const mailtoBtn = document.getElementById("brief-mailto-btn");

    if (subjEl) subjEl.textContent = "Subject: " + s.subject;
    if (bodyEl) bodyEl.textContent = s.body;
    if (mailtoBtn) {
      mailtoBtn.href =
        "mailto:" + encodeURIComponent(DATA.profile.email) +
        "?subject=" + encodeURIComponent(s.subject) +
        "&body=" + encodeURIComponent(s.body);
    }
  }

  const brandInput = document.getElementById("brief-brand-input");
  const windowInput = document.getElementById("brief-window-input");
  if (brandInput) {
    brandInput.addEventListener("input", function () {
      state.brandName = brandInput.value;
      updateBriefPreview();
    });
  }
  if (windowInput) {
    windowInput.addEventListener("input", function () {
      state.targetWindow = windowInput.value;
      updateBriefPreview();
    });
  }

  const copySlackBtn = document.getElementById("brief-copy-slack-btn");
  if (copySlackBtn) {
    copySlackBtn.addEventListener("click", function () {
      copyText(buildPitchStrings().slackSummary, "Copied 3-line team summary for Slack / WhatsApp");
    });
  }

  /* -----------------------------------------------------------------------
     Progressive Reveal Motion
  ----------------------------------------------------------------------- */
  function initRevealMotion() {
    const reveals = document.querySelectorAll(".reveal");
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) {
      reveals.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }

    document.documentElement.classList.add("has-reveal-js");
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0, rootMargin: "0px 0px -16px 0px" }
    );

    reveals.forEach(function (el) {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        el.classList.add("is-visible");
      } else {
        observer.observe(el);
      }
    });
  }

  /* -----------------------------------------------------------------------
     Init
  ----------------------------------------------------------------------- */
  renderFormatCards();
  renderAllInsightsCharts();
  renderCollaborationCards();
  renderBriefChips();
  updateBriefPreview();
  initRevealMotion();
})();
