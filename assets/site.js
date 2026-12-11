
(function () {
  "use strict";

  const body = document.body;
  const languageButtons = document.querySelectorAll("[data-set-language]");
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".site-nav");

  const languageSwitch = document.querySelector(".language-switch");
  const themeButton = document.createElement("button");
  themeButton.type = "button";
  themeButton.className = "theme-toggle";
  themeButton.setAttribute("aria-pressed", "false");
  themeButton.innerHTML = '<span data-lang="zh">Q版风格</span><span data-lang="en">Q Style</span>';
  if (languageSwitch) languageSwitch.insertBefore(themeButton, languageSwitch.firstChild);

  const qThemeMediaRules = [];
  Array.from(document.styleSheets).forEach(function (styleSheet) {
    let rules;
    try {
      rules = Array.from(styleSheet.cssRules || []);
    } catch (error) {
      return;
    }

    const markerIndex = rules.findIndex(function (rule) {
      return rule.type === CSSRule.MEDIA_RULE && rule.cssText.indexOf("--paper-shadow: 5px 6px 0") !== -1;
    });
    if (markerIndex === -1) return;

    rules.slice(markerIndex).forEach(function (rule) {
      if (rule.type === CSSRule.MEDIA_RULE) {
        qThemeMediaRules.push({ rule: rule, mediaText: rule.media.mediaText });
      }
    });
  });

  function setQTheme(active) {
    const enabled = Boolean(active && qThemeMediaRules.length);
    qThemeMediaRules.forEach(function (item) {
      item.rule.media.mediaText = enabled ? item.mediaText : "not all";
    });
    body.classList.toggle("theme-q", enabled);
    document.documentElement.classList.toggle("theme-q", enabled);
    themeButton.classList.toggle("is-active", enabled);
    themeButton.setAttribute("aria-pressed", String(enabled));

    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) themeColor.setAttribute("content", enabled ? "#f5ecd9" : "#0b2f53");

    const favicon = document.querySelector('link[rel="icon"]');
    if (favicon) {
      favicon.setAttribute("href", enabled ? "./images/jw-chibi-mascot.png" : "./images/logo-ahnu.jpeg");
      favicon.setAttribute("type", enabled ? "image/png" : "image/jpeg");
    }

    try {
      localStorage.setItem("jw-theme-q-default-v3", String(enabled));
    } catch (error) {
      // Theme switching still works when storage is unavailable.
    }
  }

  let initialQTheme = true;
  try {
    initialQTheme = localStorage.getItem("jw-theme-q-default-v3") !== "false";
  } catch (error) {
    initialQTheme = true;
  }
  setQTheme(initialQTheme);

  themeButton.addEventListener("click", function () {
    setQTheme(!body.classList.contains("theme-q"));
  });

  const brand = document.querySelector(".brand");
  if (brand && !brand.querySelector(".brand-mascot")) {
    const mascot = document.createElement("img");
    mascot.className = "brand-mascot";
    mascot.src = "./images/jw-chibi-mascot.png";
    mascot.alt = "";
    mascot.setAttribute("aria-hidden", "true");
    brand.insertBefore(mascot, brand.firstChild);
  }

  const portraitWrap = document.querySelector(".portrait-wrap");
  if (portraitWrap && !portraitWrap.querySelector(".hero-mascot")) {
    const mascot = document.createElement("img");
    mascot.className = "hero-mascot";
    mascot.src = "./images/jw-chibi-mascot.png";
    mascot.alt = "";
    mascot.setAttribute("aria-hidden", "true");
    portraitWrap.appendChild(mascot);
  }

  function setLanguage(language) {
    const next = language === "en" ? "en" : "zh";
    body.classList.toggle("lang-en", next === "en");
    body.classList.toggle("lang-zh", next === "zh");
    document.documentElement.lang = next === "en" ? "en" : "zh-CN";
    languageButtons.forEach(function (button) {
      const active = button.dataset.setLanguage === next;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    try {
      localStorage.setItem("jw-language", next);
    } catch (error) {
      // Language switching still works when storage is unavailable.
    }
  }

  let initialLanguage = "zh";
  try {
    initialLanguage = localStorage.getItem("jw-language") || "zh";
  } catch (error) {
    initialLanguage = "zh";
  }
  setLanguage(initialLanguage);

  languageButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      setLanguage(button.dataset.setLanguage);
    });
  });

  if (menuButton && nav) {
    menuButton.addEventListener("click", function () {
      const open = nav.classList.toggle("is-open");
      menuButton.setAttribute("aria-expanded", String(open));
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        menuButton.setAttribute("aria-expanded", "false");
      });
    });
  }

  // ==========================================
  // Publication image mapping
  // ==========================================

  const paperImageMap = {
    "Preserve and Reconcile: Complementarity-Guided Tri-Stream Learning for PET-CT Lung Tumor Segmentation": "aaai2027-tricofuse.jpg",
    "RA-COD: Retrieval-Augmented Camouflaged Object Detection": "tip2026-ra-cod.jpg",
    "Du-CIPT: Dual Cross-Modal Interactive Pyramid Transformer for RGB-Thermal Salient Object Detection and Segmentation": "image2026-du-cipt.jpg",
    "SPP-SCL: Semi-Push-Pull Supervised Contrastive Learning for Image-Text Sentiment Analysis and Beyond": "aaai2026-spp-scl.jpg",
    "Boosting Foreground-Background Disentanglement for Camouflaged Object Detection": "tomm2025-fbd-net.jpg",
    "MambaCOD: Cross-modal Mamba Fusion Network with Adapter Tuning for RGB-D Camouflaged Object Detection": "prcv2025-mambacod.jpg",
    "Shift the Lens: Environment-Aware Unsupervised Camouflaged Object Detection": "cvpr2025-ease.jpg",
    "Beyond Single Images: Retrieval Self-Augmented Unsupervised Camouflaged Object Detection": "iccv2025-rise.jpg",
    "UpGen: Unleashing Potential of Foundation Models for Training-Free Camouflage Detection via Generative Models": "tip2025-upgen.jpg",
    "Large Coordinate Attention Network for Lightweight Image Super-Resolution": "eaai2025-lcan.jpg",
    "Transformer Fusion and Pixel-Level Contrastive Learning for RGB-D Salient Object Detection": "tmm2024-tpcl.jpg",
    "Weighted Dense Semantic Aggregation and Explicit Boundary Modeling for Camouflaged Object Detection": "sj2024-sae-net.jpg",
    "Lightweight Blueprint Residual Network for Single Image Super-Resolution": "eswa2024-lbrn.jpg",
    "FAClue: Exploring Frequency Clues by Adaptive Frequency-Attention for Deepfake Detection": "ccc2023-faclue.jpg",
    "FINet: Frequency Injection Network for Lightweight Camouflaged Object Detection": "spl2023-finet.jpg",
    "Mask-and-Edge Co-Guided Separable Network for Camouflaged Object Detection": "spl2023-mecs-net.jpg",
    "HGLNet: A Generic Hierarchical Global-Local Feature Fusion Network for Multi-Modal Classification": "icme2022-hglnet.jpg",
    "Visual Sentiment Classification via Low-Rank Regularization and Label Relaxation": "tcds2022-vsc.jpg"
  };

  // ==========================================
  // CCF ranking mapping
  // ==========================================

  const paperRankMap = {
    "Preserve and Reconcile: Complementarity-Guided Tri-Stream Learning for PET-CT Lung Tumor Segmentation": { zh: "CCF A", en: "CCF A" },
    "Depth-Assisted Mamba with Adapter Tuning for Rail Surface Defect Detection": { zh: "CCF C", en: "CCF C" },
    "RA-COD: Retrieval-Augmented Camouflaged Object Detection": { zh: "CCF A", en: "CCF A" },
    "Du-CIPT: Dual Cross-Modal Interactive Pyramid Transformer for RGB-Thermal Salient Object Detection and Segmentation": { zh: "CCF C", en: "CCF C" },
    "SPP-SCL: Semi-Push-Pull Supervised Contrastive Learning for Image-Text Sentiment Analysis and Beyond": { zh: "CCF A", en: "CCF A" },
    "Boosting Foreground-Background Disentanglement for Camouflaged Object Detection": { zh: "CCF B", en: "CCF B" },
    "MambaCOD: Cross-modal Mamba Fusion Network with Adapter Tuning for RGB-D Camouflaged Object Detection": { zh: "CCF C", en: "CCF C" },
    "Shift the Lens: Environment-Aware Unsupervised Camouflaged Object Detection": { zh: "CCF A", en: "CCF A" },
    "Beyond Single Images: Retrieval Self-Augmented Unsupervised Camouflaged Object Detection": { zh: "CCF A", en: "CCF A" },
    "UpGen: Unleashing Potential of Foundation Models for Training-Free Camouflage Detection via Generative Models": { zh: "CCF A", en: "CCF A" },
    "Large Coordinate Attention Network for Lightweight Image Super-Resolution": { zh: "CCF C", en: "CCF C" },
    "Transformer Fusion and Pixel-Level Contrastive Learning for RGB-D Salient Object Detection": { zh: "CCF A", en: "CCF A" },
    "Weighted Dense Semantic Aggregation and Explicit Boundary Modeling for Camouflaged Object Detection": { zh: "非 CCF · 中科院二区", en: "Non-CCF · CAS Q2" },
    "Lightweight Blueprint Residual Network for Single Image Super-Resolution": { zh: "CCF C", en: "CCF C" },
    "FAClue: Exploring Frequency Clues by Adaptive Frequency-Attention for Deepfake Detection": { zh: "非 CCF · EI", en: "Non-CCF · EI" },
    "FINet: Frequency Injection Network for Lightweight Camouflaged Object Detection": { zh: "CCF C", en: "CCF C" },
    "Mask-and-Edge Co-Guided Separable Network for Camouflaged Object Detection": { zh: "CCF C", en: "CCF C" },
    "HGLNet: A Generic Hierarchical Global-Local Feature Fusion Network for Multi-Modal Classification": { zh: "CCF B", en: "CCF B" },
    "Visual Sentiment Classification via Low-Rank Regularization and Label Relaxation": { zh: "非 CCF · 中科院三区", en: "Non-CCF · CAS Q3" }
  };

  // ==========================================
  // Publications page: paper images and ranks
  // ==========================================

  document.querySelectorAll(".publication-list .paper-card").forEach(function (paper) {
    const titleElement = paper.querySelector(".paper-title");
    if (!titleElement) return;

    const title = titleElement.textContent.replace(/\s+/g, " ").trim();
    const imageName = paperImageMap[title];
    const rank = paperRankMap[title];
    const pdfLink = Array.from(paper.querySelectorAll("a")).find(function (link) {
      return (link.getAttribute("href") || "").toLowerCase().endsWith(".pdf");
    });

    if (rank) {
      const badge = document.createElement("p");
      badge.className = "paper-rank";
      badge.innerHTML = '<span data-lang="zh">' + rank.zh + '</span><span data-lang="en">' + rank.en + "</span>";
      const venue = paper.querySelector(".paper-venue");
      (venue || titleElement).insertAdjacentElement("afterend", badge);
    }

    if (imageName) {
      const visual = document.createElement(pdfLink ? "a" : "div");
      visual.className = "paper-visual";

      if (pdfLink) {
        visual.href = pdfLink.getAttribute("href");
        visual.setAttribute("aria-label", "Open PDF preview: " + title);
      }

      const image = document.createElement("img");
      image.src = "./images/papers/" + imageName;
      image.alt = title + " paper preview";
      image.loading = "lazy";
      image.decoding = "async";
      visual.appendChild(image);
      paper.appendChild(visual);
      return;
    }

    const placeholder = document.createElement("div");
    placeholder.className = "paper-visual paper-visual--placeholder";
    placeholder.setAttribute("aria-label", title + " paper preview pending");
    placeholder.innerHTML = "<strong>Paper Preview</strong><small>Preview pending</small>";
    paper.appendChild(placeholder);
  });

  // ==========================================
  // Student and competition certificate images
  // ==========================================

  const separateCertificateGallery = document.querySelector(".certificate-showcase");
  if (separateCertificateGallery) separateCertificateGallery.remove();

  document.querySelectorAll(".achievement-list li, .student-list [data-certificate-images]").forEach(function (item) {
    const files = (item.dataset.certificateImages || "").split(",").map(function (file) {
      return file.trim();
    }).filter(Boolean);

    const titleElement = item.querySelector("strong");
    const title = titleElement ? titleElement.textContent.trim() : "student achievement";

    const copy = document.createElement("div");
    copy.className = "achievement-copy";

    while (item.firstChild) {
      copy.appendChild(item.firstChild);
    }

    const media = document.createElement("div");
    media.className = "achievement-media";

    files.forEach(function (file, index) {
      const link = document.createElement("a");
      link.href = "./images/certificates/" + file;
      link.target = "_blank";
      link.rel = "noopener";
      link.setAttribute("aria-label", "Open certificate " + (index + 1) + ": " + title);

      const image = document.createElement("img");
      image.src = link.href;
      image.alt = "Certificate " + (index + 1) + " for " + title;
      image.loading = "lazy";
      image.decoding = "async";

      // Show a placeholder if the certificate image cannot be loaded.
      image.onerror = function () {
        const placeholder = document.createElement("div");
        placeholder.className = "achievement-certificate-placeholder";
        placeholder.textContent = "证书图片待补充";
        link.replaceWith(placeholder);
      };

      link.appendChild(image);
      media.appendChild(link);
    });

    if (!files.length) {
      const placeholder = document.createElement("div");
      placeholder.className = "achievement-certificate-placeholder";
      placeholder.setAttribute("aria-label", title + " certificate image pending");
      placeholder.innerHTML = '<strong data-lang="zh">证书图片待补充</strong><strong data-lang="en">Certificate image pending</strong>';
      media.appendChild(placeholder);
      item.classList.add("certificate-pending");
    }

    item.classList.add("has-certificate");
    item.appendChild(copy);
    item.appendChild(media);
  });

  // ==========================================
  // Website visit counter
  // ==========================================

  const footerContainer = document.querySelector(".site-footer .container");

  if (footerContainer && !footerContainer.querySelector(".site-counts")) {
    const siteCounts = document.createElement("div");
    siteCounts.className = "site-counts";
    siteCounts.innerHTML =
      '<span id="busuanzi_container_site_pv">' +
      '<span data-lang="zh">本站总访问量：</span>' +
      '<span data-lang="en">Total visits: </span>' +
      '<span id="busuanzi_value_site_pv">1822</span>' +
      '<span data-lang="zh"> 次</span></span>&nbsp; | &nbsp;' +
      '<span id="busuanzi_container_site_uv">' +
      '<span data-lang="zh">本站访客数：</span>' +
      '<span data-lang="en">Visitors: </span>' +
      '<span id="busuanzi_value_site_uv">1373</span>' +
      '<span data-lang="zh"> 人</span></span>';

    footerContainer.appendChild(siteCounts);
  }

  if (!document.getElementById("busuanzi-counter-script")) {
    const counterScript = document.createElement("script");
    counterScript.id = "busuanzi-counter-script";
    counterScript.async = true;
    counterScript.src = "https://busuanzi.ibruce.info/busuanzi/2.3/busuanzi.pure.mini.js";
    document.body.appendChild(counterScript);
  }

  // ==========================================
  // Homepage: Recent news
  // Intentionally maintained manually in index.html.
  // Do NOT fetch or overwrite the news timeline.
  // ==========================================

  // ==========================================
  // Homepage: Recent publications
  // Automatically load the latest three published papers.
  // Under Review papers are excluded.
  // ==========================================

  const recentPaperList = document.querySelector(
    'section[aria-labelledby="papers-title"] .paper-list'
  );

  if (recentPaperList) {
    function loadPublicationsPage() {
      return fetch("./publications.html", { cache: "no-store" })
        .then(function (response) {
          if (!response.ok) {
            throw new Error("Unable to load publications.html");
          }
          return response.text();
        })
        .then(function (html) {
          return new DOMParser().parseFromString(html, "text/html");
        });
    }

    function isUnderReview(paper) {
      const text = paper.textContent || "";
      return /under[\s-]*review|在审|审稿中/i.test(text);
    }

    function addRecentPaperDecorations(paper) {
      const titleElement = paper.querySelector(".paper-title");
      if (!titleElement) return;

      const title = titleElement.textContent.replace(/\s+/g, " ").trim();
      const imageName = paperImageMap[title];
      const rank = paperRankMap[title];
      const venue = paper.querySelector(".paper-venue");

      const pdfLink = Array.from(paper.querySelectorAll("a")).find(function (link) {
        return (link.getAttribute("href") || "").toLowerCase().endsWith(".pdf");
      });

      // Add CCF / journal-ranking label when available.
      if (rank && venue && !paper.querySelector(".paper-rank")) {
        const badge = document.createElement("p");
        badge.className = "paper-rank";
        badge.innerHTML =
          '<span data-lang="zh">' + rank.zh + '</span>' +
          '<span data-lang="en">' + rank.en + "</span>";

        venue.insertAdjacentElement("afterend", badge);
      }

      // Add the paper preview image when a mapping exists.
      if (!paper.querySelector(".paper-visual")) {
        const visual = document.createElement(pdfLink ? "a" : "div");
        visual.className = "paper-visual";

        if (pdfLink) {
          visual.href = pdfLink.getAttribute("href");
          visual.setAttribute("aria-label", "Open PDF preview: " + title);
        }

        if (imageName) {
          const image = document.createElement("img");
          image.src = "./images/papers/" + imageName;
          image.alt = title + " paper preview";
          image.loading = "lazy";
          image.decoding = "async";
          visual.appendChild(image);
        } else {
          visual.classList.add("paper-visual--placeholder");

          const label = document.createElement("strong");
          label.textContent = "Paper Preview";

          const note = document.createElement("small");
          note.textContent = "Preview pending";

          visual.appendChild(label);
          visual.appendChild(note);
        }

        paper.appendChild(visual);
      }
    }

    loadPublicationsPage()
      .then(function (publicationsDocument) {
        const papers = Array.from(
          publicationsDocument.querySelectorAll(
            ".publication-list .paper-card"
          )
        )
          .map(function (paper, index) {
            const year = Number(paper.dataset.paperYear);

            if (!year || isUnderReview(paper)) {
              return null;
            }

            return {
              year: year,
              order: index,
              element: paper
            };
          })
          .filter(Boolean)
          .sort(function (first, second) {
            return second.year - first.year || first.order - second.order;
          })
          .slice(0, 3);

        // If no eligible papers are found, keep the fallback cards in index.html.
        if (!papers.length) return;

        const fragment = document.createDocumentFragment();

        papers.forEach(function (item) {
          const card = item.element.cloneNode(true);
          card.classList.add("paper-card");

          addRecentPaperDecorations(card);
          fragment.appendChild(card);
        });

        recentPaperList.replaceChildren(fragment);
      })
      .catch(function (error) {
        // Keep the manually authored fallback cards in index.html
        // if publications.html cannot be fetched.
        console.warn("Unable to update recent publications:", error);
      });
  }

  // ==========================================
  // Publications page filters
  // ==========================================

  const filterButtons = document.querySelectorAll("[data-publication-filter]");
  const papers = document.querySelectorAll("[data-paper-year]");

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const filter = button.dataset.publicationFilter;

      filterButtons.forEach(function (item) {
        item.classList.toggle("is-active", item === button);
      });

      papers.forEach(function (paper) {
        paper.hidden = filter !== "all" && paper.dataset.paperYear !== filter;
      });
    });
  });

})();
