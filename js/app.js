const SUPABASE_URL = "https://jeruxxzmruompbiqlhuc.supabase.co";
const SUPABASE_KEY = "sb_publishable_eJ2B3hpHDkXZpOiM7LfdOw_cO-1fimq";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY,
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
      storage: window.localStorage
    }
  }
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


/* ===== UNKNOWN USERNAME AUTH SYSTEM ===== */
(() => {
  const usernameInput = document.getElementById("auth-name");
  const passwordInput = document.getElementById("auth-password");
  const message = document.getElementById("auth-message");
  const signup = document.getElementById("auth-signup");
  const login = document.getElementById("auth-login");
  const logout = document.getElementById("auth-logout");
  const captchaBox = document.querySelector(".h-captcha");

  if (!usernameInput || !passwordInput || !message ||
      !signup || !login || !logout || !captchaBox) return;

  let captchaToken = "";
  window.unknownCaptchaCallback = token => { captchaToken = token; };
  window.unknownCaptchaExpired = () => { captchaToken = ""; };

  const say = value => { message.textContent = value; };

  const authMessages = {
    en: {
      signedIn: "You are signed in.",
      signupSignedIn: "Account created. You are signed in.",
      created: "Account created. Complete a new CAPTCHA, then log in using the same username and password." },
    ar: {
      signedIn: "تم تسجيل الدخول.",
      signupSignedIn: "تم إنشاء الحساب وتسجيل الدخول بنجاح.",
      created: "تم إنشاء الحساب. أكمل اختبار CAPTCHA مرة أخرى، ثم سجّل الدخول بنفس اسم المستخدم وكلمة المرور." },
    ru: {
      signedIn: "Вы вошли в аккаунт.",
      signupSignedIn: "Аккаунт создан, вход выполнен успешно.",
      created: "Аккаунт создан. Пройдите проверку CAPTCHA ещё раз, затем войдите с тем же именем пользователя и паролем." }
  };

  const authMessage = key => {
    const lang = localStorage.getItem("unknown-language") || document.documentElement.lang || "en";
    return (authMessages[lang] || authMessages.en)[key];
  };

  function resetCaptcha() {
    captchaToken = "";
    if (window.hcaptcha) window.hcaptcha.reset();
  }

  async function refreshAuth() {
    const { data, error } = await supabaseClient.auth.getSession();
    if (error) {
      say("Could not check your session. Try again.");
      return;
    }

    const loggedIn = !!data.session;
    usernameInput.hidden = loggedIn;
    passwordInput.hidden = loggedIn;
    signup.hidden = loggedIn;
    login.hidden = loggedIn;
    logout.hidden = !loggedIn;
    captchaBox.hidden = loggedIn;

    if (loggedIn) say(authMessage("signedIn"));
  }

  async function authenticate(action) {
    const username = usernameInput.value.trim().toLowerCase();
    const password = passwordInput.value;

    if (!/^[a-z0-9_]{3,24}$/.test(username) || password.length < 6) {
      say("Use a username of 3–24 letters, numbers or underscores, and a password of at least 6 characters.");
      return;
    }

    if (!captchaToken) {
      say("Please complete the CAPTCHA first.");
      return;
    }

    const button = action === "signup" ? signup : login;
    button.disabled = true;
    say(action === "signup" ? "Creating account..." : "Signing in...");

    try {
      const { data, error } = await supabaseClient.functions.invoke("username-auth", {
        body: {
          action,
          username,
          password,
          captchaToken
        }
      });

      if (error) throw error;

      if (data && data.session) {
        const { error: sessionError } = await supabaseClient.auth.setSession({
          access_token: data.session.access_token,
          refresh_token: data.session.refresh_token
        });

        if (sessionError) throw sessionError;

        say(action === "signup"
          ? authMessage("signupSignedIn")
          : authMessage("signedIn"));

        await refreshAuth();
      } else if (data && data.created && data.needsLogin) {
        say(authMessage("created"));
      } else {
        throw new Error((data && data.error) || "Authentication failed. Please try again.");
      }
    } catch (error) {
      say(error && error.message ? error.message : "Authentication failed. Please try again.");
    } finally {
      resetCaptcha();
      button.disabled = false;
    }
  }

  signup.addEventListener("click", () => authenticate("signup"));
  login.addEventListener("click", () => authenticate("login"));

  logout.addEventListener("click", async () => {
    const { error } = await supabaseClient.auth.signOut();
    say(error ? "Could not sign out. Try again." : "Signed out.");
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
      sendStory:"Submit for review", username:"Username", password:"Password",
      createAccount:"Create account", login:"Log in", logout:"Log out",
      loadingPosts:"Loading stories...", noPosts:"No published stories yet.",
      postsError:"Could not load stories. Please try again.",
      loginFirst:"Please log in before submitting a story.",
      missingFields:"Please complete the title and story.",
      sending:"Submitting your story...", submitted:"Your story was submitted for review.",
      submitError:"Could not submit your story. Please try again.",
      signedIn:"You are signed in.", signedOut:"You are signed out.",
      signupWait:"Creating your account...", signupDone:"Account created. You can now log in.",
      loginWait:"Signing in...", loginDone:"Signed in successfully.",
      authError:"Authentication failed. Please check your details and try again."
    },
    ar: {
      archiveName:"THE ARCHIVE", archiveCardDesc:"قصص واكتشافات وأشياء تستحق أن نتذكرها.",
      open:"استكشف الأرشيف ↗️", close:"إغلاق ✕", addStory:"أضف قصتك +",
      submitTitle:"شارك قصتك", reviewNote:"ستتم مراجعة قصتك قبل نشرها.",
      storyTitle:"عنوان القصة", storyBody:"اكتب قصتك هنا...", anonymous:"النشر دون إظهار الهوية",
      sendStory:"إرسال للمراجعة", username:"اسم المستخدم", password:"كلمة المرور",
      createAccount:"إنشاء حساب", login:"تسجيل الدخول", logout:"تسجيل الخروج",
      loadingPosts:"جارٍ تحميل القصص...", noPosts:"لا توجد قصص منشورة حتى الآن.",
      postsError:"تعذر تحميل القصص. حاول مرة أخرى.",
      loginFirst:"سجّل الدخول أولاً لإرسال قصتك.",
      missingFields:"اكتب عنوان القصة ومحتواها.",
      sending:"جارٍ إرسال قصتك...", submitted:"تم إرسال قصتك للمراجعة.",
      submitError:"تعذر إرسال القصة. حاول مرة أخرى.",
      signedIn:"تم تسجيل الدخول.", signedOut:"تم تسجيل الخروج.",
      signupWait:"جارٍ إنشاء الحساب...", signupDone:"تم إنشاء الحساب. يمكنك تسجيل الدخول الآن.",
      loginWait:"جارٍ تسجيل الدخول...", loginDone:"تم تسجيل الدخول بنجاح.",
      authError:"تعذر تسجيل الدخول. راجع بياناتك وحاول مرة أخرى."
    },
    ru: {
      archiveName:"THE ARCHIVE", archiveCardDesc:"Истории, открытия и то, что стоит помнить.",
      open:"Открыть архив ↗️", close:"Закрыть ✕", addStory:"Добавить свою историю +",
      submitTitle:"Поделитесь своей историей", reviewNote:"Перед публикацией история пройдет проверку.",
      storyTitle:"Название истории", storyBody:"Напишите свою историю...", anonymous:"Опубликовать анонимно",
      sendStory:"Отправить на проверку", username:"Имя пользователя", password:"Пароль",
      createAccount:"Создать аккаунт", login:"Войти", logout:"Выйти",
      loadingPosts:"Загрузка историй...", noPosts:"Пока нет опубликованных историй.",
      postsError:"Не удалось загрузить истории. Попробуйте ещё раз.",
      loginFirst:"Войдите в аккаунт, чтобы отправить историю.",
      missingFields:"Заполните название и текст истории.",
      sending:"Отправка истории...", submitted:"История отправлена на проверку.",
      submitError:"Не удалось отправить историю. Попробуйте ещё раз.",
      signedIn:"Вы вошли в аккаунт.", signedOut:"Вы вышли из аккаунта.",
      signupWait:"Создание аккаунта...", signupDone:"Аккаунт создан. Теперь можно войти.",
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

  // ===== OWNER + PARTNER STORY MODERATION =====
  const reviewButton = document.getElementById("unknown-review-toggle");
  const reviewPanel = document.createElement("section");
  reviewPanel.className = "unknown-posts-area";
  reviewPanel.hidden = true;
  reviewPanel.style.padding = "20px";

  const reviewHeading = document.createElement("h3");
  const reviewList = document.createElement("div");
  reviewList.className = "unknown-posts-list";
  reviewPanel.append(reviewHeading, reviewList);

  const archiveHeader = archive.querySelector(".unknown-archive-header");
  if (archiveHeader && reviewButton) {
    archiveHeader.insertAdjacentElement("afterend", reviewPanel);
  }

  function reviewText(key) {
    const lang = currentLang();
    const labels = {
      ar: {
        button: "مراجعة القصص المعلّقة",
        heading: "القصص المعلّقة",
        loading: "جارٍ تحميل القصص المعلّقة...",
        empty: "لا توجد قصص معلّقة.",
        approve: "قبول",
        reject: "رفض",
        anonymous: "نشر مجهول",
        member: "قصة من عضو",
        error: "تعذر تحميل القصص أو تحديثها.",
        approved: "تم قبول القصة ونشرها.",
        rejected: "تم رفض القصة."
      },
      en: {
        button: "Review pending stories",
        heading: "Pending stories",
        loading: "Loading pending stories...",
        empty: "No pending stories.",
        approve: "Approve",
        reject: "Reject",
        anonymous: "Anonymous",
        member: "Member submission",
        error: "Could not load or update stories.",
        approved: "Story approved and published.",
        rejected: "Story rejected."
      },
      ru: {
        button: "Проверить ожидающие истории",
        heading: "Истории на проверке",
        loading: "Загрузка историй...",
        empty: "Нет историй на проверке.",
        approve: "Одобрить",
        reject: "Отклонить",
        anonymous: "Анонимно",
        member: "История участника",
        error: "Не удалось загрузить или обновить истории.",
        approved: "История одобрена и опубликована.",
        rejected: "История отклонена."
      }
    };
    return (labels[lang] || labels.en)[key];
  }

  async function refreshModeratorAccess() {
    if (!reviewButton) return;

    const { data: sessionData } = await supabaseClient.auth.getSession();
    if (!sessionData.session) {
      reviewButton.hidden = true;
      reviewPanel.hidden = true;
      return;
    }

    const { data: profile, error } = await supabaseClient
      .from("profiles")
      .select("role")
      .eq("id", sessionData.session.user.id)
      .maybeSingle();

    const allowed = !error && profile &&
      ["admin", "partner"].includes(profile.role);

    reviewButton.hidden = !allowed;
    reviewButton.textContent = reviewText("button");

    if (!allowed) reviewPanel.hidden = true;
  }

  async function loadPendingStories() {
    reviewList.replaceChildren();

    const loading = document.createElement("p");
    loading.textContent = reviewText("loading");
    reviewList.appendChild(loading);
    reviewHeading.textContent = reviewText("heading");

    const { data, error } = await supabaseClient
      .from("posts")
      .select("id,title,body,language,is_anonymous,created_at")
      .eq("status", "pending")
      .order("created_at", { ascending: true });

    reviewList.replaceChildren();

    if (error) {
      const p = document.createElement("p");
      p.textContent = reviewText("error");
      reviewList.appendChild(p);
      console.error("Pending stories load failed:", error.message);
      return;
    }

    if (!data || !data.length) {
      const p = document.createElement("p");
      p.textContent = reviewText("empty");
      reviewList.appendChild(p);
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
      meta.textContent = post.is_anonymous
        ? reviewText("anonymous")
        : reviewText("member");

      const actions = document.createElement("div");
      actions.style.display = "flex";
      actions.style.gap = "10px";
      actions.style.flexWrap = "wrap";

      const approve = document.createElement("button");
      approve.type = "button";
      approve.className = "unknown-add-button";
      approve.textContent = reviewText("approve");

      const reject = document.createElement("button");
      reject.type = "button";
      reject.className = "unknown-close";
      reject.textContent = reviewText("reject");

      async function moderate(status, button) {
        approve.disabled = true;
        reject.disabled = true;

        try {
          const { data: updated, error: updateError } = await supabaseClient
            .from("posts")
            .update({ status })
            .eq("id", post.id)
            .eq("status", "pending")
            .select("id");

          if (updateError) throw updateError;
          if (!updated || !updated.length) {
            throw new Error("Story was not updated.");
          }

          await loadPendingStories();
          if (status === "approved") await loadPosts();
          console.info(status === "approved"
            ? reviewText("approved")
            : reviewText("rejected"));
        } catch (err) {
          console.error("Story moderation failed:", err.message);
          const p = document.createElement("p");
          p.textContent = reviewText("error");
          article.appendChild(p);
          approve.disabled = false;
          reject.disabled = false;
        }
      }

      approve.addEventListener("click", () => moderate("approved", approve));
      reject.addEventListener("click", () => moderate("rejected", reject));

      actions.append(approve, reject);
      article.append(title, body, meta, actions);
      reviewList.appendChild(article);
    });
  }

  if (reviewButton) {
    reviewButton.addEventListener("click", async () => {
      reviewPanel.hidden = !reviewPanel.hidden;
      if (!reviewPanel.hidden) await loadPendingStories();
    });
  }

  supabaseClient.auth.onAuthStateChange(() => refreshModeratorAccess());
  refreshModeratorAccess();
  // ===== END MODERATION =====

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
      article.dataset.postId = post.id;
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
      renderPostComments(post, article);
    });
  }

  const commentWords = {
    ar: { comments:"التعليقات", placeholder:"اكتب تعليقك...", send:"إرسال", delete:"حذف", login:"سجّل الدخول للتعليق", failed:"تعذر تحميل التعليقات أو إرسالها." },
    en: { comments:"Comments", placeholder:"Write a comment...", send:"Send", delete:"Delete", login:"Log in to comment", failed:"Could not load or send comments." },
    ru: { comments:"Комментарии", placeholder:"Напишите комментарий...", send:"Отправить", delete:"Удалить", login:"Войдите, чтобы комментировать", failed:"Не удалось загрузить или отправить комментарий." }
  };
  const commentText = key => (commentWords[currentLang()] || commentWords.en)[key];

  async function getModerator() {
    const { data } = await supabaseClient.auth.getSession();
    if (!data.session) return null;
    const { data: profile, error } = await supabaseClient
      .from("profiles").select("role")
      .eq("id", data.session.user.id).maybeSingle();
    return !error && profile && ["admin", "partner"].includes(profile.role)
      ? data.session.user : null;
  }

  async function renderPostComments(post, article) {
    const area = document.createElement("section");
    area.className = "unknown-comments";
    const heading = document.createElement("h4");
    heading.textContent = commentText("comments");
    const list = document.createElement("div");
    list.className = "unknown-comments-list";
    const form = document.createElement("form");
    form.className = "unknown-comment-form";
    const input = document.createElement("textarea");
    input.maxLength = 3000;
    input.required = true;
    input.placeholder = commentText("placeholder");
    const send = document.createElement("button");
    send.type = "submit";
    send.textContent = commentText("send");
    form.append(input, send);
    area.append(heading, list, form);
    article.appendChild(area);

    const moderator = await getModerator();
    if (moderator) {
      const removePost = document.createElement("button");
      removePost.type = "button";
      removePost.className = "unknown-delete-story-button";
      const deleteStoryLabels = {
        ar: "حذف القصة",
        en: "Delete story",
        ru: "Удалить историю"
      };
      removePost.textContent = deleteStoryLabels[currentLang()] || deleteStoryLabels.en;
      removePost.addEventListener("click", async () => {
        if (!confirm(commentText("delete") + "?")) return;
        const { error } = await supabaseClient.from("posts").delete().eq("id", post.id);
        if (error) {
          console.error("Post deletion failed:", error);
          alert(commentText("failed"));
          return;
        }
        article.remove();
      });
      article.insertBefore(removePost, area);
    }

    async function loadComments() {
      list.replaceChildren();
      const { data, error } = await supabaseClient
        .from("comments")
        .select("id,body,created_at")
        .eq("post_id", post.id)
        .eq("status", "approved")
        .order("created_at", { ascending: true });
      if (error) {
        console.error("Comments load failed:", error);
        list.textContent = commentText("failed");
        return;
      }
      for (const item of (data || [])) {
        const row = document.createElement("div");
        row.className = "unknown-comment";
        const content = document.createElement("p");
        content.textContent = item.body;
        row.appendChild(content);
        if (moderator) {
          const remove = document.createElement("button");
          remove.type = "button";
          remove.className = "unknown-delete-button";
          remove.textContent = commentText("delete");
          remove.addEventListener("click", async () => {
            const { error: deleteError } = await supabaseClient
              .from("comments").delete().eq("id", item.id);
            if (deleteError) {
              console.error("Comment deletion failed:", deleteError);
              alert(commentText("failed"));
              return;
            }
            row.remove();
          });
          row.appendChild(remove);
        }
        list.appendChild(row);
      }
    }

    form.addEventListener("submit", async event => {
      event.preventDefault();
      const body = input.value.trim();
      if (!body) return;
      const { data } = await supabaseClient.auth.getSession();
      if (!data.session) {
        alert(commentText("login"));
        return;
      }
      send.disabled = true;
      const { error } = await supabaseClient.from("comments").insert({
        post_id: post.id,
        author_id: data.session.user.id,
        body,
        status: "approved"
      });
      send.disabled = false;
      if (error) {
        console.error("Comment insert failed:", error);
        alert(commentText("failed"));
        return;
      }
      input.value = "";
      await loadComments();
    });

    await loadComments();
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
      username:"Username", password:"Password",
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
      username:"اسم المستخدم",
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
      username:"Имя пользователя",
      password:"Пароль",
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


/* UNKNOWN interactive Christmas Santa */
(() => {
  if (document.getElementById("unknown-santa")) return;

  const santa = document.createElement("button");
  santa.id = "unknown-santa";
  santa.type = "button";
  santa.textContent = "🎅";
  santa.setAttribute("aria-label", "Christmas Santa");
  santa.title = "Ho ho ho!";

  const bubble = document.createElement("div");
  bubble.id = "unknown-santa-bubble";
  bubble.setAttribute("role", "status");

  document.body.append(santa, bubble);

  const greetings = {
    en: ["Ho ho ho! Merry Christmas! 🎄", "A little magic for your day! ✨", "Keep spreading kindness! ❤️", "Have a wonderful day! 🎁"],
    ar: ["هو هو هو! عيد ميلاد مجيد! 🎄", "شوية سحر ليومك! ✨", "انشر البهجة والمحبة! ❤️", "أتمنى لك يومًا رائعًا! 🎁"],
    ru: ["Хо-хо-хо! С Рождеством! 🎄", "Немного волшебства для тебя! ✨", "Дарите добро! ❤️", "Прекрасного тебе дня! 🎁"]
  };

  let greetingIndex = 0;
  let hideTimer;
  let targetX = Math.max(12, window.innerWidth - 90);
  let targetY = Math.round(window.innerHeight * .72);
  let moving = false;

  function language() {
    const lang = localStorage.getItem("unknown-language") || document.documentElement.lang || "en";
    return greetings[lang] ? lang : "en";
  }

  function place(x, y) {
    const maxX = Math.max(8, window.innerWidth - 68);
    const maxY = Math.max(8, window.innerHeight - 70);
    targetX = Math.max(8, Math.min(maxX, x));
    targetY = Math.max(8, Math.min(maxY, y));
    santa.style.left = targetX + "px";
    santa.style.top = targetY + "px";
    bubble.style.left = Math.max(8, Math.min(window.innerWidth - 220, targetX - 145)) + "px";
    bubble.style.top = Math.max(8, targetY - 48) + "px";
  }

  function speak() {
    const list = greetings[language()];
    bubble.textContent = list[greetingIndex % list.length];
    greetingIndex++;
    bubble.classList.add("visible");
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => bubble.classList.remove("visible"), 3000);
    santa.classList.remove("jumping");
    void santa.offsetWidth;
    santa.classList.add("jumping");
  }

  let lastMove = 0;
  document.addEventListener("pointermove", event => {
    if (event.pointerType === "touch") return;
    const now = Date.now();
    if (now - lastMove < 100) return;
    lastMove = now;
    place(event.clientX + 24, event.clientY + 18);
  }, { passive: true });

  santa.addEventListener("click", speak);
  santa.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") speak();
  });

  window.addEventListener("resize", () => place(targetX, targetY));
  place(targetX, targetY);
  setTimeout(speak, 1800);
})();


/* UNKNOWN cartoon Santa mouse follower */
(() => {
  if (document.getElementById("unknown-santa")) return;

  const santa = document.createElement("button");
  santa.id = "unknown-santa";
  santa.type = "button";
  santa.setAttribute("aria-label", "Christmas Santa");

  const img = document.createElement("img");
  img.src = new URL("assets/santa-running.gif", document.baseURI).href;
  img.alt = "";
  santa.appendChild(img);

  const bubble = document.createElement("div");
  bubble.id = "unknown-santa-bubble";
  document.body.append(santa, bubble);

  let x = innerWidth - 100, y = innerHeight - 130;
  let tx = x, ty = y;
  let hide;

  const messages = {
    ar: ["هو هو هو! 🎄", "الحقني لو تقدر!"],
    en: ["Ho ho ho! Merry Christmas!", "Catch me!"],
    ru: ["Хо-хо-хо! С Рождеством!", "Догони меня!"]
  };

  function say() {
    const lang = (localStorage.getItem("unknown-language") || document.documentElement.lang || "en").slice(0,2);
    const list = messages[lang] || messages.en;
    bubble.textContent = list[Math.floor(Math.random() * list.length)];
    bubble.classList.add("visible");
    clearTimeout(hide);
    hide = setTimeout(() => bubble.classList.remove("visible"), 2200);
  }

  function animate() {
    x += (tx - x) * 0.09;
    y += (ty - y) * 0.09;
    santa.style.transform = `translate(${x}px,${y}px)`;
    bubble.style.left = Math.max(8, x - 120) + "px";
    bubble.style.top = Math.max(8, y - 45) + "px";
    requestAnimationFrame(animate);
  }

  document.addEventListener("pointermove", e => {
    if (e.pointerType === "touch") return;
    tx = Math.max(5, Math.min(innerWidth - 65, e.clientX - 55));
    ty = Math.max(5, Math.min(innerHeight - 75, e.clientY - 35));
  }, {passive:true});

  santa.addEventListener("click", say);
  animate();
})();
