(() => {
  "use strict";

  const SUPABASE_URL = "https://jeruxxzmruompbiqlhuc.supabase.co";
  const PUBLISHABLE_KEY = "sb_publishable_eJ2B3hpHDkXZpOiM7LfdOw_cO-1fimq";
  const GLOBAL_PAGE = "__global__";
  const client = typeof supabaseClient !== "undefined"
    ? supabaseClient
    : (window.supabase?.createClient
        ? window.supabase.createClient(SUPABASE_URL, PUBLISHABLE_KEY)
        : null);

  if (!client) {
    console.error("UNKNOWN editor: Supabase client not found.");
    return;
  }

  const pagePath = (() => {
    const last = location.pathname.split("/").filter(Boolean).pop();
    return last && last.includes(".") ? last : "index.html";
  })();
  const languageSelect = document.getElementById("language");
  const currentLang = () => languageSelect?.value || localStorage.getItem("unknown-language") || "en";

  const labels = {
    en: {
      edit: "Edit site", stop: "Finish editing", themes: "Themes", title: "Choose a site theme",
      hint: "Preview a theme, then save it for the entire UNKNOWN website.", saveTheme: "Save theme for everyone",
      saved: "Theme saved across the site", saveFailed: "Could not save theme", preview: "Preview only — not published yet",
      cancel: "Cancel", textTitle: "Edit text and appearance", textHint: "Choose a text item to edit it.",
      text: "Text", color: "Text color", size: "Font size", reset: "Reset appearance", save: "Save changes",
      textSaved: "Changes saved", error: "Save failed", midnight: "Midnight", evergreen: "Evergreen",
      crimson: "Crimson", ocean: "Ocean", ivory: "Ivory", amethyst: "Amethyst", graphite: "Graphite", solar: "Solar Gold", eidfitr: "Eid al-Fitr", eidadha: "Eid al-Adha", ramadan: "Ramadan", christmas: "Christmas", halloween: "Halloween", october: "6 October"
    },
    ar: {
      edit: "تعديل الموقع", stop: "إنهاء التعديل", themes: "الثيمات", title: "اختار شكل الموقع",
      hint: "جرّب أي ثيم، وبعدها احفظه لتطبيقه على موقع UNKNOWN بالكامل.", saveTheme: "حفظ الثيم لكل الموقع",
      saved: "تم حفظ الثيم على الموقع كله", saveFailed: "تعذّر حفظ الثيم", preview: "معاينة فقط — لم يتم النشر بعد",
      cancel: "إلغاء", textTitle: "تعديل النص والشكل", textHint: "اختار أي نص في الصفحة لتعديله.",
      text: "النص", color: "لون النص", size: "حجم الخط", reset: "إرجاع الشكل الأصلي", save: "حفظ التغييرات",
      textSaved: "تم حفظ التغييرات", error: "فشل الحفظ", midnight: "منتصف الليل", evergreen: "الأخضر الشتوي",
      crimson: "القرمزي", ocean: "المحيط", ivory: "العاجي", amethyst: "الجمشت", graphite: "الجرافيت", solar: "الذهبي", eidfitr: "عيد الفطر", eidadha: "عيد الأضحى", ramadan: "رمضان", christmas: "كريسماس", halloween: "هالوين", october: "6 أكتوبر"
    },
    ru: {
      edit: "Редактировать сайт", stop: "Завершить редактирование", themes: "Темы", title: "Выберите тему сайта",
      hint: "Предпросмотр темы, затем сохраните её для всего сайта UNKNOWN.", saveTheme: "Сохранить тему для всех",
      saved: "Тема сохранена для всего сайта", saveFailed: "Не удалось сохранить тему", preview: "Предпросмотр — ещё не опубликовано",
      cancel: "Отмена", textTitle: "Изменить текст и оформление", textHint: "Выберите текст на странице.",
      text: "Текст", color: "Цвет текста", size: "Размер шрифта", reset: "Сбросить оформление", save: "Сохранить изменения",
      textSaved: "Изменения сохранены", error: "Не удалось сохранить", midnight: "Полночь", evergreen: "Хвойная",
      crimson: "Бордовая", ocean: "Океан", ivory: "Слоновая кость", amethyst: "Аметист", graphite: "Графит", solar: "Золото", eidfitr: "Ид аль-Фитр", eidadha: "Ид аль-Адха", ramadan: "Рамадан", christmas: "Рождество", halloween: "Хэллоуин", october: "6 октября"
    }
  };
  const words = () => labels[currentLang()] || labels.en;

  // Each theme changes the shared design tokens used by every page.
  const THEMES = [
    { id: "midnight", colors: { bg: "#080A10", surface: "#111722", surface2: "#182130", text: "#F1F4FA", muted: "#9BA8B9", accent: "#C5D2E3", accentText: "#101722", border: "#2A3749", glow: "#526A8E" } },
    { id: "evergreen", colors: { bg: "#07130F", surface: "#0D2119", surface2: "#142D20", text: "#F7F3E9", muted: "#B1BCAE", accent: "#D8B66A", accentText: "#17120A", border: "#31543A", glow: "#214832" } },
    { id: "crimson", colors: { bg: "#170B10", surface: "#27131B", surface2: "#351B26", text: "#F9EEF1", muted: "#C2A7AF", accent: "#E0A2B0", accentText: "#241018", border: "#59313F", glow: "#8E354F" } },
    { id: "ocean", colors: { bg: "#061522", surface: "#0C2638", surface2: "#12344B", text: "#EAF7FF", muted: "#A5C1D1", accent: "#62CBE0", accentText: "#06202B", border: "#28536A", glow: "#17617C" } },
    { id: "ivory", colors: { bg: "#F1EBDD", surface: "#FFF9EE", surface2: "#E8DDCA", text: "#29231D", muted: "#76695B", accent: "#8D4336", accentText: "#FFFFFF", border: "#D0BEA5", glow: "#D6B18A" } },
    { id: "amethyst", colors: { bg: "#120D20", surface: "#211832", surface2: "#2D2045", text: "#F4EEFF", muted: "#B8AACD", accent: "#C4A5FF", accentText: "#1D1131", border: "#47345F", glow: "#6D4BA1" } },
    { id: "graphite", colors: { bg: "#171A1E", surface: "#232A30", surface2: "#2C353D", text: "#F0F3F5", muted: "#AAB4BC", accent: "#A9C6D8", accentText: "#101A20", border: "#46535D", glow: "#4D6A7C" } },
    { id: "solar", colors: { bg: "#141109", surface: "#242012", surface2: "#332C18", text: "#FFF8E6", muted: "#C8BA93", accent: "#F2C75C", accentText: "#241A05", border: "#66552D", glow: "#80621E" } },
    { id: "eidfitr", colors: { bg: "#FFF7E8", surface: "#FFFFFF", surface2: "#FBE8C7", text: "#49351F", muted: "#8B7458", accent: "#D99B35", accentText: "#271A0A", border: "#EAD4AE", glow: "#F2C66D" } },
    { id: "eidadha", colors: { bg: "#F0F6EC", surface: "#FFFFFF", surface2: "#DFEBDD", text: "#203B2B", muted: "#6C846F", accent: "#B58A3A", accentText: "#172719", border: "#C8DCC6", glow: "#6C9A72" } },
    { id: "ramadan", colors: { bg: "#09152C", surface: "#122443", surface2: "#1A3154", text: "#FFF5D9", muted: "#C2B58F", accent: "#E7BD61", accentText: "#241A08", border: "#405477", glow: "#B68A38" } },
    { id: "christmas", colors: { bg: "#071710", surface: "#10291D", surface2: "#193A29", text: "#F7F5E9", muted: "#B8C9B8", accent: "#D6B45D", accentText: "#1A1609", border: "#355A42", glow: "#A52D36" } },
    { id: "halloween", colors: { bg: "#160D20", surface: "#281633", surface2: "#392047", text: "#FFF1DF", muted: "#C2A9C8", accent: "#FF8A32", accentText: "#241006", border: "#5C3569", glow: "#9D4BC0" } },
    { id: "october", colors: { bg: "#101B18", surface: "#1B2B26", surface2: "#273A33", text: "#F5F2E8", muted: "#B7C2B8", accent: "#D5B34D", accentText: "#1A1A10", border: "#42584C", glow: "#9B3434" } }
  ];

  let moderator = null;
  let editMode = false;
  let selectedElement = null;
  let selectedKey = null;
  let selectedType = "text";
  let selectedStyleKey = null;
  let originalText = "";
  let resetStyle = false;
  let activeThemeId = "evergreen";
  let savedThemeId = "evergreen";

  const themeStyle = document.createElement("style");
  themeStyle.id = "unknown-global-theme-style";
  themeStyle.textContent = `
    body { background: radial-gradient(ellipse at 50% -20%, color-mix(in srgb, var(--glow) 38%, transparent), transparent 62%), var(--bg) !important; color:var(--text)!important; }
    body::before { opacity:.10!important; }
    .navbar, footer, .unknown-archive-header, .unknown-archive-bottom { background:var(--bg)!important; color:var(--text)!important; border-color:var(--border)!important; }
    .navbar a, footer a, footer p { color:var(--text); }
    .logo span, .hero h1 span, .live-dot, .eyebrow, .section-label, .count, .card-number { color:var(--accent)!important; }
    .live-dot { background:var(--accent)!important; box-shadow:0 0 14px var(--glow)!important; }
    .hero-description, .intro p, .join p, .secondary-button, .hero-bottom, .join small { color:var(--muted)!important; }
    .signup, .primary-button, .unknown-add-button, .auth-buttons button, .unknown-delete-story-button, .unknown-delete-button, .unknown-comment-form button { background:var(--accent)!important; color:var(--accent-text)!important; border:1px solid var(--accent)!important; }
    .signup:hover, .primary-button:hover { filter:brightness(1.08); }
    .secondary-button:hover, nav a:hover, .login:hover { color:var(--accent)!important; }
    #language { background:var(--surface)!important; color:var(--text)!important; border-color:var(--border)!important; }
    #language option { background:var(--surface)!important; color:var(--text)!important; }
    .intro, .archive, .join, footer { border-color:var(--border)!important; }
    .collection-card, .unknown-archive-card, .unknown-post-card, .unknown-story-form { background:var(--surface)!important; color:var(--text)!important; border-color:var(--border)!important; }
    .collection-card.featured { background:var(--surface2)!important; }
    .collection-card:hover, .unknown-archive-card:hover { border-color:var(--accent)!important; box-shadow:0 10px 35px color-mix(in srgb, var(--glow) 24%, transparent)!important; }
    .collection-card h3, .unknown-card-title, .unknown-post-card h3 { color:var(--text)!important; }
    .collection-card p, .unknown-card-desc, .unknown-post-card p, .unknown-post-meta, .unknown-card-number { color:var(--muted)!important; }
    .quote { background:radial-gradient(ellipse at 85% 15%, color-mix(in srgb, var(--glow) 48%, transparent), transparent 60%), var(--surface)!important; color:var(--text)!important; border-color:var(--border)!important; }
    .quote .section-label, .quote span { color:var(--accent)!important; }
    .auth-panel input, .unknown-story-form input:not([type=checkbox]), .unknown-story-form textarea, .unknown-comment-form textarea { background:var(--surface2)!important; color:var(--text)!important; border-color:var(--border)!important; }
    .unknown-archive-view, #unknown-archive-view:not([hidden]) { background:var(--bg)!important; color:var(--text)!important; }
    .unknown-close { background:var(--surface)!important; color:var(--text)!important; border-color:var(--border)!important; }
    .unknown-story-form { background:var(--surface)!important; color:var(--text)!important; border-color:var(--accent)!important; }
    .unknown-comments { border-color:var(--border)!important; }
    .unknown-comments h4, .unknown-comment { color:var(--text)!important; border-color:var(--border)!important; }
    .unknown-comment { background:var(--surface2)!important; }
    #unknown-story-message, #auth-message { color:var(--muted)!important; }
    body.howami-body[data-season] { background:var(--bg)!important; color:var(--text)!important; }
    body.howami-body[data-season] .navbar, body.howami-body[data-season] footer { background:var(--bg)!important; border-color:var(--border)!important; }
    body.howami-body[data-season] .howami-page { background:radial-gradient(ellipse at 75% 20%, color-mix(in srgb, var(--glow) 35%, transparent), transparent 58%), var(--bg)!important; color:var(--text)!important; border-color:var(--border)!important; }
    body.howami-body[data-season] .howami-eyebrow, body.howami-body[data-season] .howami-signature { color:var(--accent)!important; }
    body.howami-body[data-season] .howami-content h1, body.howami-body[data-season] .howami-bio p:first-child { color:var(--text)!important; }
    body.howami-body[data-season] .howami-bio { color:var(--muted)!important; }
    body.howami-body[data-season] .howami-divider { background:linear-gradient(90deg,var(--accent),var(--border))!important; }
    body.howami-body[data-season] .howami-signature { border-color:var(--border)!important; }
    body.howami-body[data-season] .howami-back { color:var(--text)!important; border-color:var(--accent)!important; }
    body.howami-body[data-season] #language { background:var(--surface)!important; color:var(--text)!important; border-color:var(--border)!important; }
    #unknown-santa-bubble { background:var(--surface)!important; color:var(--text)!important; border-color:var(--accent)!important; }
  `;
  document.head.appendChild(themeStyle);


  let festivalRunner = null;
  let festivalMouseHandler = null;
  function clearFestivalDecor() {
    if (festivalMouseHandler) document.removeEventListener("mousemove", festivalMouseHandler);
    festivalMouseHandler = null;
    document.getElementById("unknown-festival-runner")?.remove();
    document.getElementById("unknown-date-tray")?.remove();
    document.getElementById("unknown-date-toast")?.remove();
    festivalRunner = null;
  }
  function applyFestivalDecor(themeId) {
    clearFestivalDecor();
    const art = {
      eidfitr: '<svg viewBox="0 0 100 80"><path d="M50 5 58 25 80 28 64 44 68 67 50 55 32 67 36 44 20 28 42 25Z" fill="#E8B64D" stroke="#9C6B20" stroke-width="3"/><circle cx="50" cy="39" r="12" fill="#FFF4D2"/><path d="M45 39h10M50 34v10" stroke="#B17B27" stroke-width="2.5"/></svg>',
      eidadha: '<svg viewBox="0 0 110 85"><path d="M27 33Q9 5 27 13Q40 17 40 34M70 34Q78 7 94 16Q99 31 78 40" fill="#FFF" stroke="#6F8D70" stroke-width="3"/><ellipse cx="55" cy="48" rx="32" ry="26" fill="#FFF" stroke="#6F8D70" stroke-width="3"/><circle cx="44" cy="45" r="3.5" fill="#263D2B"/><circle cx="66" cy="45" r="3.5" fill="#263D2B"/><path d="M49 56q6 7 12 0M34 68v10m42-10v10" fill="none" stroke="#263D2B" stroke-width="3.5" stroke-linecap="round"/></svg>',
      ramadan: '<svg viewBox="0 0 75 95"><path d="M38 3 47 19H29Z" fill="#E7BD61"/><rect x="21" y="20" width="34" height="52" rx="6" fill="#E7BD61" stroke="#8B682B" stroke-width="3"/><rect x="28" y="28" width="20" height="36" fill="#FFF1BD"/><path d="M38 32v27M29 45h18M16 75h44M24 83h28" stroke="#D39A39" stroke-width="3.5" stroke-linecap="round"/></svg>',
      halloween: '<svg viewBox="0 0 100 75"><path d="M7 35Q18 4 40 27Q50 3 60 27Q83 4 94 35L75 32 79 53 59 42 50 64 41 42 21 53 25 32Z" fill="#8D55B5" stroke="#4B2864" stroke-width="3"/><circle cx="42" cy="35" r="3.5" fill="#FFB24D"/><circle cx="59" cy="35" r="3.5" fill="#FFB24D"/></svg>',
      october: '<svg viewBox="0 0 100 70"><rect x="7" y="10" width="86" height="50" rx="5" fill="#FFF" stroke="#AAA" stroke-width="2"/><path d="M8 11h84v16H8z" fill="#CE3434"/><path d="M8 44h84v15H8z" fill="#171717"/><circle cx="50" cy="35" r="9" fill="#D6B34D"/><path d="M50 27v16M42 35h16" stroke="#FFF" stroke-width="2"/></svg>'
    };
    if (art[themeId]) {
      const runner=document.createElement("div");
      runner.id="unknown-festival-runner"; runner.innerHTML=art[themeId];
      runner.style.cssText="position:fixed;left:0;top:0;width:52px;height:52px;z-index:200005;pointer-events:none;filter:drop-shadow(0 4px 5px #0005);transition:transform .22s cubic-bezier(.2,.8,.2,1)";
      runner.querySelector("svg").style.cssText="width:100%;height:100%";
      document.body.appendChild(runner); festivalRunner=runner;
      festivalMouseHandler=event=>{
        if(!festivalRunner)return;
        const x=Math.min(window.innerWidth-58,event.clientX+24), y=Math.min(window.innerHeight-58,event.clientY+24);
        festivalRunner.style.transform=`translate3d(${Math.max(4,x)}px,${Math.max(4,y)}px,0) rotate(${Math.sin(Date.now()/110)*8}deg)`;
      };
      document.addEventListener("mousemove",festivalMouseHandler,{passive:true});
    }
    if(themeId==="ramadan"){
      const tray=document.createElement("button"); tray.id="unknown-date-tray"; tray.type="button"; tray.textContent="🌙  🥣  طبق التمر";
      tray.setAttribute("aria-label","اضغط لأخذ تمرة");
      tray.style.cssText="position:fixed;right:18px;top:95px;z-index:200008;border:1px solid #E7BD61;border-radius:28px;padding:12px 17px;background:#122443;color:#FFF2CF;font:700 14px Arial;box-shadow:0 8px 28px #0005;cursor:pointer";
      const toast=document.createElement("div"); toast.id="unknown-date-toast";
      toast.style.cssText="position:fixed;right:20px;top:155px;z-index:200009;color:#FFF2CF;background:#122443;border:1px solid #E7BD61;border-radius:20px;padding:10px 14px;display:none;font:14px Arial";
      document.body.append(tray,toast); let eaten=0;
      tray.addEventListener("click",()=>{
        eaten++; toast.textContent="بالهنا! أخدت تمرة 🌴"; toast.style.display="block";
        tray.textContent=eaten>=3?"🌙 خلص التمر":`🌙 🥣 تمر × ${3-eaten}`;
        if(eaten>=3)tray.disabled=true;
      });
    }
  }

  function applyTheme(theme) {
    if (!theme) return;
    const root = document.documentElement;
    const c = theme.colors;
    Object.entries(c).forEach(([key, value]) => root.style.setProperty(`--${key}`, value));
    root.dataset.unknownTheme = theme.id;
    document.body.dataset.unknownTheme = theme.id;
    activeThemeId = theme.id;
    renderThemeChoices();
    applyFestivalDecor(theme.id);
  }

  function themeFromRows(rows) {
    const palette = {};
    for (const row of rows || []) {
      if (row.element_key?.startsWith("theme:")) palette[row.element_key.slice(6)] = row.color;
    }
    return THEMES.find(theme => Object.entries(theme.colors).every(([key, value]) => palette[key] === value)) || null;
  }

  function cssPath(element) {
    const parts = [];
    let node = element;
    while (node && node.nodeType === 1 && node !== document.body) {
      let part = node.tagName.toLowerCase();
      if (node.id) {
        part = `#${CSS.escape(node.id)}`;
        parts.unshift(part);
        break;
      }
      const siblings = [...node.parentElement.children].filter(item => item.tagName === node.tagName);
      part += `:nth-of-type(${siblings.indexOf(node) + 1})`;
      parts.unshift(part);
      node = node.parentElement;
    }
    return `path:${parts.join(" > ")}`;
  }

  function styleKeyFor(element) {
    if (element.hasAttribute("data-i18n")) return `i18n:${element.getAttribute("data-i18n")}`;
    if (element.hasAttribute("data-i18n-placeholder")) return `placeholder:${element.getAttribute("data-i18n-placeholder")}`;
    if (element.id) return `id:${element.id}`;
    return cssPath(element);
  }

  function targetsForStyleKey(key) {
    if (!key) return [];
    const split = key.indexOf(":");
    const kind = key.slice(0, split);
    const value = key.slice(split + 1);
    if (kind === "id") {
      const el = document.getElementById(value);
      return el ? [el] : [];
    }
    if (kind === "path") {
      try { const el = document.querySelector(value); return el ? [el] : []; }
      catch (_) { return []; }
    }
    if (kind === "i18n") return [...document.querySelectorAll("[data-i18n]")].filter(el => el.getAttribute("data-i18n") === value);
    if (kind === "placeholder") return [...document.querySelectorAll("[data-i18n-placeholder]")].filter(el => el.getAttribute("data-i18n-placeholder") === value);
    return [];
  }

  function applyDesign(row) {
    if (row.element_key?.startsWith("theme:")) return;
    for (const el of targetsForStyleKey(row.element_key)) {
      if (row.color) el.style.setProperty("color", row.color);
      else el.style.removeProperty("color");
      if (row.font_size) el.style.setProperty("font-size", `${row.font_size}px`);
      else el.style.removeProperty("font-size");
    }
  }

  async function loadDesignStyles() {
    const { data, error } = await client.from("site_design_settings")
      .select("page_path,element_key,color,font_size")
      .in("page_path", [pagePath, GLOBAL_PAGE]);
    if (error) {
      console.error("UNKNOWN design settings load:", error.message);
      return;
    }
    const rows = data || [];
    const globalTheme = themeFromRows(rows.filter(row => row.page_path === GLOBAL_PAGE));
    if (globalTheme) {
      savedThemeId = globalTheme.id;
      applyTheme(globalTheme);
    }
    rows.filter(row => row.page_path === pagePath).forEach(applyDesign);
  }

  function rgbToHex(color) {
    const match = String(color).match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/i);
    if (!match) return "#f7f3e9";
    return "#" + match.slice(1, 4).map(value => Number(value).toString(16).padStart(2, "0")).join("");
  }

  async function loadPublished() {
    const { data, error } = await client.from("site_content")
      .select("content_key,content_value").eq("language", currentLang());
    if (error) {
      console.error("UNKNOWN editor load:", error.message);
      return;
    }
    const values = new Map((data || []).map(row => [row.content_key, row.content_value]));
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.getAttribute("data-i18n");
      if (values.has(key)) el.textContent = values.get(key);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (values.has(key)) el.setAttribute("placeholder", values.get(key));
    });
  }

  const floating = document.createElement("div");
  floating.id = "unknown-owner-tools";
  floating.innerHTML = '<button id="unknown-owner-toggle" type="button"></button><button id="unknown-owner-themes" type="button"></button>';
  document.body.appendChild(floating);

  const editorModal = document.createElement("div");
  editorModal.id = "unknown-owner-editor";
  editorModal.innerHTML = `
    <div id="unknown-owner-card">
      <h3 id="unknown-owner-heading"></h3><p id="unknown-owner-hint"></p>
      <textarea id="unknown-owner-value"></textarea>
      <div class="unknown-design-control"><label id="unknown-owner-color-label" for="unknown-owner-color"></label><input id="unknown-owner-color" type="color" value="#f7f3e9"></div>
      <div class="unknown-design-control"><label id="unknown-owner-size-label" for="unknown-owner-size"></label><div class="unknown-size-wrap"><input id="unknown-owner-size" type="range" min="8" max="96" value="16"><output id="unknown-owner-size-value">16px</output></div></div>
      <button id="unknown-owner-reset" type="button"></button>
      <div><button id="unknown-owner-save" type="button"></button><button id="unknown-owner-cancel" type="button"></button></div>
      <div id="unknown-owner-status" role="status"></div>
    </div>`;
  document.body.appendChild(editorModal);

  const themeModal = document.createElement("div");
  themeModal.id = "unknown-theme-modal";
  themeModal.innerHTML = `
    <div id="unknown-theme-card">
      <div class="unknown-theme-heading-row"><div><h3 id="unknown-theme-heading"></h3><p id="unknown-theme-hint"></p></div><button id="unknown-theme-close" type="button" aria-label="Close">×</button></div>
      <div id="unknown-theme-grid"></div>
      <div id="unknown-theme-status" role="status"></div>
      <div class="unknown-theme-actions"><button id="unknown-theme-save" type="button"></button><button id="unknown-theme-cancel" type="button"></button></div>
    </div>`;
  document.body.appendChild(themeModal);

  const toggle = document.getElementById("unknown-owner-toggle");
  const themeButton = document.getElementById("unknown-owner-themes");
  const textarea = document.getElementById("unknown-owner-value");
  const colorInput = document.getElementById("unknown-owner-color");
  const sizeInput = document.getElementById("unknown-owner-size");
  const sizeOutput = document.getElementById("unknown-owner-size-value");
  const editorStatus = document.getElementById("unknown-owner-status");
  const themeStatus = document.getElementById("unknown-theme-status");

  function updateLabels() {
    const w = words();
    toggle.textContent = editMode ? w.stop : w.edit;
    themeButton.textContent = w.themes;
    document.getElementById("unknown-owner-heading").textContent = w.textTitle;
    document.getElementById("unknown-owner-hint").textContent = w.textHint;
    document.getElementById("unknown-owner-color-label").textContent = w.color;
    document.getElementById("unknown-owner-size-label").textContent = w.size;
    document.getElementById("unknown-owner-reset").textContent = w.reset;
    document.getElementById("unknown-owner-save").textContent = w.save;
    document.getElementById("unknown-owner-cancel").textContent = w.cancel;
    document.getElementById("unknown-theme-heading").textContent = w.title;
    document.getElementById("unknown-theme-hint").textContent = w.hint;
    document.getElementById("unknown-theme-save").textContent = w.saveTheme;
    document.getElementById("unknown-theme-cancel").textContent = w.cancel;
    renderThemeChoices();
  }

  function renderThemeChoices() {
    const grid = document.getElementById("unknown-theme-grid");
    if (!grid) return;
    const w = words();
    grid.replaceChildren();
    for (const theme of THEMES) {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "unknown-theme-choice" + (theme.id === activeThemeId ? " active" : "");
      card.setAttribute("aria-pressed", theme.id === activeThemeId ? "true" : "false");
      const swatches = document.createElement("span");
      swatches.className = "unknown-theme-swatches";
      [theme.colors.bg, theme.colors.surface, theme.colors.accent, theme.colors.text].forEach(color => {
        const dot = document.createElement("i");
        dot.style.backgroundColor = color;
        swatches.appendChild(dot);
      });
      const name = document.createElement("strong");
      name.textContent = w[theme.id] || theme.id;
      const check = document.createElement("span");
      check.className = "unknown-theme-check";
      check.textContent = theme.id === savedThemeId ? "✓" : "";
      card.append(swatches, name, check);
      card.addEventListener("click", () => {
        applyTheme(theme);
        themeStatus.textContent = words().preview;
      });
      grid.appendChild(card);
    }
  }

  function addUiStyles() {
    const style = document.createElement("style");
    style.textContent = `
      #unknown-owner-tools{position:fixed;right:18px;bottom:18px;z-index:200010;display:none;gap:8px;align-items:center;font:600 13px Arial,sans-serif}
      #unknown-owner-tools button{border:1px solid var(--border,#31543a);border-radius:30px;padding:12px 16px;background:var(--surface,#0d2119);color:var(--text,#fff);cursor:pointer;box-shadow:0 5px 20px #0006;font:inherit}
      #unknown-owner-tools #unknown-owner-themes{background:var(--accent,#d8b66a);color:var(--accentText,#17120a);border-color:var(--accent,#d8b66a)}
      #unknown-owner-editor,#unknown-theme-modal{position:fixed;inset:0;z-index:200020;background:#000b;display:none;align-items:center;justify-content:center;padding:16px;font-family:Arial,sans-serif}
      #unknown-owner-editor.open,#unknown-theme-modal.open{display:flex}
      #unknown-owner-card,#unknown-theme-card{background:var(--surface,#0d2119);color:var(--text,#fff);border:1px solid var(--border,#31543a);width:min(560px,100%);max-height:90dvh;overflow:auto;padding:22px;border-radius:16px;box-shadow:0 15px 60px #0009;font:14px/1.6 Arial,sans-serif}
      #unknown-owner-card h3,#unknown-theme-card h3{margin:0 0 8px;color:var(--text,#fff);font-size:19px}
      #unknown-owner-hint,#unknown-theme-hint{font-size:12px;color:var(--muted,#b1bcae);margin:0 0 14px}
      #unknown-owner-value{width:100%;min-height:110px;box-sizing:border-box;padding:12px;border:1px solid var(--border);border-radius:8px;background:var(--bg);color:var(--text);font:15px/1.6 Arial,sans-serif;resize:vertical}
      #unknown-owner-value:disabled{display:none}
      .unknown-design-control{display:grid;grid-template-columns:1fr auto;align-items:center;gap:12px;margin-top:15px}
      .unknown-design-control input[type=color]{width:48px;height:36px;padding:2px;border:1px solid var(--border);background:var(--surface);border-radius:6px;cursor:pointer}
      .unknown-size-wrap{display:flex;align-items:center;gap:10px}.unknown-design-control input[type=range]{width:190px;accent-color:var(--accent)}
      #unknown-owner-size-value{min-width:45px;text-align:end;color:var(--accent)}
      #unknown-owner-card button,#unknown-theme-card button{padding:10px 15px;border-radius:8px;cursor:pointer;margin:12px 6px 0 0;font:inherit}
      #unknown-owner-save,#unknown-theme-save{background:var(--accent);color:var(--accentText);border:1px solid var(--accent)}
      #unknown-owner-cancel,#unknown-theme-cancel,#unknown-owner-reset{background:transparent;color:var(--text);border:1px solid var(--border)}
      #unknown-owner-status,#unknown-theme-status{font-size:13px;margin-top:10px;color:var(--accent);min-height:1.4em}
      .unknown-theme-heading-row{display:flex;justify-content:space-between;align-items:flex-start;gap:12px}
      #unknown-theme-close{margin:0;padding:2px 10px;font-size:25px;line-height:1.2;background:transparent;color:var(--text);border:1px solid var(--border)}
      #unknown-theme-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:18px}
      .unknown-theme-choice{position:relative;display:flex;align-items:center;gap:10px;width:100%;min-width:0;margin:0!important;padding:12px!important;text-align:start;background:var(--bg)!important;color:var(--text)!important;border:1px solid var(--border)!important;border-radius:11px!important}
      .unknown-theme-choice.active{border:2px solid var(--accent)!important;padding:11px!important;box-shadow:0 0 0 2px color-mix(in srgb,var(--accent) 18%,transparent)}
      .unknown-theme-swatches{display:flex;flex:0 0 auto;width:58px;height:30px;overflow:hidden;border-radius:7px;border:1px solid var(--border)}
      .unknown-theme-swatches i{flex:1;display:block}.unknown-theme-choice strong{font-size:12px;font-weight:700}
      .unknown-theme-check{margin-inline-start:auto;color:var(--accent);font-weight:800}
      .unknown-theme-actions{display:flex;flex-wrap:wrap;gap:6px;justify-content:flex-end;margin-top:4px}
      body.unknown-edit-mode [data-i18n],body.unknown-edit-mode [data-i18n-placeholder],body.unknown-edit-mode h1,body.unknown-edit-mode h2,body.unknown-edit-mode h3,body.unknown-edit-mode p,body.unknown-edit-mode a,body.unknown-edit-mode span,body.unknown-edit-mode button,body.unknown-edit-mode label{outline:1px dashed var(--accent);outline-offset:3px;cursor:pointer}
      @media(max-width:600px){#unknown-owner-tools{right:10px;bottom:10px;gap:6px}#unknown-owner-tools button{padding:10px 12px;font-size:12px}#unknown-owner-card,#unknown-theme-card{padding:17px}#unknown-theme-grid{grid-template-columns:1fr}.unknown-design-control input[type=range]{width:145px}}
    `;
    document.head.appendChild(style);
  }
  addUiStyles();
  updateLabels();

  async function checkOwner() {
    const { data: sessionData } = await client.auth.getSession();
    const user = sessionData?.session?.user;
    moderator = null;
    if (user) {
      const { data: profile } = await client.from("profiles").select("role").eq("id", user.id).maybeSingle();
      if (["admin", "partner"].includes(profile?.role)) moderator = user;
    }
    floating.style.display = moderator ? "flex" : "none";
    if (!moderator) {
      editMode = false;
      document.body.classList.remove("unknown-edit-mode");
      editorModal.classList.remove("open");
      themeModal.classList.remove("open");
    }
    updateLabels();
  }

  toggle.addEventListener("click", () => {
    if (!moderator) return;
    editMode = !editMode;
    document.body.classList.toggle("unknown-edit-mode", editMode);
    updateLabels();
  });
  themeButton.addEventListener("click", () => {
    if (!moderator) return;
    themeStatus.textContent = "";
    themeModal.classList.add("open");
    renderThemeChoices();
  });

  document.addEventListener("click", event => {
    if (!editMode || !moderator) return;
    const el = event.target.closest("[data-i18n], [data-i18n-placeholder], h1, h2, h3, p, a, span, button, label");
    if (!el || el.closest("#unknown-owner-tools, #unknown-owner-editor, #unknown-theme-modal")) return;
    if (el.id === "unknown-santa" || el.id === "unknown-santa-bubble") return;
    event.preventDefault();
    event.stopPropagation();
    selectedElement = el;
    selectedType = el.hasAttribute("data-i18n-placeholder") ? "placeholder" : "text";
    selectedKey = el.getAttribute(selectedType === "placeholder" ? "data-i18n-placeholder" : "data-i18n");
    selectedStyleKey = styleKeyFor(el);
    originalText = selectedType === "placeholder" ? el.getAttribute("placeholder") || "" : el.textContent || "";
    textarea.value = originalText;
    textarea.disabled = !selectedKey;
    const computed = getComputedStyle(el);
    colorInput.value = rgbToHex(computed.color);
    sizeInput.value = String(Math.max(8, Math.min(96, Math.round(parseFloat(computed.fontSize) || 16))));
    sizeOutput.textContent = `${sizeInput.value}px`;
    resetStyle = false;
    editorStatus.textContent = "";
    editorModal.classList.add("open");
  }, true);

  colorInput.addEventListener("input", () => {
    resetStyle = false;
    if (selectedElement) selectedElement.style.setProperty("color", colorInput.value);
  });
  sizeInput.addEventListener("input", () => {
    resetStyle = false;
    sizeOutput.textContent = `${sizeInput.value}px`;
    if (selectedElement) selectedElement.style.setProperty("font-size", `${sizeInput.value}px`);
  });
  document.getElementById("unknown-owner-reset").addEventListener("click", () => {
    if (!selectedStyleKey || !selectedElement) return;
    resetStyle = true;
    targetsForStyleKey(selectedStyleKey).forEach(el => { el.style.removeProperty("color"); el.style.removeProperty("font-size"); });
    colorInput.value = rgbToHex(getComputedStyle(selectedElement).color);
    sizeInput.value = String(Math.max(8, Math.min(96, Math.round(parseFloat(getComputedStyle(selectedElement).fontSize) || 16))));
    sizeOutput.textContent = `${sizeInput.value}px`;
  });
  document.getElementById("unknown-owner-cancel").addEventListener("click", async () => {
    editorModal.classList.remove("open");
    selectedElement = null;
    await loadDesignStyles();
  });
  document.getElementById("unknown-owner-save").addEventListener("click", async () => {
    if (!moderator || !selectedElement || !selectedStyleKey) return;
    editorStatus.textContent = "…";
    const stylePayload = {
      page_path: pagePath, element_key: selectedStyleKey,
      color: resetStyle ? null : colorInput.value,
      font_size: resetStyle ? null : Number(sizeInput.value),
      updated_at: new Date().toISOString(), updated_by: moderator.id
    };
    const { error: styleError } = await client.from("site_design_settings").upsert(stylePayload, { onConflict: "page_path,element_key" });
    if (styleError) { editorStatus.textContent = words().error + ": " + styleError.message; return; }
    if (selectedKey && textarea.value !== originalText) {
      const contentPayload = { content_key: selectedKey, language: currentLang(), content_value: textarea.value, updated_at: new Date().toISOString(), updated_by: moderator.id };
      const { error: contentError } = await client.from("site_content").upsert(contentPayload, { onConflict: "content_key,language" });
      if (contentError) { editorStatus.textContent = words().error + ": " + contentError.message; return; }
      if (selectedType === "placeholder") selectedElement.setAttribute("placeholder", textarea.value);
      else selectedElement.textContent = textarea.value;
    }
    applyDesign(stylePayload);
    editorStatus.textContent = words().textSaved;
    setTimeout(() => { editorModal.classList.remove("open"); selectedElement = null; }, 900);
  });

  async function saveTheme() {
    if (!moderator) return;
    const theme = THEMES.find(item => item.id === activeThemeId);
    if (!theme) return;
    themeStatus.textContent = "…";
    const rows = Object.entries(theme.colors).map(([key, color]) => ({
      page_path: GLOBAL_PAGE, element_key: `theme:${key}`, color, font_size: null,
      updated_at: new Date().toISOString(), updated_by: moderator.id
    }));
    const { error } = await client.from("site_design_settings").upsert(rows, { onConflict: "page_path,element_key" });
    if (error) {
      themeStatus.textContent = words().saveFailed + ": " + error.message;
      const saved = THEMES.find(item => item.id === savedThemeId);
      if (saved) applyTheme(saved);
      return;
    }
    savedThemeId = theme.id;
    themeStatus.textContent = words().saved;
    renderThemeChoices();
  }
  document.getElementById("unknown-theme-save").addEventListener("click", saveTheme);
  function closeThemeModal(restore = true) {
    themeModal.classList.remove("open");
    if (restore && activeThemeId !== savedThemeId) {
      const saved = THEMES.find(item => item.id === savedThemeId);
      if (saved) applyTheme(saved);
    }
  }
  document.getElementById("unknown-theme-cancel").addEventListener("click", () => closeThemeModal(true));
  document.getElementById("unknown-theme-close").addEventListener("click", () => closeThemeModal(true));
  themeModal.addEventListener("click", event => { if (event.target === themeModal) closeThemeModal(true); });
  editorModal.addEventListener("click", event => { if (event.target === editorModal) editorModal.classList.remove("open"); });

  if (languageSelect) {
    languageSelect.addEventListener("change", () => {
      setTimeout(async () => { await loadPublished(); await loadDesignStyles(); }, 150);
      updateLabels();
    });
  }
  client.auth.onAuthStateChange(() => {
    setTimeout(async () => { await checkOwner(); await loadPublished(); await loadDesignStyles(); }, 250);
  });

  (async () => {
    await loadDesignStyles();
    await checkOwner();
    await loadPublished();
  })();
})();
