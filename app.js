/* Original, local-only promotional interactions. No application API or storage. */
(() => {
  "use strict";
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [
    ...scope.querySelectorAll(selector),
  ];
  const icons = {
    book: '<path d="M12 5c-3-2-6-2-9-1v15c3-1 6-1 9 1 3-2 6-2 9-1V4c-3-1-6-1-9 1Z"/><path d="M12 5v15"/>',
    arrow: '<path d="M19 12H5m6-6-6 6 6 6"/>',
    pause: '<path d="M8 5v14M16 5v14"/>',
    play: '<path d="m8 4 12 8-12 8Z"/>',
    globe:
      '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18M5 7h14M5 17h14"/>',
    panels:
      '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16M15 4v16"/>',
    search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
    folder:
      '<path d="M3 6a2 2 0 0 1 2-2h4l2 3h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>',
    chevron: '<path d="m5 9 7 7 7-7"/>',
    bookmark: '<path d="M6 4h12v17l-6-4-6 4Z"/>',
    note: '<path d="M15 4H5v16h14V10M13 11l7-7 2 2-7 7-3 1Z"/><path d="M8 16h7"/>',
    person:
      '<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M20 4l-1.5 1.5m-13 13L4 20"/>',
    moon: '<path d="M20.5 13.5A9 9 0 0 1 10.5 3a9 9 0 1 0 10 10.5Z"/>',
    calendar:
      '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18M7 14h2m3 0h2m3 0h1M7 17h2m3 0h2"/>',
    dictionary:
      '<path d="M5 3h14v18H5a2 2 0 0 1 0-4h14M5 3a2 2 0 0 0-2 2v14M8 12l3-6 3 6M9 10h4"/>',
    repeat: '<path d="M3 8h15l-4-4m4 4-4 4M21 16H6l4 4m-4-4 4-4"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7v.1"/>',
    history: '<path d="M3 11a9 9 0 1 1 2 7M3 4v7h7M12 7v5l3 2"/>',
    link: '<path d="m9 15 6-6m-6 9-2 2a4 4 0 0 1-6-6l5-5a4 4 0 0 1 6 0m0-3 2-2a4 4 0 0 1 6 6l-5 5a4 4 0 0 1-6 0"/>',
    share:
      '<circle cx="18" cy="4" r="3"/><circle cx="5" cy="12" r="3"/><circle cx="18" cy="20" r="3"/><path d="m8 10 7-4m-7 8 7 4"/>',
    close: '<path d="m5 5 14 14M19 5 5 19"/>',
    highlighter: '<path d="m14 3 7 7-9 9-7-7ZM7 14l-4 4 3 3 4-4M2 23h15"/>',
    backup:
      '<path d="M7 17H5a4 4 0 0 1-.5-8 7 7 0 0 1 13-2A5 5 0 0 1 19 17h-2M12 22V11m-4 4 4-4 4 4"/>',
    display:
      '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M12 17v4m-5 0h10M7 7h10M7 11h6"/>',
    keyboard:
      '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M6 9h.1m4 0h.1m4 0h.1m4 0h.1M6 12h.1m4 0h.1m4 0h.1m4 0h.1M7 15h10"/>',
    measure:
      '<path d="m3 16 13-13 5 5L8 21ZM6 13l2 2m1-5 3 3m0-6 2 2m1-5 3 3"/>',
    sparkle: '<path d="m12 2 3 7 7 3-7 3-3 7-3-7-7-3 7-3ZM20 2v4m-2-2h4"/>',
    refresh:
      '<path d="M20 8a8 8 0 0 0-14-3L3 8m0-6v6h6M4 16a8 8 0 0 0 14 3l3-3m0 6v-6h-6"/>',
    list: '<path d="M9 5h12M9 12h12M9 19h12M3 5h1M3 12h1M3 19h1"/>',
    quote: '<path d="M4 7h6v7H5c0 3 1 4 3 5M14 7h6v7h-5c0 3 1 4 3 5"/>',
  };
  function icon(name) {
    return `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${icons[name] || icons.book}</svg>`;
  }
  function paintIcons(scope = document) {
    $$("[data-icon]", scope).forEach((el) => {
      el.innerHTML = icon(el.dataset.icon);
    });
  }
  paintIcons();
  const toast = $("#toast");
  let toastTimer;
  function inform(message) {
    clearTimeout(toastTimer);
    toast.textContent = message;
    toast.classList.add("visible");
    toastTimer = setTimeout(() => toast.classList.remove("visible"), 4000);
  }

  // These are screenshots of the existing app, never a separate invented reader UI.
  const screenNames = {
    reading: "קורא בראשית",
    home: "דף הבית וזמני היום",
    search: "חיפוש במדגם",
  };
  const allShots = [];
  for (const device of ["desktop", "mobile"])
    for (const theme of ["light", "dark"])
      for (const screen of ["reading", "home", "search"]) {
        const title = `${screenNames[screen]} · ${device === "desktop" ? "מחשב" : "נייד"} · תצוגה ${theme === "light" ? "בהירה" : "כהה"}`;
        allShots.push({
          device,
          theme,
          screen,
          title,
          src: `./assets/actual-${device}-${screen}-${theme}.jpg`,
          alt: `צילום אמיתי של זיתא המקומית בפיתוח: ${title}. התוכן מתוך מדגם מאושר, לא רשימת המאגר.`,
        });
      }
  let activeView = "reading";
  let activeDevice = window.innerWidth < 700 ? "mobile" : "desktop";
  let activeTheme = "light";
  function selectedShot() {
    return allShots.find(
      (shot) =>
        shot.screen === activeView &&
        shot.device === activeDevice &&
        shot.theme === activeTheme,
    );
  }
  function renderInterface() {
    const shot = selectedShot();
    $("#product-demo").dataset.theme = activeTheme;
    $("#product-demo").dataset.device = activeDevice;
    $("#interface-image").src = shot.src;
    $("#interface-image").alt = shot.alt;
    $("#interface-image").width = activeDevice === "desktop" ? 1440 : 390;
    $("#interface-image").height = activeDevice === "desktop" ? 960 : 884;
    $("#interface-description").textContent = shot.title;
    $("#interface-enlarge").setAttribute(
      "aria-label",
      `הגדלת הצילום: ${shot.title}`,
    );
    $$("[data-view]").forEach((button) => {
      const active = button.dataset.view === activeView;
      button.setAttribute("aria-selected", String(active));
      button.tabIndex = active ? 0 : -1;
    });
    $("#interface-screen").setAttribute("aria-labelledby", `tab-${activeView}`);
    $$("button[data-device]").forEach((button) =>
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.device === activeDevice),
      ),
    );
    $("#demo-theme").setAttribute(
      "aria-label",
      `הצג צילום בתצוגה ${activeTheme === "light" ? "כהה" : "בהירה"}`,
    );
    $("#demo-theme .theme-word").textContent =
      activeTheme === "light" ? "כהה" : "בהיר";
    $("#demo-theme [data-icon]").innerHTML = icon(
      activeTheme === "light" ? "moon" : "sun",
    );
  }
  function wireArrowTabs(selector, callback) {
    const tabs = $$(selector);
    tabs.forEach((tab, index) =>
      tab.addEventListener("keydown", (event) => {
        if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key))
          return;
        event.preventDefault();
        const targetIndex =
          event.key === "Home"
            ? 0
            : event.key === "End"
              ? tabs.length - 1
              : (index + (event.key === "ArrowLeft" ? 1 : -1) + tabs.length) %
                tabs.length;
        tabs[targetIndex].focus();
        callback(tabs[targetIndex]);
      }),
    );
  }
  $$("[data-view]").forEach((button) =>
    button.addEventListener("click", () => {
      activeView = button.dataset.view;
      renderInterface();
    }),
  );
  wireArrowTabs("[data-view]", (button) => {
    activeView = button.dataset.view;
    renderInterface();
  });
  $$("button[data-device]").forEach((button) =>
    button.addEventListener("click", () => {
      activeDevice = button.dataset.device;
      renderInterface();
    }),
  );
  $("#demo-theme").addEventListener("click", () => {
    activeTheme = activeTheme === "light" ? "dark" : "light";
    renderInterface();
  });
  $("#interface-enlarge").addEventListener("click", () =>
    openScreenshot(selectedShot()),
  );
  renderInterface();

  const tools = {
    daily: [
      "לוח עברי, מועדים וזמני היום לפי תאריך, מקום ושיטת חישוב.",
      "היום שלכם",
      "במבט אחד",
      "לוח עברי",
      "זמני היום",
      "זמן ומקום",
      "sun",
    ],
    study: [
      "מחזורי לימוד, שניים מקרא ומילון — כלים שעוזרים להתמיד ולהבין.",
      "עוד צעד",
      "בכל יום",
      "שניים מקרא",
      "מחזורי לימוד",
      "מילון עברי",
      "book",
    ],
    world: [
      "מידות ושיעורים, מולד הירח, כדור הארץ ומערכת השמש — מבט נוסף על הזמן והמקום.",
      "זמן ומקום",
      "לגלות ולהבין",
      "מולד הירח",
      "מידות ושיעורים",
      "מערכת השמש",
      "globe",
    ],
  };
  function setTool(button) {
    $$("[data-tool]").forEach((tab) => {
      tab.setAttribute("aria-selected", String(tab === button));
      tab.tabIndex = tab === button ? 0 : -1;
    });
    const [copy, title, subtitle, one, two, three, coreIcon] =
      tools[button.dataset.tool];
    $("#tool-description").textContent = copy;
    $("#tool-description").setAttribute("aria-labelledby", button.id);
    $("#orbit-core-title").textContent = title;
    $("#orbit-core-subtitle").textContent = subtitle;
    $("#orbit-tag-one").textContent = one;
    $("#orbit-tag-two").textContent = two;
    $("#orbit-tag-three").textContent = three;
    $(".orbit-core [data-icon]").innerHTML = icon(coreIcon);
  }
  $("#tool-description").setAttribute("role", "tabpanel");
  $("#tool-description").tabIndex = 0;
  $$("[data-tool]").forEach((button) => {
    button.id = `tool-tab-${button.dataset.tool}`;
    button.setAttribute("aria-controls", "tool-description");
    button.addEventListener("click", () => setTool(button));
  });
  wireArrowTabs("[data-tool]", setTool);
  setTool($("[data-tool=daily]"));
  const capabilities = [
    [
      "library",
      "book",
      "ספרייה תורנית מסודרת",
      "ספרים לפי תחומים וקטגוריות, עץ ספרייה ופרטי ספר במרחק נגיעה.",
    ],
    [
      "library",
      "person",
      "מחברים וביוגרפיות",
      "להכיר את המחבר, כינוייו, חיבוריו והקשרים שבין הספרים.",
    ],
    [
      "library",
      "panels",
      "פירושים ותרגומים",
      "חלוניות עיון לצד הטקסט ומעבר בין מפרשים ותרגומים.",
    ],
    [
      "library",
      "link",
      "מקורות וקשרים",
      "מעבר בין ציטוט למקור, הפניות מקושרות ועיון בהקשר.",
    ],
    [
      "search",
      "search",
      "חיפוש מתקדם",
      "מילים וביטויים, הגדרות חיפוש וסינון לפי ספרים ותחומים.",
    ],
    [
      "search",
      "list",
      "תוכן עניינים והפניות",
      "לנווט בפרקי הספר ולהגיע אל מראה המקום המבוקש.",
    ],
    [
      "search",
      "quote",
      "תוצאות עם הקשר",
      "לקרוא סביב ההתאמה ולפתוח את הספר במקום המתאים.",
    ],
    [
      "search",
      "sparkle",
      "הרחבות חיפוש חכם",
      "כיוון לחיפוש סמנטי ומשולב, בכפוף לזמינות התוספים והחיבורים.",
    ],
    [
      "personal",
      "panels",
      "כרטיסיות וסביבות",
      "ספרים וחיפושים פתוחים יחד, במרחבים המתאימים לכל לימוד.",
    ],
    [
      "personal",
      "highlighter",
      "הדגשות והערות",
      "לסמן מה חשוב, לכתוב מחשבה ולחזור אליה ליד המקור.",
    ],
    [
      "personal",
      "folder",
      "מועדפים והיסטוריה",
      "תיקיות אישיות, ספרים אחרונים וחזרה למקומות שהשארתם פתוחים.",
    ],
    [
      "personal",
      "backup",
      "גיבוי ושחזור",
      "ייצוא ושחזור של המרחב האישי; חיבור לענן בכפוף לתמיכה ולזמינות.",
    ],
    [
      "tools",
      "calendar",
      "לוח עברי וזמני היום",
      "תאריכים, מועדים וזמנים בהתאם למיקום ולהעדפות החישוב.",
    ],
    [
      "tools",
      "repeat",
      "מחזורי לימוד",
      "הלימוד היומי ושניים מקרא — כדי להמשיך, יום אחר יום.",
    ],
    [
      "tools",
      "dictionary",
      "מילון ומידות",
      "פירושי מילים, מידות ושיעורים מתוך סביבת הלימוד.",
    ],
    [
      "tools",
      "globe",
      "שמיים, זמן ומקום",
      "מולד הירח, כדור הארץ, מערכת השמש ומונה לחורבן המקדש.",
    ],
    [
      "tools",
      "display",
      "תצוגה בדרך שלכם",
      "ערכת צבעים בהירה או כהה, גופנים, גדלים ופריסת חלוניות.",
    ],
    [
      "tools",
      "grid",
      "דף בית אישי",
      "ווידג׳טים וכלי יום יום שמסדרים את שולחן הלימוד שלכם.",
    ],
    [
      "tools",
      "keyboard",
      "קיצורים ונוחות שימוש",
      "שליטה במקלדת, התאמה למכשירים והעתקת טקסט עם מראה מקום.",
    ],
    [
      "tools",
      "refresh",
      "ספרייה שמתעדכנת",
      "ניהול עדכוני תוכנה ומאגר, עם מעקב אחר מקור וגרסה.",
    ],
    [
      "tools",
      "sparkle",
      "הרחבות ייעודיות",
      "סידור מותאם וכלי ציטוטי תלמוד הם כיווני הרחבה המותנים בהשלמת רכיבים ובזמינותם.",
    ],
    [
      "library",
      "list",
      "לכל ספר, דרכי עיון",
      "תוכן עניינים, מבנים חלופיים ופרטי מהדורה לפי הנתונים הזמינים בספר.",
    ],
    [
      "tools",
      "display",
      "קריאה לפי ההעדפה שלכם",
      "ניקוד, טעמים, מרווחי שורה והגדרות תצוגה המתאימות לסוג הטקסט.",
    ],
    [
      "search",
      "link",
      "מהלימוד אל השיתוף",
      "קישורים למראי מקום, ניווט מתוך הפניות וחיפוש בספרי מחבר או בפרק.",
    ],
  ];
  const filterStatus = document.createElement("span");
  filterStatus.className = "sr-only";
  filterStatus.setAttribute("role", "status");
  $(".capability-filters").after(filterStatus);
  function filterCapabilities(category) {
    $$("[data-filter]").forEach((button) => {
      const active = button.dataset.filter === category;
      button.classList.toggle("selected", active);
      button.setAttribute("aria-pressed", String(active));
    });
    const entries = capabilities.filter(
      ([family]) => category === "all" || family === category,
    );
    $("#capability-grid").replaceChildren(
      ...entries.map(([, symbol, title, copy], index) => {
        const card = document.createElement("article");
        card.className = "capability-card";
        card.style.animationDelay = `${index * 20}ms`;
        const span = document.createElement("span");
        span.dataset.icon = symbol;
        span.innerHTML = icon(symbol);
        const heading = document.createElement("h3");
        heading.textContent = title;
        const p = document.createElement("p");
        p.textContent = copy;
        card.append(span, heading, p);
        return card;
      }),
    );
    filterStatus.textContent = `מוצגות ${entries.length} יכולות`;
  }
  $$("[data-filter]").forEach((button) =>
    button.addEventListener("click", () =>
      filterCapabilities(button.dataset.filter),
    ),
  );
  filterCapabilities("all");

  const about = $("#about-dialog");
  $$("[data-about]").forEach((button) =>
    button.addEventListener("click", () => about.showModal()),
  );
  $(".dialog-close", about).addEventListener("click", () => about.close());
  const galleryButtons = $$("[data-gallery]");
  const lightbox = document.createElement("dialog");
  lightbox.className = "gallery-lightbox";
  lightbox.id = "gallery-lightbox";
  lightbox.setAttribute("aria-labelledby", "gallery-lightbox-title");
  lightbox.innerHTML = `<button class="dialog-close icon-button" aria-label="סגור צילום">${icon("close")}</button><div class="gallery-lightbox-header"><div><h2 id="gallery-lightbox-title"></h2><p>צילום אמיתי מהגרסה המקומית של זיתא · בפיתוח</p></div></div><img alt="" /><div class="gallery-lightbox-footer"><div class="gallery-controls"><button type="button" data-gallery-prev aria-label="הצילום הקודם">→ הקודם</button><button type="button" data-gallery-next aria-label="הצילום הבא">הבא ←</button></div><span class="gallery-counter" aria-live="polite"></span><p>מדגם מאושר בלבד, לא רשימת המאגר. המסכים והיכולות ממשיכים להתפתח.</p></div>`;
  document.body.append(lightbox);
  let galleryIndex = 0;
  function showGalleryImage(index) {
    galleryIndex = (index + allShots.length) % allShots.length;
    const shot = allShots[galleryIndex];
    $("img", lightbox).src = shot.src;
    $("img", lightbox).alt = shot.alt;
    $("#gallery-lightbox-title").textContent = shot.title;
    $(".gallery-counter", lightbox).textContent =
      `${galleryIndex + 1} מתוך ${allShots.length}`;
  }
  function openScreenshot(shot) {
    showGalleryImage(allShots.indexOf(shot));
    lightbox.showModal();
  }
  galleryButtons.forEach((button) =>
    button.addEventListener("click", () => {
      const image = $("img", button);
      openScreenshot(
        allShots.find((shot) => image.getAttribute("src") === shot.src),
      );
    }),
  );
  $(".dialog-close", lightbox).addEventListener("click", () =>
    lightbox.close(),
  );
  $("[data-gallery-prev]").addEventListener("click", () =>
    showGalleryImage(galleryIndex - 1),
  );
  $("[data-gallery-next]").addEventListener("click", () =>
    showGalleryImage(galleryIndex + 1),
  );
  lightbox.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      showGalleryImage(galleryIndex + (event.key === "ArrowLeft" ? 1 : -1));
    }
  });
  [about, lightbox].forEach((dialog) =>
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) {
        const box = dialog.getBoundingClientRect();
        if (
          event.clientX < box.left ||
          event.clientX > box.right ||
          event.clientY < box.top ||
          event.clientY > box.bottom
        )
          dialog.close();
      }
    }),
  );
  $("#share-page").addEventListener("click", async () => {
    const url = new URL(location.href);
    url.hash = "";
    try {
      if (navigator.share) {
        await navigator.share({
          title: "זיתא — מרחב ללימוד",
          text: "הכירו את זיתא: עולם של תורה, מרחב אחד ללימוד.",
          url: url.href,
        });
      } else if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(url.href);
        inform("הקישור לזיתא הועתק. אפשר לשתף אותו.");
      } else {
        inform("אפשר להעתיק את כתובת העמוד משורת הכתובת ולשתף.");
      }
    } catch (error) {
      if (error.name !== "AbortError")
        inform("אפשר להעתיק את כתובת העמוד משורת הכתובת ולשתף.");
    }
  });
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let motionPaused = reduceMotion.matches;
  function applyMotion() {
    document.documentElement.classList.toggle("motion-paused", motionPaused);
    $(".motion-toggle").setAttribute("aria-pressed", String(motionPaused));
    $(".motion-toggle").setAttribute(
      "aria-label",
      motionPaused ? "הפעל תנועה דקורטיבית" : "עצור תנועה דקורטיבית",
    );
    $(".motion-toggle").title = motionPaused ? "הפעלת תנועה" : "עצירת תנועה";
    $(".motion-toggle [data-icon]").innerHTML = icon(
      motionPaused ? "play" : "pause",
    );
  }
  $(".motion-toggle").addEventListener("click", () => {
    motionPaused = !motionPaused;
    applyMotion();
  });
  reduceMotion.addEventListener("change", (event) => {
    motionPaused = event.matches;
    applyMotion();
  });
  applyMotion();
  if ("IntersectionObserver" in window && !reduceMotion.matches) {
    document.documentElement.classList.add("motion-ready");
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.1 },
    );
    $$(".reveal").forEach((el) => observer.observe(el));
  }
  let scrollQueued = false;
  function updateProgress() {
    const range = document.documentElement.scrollHeight - window.innerHeight;
    $(".scroll-progress span").style.transform =
      `scaleX(${range > 0 ? window.scrollY / range : 0})`;
    scrollQueued = false;
  }
  window.addEventListener(
    "scroll",
    () => {
      if (!scrollQueued) {
        scrollQueued = true;
        requestAnimationFrame(updateProgress);
      }
    },
    { passive: true },
  );
  updateProgress();
})();
