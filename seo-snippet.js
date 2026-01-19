// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.danrowemusic.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.danrowemusic.com/","title_tag":"Songwriter Composer & Arranger | Dan Rowe Music","meta_description":"Singer-songwriter, composer and educator offering original vocal songs, vocal cover arrangements, piano solos, concert band charts and music education in Seattle."},{"page_url":"https://www.danrowemusic.com/music","title_tag":"Original Vocal Songs & Songwriter | Dan Rowe Music","meta_description":"Original vocal songs by Dan Rowe — songwriter, composer and performer. Hear piano-driven originals and library pieces for media and licensing."},{"page_url":"https://www.danrowemusic.com/vocal-covers","title_tag":"Vocal Cover Songs & Arrangements | Dan Rowe Music","meta_description":"Vocal cover song arrangements by Dan Rowe — unique vocal arrangements and performances blending piano and ensemble textures."},{"page_url":"https://www.danrowemusic.com/concert-band-music","title_tag":"Concert Band & Jazz Band Charts | Dan Rowe Music","meta_description":"Original concert band arrangements and jazz band charts by Dan Rowe, featuring vocals and bass — educational and performance-ready scores."},{"page_url":"https://www.danrowemusic.com/musicmandan-music-school","title_tag":"Music Education Seattle & Lessons | Dan Rowe Music","meta_description":"Private and small-group trumpet, piano and jazz lessons in North Seattle. 35 years teaching experience — beginner to advanced."},{"page_url":"https://www.danrowemusic.com/jazz-band-music","title_tag":"Concert Band Music & Charts | Dan Rowe Music","meta_description":"Original concert band songs and arrangements for school and community ensembles by composer Dan Rowe. Performance-ready scores for bands."},{"page_url":"https://www.danrowemusic.com/wide-open-skies","title_tag":"Piano Solos & Solo Piano Music | Dan Rowe Music","meta_description":"Original piano solos by Dan Rowe — expressive solo piano pieces suitable for recitals, recordings, and licensing."},{"page_url":"https://www.danrowemusic.com/music-library","title_tag":"Music Production Cues & Library | Dan Rowe Music","meta_description":"Production music cues and library tracks for media. Custom cues available. Composer and producer Dan Rowe provides licensing-ready pieces."},{"page_url":"https://www.danrowemusic.com/videos","title_tag":"Videos Featuring Original Music | Dan Rowe Music","meta_description":"Self-produced videos showcasing Dan Rowe's original scores and performances including tributes, time-lapses and student ensemble recordings."},{"page_url":"https://www.danrowemusic.com/hamilton-international-middle-school","title_tag":"Hamilton Middle School Bands & Recordings | Dan Rowe Music","meta_description":"Archive of recordings from Hamilton International Middle School bands directed by Dan Rowe, including symphonic and jazz band performances."}],"keywords":["Dan Rowe Music","Vocal Cover Songs","Original Vocal Songs","Music Arrangements","Music Education Seattle","Songwriter Composer","Piano Solos","Concert Band Music","Music Production Cues","Dan Rowe Performer","Jazz Band Charts","Brass Quintets"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Dan Rowe",
  "url": "https://www.danrowemusic.com/",
  "telephone": "206-851-6141",
  "email": "dgrowe2@comcast.net",
  "description": "Dan Rowe — Songwriter, composer, arranger, performer and educator. Former music educator with over 30 years experience now offering original songs, arrangements, recordings, videos, and private and small-group music lessons (trumpet and piano) in North Seattle.",
  "image": "https://static.wixstatic.com/media/9a215c183eae4178b054d417d878f870.jpg/v1/fill/w_939,h_626,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Piano%20B%26W.jpg",
  "areaServed": "North Seattle",
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Music Lessons and Programs",
    "url": "https://www.danrowemusic.com/musicmandan-music-school",
    "itemListElement": [
      {
        "@type": "Offer",
        "name": "Private Lessons - 40 minutes",
        "url": "https://www.danrowemusic.com/musicmandan-music-school",
        "price": "40.00",
        "priceCurrency": "USD",
        "description": "Private trumpet or piano lesson, 40 minutes. Rate listed on site: $40 for 40 minute lessons."
      },
      {
        "@type": "Offer",
        "name": "Private Lessons - 60 minutes",
        "url": "https://www.danrowemusic.com/musicmandan-music-school",
        "price": "60.00",
        "priceCurrency": "USD",
        "description": "Private trumpet or piano lesson, 60 minutes. Rate listed on site: $60 for an hour lesson."
      },
      {
        "@type": "Offer",
        "name": "Small Beginner Group Lessons",
        "url": "https://www.danrowemusic.com/musicmandan-music-school",
        "price": "20.00",
        "priceCurrency": "USD",
        "description": "Small beginner group lessons (45 minutes) for beginning flute, clarinet, alto sax, trumpet and trombone; $20 per student. Typical group size 3-5 students."
      },
      {
        "@type": "Offer",
        "name": "North Seattle Youth Jazz Combo",
        "url": "https://www.danrowemusic.com/musicmandan-music-school",
        "price": "15.00",
        "priceCurrency": "USD",
        "description": "Beginner to intermediate jazz combo meeting once a week for 1.5 hours; fee $15 per student per session."
      }
    ]
  },
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "206-851-6141",
    "contactType": "customer service",
    "email": "dgrowe2@comcast.net"
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
