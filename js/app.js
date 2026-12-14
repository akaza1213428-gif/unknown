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

  if (!nameInput || !emailInput || !passwordInput || !message ||
      !signup || !login || !logout) return;

  const say = (text) => { message.textContent = text; };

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

    signup.disabled = true;
    say("Creating account...");
    try {
      const { data, error } = await supabaseClient.auth.signUp({
        email,
        password,
        options: { data: { display_name: displayName } }
      });
      if (error) throw error;
      say(data.session
        ? "Account created. You are signed in."
        : "Account created. Check your email to confirm your address.");
      await refreshAuth();
    } catch (error) {
      say(error.message);
    } finally {
      signup.disabled = false;
    }
  });

  login.addEventListener("click", async () => {
    const email = emailInput.value.trim();
    const password = passwordInput.value;
    if (!email || !password) { say("Enter your email and password."); return; }

    login.disabled = true;
    say("Signing in...");
    try {
      const { error } = await supabaseClient.auth.signInWithPassword({ email, password });
      if (error) throw error;
      say("Signed in successfully.");
      await refreshAuth();
    } catch (error) {
      say(error.message);
    } finally {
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
