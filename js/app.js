const SUPABASE_URL = "https://jeruxxzmruompbiqlhuc.supabase.co";
const SUPABASE_KEY = "sb_publishable_eJ2B3hpHDkXZpOiM7LfdOw_cO-1fimq";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

const translations = {
  en: {
    archive: "Archive",
    about: "About",
    mysteries: "Mysteries",
    login: "Log in",
    signup: "Join us ↗️",
    eyebrow: "A DIGITAL ARCHIVE OF HUMAN STORIES",
    heroTitle: "EVERYONE HAS<br>A STORY.<br><span>NOT EVERY STORY<br>HAS A NAME.</span>",
    description: "A place for untold stories, hidden thoughts and mysteries waiting to be discovered.",
    explore: "Explore the archive ↗️",
    discover: "Discover UNKNOWN",
    established: "EST. 2026",
    identity: "ANONYMOUS · HUMAN · UNKNOWN",
    manifesto: "01 / OUR MANIFESTO",
    manifestoTitle: "Some stories deserve<br>to be heard.",
    manifestoText: "UNKNOWN is a digital space where people share stories, explore mysteries and discover perspectives beyond their own.",
    collection: "02 / THE COLLECTION",
    archiveTitle: "Explore the unknown.",
    archiveDesc: "Stories, discoveries and things worth remembering.",
    count: "03 COLLECTIONS",
    archiveName: "THE ARCHIVE",
    unsaidName: "UNSAID",
    unsolvedName: "UNSOLVED",
    unsaidDesc: "Thoughts and stories shared without a public identity.",
    unsolvedDesc: "Mysteries, questions and stories without answers.",
    open: "Explore collection ↗️",
    thought: "03 / A THOUGHT",
    quote: "The truth is not always<br>what we see.",
    unknown: "— UNKNOWN",
    joinLabel: "04 / YOUR STORY STARTS HERE",
    joinTitle: "You have something<br>to share.",
    joinText: "Become part of the archive. Your story matters.",
    create: "Create your account ↗️",
    approval: "All submissions are reviewed before publication.",
    footerText: "THE HUMAN ARCHIVE ©️ 2026",
    footer: "ABOUT UNKNOWN ↗️"
  },

  ar: {
    archive: "الأرشيف",
    about: "عن الموقع",
    mysteries: "الألغاز",
    login: "تسجيل الدخول",
    signup: "انضم إلينا ↗️",
    eyebrow: "أرشيف رقمي للقصص الإنسانية",
    heroTitle: "كل شخص لديه<br>قصة.<br><span>لكن ليست كل قصة<br>لها اسم.</span>",
    description: "مساحة للقصص التي لم تُروَ، والأفكار المخفية، والألغاز التي تنتظر اكتشافها.",
    explore: "استكشف الأرشيف ↗️",
    discover: "اكتشف UNKNOWN",
    established: "تأسس عام 2026",
    identity: "مجهول · إنساني · UNKNOWN",
    manifesto: "01 / رسالتنا",
    manifestoTitle: "بعض القصص تستحق<br>أن تُسمع.",
    manifestoText: "UNKNOWN مساحة رقمية يشارك فيها الناس قصصهم، ويستكشفون الألغاز، ويتعرفون على وجهات نظر مختلفة.",
    collection: "02 / المجموعات",
    archiveTitle: "اكتشف المجهول.",
    archiveDesc: "قصص واكتشافات وأشياء تستحق أن نتذكرها.",
    count: "03 مجموعات",
    archiveName: "الأرشيف",
    unsaidName: "ما لم يُقَل",
    unsolvedName: "ألغاز بلا حل",
    unsaidDesc: "أفكار وقصص تُشارك دون إظهار الهوية للعامة.",
    unsolvedDesc: "ألغاز وأسئلة وقصص بلا إجابات.",
    open: "استكشف المجموعة ↗️",
    thought: "03 / فكرة",
    quote: "الحقيقة ليست دائماً<br>كما نراها.",
    unknown: "— مجهول",
    joinLabel: "04 / قصتك تبدأ هنا",
    joinTitle: "لديك شيء<br>تريد مشاركته.",
    joinText: "كن جزءاً من الأرشيف. قصتك لها قيمة.",
    create: "أنشئ حسابك ↗️",
    approval: "تتم مراجعة جميع المشاركات قبل نشرها.",
    footerText: "الأرشيف الإنساني ©️ 2026",
    footer: "عن UNKNOWN ↗️"
  },

  ru: {
    archive: "Архив",
    about: "О проекте",
    mysteries: "Загадки",
    login: "Войти",
    signup: "Присоединиться ↗️",
    eyebrow: "ЦИФРОВОЙ АРХИВ ЧЕЛОВЕЧЕСКИХ ИСТОРИЙ",
    heroTitle: "У КАЖДОГО ЕСТЬ<br>ИСТОРИЯ.<br><span>НО НЕ У КАЖДОЙ ИСТОРИИ<br>ЕСТЬ ИМЯ.</span>",
    description: "Место для нерассказанных историй, скрытых мыслей и загадок, ожидающих открытия.",
    explore: "Открыть архив ↗️",
    discover: "Открыть UNKNOWN",
    established: "ОСНОВАН В 2026",
    identity: "АНОНИМНО · ЧЕЛОВЕЧНО · UNKNOWN",
    manifesto: "01 / НАША МИССИЯ",
    manifestoTitle: "Некоторые истории<br>должны быть услышаны.",
    manifestoText: "UNKNOWN — цифровое пространство, где люди делятся историями, исследуют загадки и открывают новые взгляды.",
    collection: "02 / КОЛЛЕКЦИЯ",
    archiveTitle: "Исследуй неизвестное.",
    archiveDesc: "Истории, открытия и то, что стоит помнить.",
    count: "03 КОЛЛЕКЦИИ",
    archiveName: "АРХИВ",
    unsaidName: "НЕСКАЗАННОЕ",
    unsolvedName: "НЕРАЗГАДАННОЕ",
    unsaidDesc: "Мысли и истории без публичного раскрытия личности.",
    unsolvedDesc: "Загадки, вопросы и истории без ответов.",
    open: "Открыть коллекцию ↗️",
    thought: "03 / МЫСЛЬ",
    quote: "Правда не всегда<br>такова, какой мы её видим.",
    unknown: "— НЕИЗВЕСТНО",
    joinLabel: "04 / ТВОЯ ИСТОРИЯ НАЧИНАЕТСЯ ЗДЕСЬ",
    joinTitle: "Тебе есть что<br>рассказать.",
    joinText: "Стань частью архива. Твоя история важна.",
    create: "Создать аккаунт ↗️",
    approval: "Все публикации проверяются перед размещением.",
    footerText: "ЧЕЛОВЕЧЕСКИЙ АРХИВ ©️ 2026",
    footer: "О UNKNOWN ↗️"
  }
};

const languageSelect = document.getElementById("language");

function setLanguage(lang) {
  const dictionary = translations[lang] || translations.en;

  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    if (dictionary[key]) {
      element.innerHTML = dictionary[key];
    }
  });

  localStorage.setItem("unknown-language", lang);

  if (languageSelect) {
    languageSelect.value = lang;
  }
}

if (languageSelect) {
  languageSelect.addEventListener("change", event => {
    setLanguage(event.target.value);
  });
}

setLanguage(localStorage.getItem("unknown-language") || "en");

// Supabase connection test
async function checkSupabaseConnection() {
  try {
    const { error } = await supabaseClient
      .from("posts")
      .select("id")
      .limit(1);

    if (error) {
      console.error("Supabase database response:", error.message);
      return false;
    }

    console.log("UNKNOWN connected to Supabase.");
    return true;
  } catch (error) {
    console.error("Supabase connection failed:", error.message);
    return false;
  }
}

checkSupabaseConnection();
/* ===== extra i18n keys ===== */
const extraTranslations = {
  en: {
    heroTitle: "EVERYONE HAS<br>A STORY.<br><span>NOT EVERY STORY<br>HAS A NAME.</span>",
    established: "EST. 2026",
    identity: "ANONYMOUS · HUMAN · UNKNOWN",
    count: "03 COLLECTIONS",
    archiveName: "THE ARCHIVE",
    unsaidName: "UNSAID",
    unsolvedName: "UNSOLVED",
    unknown: "— UNKNOWN",
    footerText: "THE HUMAN ARCHIVE ©️ 2026"
  },
  ar: {
    heroTitle: "كل شخص لديه<br>قصة.<br><span>لكن ليست كل قصة<br>لها اسم.</span>",
    established: "تأسس عام 2026",
    identity: "مجهول · إنساني · UNKNOWN",
    count: "03 مجموعات",
    archiveName: "الأرشيف",
    unsaidName: "ما لم يُقَل",
    unsolvedName: "ألغاز بلا حل",
    unknown: "— مجهول",
    footerText: "الأرشيف الإنساني ©️ 2026"
  },
  ru: {
    heroTitle: "У КАЖДОГО ЕСТЬ<br>ИСТОРИЯ.<br><span>НО НЕ У КАЖДОЙ ИСТОРИИ<br>ЕСТЬ ИМЯ.</span>",
    established: "ОСНОВАН В 2026",
    identity: "АНОНИМНО · ЧЕЛОВЕЧНО · UNKNOWN",
    count: "03 КОЛЛЕКЦИИ",
    archiveName: "АРХИВ",
    unsaidName: "НЕСКАЗАННОЕ",
    unsolvedName: "НЕРАЗГАДАННОЕ",
    unknown: "— НЕИЗВЕСТНО",
    footerText: "ЧЕЛОВЕЧЕСКИЙ АРХИВ ©️ 2026"
  }
};

Object.keys(extraTranslations).forEach(function (lang) {
  if (!translations[lang]) translations[lang] = {};
  Object.assign(translations[lang], extraTranslations[lang]);
});

setLanguage(localStorage.getItem("unknown-language") || "en");


/* ===== UNKNOWN AUTH SYSTEM ===== */
(() => {
  const nameInput = document.getElementById("auth-name");
  const emailInput = document.getElementById("auth-email");
  const passwordInput = document.getElementById("auth-password");
  const message = document.getElementById("auth-message");
  const signup = document.getElementById("auth-signup");
  const login = document.getElementById("auth-login");
  const logout = document.getElementById("auth-logout");
  const captchaBox = document.querySelector(".h-captcha");

  if (!nameInput || !emailInput || !passwordInput || !message ||
      !signup || !login || !logout || !captchaBox) return;

  let captchaToken = "";

  window.unknownCaptchaCallback = token => { captchaToken = token; };
  window.unknownCaptchaExpired = () => { captchaToken = ""; };

  const say = text => { message.textContent = text; };

  function resetCaptcha() {
    captchaToken = "";
    if (window.hcaptcha) window.hcaptcha.reset();
  }

  async function refreshAuth() {
    const { data, error } = await supabaseClient.auth.getSession();
    if (error) { say(error.message); return; }
    const loggedIn = !!data.session;
    nameInput.hidden = loggedIn;
    emailInput.hidden = loggedIn;
    passwordInput.hidden = loggedIn;
    signup.hidden = loggedIn;
    login.hidden = loggedIn;
    logout.hidden = !loggedIn;
    captchaBox.hidden = loggedIn;
    if (loggedIn) say("You are signed in.");
  }

  signup.addEventListener("click", async () => {
    const email = emailInput.value.trim();
    const password = passwordInput.value;
    const displayName = nameInput.value.trim();

    if (!displayName || !email || password.length < 6) {
      say("Enter a display name, valid email, and password (at least 6 characters).");
      return;
    }
    if (!captchaToken) {
      say("Please complete the CAPTCHA first.");
      return;
    }

    signup.disabled = true;
    say("Creating account...");
    const token = captchaToken;
    try {
      const { data, error } = await supabaseClient.auth.signUp({
        email,
        password,
        options: {
          data: { display_name: displayName },
          captchaToken: token,
          emailRedirectTo: `${window.location.origin}${window.location.pathname}`
        }
      });
      if (error) throw error;
      say(data.session
        ? "Account created. You are signed in."
        : "Account created. Check your email to confirm your address.");
      await refreshAuth();
    } catch (error) {
      say(error.message);
    } finally {
      resetCaptcha();
      signup.disabled = false;
    }
  });

  login.addEventListener("click", async () => {
    const email = emailInput.value.trim();
    const password = passwordInput.value;
    if (!email || !password) {
      say("Enter your email and password.");
      return;
    }
    if (!captchaToken) {
      say("Please complete the CAPTCHA first.");
      return;
    }

    login.disabled = true;
    say("Signing in...");
    const token = captchaToken;
    try {
      const { error } = await supabaseClient.auth.signInWithPassword({
        email,
        password,
        options: { captchaToken: token }
      });
      if (error) throw error;
      say("Signed in successfully.");
      await refreshAuth();
    } catch (error) {
      say(error.message);
    } finally {
      resetCaptcha();
      login.disabled = false;
    }
  });

  logout.addEventListener("click", async () => {
    const { error } = await supabaseClient.auth.signOut();
    say(error ? error.message : "Signed out.");
    await refreshAuth();
  });

  supabaseClient.auth.onAuthStateChange(() => refreshAuth());
  refreshAuth();
})();



/* ===== UNKNOWN ARCHIVE + COMPLETE UI TRANSLATIONS ===== */
(() => {
  const words = {
    en: {
      archiveName:"THE ARCHIVE", archiveCardDesc:"Stories, discoveries and things worth remembering.",
      open:"Explore collection ↗️", close:"Close ✕", addStory:"Add your story +",
      submitTitle:"Share your story", reviewNote:"Your story will be reviewed before publication.",
      storyTitle:"Story title", storyBody:"Write your story...", anonymous:"Publish anonymously",
      sendStory:"Submit for review", displayName:"Display name", email:"Email", password:"Password",
      createAccount:"Create account", login:"Log in", logout:"Log out",
      loadingPosts:"Loading stories...", noPosts:"No published stories yet.",
      postsError:"Could not load stories. Please try again.",
      loginFirst:"Please log in before submitting a story.",
      missingFields:"Please complete the title and story.",
      sending:"Submitting your story...", submitted:"Your story was submitted for review.",
      submitError:"Could not submit your story. Please try again.",
      signedIn:"You are signed in.", signedOut:"You are signed out.",
      signupWait:"Creating your account...", signupDone:"Account created. Check your email if confirmation is required.",
      loginWait:"Signing in...", loginDone:"Signed in successfully.",
      authError:"Authentication failed. Please check your details and try again."
    },
    ar: {
      archiveName:"THE ARCHIVE", archiveCardDesc:"قصص واكتشافات وأشياء تستحق أن نتذكرها.",
      open:"استكشف الأرشيف ↗️", close:"إغلاق ✕", addStory:"أضف قصتك +",
      submitTitle:"شارك قصتك", reviewNote:"ستتم مراجعة قصتك قبل نشرها.",
      storyTitle:"عنوان القصة", storyBody:"اكتب قصتك هنا...", anonymous:"النشر دون إظهار الهوية",
      sendStory:"إرسال للمراجعة", displayName:"الاسم المعروض", email:"البريد الإلكتروني", password:"كلمة المرور",
      createAccount:"إنشاء حساب", login:"تسجيل الدخول", logout:"تسجيل الخروج",
      loadingPosts:"جارٍ تحميل القصص...", noPosts:"لا توجد قصص منشورة حتى الآن.",
      postsError:"تعذر تحميل القصص. حاول مرة أخرى.",
      loginFirst:"سجّل الدخول أولاً لإرسال قصتك.",
      missingFields:"اكتب عنوان القصة ومحتواها.",
      sending:"جارٍ إرسال قصتك...", submitted:"تم إرسال قصتك للمراجعة.",
      submitError:"تعذر إرسال القصة. حاول مرة أخرى.",
      signedIn:"تم تسجيل الدخول.", signedOut:"تم تسجيل الخروج.",
      signupWait:"جارٍ إنشاء الحساب...", signupDone:"تم إنشاء الحساب. راجع بريدك إذا طُلب تأكيده.",
      loginWait:"جارٍ تسجيل الدخول...", loginDone:"تم تسجيل الدخول بنجاح.",
      authError:"تعذر تسجيل الدخول. راجع بياناتك وحاول مرة أخرى."
    },
    ru: {
      archiveName:"THE ARCHIVE", archiveCardDesc:"Истории, открытия и то, что стоит помнить.",
      open:"Открыть архив ↗️", close:"Закрыть ✕", addStory:"Добавить свою историю +",
      submitTitle:"Поделитесь своей историей", reviewNote:"Перед публикацией история пройдет проверку.",
      storyTitle:"Название истории", storyBody:"Напишите свою историю...", anonymous:"Опубликовать анонимно",
      sendStory:"Отправить на проверку", displayName:"Отображаемое имя", email:"Электронная почта", password:"Пароль",
      createAccount:"Создать аккаунт", login:"Войти", logout:"Выйти",
      loadingPosts:"Загрузка историй...", noPosts:"Пока нет опубликованных историй.",
      postsError:"Не удалось загрузить истории. Попробуйте ещё раз.",
      loginFirst:"Войдите в аккаунт, чтобы отправить историю.",
      missingFields:"Заполните название и текст истории.",
      sending:"Отправка истории...", submitted:"История отправлена на проверку.",
      submitError:"Не удалось отправить историю. Попробуйте ещё раз.",
      signedIn:"Вы вошли в аккаунт.", signedOut:"Вы вышли из аккаунта.",
      signupWait:"Создание аккаунта...", signupDone:"Аккаунт создан. При необходимости подтвердите почту.",
      loginWait:"Вход...", loginDone:"Вход выполнен.",
      authError:"Не удалось войти. Проверьте данные и попробуйте снова."
    }
  };

  // Keep the brand name exactly UNKNOWN in every language.
  for (const lang of ["en","ar","ru"]) {
    Object.assign(translations[lang], {
      archiveName: words[lang].archiveName,
      unknown: "— UNKNOWN",
      count: lang === "en" ? "01 COLLECTION" : lang === "ar" ? "مجموعة واحدة" : "1 КОЛЛЕКЦИЯ"
    });
  }

  const archive = document.getElementById("unknown-archive-view");
  const modal = document.getElementById("unknown-story-modal");
  const postsBox = document.getElementById("unknown-posts-list");
  const form = document.getElementById("unknown-story-form");
  const message = document.getElementById("unknown-story-message");
  const langSelect = document.getElementById("language");
  const currentLang = () => localStorage.getItem("unknown-language") || "en";
  const t = key => (words[currentLang()] || words.en)[key] || key;

  function applyExtraLanguage() {
    const lang = currentLang();
    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
      const key = el.dataset.i18nPlaceholder;
      if (words[lang][key]) el.placeholder = words[lang][key];
    });
    document.documentElement.classList.add("i18n-ready");
  }

  const originalSetLanguage = window.setLanguage;
  // Existing setLanguage handles the site's original text; this reapplies new fields.
  if (langSelect) langSelect.addEventListener("change", () => setTimeout(applyExtraLanguage, 0));
  applyExtraLanguage();

  function openArchive() {
    archive.hidden = false;
    document.body.style.overflow = "hidden";
    loadPosts();
  }
  function closeArchive() {
    archive.hidden = true;
    document.body.style.overflow = "";
    modal.hidden = true;
  }

  document.querySelectorAll('a[href="#archive"], #open-archive').forEach(el => {
    el.addEventListener("click", e => { e.preventDefault(); openArchive(); });
  });
  document.getElementById("close-archive").addEventListener("click", closeArchive);
  document.getElementById("archive-home").addEventListener("click", e => { e.preventDefault(); closeArchive(); window.scrollTo(0,0); });

  async function loadPosts() {
    postsBox.replaceChildren();
    const loading = document.createElement("p");
    loading.textContent = t("loadingPosts");
    postsBox.appendChild(loading);

    const { data, error } = await supabaseClient
      .from("posts")
      .select("id,title,body,language,is_anonymous,created_at")
      .eq("status", "approved")
      .order("created_at", { ascending: false });

    postsBox.replaceChildren();
    if (error) {
      const p = document.createElement("p"); p.textContent = t("postsError"); postsBox.appendChild(p);
      console.error("Archive load failed:", error.message);
      return;
    }
    if (!data || data.length === 0) {
      const p = document.createElement("p"); p.textContent = t("noPosts"); postsBox.appendChild(p);
      return;
    }

    data.forEach(post => {
      const article = document.createElement("article");
      article.className = "unknown-post-card";
      const title = document.createElement("h3");
      title.textContent = post.title || "";
      const body = document.createElement("p");
      body.textContent = post.body || "";
      const meta = document.createElement("div");
      meta.className = "unknown-post-meta";
      meta.textContent = post.is_anonymous ? "UNKNOWN" : new Date(post.created_at).toLocaleDateString(
        currentLang() === "ar" ? "ar-EG" : currentLang() === "ru" ? "ru-RU" : "en"
      );
      article.append(title, body, meta);
      postsBox.appendChild(article);
    });
  }

  document.getElementById("unknown-add-story").addEventListener("click", async () => {
    const { data } = await supabaseClient.auth.getSession();
    if (!data.session) {
      closeArchive();
      const authMessage = document.getElementById("auth-message");
      if (authMessage) authMessage.textContent = t("loginFirst");
      document.getElementById("account").scrollIntoView({ behavior: "smooth" });
      return;
    }
    message.textContent = "";
    modal.hidden = false;
  });

  document.getElementById("unknown-close-form").addEventListener("click", () => {
    modal.hidden = true;
  });

  form.addEventListener("submit", async e => {
    e.preventDefault();
    const title = document.getElementById("unknown-story-title").value.trim();
    const body = document.getElementById("unknown-story-body").value.trim();
    const anonymous = document.getElementById("unknown-story-anonymous").checked;
    if (!title || !body) { message.textContent = t("missingFields"); return; }

    const { data: sessionData } = await supabaseClient.auth.getSession();
    if (!sessionData.session) { message.textContent = t("loginFirst"); return; }

    const submit = form.querySelector('button[type="submit"]');
    submit.disabled = true;
    message.textContent = t("sending");
    try {
      const { error } = await supabaseClient.from("posts").insert({
        author_id: sessionData.session.user.id,
        title,
        body,
        category: "general",
        language: currentLang(),
        is_anonymous: anonymous,
        status: "pending"
      });
      if (error) throw error;
      message.textContent = t("submitted");
      form.reset();
    } catch (err) {
      console.error("Story submission failed:", err.message);
      message.textContent = t("submitError");
    } finally {
      submit.disabled = false;
    }
  });

  // Hide "Join us" after successful login.
  const joinLink = document.querySelector(".nav-actions .signup");
  async function updateNavigation() {
    const { data } = await supabaseClient.auth.getSession();
    if (joinLink) joinLink.hidden = !!data.session;
  }
  supabaseClient.auth.onAuthStateChange(() => updateNavigation());
  updateNavigation();

  // Ensure the archive view is closed when the page first loads.
  archive.hidden = true;
  modal.hidden = true;
})();

/* UNKNOWN FINAL NAVIGATION AND ARCHIVE FIX */
(() => {
  const archive = document.getElementById("unknown-archive-view");
  const join = document.querySelector(".nav-actions .signup");
  const loginLink = document.querySelector(".nav-actions .login");
  const card = document.getElementById("open-archive");

  function showArchive() {
    if (!archive) {
      console.error("UNKNOWN: archive view element is missing.");
      return;
    }
    archive.hidden = false;
    archive.removeAttribute("hidden");
    archive.style.display = "flex";
    document.body.style.overflow = "hidden";

    if (typeof loadUnknownArchivePosts === "function") {
      loadUnknownArchivePosts();
    } else {
      const box = document.getElementById("unknown-posts-list");
      if (box) box.textContent = " ";
      const add = document.getElementById("unknown-add-story");
      if (add) add.focus();
    }
  }

  function hideArchive() {
    if (archive) {
      archive.hidden = true;
      archive.style.display = "none";
    }
    document.body.style.overflow = "";
  }

  document.addEventListener("click", event => {
    const trigger = event.target.closest(
      '#open-archive, a[href="#archive"]'
    );
    if (trigger) {
      event.preventDefault();
      showArchive();
      return;
    }

    if (event.target.closest("#close-archive, #archive-home")) {
      event.preventDefault();
      hideArchive();
    }
  }, true);

  async function syncNavigation() {
    try {
      const { data, error } = await supabaseClient.auth.getSession();
      if (error) throw error;

      const loggedIn = !!data.session;

      if (join) {
        join.hidden = loggedIn;
        join.style.setProperty("display", loggedIn ? "none" : "", "important");
      }

      if (loginLink) {
        loginLink.hidden = loggedIn;
        loginLink.style.setProperty("display", loggedIn ? "none" : "", "important");
      }
    } catch (error) {
      console.error("UNKNOWN navigation:", error.message);
    }
  }

  syncNavigation();
  supabaseClient.auth.onAuthStateChange(() => {
    setTimeout(syncNavigation, 0);
  });

  if (archive) {
    archive.hidden = true;
    archive.style.display = "none";
  }
})();

/* ===== UNKNOWN FINAL COMPLETE UI TRANSLATION ===== */
(() => {
  const dictionary = {
    en: {
      archive:"Archive", about:"About", login:"Log in", signup:"Join us ↗️",
      eyebrow:"A DIGITAL ARCHIVE OF HUMAN STORIES",
      heroTitle:"EVERYONE HAS<br>A STORY.<br><span>NOT EVERY STORY<br>HAS A NAME.</span>",
      description:"A place for untold stories, hidden thoughts and mysteries waiting to be discovered.",
      explore:"Explore the archive ↗️", discover:"Discover UNKNOWN",
      established:"EST. 2026", identity:"ANONYMOUS · HUMAN · UNKNOWN",
      manifesto:"01 / OUR MANIFESTO",
      manifestoTitle:"Some stories deserve<br>to be heard.",
      manifestoText:"UNKNOWN is a digital space where people share stories, explore mysteries and discover perspectives beyond their own.",
      collection:"02 / THE COLLECTION", archiveTitle:"Explore the unknown.",
      count:"01 COLLECTION", archiveName:"THE ARCHIVE",
      archiveCardDesc:"Stories, discoveries and things worth remembering.",
      open:"Explore collection ↗️", thought:"03 / A THOUGHT",
      quote:"The truth is not always<br>what we see.", unknown:"— UNKNOWN",
      joinLabel:"04 / YOUR STORY STARTS HERE",
      joinTitle:"You have something<br>to share.",
      joinText:"Become part of the archive. Your story matters.",
      createAccount:"Create account", logout:"Log out",
      approval:"All submissions are reviewed before publication.",
      close:"Close ✕", addStory:"Add your story +",
      submitTitle:"Share your story",
      reviewNote:"Your story will be reviewed before publication.",
      anonymous:"Publish anonymously", sendStory:"Submit for review",
      footerText:"THE HUMAN ARCHIVE ©️ 2026",
      footer:"ABOUT UNKNOWN ↗️",
      displayName:"Display name", email:"Email", password:"Password",
      storyTitle:"Story title", storyBody:"Write your story..."
    },
    ar: {
      archive:"الأرشيف", about:"عن الموقع", login:"تسجيل الدخول",
      signup:"انضم إلينا ↗️",
      eyebrow:"أرشيف رقمي للقصص الإنسانية",
      heroTitle:"كل شخص لديه<br>قصة.<br><span>لكن ليست كل قصة<br>لها اسم.</span>",
      description:"مساحة للقصص التي لم تُروَ، والأفكار المخفية، والألغاز التي تنتظر اكتشافها.",
      explore:"استكشف الأرشيف ↗️", discover:"اكتشف UNKNOWN",
      established:"تأسس عام 2026",
      identity:"مجهول · إنساني · UNKNOWN",
      manifesto:"01 / رسالتنا",
      manifestoTitle:"بعض القصص تستحق<br>أن تُسمع.",
      manifestoText:"UNKNOWN مساحة رقمية يشارك فيها الناس قصصهم، ويستكشفون الألغاز، ويتعرفون على وجهات نظر مختلفة.",
      collection:"02 / المجموعة", archiveTitle:"اكتشف المجهول.",
      count:"مجموعة واحدة", archiveName:"الأرشيف",
      archiveCardDesc:"قصص واكتشافات وأشياء تستحق أن نتذكرها.",
      open:"استكشف المجموعة ↗️", thought:"03 / فكرة",
      quote:"الحقيقة ليست دائمًا<br>كما نراها.", unknown:"— UNKNOWN",
      joinLabel:"04 / قصتك تبدأ هنا",
      joinTitle:"لديك شيء<br>تريد مشاركته.",
      joinText:"كن جزءًا من الأرشيف. قصتك لها قيمة.",
      createAccount:"إنشاء حساب", logout:"تسجيل الخروج",
      approval:"تتم مراجعة جميع المشاركات قبل نشرها.",
      close:"إغلاق ✕", addStory:"أضف قصتك +",
      submitTitle:"شارك قصتك",
      reviewNote:"ستتم مراجعة قصتك قبل نشرها.",
      anonymous:"النشر دون إظهار الهوية",
      sendStory:"إرسال للمراجعة",
      footerText:"الأرشيف الإنساني ©️ 2026",
      footer:"عن UNKNOWN ↗️",
      displayName:"الاسم المعروض", email:"البريد الإلكتروني",
      password:"كلمة المرور", storyTitle:"عنوان القصة",
      storyBody:"اكتب قصتك هنا..."
    },
    ru: {
      archive:"Архив", about:"О проекте", login:"Войти",
      signup:"Присоединиться ↗️",
      eyebrow:"ЦИФРОВОЙ АРХИВ ЧЕЛОВЕЧЕСКИХ ИСТОРИЙ",
      heroTitle:"У КАЖДОГО ЕСТЬ<br>ИСТОРИЯ.<br><span>НО НЕ У КАЖДОЙ ИСТОРИИ<br>ЕСТЬ ИМЯ.</span>",
      description:"Место для нерассказанных историй, скрытых мыслей и загадок, ожидающих открытия.",
      explore:"Открыть архив ↗️", discover:"Открыть UNKNOWN",
      established:"ОСНОВАН В 2026",
      identity:"АНОНИМНО · ЧЕЛОВЕЧНО · UNKNOWN",
      manifesto:"01 / НАША МИССИЯ",
      manifestoTitle:"Некоторые истории<br>должны быть услышаны.",
      manifestoText:"UNKNOWN — цифровое пространство, где люди делятся историями, исследуют загадки и открывают новые взгляды.",
      collection:"02 / КОЛЛЕКЦИЯ",
      archiveTitle:"Исследуй неизвестное.",
      count:"1 КОЛЛЕКЦИЯ", archiveName:"АРХИВ",
      archiveCardDesc:"Истории, открытия и то, что стоит помнить.",
      open:"Открыть коллекцию ↗️", thought:"03 / МЫСЛЬ",
      quote:"Правда не всегда<br>такова, какой мы её видим.",
      unknown:"— UNKNOWN",
      joinLabel:"04 / ТВОЯ ИСТОРИЯ НАЧИНАЕТСЯ ЗДЕСЬ",
      joinTitle:"Тебе есть что<br>рассказать.",
      joinText:"Стань частью архива. Твоя история важна.",
      createAccount:"Создать аккаунт", logout:"Выйти",
      approval:"Все публикации проверяются перед размещением.",
      close:"Закрыть ✕", addStory:"Добавить свою историю +",
      submitTitle:"Поделитесь своей историей",
      reviewNote:"Перед публикацией история пройдет проверку.",
      anonymous:"Опубликовать анонимно",
      sendStory:"Отправить на проверку",
      footerText:"ЧЕЛОВЕЧЕСКИЙ АРХИВ ©️ 2026",
      footer:"О UNKNOWN ↗️",
      displayName:"Отображаемое имя",
      email:"Электронная почта", password:"Пароль",
      storyTitle:"Название истории",
      storyBody:"Напишите свою историю..."
    }
  };

  function applyUnknownLanguage(lang) {
    const selected = dictionary[lang] ? lang : "en";
    const words = dictionary[selected];

    document.documentElement.lang = selected;
    document.documentElement.dir = selected === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-i18n]").forEach(element => {
      const key = element.dataset.i18n;
      if (Object.prototype.hasOwnProperty.call(words, key)) {
        element.innerHTML = words[key];
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
      const key = element.dataset.i18nPlaceholder;
      if (Object.prototype.hasOwnProperty.call(words, key)) {
        element.placeholder = words[key];
      }
    });

    const language = document.getElementById("language");
    if (language) language.value = selected;

    localStorage.setItem("unknown-language", selected);
  }

  const language = document.getElementById("language");

  if (language) {
    language.addEventListener("change", () => {
      applyUnknownLanguage(language.value);
    });
  }

  applyUnknownLanguage(localStorage.getItem("unknown-language") || "en");

  window.addEventListener("storage", event => {
    if (event.key === "unknown-language" && event.newValue) {
      applyUnknownLanguage(event.newValue);
    }
  });
})();
