(() => {
  const publishableKey = "sb_publishable_eJ2B3hpHDkXZpOiM7LfdOw_cO-1fimq";
  const fallbackClient = window.supabase && window.supabase.createClient
    ? window.supabase.createClient(
        "https://jeruxxzmruompbiqlhuc.supabase.co",
        document.querySelector('script[src*="app.js"]')?.dataset.supabaseKey || publishableKey
      )
    : null;

  const client = typeof supabaseClient !== "undefined" ? supabaseClient : fallbackClient;
  if (!client) {
    console.error("UNKNOWN editor: Supabase client not found.");
    return;
  }

  let moderator = null;
  let moderatorRole = null;
  let editMode = false;
  let selectedElement = null;
  let selectedKey = null;
  let selectedType = "text";
  let selectedStyleKey = null;
  let originalText = "";
  let resetStyle = false;

  const langSelect = document.getElementById("language");
  const currentLang = () => langSelect?.value || localStorage.getItem("unknown-language") || "en";
  const pagePath = (() => {
    const last = location.pathname.split("/").filter(Boolean).pop();
    return last && last.includes(".") ? last : "index.html";
  })();

  const labels = {
    en: {
      edit: "Edit site", stop: "Finish editing", save: "Save changes", cancel: "Cancel",
      title: "Edit appearance and text", saved: "Changes saved", error: "Save failed",
      text: "Text", color: "Text color", size: "Font size", reset: "Reset appearance",
      hint: "Choose a text item on the page to change its color or size"
    },
    ar: {
      edit: "تعديل الموقع", stop: "إنهاء التعديل", save: "حفظ التغييرات", cancel: "إلغاء",
      title: "تعديل الشكل والنص", saved: "تم حفظ التغييرات", error: "فشل الحفظ",
      text: "النص", color: "لون النص", size: "حجم الخط", reset: "إرجاع الشكل الأصلي",
      hint: "اختار أي نص في الصفحة لتغيير لونه أو حجمه"
    },
    ru: {
      edit: "Редактировать сайт", stop: "Завершить редактирование", save: "Сохранить изменения", cancel: "Отмена",
      title: "Изменить текст и оформление", saved: "Изменения сохранены", error: "Не удалось сохранить",
      text: "Текст", color: "Цвет текста", size: "Размер шрифта", reset: "Сбросить оформление",
      hint: "Выберите текст на странице, чтобы изменить его цвет или размер"
    }
  };
  const words = () => labels[currentLang()] || labels.en;

  const style = document.createElement("style");
  style.textContent = `
    #unknown-owner-tools{position:fixed;bottom:18px;right:18px;z-index:99998;font:600 14px Arial}
    #unknown-owner-toggle{background:#a52d36;color:#fff;border:1px solid #d8b66a;border-radius:30px;padding:13px 19px;cursor:pointer;box-shadow:0 5px 20px #0006}
    #unknown-owner-editor{position:fixed;inset:0;z-index:100001;background:#000b;display:none;align-items:center;justify-content:center;padding:18px}
    #unknown-owner-editor.open{display:flex}
    #unknown-owner-card{background:#0d2119;color:#f7f3e9;border:1px solid #d8b66a;width:min(540px,100%);max-height:90dvh;overflow:auto;padding:22px;border-radius:14px;box-shadow:0 15px 60px #0009;font:14px/1.6 Arial,sans-serif}
    #unknown-owner-card h3{margin:0 0 14px;color:#f4dfad}
    #unknown-owner-value{width:100%;min-height:115px;box-sizing:border-box;padding:12px;border:1px solid #31543a;border-radius:8px;background:#07130f;color:#f7f3e9;font:15px/1.6 Arial,sans-serif;resize:vertical}
    #unknown-owner-value:disabled{opacity:.65}
    .unknown-design-control{display:grid;grid-template-columns:1fr auto;align-items:center;gap:12px;margin-top:15px}
    .unknown-design-control input[type=color]{width:48px;height:36px;padding:2px;border:1px solid #806b3b;background:#07130f;border-radius:6px;cursor:pointer}
    .unknown-design-control input[type=range]{width:190px;accent-color:#d8b66a}
    #unknown-owner-size-value{min-width:45px;text-align:end;color:#f4dfad}
    #unknown-owner-card button{padding:10px 15px;border:0;border-radius:7px;cursor:pointer;margin:12px 6px 0 0;font:inherit}
    #unknown-owner-save{background:#a52d36;color:white;border:1px solid #d8b66a}
    #unknown-owner-cancel{background:#183b28;color:#fff;border:1px solid #31543a}
    #unknown-owner-reset{background:transparent;color:#f4dfad;border:1px solid #806b3b}
    #unknown-owner-hint{font-size:12px;color:#b1bcae;margin:0 0 12px}
    body.unknown-edit-mode [data-i18n],body.unknown-edit-mode [data-i18n-placeholder],body.unknown-edit-mode h1,body.unknown-edit-mode h2,body.unknown-edit-mode h3,body.unknown-edit-mode p,body.unknown-edit-mode a,body.unknown-edit-mode span,body.unknown-edit-mode button,body.unknown-edit-mode label{outline:1px dashed #d8b66a;outline-offset:3px;cursor:pointer}
    #unknown-owner-status{font-size:13px;margin-top:10px;color:#f4dfad;min-height:1.4em}
    @media(max-width:600px){#unknown-owner-tools{right:12px;bottom:12px}#unknown-owner-toggle{padding:11px 15px}.unknown-design-control input[type=range]{width:145px}}
  `;
  document.head.appendChild(style);

  const tools = document.createElement("div");
  tools.id = "unknown-owner-tools";
  tools.innerHTML = '<button id="unknown-owner-toggle" type="button"></button>';
  document.body.appendChild(tools);

  const modal = document.createElement("div");
  modal.id = "unknown-owner-editor";
  modal.innerHTML = `
    <div id="unknown-owner-card">
      <h3 id="unknown-owner-heading"></h3>
      <p id="unknown-owner-hint"></p>
      <textarea id="unknown-owner-value"></textarea>
      <div class="unknown-design-control"><label id="unknown-owner-color-label" for="unknown-owner-color"></label><input id="unknown-owner-color" type="color" value="#f7f3e9"></div>
      <div class="unknown-design-control"><label id="unknown-owner-size-label" for="unknown-owner-size"></label><div style="display:flex;align-items:center;gap:10px"><input id="unknown-owner-size" type="range" min="8" max="96" value="16"><output id="unknown-owner-size-value">16px</output></div></div>
      <button id="unknown-owner-reset" type="button"></button>
      <div>
        <button id="unknown-owner-save" type="button"></button>
        <button id="unknown-owner-cancel" type="button"></button>
      </div>
      <div id="unknown-owner-status" role="status"></div>
    </div>`;
  document.body.appendChild(modal);

  const toggle = document.getElementById("unknown-owner-toggle");
  const textarea = document.getElementById("unknown-owner-value");
  const colorInput = document.getElementById("unknown-owner-color");
  const sizeInput = document.getElementById("unknown-owner-size");
  const sizeOutput = document.getElementById("unknown-owner-size-value");
  const status = document.getElementById("unknown-owner-status");

  function updateLabels() {
    const w = words();
    toggle.textContent = editMode ? w.stop : w.edit;
    document.getElementById("unknown-owner-heading").textContent = w.title;
    document.getElementById("unknown-owner-hint").textContent = w.hint;
    document.getElementById("unknown-owner-color-label").textContent = w.color;
    document.getElementById("unknown-owner-size-label").textContent = w.size;
    document.getElementById("unknown-owner-reset").textContent = w.reset;
    document.getElementById("unknown-owner-save").textContent = w.save;
    document.getElementById("unknown-owner-cancel").textContent = w.cancel;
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
    if (kind === "i18n") {
      return [...document.querySelectorAll("[data-i18n]")].filter(el => el.getAttribute("data-i18n") === value);
    }
    if (kind === "placeholder") {
      return [...document.querySelectorAll("[data-i18n-placeholder]")].filter(el => el.getAttribute("data-i18n-placeholder") === value);
    }
    return [];
  }

  function applyDesign(row) {
    for (const el of targetsForStyleKey(row.element_key)) {
      if (row.color) el.style.setProperty("color", row.color);
      else el.style.removeProperty("color");
      if (row.font_size) el.style.setProperty("font-size", `${row.font_size}px`);
      else el.style.removeProperty("font-size");
    }
  }

  async function loadDesignStyles() {
    const { data, error } = await client
      .from("site_design_settings")
      .select("element_key,color,font_size")
      .eq("page_path", pagePath);
    if (error) {
      console.error("UNKNOWN design settings load:", error.message);
      return;
    }
    (data || []).forEach(applyDesign);
  }

  function rgbToHex(color) {
    const match = String(color).match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/i);
    if (!match) return "#f7f3e9";
    return "#" + match.slice(1, 4).map(value => Number(value).toString(16).padStart(2, "0")).join("");
  }

  async function loadPublished() {
    const lang = currentLang();
    const { data, error } = await client
      .from("site_content")
      .select("content_key,content_value")
      .eq("language", lang);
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

  async function checkOwner() {
    const { data: sessionData } = await client.auth.getSession();
    const user = sessionData?.session?.user;
    moderator = null;
    moderatorRole = null;
    if (user) {
      const { data: profile } = await client
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .maybeSingle();
      if (["admin", "partner"].includes(profile?.role)) {
        moderator = user;
        moderatorRole = profile.role;
      }
    }
    tools.style.display = moderator ? "block" : "none";
    if (!moderator) {
      editMode = false;
      document.body.classList.remove("unknown-edit-mode");
      modal.classList.remove("open");
    }
    updateLabels();
  }

  toggle.addEventListener("click", () => {
    if (!moderator) return;
    editMode = !editMode;
    document.body.classList.toggle("unknown-edit-mode", editMode);
    updateLabels();
  });

  document.addEventListener("click", event => {
    if (!editMode || !moderator) return;
    const el = event.target.closest("[data-i18n], [data-i18n-placeholder], h1, h2, h3, p, a, span, button, label");
    if (!el || el.closest("#unknown-owner-tools, #unknown-owner-editor")) return;
    if (el === toggle || el.id === "unknown-santa") return;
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
    status.textContent = "";
    modal.classList.add("open");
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
    if (!selectedStyleKey) return;
    resetStyle = true;
    for (const el of targetsForStyleKey(selectedStyleKey)) {
      el.style.removeProperty("color");
      el.style.removeProperty("font-size");
    }
    colorInput.value = rgbToHex(getComputedStyle(selectedElement).color);
    sizeInput.value = String(Math.max(8, Math.min(96, Math.round(parseFloat(getComputedStyle(selectedElement).fontSize) || 16))));
    sizeOutput.textContent = `${sizeInput.value}px`;
  });

  document.getElementById("unknown-owner-cancel").addEventListener("click", async () => {
    modal.classList.remove("open");
    selectedElement = null;
    await loadDesignStyles();
  });

  document.getElementById("unknown-owner-save").addEventListener("click", async () => {
    if (!moderator || !selectedElement || !selectedStyleKey) return;
    status.textContent = "…";
    const stylePayload = {
      page_path: pagePath,
      element_key: selectedStyleKey,
      color: resetStyle ? null : colorInput.value,
      font_size: resetStyle ? null : Number(sizeInput.value),
      updated_at: new Date().toISOString(),
      updated_by: moderator.id
    };
    const { error: styleError } = await client
      .from("site_design_settings")
      .upsert(stylePayload, { onConflict: "page_path,element_key" });
    if (styleError) {
      status.textContent = words().error + ": " + styleError.message;
      return;
    }

    if (selectedKey && textarea.value !== originalText) {
      const contentPayload = {
        content_key: selectedKey,
        language: currentLang(),
        content_value: textarea.value,
        updated_at: new Date().toISOString(),
        updated_by: moderator.id
      };
      const { error: contentError } = await client
        .from("site_content")
        .upsert(contentPayload, { onConflict: "content_key,language" });
      if (contentError) {
        status.textContent = words().error + ": " + contentError.message;
        return;
      }
      if (selectedType === "placeholder") selectedElement.setAttribute("placeholder", textarea.value);
      else selectedElement.textContent = textarea.value;
    }

    applyDesign(stylePayload);
    status.textContent = words().saved;
    setTimeout(() => {
      modal.classList.remove("open");
      selectedElement = null;
    }, 900);
  });

  if (langSelect) {
    langSelect.addEventListener("change", () => {
      setTimeout(async () => {
        await loadPublished();
        await loadDesignStyles();
      }, 150);
      updateLabels();
    });
  }

  client.auth.onAuthStateChange(() => {
    setTimeout(async () => {
      await checkOwner();
      await loadPublished();
      await loadDesignStyles();
    }, 250);
  });

  (async () => {
    await checkOwner();
    await loadPublished();
    await loadDesignStyles();
  })();
})();
