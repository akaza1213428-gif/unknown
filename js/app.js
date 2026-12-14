const translations = {
  en: {
    archive: "Archive",
    about: "About",
    mysteries: "Mysteries",
    login: "Log in",
    signup: "Join us ↗️",
    eyebrow: "A DIGITAL ARCHIVE OF HUMAN STORIES",
    description: "A place for untold stories, hidden thoughts and mysteries waiting to be discovered.",
    explore: "Explore the archive ↗️",
    discover: "Discover UNKNOWN",
    manifesto: "01 / OUR MANIFESTO",
    manifestoTitle: "Some stories deserve<br>to be heard.",
    manifestoText: "UNKNOWN is a digital space where people share stories, explore mysteries and discover perspectives beyond their own.",
    collection: "02 / THE COLLECTION",
    archiveTitle: "Explore the unknown.",
    archiveDesc: "Stories, discoveries and things worth remembering.",
    unsaidDesc: "Thoughts and stories shared without a public identity.",
    unsolvedDesc: "Mysteries, questions and stories without answers.",
    open: "Explore collection ↗️",
    thought: "03 / A THOUGHT",
    quote: "The truth is not always<br>what we see.",
    joinLabel: "04 / YOUR STORY STARTS HERE",
    joinTitle: "You have something<br>to share.",
    joinText: "Become part of the archive. Your story matters.",
    create: "Create your account ↗️",
    approval: "All submissions are reviewed before publication.",
    footer: "ABOUT UNKNOWN ↗️"
  },
  ar: {
    archive: "الأرشيف",
    about: "عن الموقع",
    mysteries: "الألغاز",
    login: "تسجيل الدخول",
    signup: "انضم إلينا ↗️",
    eyebrow: "أرشيف رقمي للقصص الإنسانية",
    description: "مساحة للقصص التي لم تُروَ، والأفكار المخفية، والألغاز التي تنتظر اكتشافها.",
    explore: "استكشف الأرشيف ↗️",
    discover: "اكتشف UNKNOWN",
    manifesto: "01 / رسالتنا",
    manifestoTitle: "بعض القصص تستحق<br>أن تُسمع.",
    manifestoText: "UNKNOWN مساحة رقمية يشارك فيها الناس قصصهم، ويستكشفون الألغاز، ويتعرفون على وجهات نظر مختلفة.",
    collection: "02 / المجموعات",
    archiveTitle: "اكتشف المجهول.",
    archiveDesc: "قصص واكتشافات وأشياء تستحق أن نتذكرها.",
    unsaidDesc: "أفكار وقصص تُشارك دون إظهار الهوية للعامة.",
    unsolvedDesc: "ألغاز وأسئلة وقصص بلا إجابات.",
    open: "استكشف المجموعة ↗️",
    thought: "03 / فكرة",
    quote: "الحقيقة ليست دائماً<br>كما نراها.",
    joinLabel: "04 / قصتك تبدأ هنا",
    joinTitle: "لديك شيء<br>تريد مشاركته.",
    joinText: "كن جزءاً من الأرشيف. قصتك لها قيمة.",
    create: "أنشئ حسابك ↗️",
    approval: "تتم مراجعة جميع المشاركات قبل نشرها.",
    footer: "عن UNKNOWN ↗️"
  },
  ru: {
    archive: "Архив",
    about: "О проекте",
    mysteries: "Загадки",
    login: "Войти",
    signup: "Присоединиться ↗️",
    eyebrow: "ЦИФРОВОЙ АРХИВ ЧЕЛОВЕЧЕСКИХ ИСТОРИЙ",
    description: "Место для нерассказанных историй, скрытых мыслей и загадок, ожидающих открытия.",
    explore: "Открыть архив ↗️",
    discover: "Открыть UNKNOWN",
    manifesto: "01 / НАША МИССИЯ",
    manifestoTitle: "Некоторые истории<br>должны быть услышаны.",
    manifestoText: "UNKNOWN — цифровое пространство, где люди делятся историями, исследуют загадки и открывают новые взгляды.",
    collection: "02 / КОЛЛЕКЦИЯ",
    archiveTitle: "Исследуй неизвестное.",
    archiveDesc: "Истории, открытия и то, что стоит помнить.",
    unsaidDesc: "Мысли и истории без публичного раскрытия личности.",
    unsolvedDesc: "Загадки, вопросы и истории без ответов.",
    open: "Открыть коллекцию ↗️",
    thought: "03 / МЫСЛЬ",
    quote: "Правда не всегда<br>такова, какой мы её видим.",
    joinLabel: "04 / ТВОЯ ИСТОРИЯ НАЧИНАЕТСЯ ЗДЕСЬ",
    joinTitle: "Тебе есть что<br>рассказать.",
    joinText: "Стань частью архива. Твоя история важна.",
    create: "Создать аккаунт ↗️",
    approval: "Все публикации проверяются перед размещением.",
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
  languageSelect.value = lang;
}

languageSelect.addEventListener("change", event => {
  setLanguage(event.target.value);
});

const savedLanguage = localStorage.getItem("unknown-language") || "en";
setLanguage(savedLanguage);
