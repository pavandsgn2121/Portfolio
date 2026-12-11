const initPortfolio = () => {
  // Light / Dark theme toggle persistence
  const themeToggleBtn = document.getElementById("themeToggle");
  const applyTheme = (theme) => {
    const isDark = theme === "dark";
    if (isDark) {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    if (themeToggleBtn) {
      themeToggleBtn.setAttribute("aria-pressed", String(isDark));
      themeToggleBtn.setAttribute(
        "aria-label",
        isDark ? "Switch to light theme" : "Switch to dark theme"
      );
    }
  };

  try {
    const savedTheme = localStorage.getItem("portfolio-theme");
    applyTheme(savedTheme === "dark" ? "dark" : "light");
  } catch (_err) {
    applyTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light");
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      const currentlyDark = document.documentElement.getAttribute("data-theme") === "dark";
      const nextTheme = currentlyDark ? "light" : "dark";
      applyTheme(nextTheme);
      try {
        localStorage.setItem("portfolio-theme", nextTheme);
      } catch (_err) {}
    });
  }

  // Top nav dropdown menu panel
  const navToggle = document.getElementById("navToggle");
  const navMenuPanel = document.getElementById("navMenuPanel");
  const navMenuClose = document.getElementById("navMenuClose");

  const openNavMenu = () => {
    if (!navToggle || !navMenuPanel) return;
    navToggle.setAttribute("aria-expanded", "true");
    navMenuPanel.hidden = false;
  };

  const closeNavMenu = () => {
    if (!navToggle || !navMenuPanel) return;
    navToggle.setAttribute("aria-expanded", "false");
    navMenuPanel.hidden = true;
  };

  if (navToggle && navMenuPanel) {
    navToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      if (navMenuPanel.hidden) {
        openNavMenu();
      } else {
        closeNavMenu();
      }
    });

    if (navMenuClose) {
      navMenuClose.addEventListener("click", closeNavMenu);
    }

    navMenuPanel.querySelectorAll(".nav-menu-links a").forEach((link) => {
      link.addEventListener("click", () => {
        const href = link.getAttribute("href") || "";
        if (href.startsWith("#")) {
          requestAnimationFrame(closeNavMenu);
        }
      });
    });

    document.addEventListener("click", (e) => {
      if (!navMenuPanel.hidden && !e.target.closest(".nav-pill")) {
        closeNavMenu();
      }
    });
  }

  // Quote modal open/close & capability prefill
  const quoteModal = document.getElementById("quoteModal");
  const closeQuoteBtn = document.getElementById("closeQuoteModal");
  const quoteForm = document.getElementById("quoteForm");
  const quoteCapability = document.getElementById("quoteCapability");
  const quoteStatus = document.getElementById("quoteStatus");

  const openModal = (capabilityName) => {
    if (!quoteModal) return;
    if (capabilityName && quoteCapability) {
      quoteCapability.value = capabilityName;
    }
    if (quoteStatus) {
      quoteStatus.textContent = "";
    }
    quoteModal.hidden = false;
    document.body.style.overflow = "hidden";
    const firstInput = quoteModal.querySelector("input");
    if (firstInput) firstInput.focus();
  };

  const closeModal = () => {
    if (!quoteModal) return;
    quoteModal.hidden = true;
    document.body.style.overflow = "";
  };

  document.querySelectorAll("[data-open-quote]").forEach((btn) => {
    btn.addEventListener("click", () => {
      closeNavMenu();
      openModal();
    });
  });

  document.querySelectorAll("[data-capability]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openModal(btn.getAttribute("data-capability"));
    });
  });

  if (closeQuoteBtn) {
    closeQuoteBtn.addEventListener("click", closeModal);
  }

  if (quoteModal) {
    quoteModal.addEventListener("click", (e) => {
      if (e.target === quoteModal) {
        closeModal();
      }
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (quoteModal && !quoteModal.hidden) {
        closeModal();
      } else if (navMenuPanel && !navMenuPanel.hidden) {
        closeNavMenu();
      }
    }
  });

  if (quoteForm) {
    // Optional: paste your free Web3Forms key from https://web3forms.com (for pavan.dsgn@gmail.com)
    // to send silently in the background without opening the visitor's email client.
    const WEB3FORMS_ACCESS_KEY = "cac3c46a-8ea3-4906-8032-f553b9e44bec";

    quoteForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const submitBtn = quoteForm.querySelector('button[type="submit"]');
      const submitSpan = submitBtn ? submitBtn.querySelector("span") : null;
      const formData = new FormData(quoteForm);
      const name = String(formData.get("name") || "").trim();
      const email = String(formData.get("email") || "").trim();
      const capability = String(formData.get("capability") || "UI/UX Design").trim();
      const brief = String(formData.get("brief") || "").trim();

      if (!name || !email || !brief) return;

      const recipient = "pavan.dsgn@gmail.com";
      const subject = `New Portfolio Inquiry (${capability}) from ${name}`;
      const body = `Name: ${name}\nEmail: ${email}\nFocus Area: ${capability}\n\nProject Brief:\n${brief}`;
      const gmailUrl = `https://mail.google.com/mail/?view=cm&to=${encodeURIComponent(recipient)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      const mailtoUrl = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      if (quoteStatus) {
        quoteStatus.classList.remove("is-error");
        quoteStatus.textContent = "Sending your request...";
      }
      if (submitBtn) submitBtn.disabled = true;
      if (submitSpan) submitSpan.textContent = "Sending...";

      const openEmailDraft = (note) => {
        window.location.href = mailtoUrl;
        if (quoteStatus) {
          quoteStatus.textContent = "";
          const span = document.createElement("span");
          span.textContent = `${note} `;
          const link = document.createElement("a");
          link.href = gmailUrl;
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          link.textContent = "Send via Gmail";
          link.style.color = "inherit";
          link.style.fontWeight = "600";
          link.style.textDecoration = "underline";
          quoteStatus.appendChild(span);
          quoteStatus.appendChild(link);
        }
      };

      if (!WEB3FORMS_ACCESS_KEY) {
        openEmailDraft("Ready to send to pavan.dsgn@gmail.com.");
        if (submitBtn) submitBtn.disabled = false;
        if (submitSpan) submitSpan.textContent = "Send Request";
        quoteForm.reset();
        return;
      }

      const controller = new AbortController();
      const timeoutId = window.setTimeout(() => controller.abort(), 8000);

      try {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          signal: controller.signal,
          body: JSON.stringify({
            access_key: WEB3FORMS_ACCESS_KEY,
            name,
            email,
            subject,
            focus_area: capability,
            message: brief,
            replyto: email
          })
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.success) {
          throw new Error(data.message || "Delivery failed");
        }
        if (quoteStatus) {
          quoteStatus.textContent = "Thanks! Your message has been sent to pavan.dsgn@gmail.com.";
        }
        quoteForm.reset();
      } catch (_err) {
        if (quoteStatus) {
          quoteStatus.classList.add("is-error");
        }
        openEmailDraft("Direct send unavailable—use your email app or");
      } finally {
        window.clearTimeout(timeoutId);
        if (submitBtn) submitBtn.disabled = false;
        if (submitSpan) submitSpan.textContent = "Send Request";
      }
    });
  }

  // Sync exact SVG path length for seamless continuous stroke animation
  const ribbonPath = document.querySelector(".capabilities-ribbon-path");
  if (ribbonPath && typeof ribbonPath.getTotalLength === "function") {
    const exactLen = Math.ceil(ribbonPath.getTotalLength());
    ribbonPath.style.setProperty("--ribbon-len", String(exactLen));
  }

  // Parallax reveal progress for the sticky footer + subtle closing landscape parallax
  const pageForeground = document.getElementById("pageForeground");
  const siteFooter = document.getElementById("siteFooter");
  const closingBg = document.querySelector(".closing-bg");

  if (pageForeground && siteFooter) {
    let ticking = false;

    const updateParallax = () => {
      ticking = false;
      const fgRect = pageForeground.getBoundingClientRect();
      const footerHeight = siteFooter.offsetHeight || 1;
      // How much of the footer is revealed as pageForeground scrolls above viewport bottom
      const revealed = Math.max(0, Math.min(footerHeight, window.innerHeight - fgRect.bottom));
      const progress = Math.max(0, Math.min(1, revealed / footerHeight));
      siteFooter.style.setProperty("--footer-p", progress.toFixed(4));

      if (closingBg) {
        const closingRect = closingBg.parentElement.getBoundingClientRect();
        if (closingRect.top < window.innerHeight && closingRect.bottom > 0) {
          const offset = (window.innerHeight - closingRect.top) * 0.08;
          closingBg.style.transform = `translate3d(0, ${Math.min(36, Math.max(-20, offset - 20)).toFixed(1)}px, 0) scale(1.08)`;
        }
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateParallax);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    updateParallax();
  }

  // Footer mascot: vector eyeballs follow cursor on top of direct PNG image
  const trackedMascots = [
    {
      svg: document.getElementById("footerMascotSvg"),
      vw: 404,
      vh: 452,
      eyes: [
        { el: document.getElementById("footerPupilLeft"), cx: 159, cy: 149, rx: 18, ry: 17 },
        { el: document.getElementById("footerPupilRight"), cx: 290, cy: 165, rx: 14, ry: 18 }
      ]
    }
  ].filter((item) => item.svg && item.eyes.every((eye) => eye.el));

  if (trackedMascots.length > 0) {
    const movePupil = (eye, vw, vh, clientX, clientY, svgRect) => {
      const eyeScreenX = svgRect.left + (eye.cx / vw) * svgRect.width;
      const eyeScreenY = svgRect.top + (eye.cy / vh) * svgRect.height;
      const dx = clientX - eyeScreenX;
      const dy = clientY - eyeScreenY;
      const angle = Math.atan2(dy, dx);
      const distance = Math.min(1, Math.hypot(dx, dy) / 240);
      const tx = Math.cos(angle) * eye.rx * distance;
      const ty = Math.sin(angle) * eye.ry * distance;
      eye.el.style.transform = `translate(${tx.toFixed(2)}px, ${ty.toFixed(2)}px)`;
    };

    window.addEventListener(
      "pointermove",
      (e) => {
        trackedMascots.forEach(({ svg, vw, vh, eyes }) => {
          const rect = svg.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          eyes.forEach((eye) => movePupil(eye, vw, vh, e.clientX, e.clientY, rect));
        });
      },
      { passive: true }
    );

    document.addEventListener("mouseleave", () => {
      trackedMascots.forEach(({ eyes }) => {
        eyes.forEach((eye) => {
          eye.el.style.transform = "translate(0px, 0px)";
        });
      });
    });
  }

  // About page: Resume PDF preview modal
  const resumeModal = document.getElementById("resumeModal");
  const openResumeBtn = document.getElementById("openResumeBtn");
  const closeResumeModal = document.getElementById("closeResumeModal");
  const resumePdfFrame = document.getElementById("resumePdfFrame");

  if (resumeModal && openResumeBtn) {
    const closeResume = () => {
      resumeModal.hidden = true;
      document.body.style.overflow = "";
    };

    openResumeBtn.addEventListener("click", () => {
      if (resumePdfFrame && !resumePdfFrame.getAttribute("src") && resumePdfFrame.dataset.src) {
        resumePdfFrame.src = resumePdfFrame.dataset.src;
      }
      resumeModal.hidden = false;
      document.body.style.overflow = "hidden";
    });

    if (closeResumeModal) {
      closeResumeModal.addEventListener("click", closeResume);
    }

    resumeModal.addEventListener("click", (e) => {
      if (e.target === resumeModal) {
        closeResume();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !resumeModal.hidden) {
        closeResume();
      }
    });
  }

  // Case study page: Final UI Lightbox gallery
  const uiLightboxModal = document.getElementById("uiLightboxModal");
  const closeUiLightbox = document.getElementById("closeUiLightbox");
  const uiLightboxStage = document.getElementById("uiLightboxStage");
  const uiLightboxCaption = document.getElementById("uiLightboxCaption");
  const uiLightboxPrev = document.getElementById("uiLightboxPrev");
  const uiLightboxNext = document.getElementById("uiLightboxNext");
  const exploreFinalUiBtn = document.getElementById("exploreFinalUiBtn");
  const uiScreenCards = Array.from(document.querySelectorAll(".ui-screen-card"));

  if (uiLightboxModal && uiLightboxStage && uiScreenCards.length > 0) {
    let activeUiIdx = 0;

    const renderUiSlide = (idx) => {
      activeUiIdx = (idx + uiScreenCards.length) % uiScreenCards.length;
      const card = uiScreenCards[activeUiIdx];
      uiLightboxStage.innerHTML = card.innerHTML;
      if (uiLightboxCaption) {
        uiLightboxCaption.textContent = `Screen ${activeUiIdx + 1} of ${uiScreenCards.length}`;
      }
      uiLightboxModal.hidden = false;
      document.body.style.overflow = "hidden";
    };

    const closeUiModal = () => {
      uiLightboxModal.hidden = true;
      document.body.style.overflow = "";
    };

    uiScreenCards.forEach((card, idx) => {
      card.addEventListener("click", () => renderUiSlide(idx));
    });

    if (exploreFinalUiBtn) {
      exploreFinalUiBtn.addEventListener("click", () => renderUiSlide(0));
    }

    if (uiLightboxPrev) {
      uiLightboxPrev.addEventListener("click", () => renderUiSlide(activeUiIdx - 1));
    }

    if (uiLightboxNext) {
      uiLightboxNext.addEventListener("click", () => renderUiSlide(activeUiIdx + 1));
    }

    if (closeUiLightbox) {
      closeUiLightbox.addEventListener("click", closeUiModal);
    }

    uiLightboxModal.addEventListener("click", (e) => {
      if (e.target === uiLightboxModal) {
        closeUiModal();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (uiLightboxModal.hidden) return;
      if (e.key === "Escape") closeUiModal();
      if (e.key === "ArrowLeft") renderUiSlide(activeUiIdx - 1);
      if (e.key === "ArrowRight") renderUiSlide(activeUiIdx + 1);
    });
  }

  // Case study hero: Interactive Browser Window screenshot navigator
  const browserWindows = document.querySelectorAll("[data-browser-window]");

  browserWindows.forEach((win) => {
    const tabs = Array.from(win.querySelectorAll("[data-bw-tab]"));
    const viewportEl = win.querySelector(".browser-viewport");
    const imgEl = win.querySelector("[data-bw-img]");
    const urlEl = win.querySelector("[data-bw-url]");
    const countEl = win.querySelector("[data-bw-count]");
    const prevBtn = win.querySelector("[data-bw-prev]");
    const nextBtn = win.querySelector("[data-bw-next]");
    const reloadBtn = win.querySelector("[data-bw-reload]");
    const toggleBtn = win.querySelector("[data-bw-toggle]");

    if (!imgEl || tabs.length === 0) return;

    let currentIdx = 0;
    let isPlaying = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let timerId = null;

    const showScreen = (idx) => {
      currentIdx = (idx + tabs.length) % tabs.length;
      const activeTab = tabs[currentIdx];

      tabs.forEach((tab, i) => {
        const selected = i === currentIdx;
        tab.classList.toggle("is-active", selected);
        tab.setAttribute("aria-selected", String(selected));
      });

      if (urlEl) {
        urlEl.textContent = activeTab.dataset.url || "";
      }
      if (countEl) {
        countEl.textContent = `${currentIdx + 1} / ${tabs.length}`;
      }

      imgEl.classList.add("is-switching");
      window.setTimeout(() => {
        if (activeTab.dataset.img) imgEl.src = activeTab.dataset.img;
        if (activeTab.dataset.alt) imgEl.alt = activeTab.dataset.alt;
        if (viewportEl) viewportEl.scrollTop = 0;
        imgEl.classList.remove("is-switching");
      }, 120);
    };

    const stopAuto = () => {
      if (timerId) {
        window.clearInterval(timerId);
        timerId = null;
      }
    };

    const startAuto = () => {
      stopAuto();
      if (!isPlaying) return;
      timerId = window.setInterval(() => showScreen(currentIdx + 1), 3600);
    };

    tabs.forEach((tab, i) => {
      tab.addEventListener("click", () => {
        showScreen(i);
        startAuto();
      });
    });

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        showScreen(currentIdx - 1);
        startAuto();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        showScreen(currentIdx + 1);
        startAuto();
      });
    }

    if (reloadBtn) {
      reloadBtn.addEventListener("click", () => {
        reloadBtn.classList.remove("is-spinning");
        void reloadBtn.offsetWidth;
        reloadBtn.classList.add("is-spinning");
        showScreen(currentIdx);
      });
    }

    if (toggleBtn) {
      toggleBtn.textContent = isPlaying ? "Pause" : "Play";
      toggleBtn.setAttribute("aria-pressed", String(isPlaying));
      toggleBtn.addEventListener("click", () => {
        isPlaying = !isPlaying;
        toggleBtn.textContent = isPlaying ? "Pause" : "Play";
        toggleBtn.setAttribute("aria-pressed", String(isPlaying));
        if (isPlaying) {
          startAuto();
        } else {
          stopAuto();
        }
      });
    }

    win.addEventListener("mouseenter", stopAuto);
    win.addEventListener("mouseleave", startAuto);

    startAuto();
  });

  // About page portrait: React Bits RippleDistortion WebGL effect
  const rippleMounts = document.querySelectorAll("[data-ripple-distortion]");

  rippleMounts.forEach((mount) => {
    const src = mount.dataset.src || "";
    if (!src) return;

    const brushSize = parseFloat(mount.dataset.brushSize || "150");
    const strength = parseFloat(mount.dataset.strength || "0.2");
    const swirl = parseFloat(mount.dataset.swirl || "1");
    const rings = parseFloat(mount.dataset.rings || "4");
    const spread = parseFloat(mount.dataset.spread || "5");
    const fade = parseFloat(mount.dataset.fade || "3");
    const spacing = parseFloat(mount.dataset.spacing || "15");
    const dispersion = parseFloat(mount.dataset.dispersion || "0");
    const glint = parseFloat(mount.dataset.glint || "0");
    const tintAmount = parseFloat(mount.dataset.tintAmount || "0.1");
    const grayscale = mount.dataset.grayscale !== "false";
    const trigger = mount.dataset.trigger || "hover";
    const clickStrength = parseFloat(mount.dataset.clickStrength || "2");
    const quality = mount.dataset.quality || "medium";
    const tintHex = mount.dataset.tint || "#a855f7";
    const highlightHex = mount.dataset.highlightColor || "#ffffff";

    const MAX_WAVES = 100;
    const QUALITY_SCALE = { low: 0.4, medium: 0.7, high: 1 };
    const START_SCALE = 1.5;
    const LIFE_CONSTANT = Math.log(500);

    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: false,
      premultipliedAlpha: true
    });
    if (!gl) return;

    const hexToRGB = (hex) => {
      const clean = hex.replace("#", "");
      const full =
        clean.length === 3
          ? clean
              .split("")
              .map((c) => c + c)
              .join("")
          : clean;
      const n = parseInt(full, 16);
      if (Number.isNaN(n)) return [1, 1, 1];
      return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
    };

    const compileShader = (type, source) => {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      return shader;
    };

    const createProgram = (vsSrc, fsSrc) => {
      const vs = compileShader(gl.VERTEX_SHADER, vsSrc);
      const fs = compileShader(gl.FRAGMENT_SHADER, fsSrc);
      const prog = gl.createProgram();
      gl.attachShader(prog, vs);
      gl.attachShader(prog, fs);
      gl.linkProgram(prog);
      return prog;
    };

    const waveVS = `
      precision highp float;
      attribute vec2 position;
      attribute vec2 uv;
      uniform vec2 uOffset;
      uniform vec2 uScale;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(uOffset + position * uScale, 0.0, 1.0);
      }
    `;

    const waveFS = `
      precision highp float;
      varying vec2 vUv;
      uniform float uRings;
      uniform float uOpacity;
      const float PI = 3.141592653589793;
      const float EDGE = 0.006737947;
      void main() {
        vec2 p = vUv * 2.0 - 1.0;
        float r = dot(p, p);
        if (r > 1.0) discard;
        float brush = (exp(-r * 5.0) - EDGE) / (1.0 - EDGE);
        brush *= 0.55 + 0.45 * cos(sqrt(max(r, 0.0001)) * PI * 2.0 * uRings);
        gl_FragColor = vec4(vec3(brush * uOpacity * uOpacity), 1.0);
      }
    `;

    const screenVS = `
      precision highp float;
      attribute vec2 position;
      attribute vec2 uv;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position, 0.0, 1.0);
      }
    `;

    const compositeFS = `
      precision highp float;
      varying vec2 vUv;
      uniform sampler2D uTexture;
      uniform sampler2D uDisplacement;
      uniform vec2 uResolution;
      uniform vec2 uTextureSize;
      uniform vec2 uTexel;
      uniform vec3 uTint;
      uniform vec3 uHighlight;
      uniform float uStrength;
      uniform float uSwirl;
      uniform float uDispersion;
      uniform float uGlint;
      uniform float uTintAmount;
      uniform float uGrayscale;
      const float TAU = 6.283185307179586;

      vec2 coverUV(vec2 uv) {
        vec2 safe = max(uTextureSize, vec2(1.0));
        vec2 s = uResolution / safe;
        vec2 scaledSize = safe * max(s.x, s.y);
        vec2 offset = (uResolution - scaledSize) * 0.5;
        return (uv * uResolution - offset) / scaledSize;
      }

      vec4 samplePortrait(vec2 uv) {
        if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) {
          return vec4(0.0);
        }
        return texture2D(uTexture, uv);
      }

      void main() {
        float amount = texture2D(uDisplacement, vUv).r;
        vec2 base = coverUV(vUv);

        float theta = amount * uSwirl * TAU;
        vec2 dir = vec2(sin(theta), cos(theta));
        vec2 push = dir * amount * uStrength;

        vec4 baseTex = samplePortrait(base + push);
        vec3 color;
        if (uDispersion > 0.001) {
          float split = uDispersion * 0.25;
          color.r = samplePortrait(base + push * (1.0 + split)).r;
          color.g = baseTex.g;
          color.b = samplePortrait(base + push * (1.0 - split)).b;
        } else {
          color = baseTex.rgb;
        }

        if (uGrayscale > 0.001) {
          color = mix(color, vec3(dot(color, vec3(0.2126, 0.7152, 0.0722))), uGrayscale);
        }

        if (uTintAmount > 0.001) {
          color = mix(color, color * uTint * 1.9, clamp(amount * 1.6, 0.0, 1.0) * uTintAmount);
        }

        if (uGlint > 0.001) {
          float ex = texture2D(uDisplacement, vUv + vec2(uTexel.x, 0.0)).r - texture2D(uDisplacement, vUv - vec2(uTexel.x, 0.0)).r;
          float ey = texture2D(uDisplacement, vUv + vec2(0.0, uTexel.y)).r - texture2D(uDisplacement, vUv - vec2(0.0, uTexel.y)).r;
          vec3 normal = normalize(vec3(-ex * 26.0, -ey * 26.0, 1.0));
          vec3 light = normalize(vec3(-0.35, 0.55, 1.0));
          float raw = pow(max(dot(normal, light), 0.0), 22.0);
          float flatSpec = pow(max(light.z, 0.0), 22.0);
          color += uHighlight * clamp((raw - flatSpec) / max(1.0 - flatSpec, 0.0001), 0.0, 1.0) * uGlint;
        }

        gl_FragColor = vec4(color * baseTex.a, baseTex.a);
      }
    `;

    const waveProg = createProgram(waveVS, waveFS);
    const compProg = createProgram(screenVS, compositeFS);

    const quadData = new Float32Array([
      -1, -1, 0, 0,
       1, -1, 1, 0,
      -1,  1, 0, 1,
      -1,  1, 0, 1,
       1, -1, 1, 0,
       1,  1, 1, 1
    ]);
    const quadBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
    gl.bufferData(gl.ARRAY_BUFFER, quadData, gl.STATIC_DRAW);

    const bindQuad = (prog) => {
      const posLoc = gl.getAttribLocation(prog, "position");
      const uvLoc = gl.getAttribLocation(prog, "uv");
      gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
      gl.enableVertexAttribArray(posLoc);
      gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 16, 0);
      gl.enableVertexAttribArray(uvLoc);
      gl.vertexAttribPointer(uvLoc, 2, gl.FLOAT, false, 16, 8);
    };

    const imageTex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, imageTex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

    const fbo = gl.createFramebuffer();
    const dispTex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, dispTex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

    let width = 1;
    let height = 1;
    let fieldW = 2;
    let fieldH = 2;
    let texW = 1;
    let texH = 1;
    let imageReady = false;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, mount.clientWidth);
      height = Math.max(1, mount.clientHeight);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      const scale = QUALITY_SCALE[quality] || QUALITY_SCALE.medium;
      fieldW = Math.max(2, Math.round(width * scale));
      fieldH = Math.max(2, Math.round(height * scale));
      gl.bindTexture(gl.TEXTURE_2D, dispTex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, fieldW, fieldH, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, dispTex, 0);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    };

    const waves = Array.from({ length: MAX_WAVES }, () => ({
      x: 0,
      y: 0,
      scale: START_SCALE,
      target: START_SCALE,
      size: 1,
      opacity: 0
    }));
    let current = 0;

    const setNewWave = (x, y, power) => {
      const wave = waves[current];
      current = (current + 1) % MAX_WAVES;
      wave.x = x;
      wave.y = y;
      wave.scale = START_SCALE * power;
      wave.target = START_SCALE * Math.max(1, spread) * power;
      wave.size = Math.max(1, brushSize);
      wave.opacity = 1;
      scheduleRender();
    };

    const img = new window.Image();
    img.decoding = "async";
    img.onload = () => {
      try {
        gl.bindTexture(gl.TEXTURE_2D, imageTex);
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
        gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
        texW = img.naturalWidth || 1;
        texH = img.naturalHeight || 1;
        imageReady = true;
        if (canvas.parentNode !== mount) {
          mount.appendChild(canvas);
        }
        resize();
        mount.classList.add("is-webgl-ready");
        setNewWave(width * 0.5, height * 0.44, 1);
      } catch (_err) {
        imageReady = false;
      }
    };

    const startImageLoad = () => {
      img.src =
        window.location.protocol === "file:" && window.__PORTRAIT_DATA_URI__
          ? window.__PORTRAIT_DATA_URI__
          : src;
    };

    if (
      window.location.protocol === "file:" &&
      src.includes("pavan-portrait") &&
      !window.__PORTRAIT_DATA_URI__
    ) {
      const loader = document.createElement("script");
      loader.src = "assets/pavan-portrait-data.js";
      loader.onload = startImageLoad;
      loader.onerror = startImageLoad;
      document.head.appendChild(loader);
    } else {
      startImageLoad();
    }

    const localPoint = (clientX, clientY) => {
      const rect = mount.getBoundingClientRect();
      if (!rect.width || !rect.height) return null;
      if (clientX < rect.left || clientX > rect.right || clientY < rect.top || clientY > rect.bottom) {
        return null;
      }
      return [clientX - rect.left, rect.height - (clientY - rect.top)];
    };

    let prevX = 0;
    let prevY = 0;

    window.addEventListener(
      "pointermove",
      (event) => {
        if (!imageReady || trigger === "click") return;
        if (event.target && event.target.closest && event.target.closest("#openResumeBtn")) return;
        const point = localPoint(event.clientX, event.clientY);
        if (!point) return;
        const step = Math.max(1, spacing);
        if (Math.abs(point[0] - prevX) > step || Math.abs(point[1] - prevY) > step) {
          setNewWave(point[0], point[1], 1);
          prevX = point[0];
          prevY = point[1];
        }
      },
      { passive: true }
    );

    window.addEventListener(
      "pointerdown",
      (event) => {
        if (!imageReady || trigger === "hover") return;
        if (event.target && event.target.closest && event.target.closest("#openResumeBtn")) return;
        const point = localPoint(event.clientX, event.clientY);
        if (!point) return;
        setNewWave(point[0], point[1], Math.max(1, clickStrength));
      },
      { passive: true }
    );

    let resizePending = false;
    let rafId = null;
    const ro = new ResizeObserver(() => {
      resizePending = true;
      scheduleRender();
    });
    ro.observe(mount);

    const tintRGB = hexToRGB(tintHex);
    const hlRGB = hexToRGB(highlightHex);
    let prevTime = 0;

    function scheduleRender() {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(renderFrame);
    }

    function renderFrame(now) {
      rafId = null;
      if (!imageReady) return;
      if (resizePending) {
        resizePending = false;
        resize();
      }

      const delta = prevTime ? Math.min(0.05, (now - prevTime) / 1000) : 0;
      prevTime = now;
      const growth = 1 - Math.exp(-delta * 1.09);
      const decay = Math.exp((-delta * LIFE_CONSTANT) / Math.max(0.15, fade));

      // Pass 1: accumulate displacement waves into FBO
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
      gl.viewport(0, 0, fieldW, fieldH);
      gl.clearColor(0, 0, 0, 1);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE);
      gl.useProgram(waveProg);
      bindQuad(waveProg);
      gl.uniform1f(gl.getUniformLocation(waveProg, "uRings"), rings);

      const offsetLoc = gl.getUniformLocation(waveProg, "uOffset");
      const scaleLoc = gl.getUniformLocation(waveProg, "uScale");
      const opacityLoc = gl.getUniformLocation(waveProg, "uOpacity");

      let hasActiveWaves = false;
      for (let i = 0; i < MAX_WAVES; i += 1) {
        const wave = waves[i];
        if (wave.opacity <= 0) continue;

        wave.opacity *= decay;
        wave.scale += (wave.target - wave.scale) * growth;
        if (wave.opacity < 0.002) {
          wave.opacity = 0;
          continue;
        }

        hasActiveWaves = true;
        const half = (wave.scale * wave.size) / 2;
        gl.uniform2f(offsetLoc, (wave.x / width) * 2 - 1, (wave.y / height) * 2 - 1);
        gl.uniform2f(scaleLoc, (half / width) * 2, (half / height) * 2);
        gl.uniform1f(opacityLoc, wave.opacity);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }

      // Pass 2: composite refracted portrait over transparent canvas
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.disable(gl.BLEND);
      gl.useProgram(compProg);
      bindQuad(compProg);

      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, imageTex);
      gl.uniform1i(gl.getUniformLocation(compProg, "uTexture"), 0);

      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, dispTex);
      gl.uniform1i(gl.getUniformLocation(compProg, "uDisplacement"), 1);

      gl.uniform2f(gl.getUniformLocation(compProg, "uResolution"), width, height);
      gl.uniform2f(gl.getUniformLocation(compProg, "uTextureSize"), texW, texH);
      gl.uniform2f(gl.getUniformLocation(compProg, "uTexel"), 1 / fieldW, 1 / fieldH);
      gl.uniform3f(gl.getUniformLocation(compProg, "uTint"), tintRGB[0], tintRGB[1], tintRGB[2]);
      gl.uniform3f(gl.getUniformLocation(compProg, "uHighlight"), hlRGB[0], hlRGB[1], hlRGB[2]);
      gl.uniform1f(gl.getUniformLocation(compProg, "uStrength"), strength);
      gl.uniform1f(gl.getUniformLocation(compProg, "uSwirl"), swirl);
      gl.uniform1f(gl.getUniformLocation(compProg, "uDispersion"), dispersion);
      gl.uniform1f(gl.getUniformLocation(compProg, "uGlint"), glint);
      gl.uniform1f(gl.getUniformLocation(compProg, "uTintAmount"), tintAmount);
      gl.uniform1f(gl.getUniformLocation(compProg, "uGrayscale"), grayscale ? 1 : 0);

      gl.drawArrays(gl.TRIANGLES, 0, 6);

      if (hasActiveWaves) {
        scheduleRender();
      } else {
        prevTime = 0;
      }
    }
  });
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initPortfolio);
} else {
  initPortfolio();
}
