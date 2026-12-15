(() => {
  const db = window.supabase && window.supabase.createClient
    ? window.supabase.createClient(
        "https://jeruxxzmruompbiqlhuc.supabase.co",
        document.querySelector('script[src*="app.js"]')?.dataset.supabaseKey ||
        "sb_publishable_"
      )
    : null;

  const client = typeof supabaseClient !== "undefined" ? supabaseClient : db;
  if (!client) {
    console.error("UNKNOWN editor: Supabase client not found.");
    return;
  }

  let owner = null;
  let editMode = false;
  let selectedElement = null;
  let selectedKey = null;
  let selectedType = "text";

  const langSelect = document.getElementById("language");
  const currentLang = () => langSelect?.value ||
    localStorage.getItem("unknown-language") || "en";

  const labels = {
    en: { edit: "Edit site", stop: "Finish editing", save: "Save and publish", cancel: "Cancel", title: "Edit text", saved: "Published successfully", error: "Save failed" },
    ar: { edit: "تعديل الموقع", stop: "إنهاء التعديل", save: "حفظ ونشر", cancel: "إلغاء", title: "تعديل النص", saved: "تم الحفظ والنشر بنجاح", error: "فشل الحفظ" },
    ru: { edit: "Редактировать сайт", stop: "Завершить редактирование", save: "Сохранить и опубликовать", cancel: "Отмена", title: "Изменить текст", saved: "Успешно опубликовано", error: "Не удалось сохранить" }
  };

  const words = () => labels[currentLang()] || labels.en;

  const style = document.createElement("style");
  style.textContent = `
    #unknown-owner-tools{position:fixed;bottom:18px;right:18px;z-index:99998;font:600 14px Arial}
    #unknown-owner-toggle{background:#111;color:#fff;border:1px solid #777;border-radius:30px;padding:13px 19px;cursor:pointer}
    #unknown-owner-editor{position:fixed;inset:0;z-index:99999;background:#0009;display:none;align-items:center;justify-content:center;padding:18px}
    #unknown-owner-editor.open{display:flex}
    #unknown-owner-card{background:#fff;color:#111;width:min(520px,100%);padding:22px;border-radius:14px;box-shadow:0 15px 60px #0005}
    #unknown-owner-card h3{margin:0 0 14px}
    #unknown-owner-value{width:100%;min-height:150px;box-sizing:border-box;padding:12px;border:1px solid #aaa;border-radius:8px;font:16px Arial;resize:vertical}
    #unknown-owner-card button{padding:10px 15px;border:0;border-radius:7px;cursor:pointer;margin:12px 6px 0 0}
    #unknown-owner-save{background:#111;color:white}
    #unknown-owner-cancel{background:#eee;color:#111}
    body.unknown-edit-mode [data-i18n],body.unknown-edit-mode [data-i18n-placeholder]{outline:1px dashed #888;outline-offset:3px;cursor:pointer}
    #unknown-owner-status{font-size:13px;margin-top:10px}
  `;
  document.head.appendChild(style);

  const tools = document.createElement("div");
  tools.id = "unknown-owner-tools";
  tools.innerHTML = '<button id="unknown-owner-toggle"></button>';
  document.body.appendChild(tools);

  const modal = document.createElement("div");
  modal.id = "unknown-owner-editor";
  modal.innerHTML = `
    <div id="unknown-owner-card">
      <h3 id="unknown-owner-heading"></h3>
      <textarea id="unknown-owner-value"></textarea>
      <div>
        <button id="unknown-owner-save"></button>
        <button id="unknown-owner-cancel"></button>
      </div>
      <div id="unknown-owner-status"></div>
    </div>`;
  document.body.appendChild(modal);

  const toggle = document.getElementById("unknown-owner-toggle");
  const textarea = document.getElementById("unknown-owner-value");
  const status = document.getElementById("unknown-owner-status");

  function updateLabels() {
    const w = words();
    toggle.textContent = editMode ? w.stop : w.edit;
    document.getElementById("unknown-owner-heading").textContent = w.title;
    document.getElementById("unknown-owner-save").textContent = w.save;
    document.getElementById("unknown-owner-cancel").textContent = w.cancel;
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
    owner = null;

    if (user) {
      const { data: profile } = await client
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .maybeSingle();

      if (profile?.role === "admin") owner = user;
    }

    tools.style.display = owner ? "block" : "none";
    if (!owner) {
      editMode = false;
      document.body.classList.remove("unknown-edit-mode");
    }
    updateLabels();
  }

  toggle.addEventListener("click", () => {
    if (!owner) return;
    editMode = !editMode;
    document.body.classList.toggle("unknown-edit-mode", editMode);
    updateLabels();
  });

  document.addEventListener("click", event => {
    if (!editMode || !owner) return;
    const el = event.target.closest("[data-i18n], [data-i18n-placeholder]");
    if (!el || el.closest("#unknown-owner-tools, #unknown-owner-editor")) return;

    event.preventDefault();
    event.stopPropagation();

    selectedElement = el;
    selectedType = el.hasAttribute("data-i18n-placeholder") ? "placeholder" : "text";
    selectedKey = el.getAttribute(
      selectedType === "placeholder" ? "data-i18n-placeholder" : "data-i18n"
    );

    if (!selectedKey) return;
    textarea.value = selectedType === "placeholder"
      ? el.getAttribute("placeholder") || ""
      : el.textContent || "";
    status.textContent = "";
    modal.classList.add("open");
    textarea.focus();
  }, true);

  document.getElementById("unknown-owner-cancel").addEventListener("click", () => {
    modal.classList.remove("open");
    selectedElement = null;
  });

  document.getElementById("unknown-owner-save").addEventListener("click", async () => {
    if (!owner || !selectedKey || !selectedElement) return;

    const value = textarea.value;
    const lang = currentLang();
    status.textContent = "…";

    const { error } = await client.from("site_content").upsert({
      content_key: selectedKey,
      language: lang,
      content_value: value,
      updated_at: new Date().toISOString(),
      updated_by: owner.id
    }, { onConflict: "content_key,language" });

    if (error) {
      status.textContent = words().error + ": " + error.message;
      return;
    }

    if (selectedType === "placeholder") {
      selectedElement.setAttribute("placeholder", value);
    } else {
      selectedElement.textContent = value;
    }

    status.textContent = words().saved;
    setTimeout(() => {
      modal.classList.remove("open");
      selectedElement = null;
    }, 900);
  });

  if (langSelect) {
    langSelect.addEventListener("change", () => {
      setTimeout(loadPublished, 150);
      updateLabels();
    });
  }

  client.auth.onAuthStateChange(() => {
    setTimeout(async () => {
      await checkOwner();
      await loadPublished();
    }, 250);
  });

  (async () => {
    await checkOwner();
    await loadPublished();
  })();
})();
