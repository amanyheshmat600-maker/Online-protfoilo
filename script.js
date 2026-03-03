// Portfolio Starter JS (dark mode + simple language toggle + mailto form + mobile menu)

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const THEME_KEY = "portfolio_theme";
const LANG_KEY = "portfolio_lang";

function setTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem(THEME_KEY, theme);
  const icon = theme === "light" ? "🌙" : "☀️";
  const t1 = $("#themeToggle");
  const t2 = $("#themeToggleMobile");
  if (t1) t1.textContent = icon;
  if (t2) t2.textContent = icon + (theme === "light" ? "" : "");
}

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme") || "dark";
  setTheme(current === "dark" ? "light" : "dark");
}

const I18N = {
  en: {
    portfolio:"Porfolio",
    Download_cv:"C.V.",
    hero_pill: "Student Specializing in Industrial and Energy Systems",
    hero_hi: "Hi, I'm",
    hero_name:"Amani Heshmat",

    hero_subtitle:
      "I am a student of Food Industries Technology with practical experience in food processing and production. This portfolio presents my hands-on projects and technical skills in the field.",
    hero_btn_projects: "View Projects",
    hero_btn_contact: "Contact Me",
    hero_location: "Giza, Egypt",
    hero_degree: "East Port Said University of Technology",
    profile_role: "Food Science Technologist",
    stat_projects: "Projects",
    stat_certificates: "Certificates",
    stat_internships: "Internships",

    about_title: "About Me",
    about_text:
      "I’m a student in Food Industries Technology, interested in practical applications within food processing and industrial production systems. I enjoy working on technical projects, developing new food products, and applying scientific knowledge in hands-on laboratory and manufacturing environments.",
    about_highlights: "Highlights",
    hl1: "Participated in practical training in food processing and production operations.",
    hl2: "Familiar with food manufacturing equipment and quality control procedures.",
    hl3: "Committed to safety standards, hygiene practices, and teamwork in food industry environments.",
    hl4: "Familiarity with packaging machinery and processes.",
    about_education: "Education",
    edu1: "East Port Said University of Technology",
    edu1b: "Food Industries Technology Program",
    edu2: "Expected Graduation: 2027",

    skills_title: "Skills",
    skills_tech: "Technical",
    skills_tools: "Tools",
    skills_soft: "Soft Skills",
    soft1: "Communication",
    soft2: "Problem-solving",
    soft3: "Time management",

    projects_title: "Projects & Internships",
    p1_desc: "A practical project focused on the formulation, processing, and quality evaluation of Nutrimeat, a plant-based meat alternative made primarily from vital wheat gluten. The project included texture optimization, flavor development, and nutritional assessment.",
    p2_desc: "A technical project analyzing safety procedures in industrial or marine environments, including hazard identification and preventive measures.",
    p3_desc: "Practical experience was gained in chocolate and confectionary production processes, quality control procedures, and food manufacturing operations.",

    contact_title: "Contact",
    contact_quick: "Quick Links",
    form_name: "Your name",
    form_email: "Your email",
    form_message: "Message",
    form_send: "Send",

    back_to_top: "Back to top ↑",
  },

  ar: {
    portfolio:"ملف الأعمال الشخصي",
    Download_cv:"السيرة الذاتية",

    hero_pill: "طالب متخصص في أنظمة الصناعة والطاقة",
    hero_hi: "مرحبًا، أنا",
    hero_name:"أماني حشمت",
    hero_subtitle:
      "أنا طالبة في تخصص تكنولوجيا الصناعات الغذائية، ولديّ خبرة عملية في مجال تصنيع وإنتاج الأغذية ويعرض هذا الملف مشاريعي العملية ومهاراتي التقنية في هذا المجال.",
    hero_btn_projects: "عرض المشاريع",
    hero_btn_contact: "تواصل معي",
    hero_location: "الجيزة، مصر",
    hero_degree: "جامعة شرق بورسعيد التكنولوجية",
    profile_role: " تكنولوجي علوم الاغذئة",
    stat_projects: "المشاريع والتدريبات",
    stat_certificates: "الشهادات",
    stat_internships: "التدريبات",
    

    about_title: "نبذة عني",
    about_text:
      "أنا طالبة في تخصص تكنولوجيا الصناعات الغذائية، مهتمة بالتطبيقات العملية في مجال تصنيع الأغذية وأنظمة الإنتاج الصناعي وأستمتع بالعمل على المشاريع التقنية، وتطوير منتجات غذائية جديدة، وتطبيق المعرفة العلمية في بيئات المختبرات والتصنيع العملية.",
    about_highlights: "أبرز النقاط",
    hl1: "شاركتُ في تدريب عملي في عمليات تصنيع وإنتاج الأغذية.",
    hl2: "لديّ معرفة بمعدات تصنيع الأغذية وإجراءات مراقبة الجودة.",
    hl3: "ألتزم بمعايير السلامة وممارسات النظافة والعمل الجماعي في بيئات صناعة الأغذية.",
    hl4: "لديّ معرفة بآلات وعمليات التعبئة والتغليف.",
    about_education: "التعليم",
    edu1: "جامعة شرق بورسعيد التكنولوجية",
    edu1b: "برنامج تكنولوجيا الصناعات الغذائية",
    edu2: "متوقع التخرج: 2027",

    skills_title: "المهارات",
    skills_tech: "المهارات التقنية",
    skills_tools: "الأدوات",
    skills_soft: "المهارات الشخصية",
    soft1: "التواصل",
    soft2: "حل المشكلات",
    soft3: "إدارة الوقت",

    projects_title: "المشاريع و التدريبات",
    p1_desc:"وهو بديل نباتي للحوم مصنوع بشكل أساسي من جلوتين القمح الحيوي. شمل المشروع تحسين الملمس، وتطوير النكهة، والتقييم الغذائي.",
    p2_desc: "مشروع تقني لتحليل إجراءات السلامة في البيئات الصناعية أو البحرية، بما في ذلك تحديد المخاطر ووسائل الوقاية.",
    p3_desc: "تم اكتساب خبرة عملية في عمليات إنتاج الشوكولاتة والحلويات، وإجراءات مراقبة الجودة، وعمليات تصنيع الأغذية.",

    contact_title: "التواصل",
    contact_quick: "روابط سريعة",
    form_name: "الاسم",
    form_email: "البريد الإلكتروني",
    form_message: "الرسالة",
    form_send: "إرسال",

    back_to_top: "العودة إلى الأعلى ↑",



  },
};

function setLanguage(lang) {
  const dict = I18N[lang] || I18N.en;
  document.documentElement.lang = lang === "ar" ? "ar" : "en";
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  $$("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });

  const btn = $("#langToggle");
  const btnM = $("#langToggleMobile");
  const label = lang === "ar" ? "EN" : "AR";
  if (btn) btn.textContent = label;
  if (btnM) btnM.textContent = label;

  localStorage.setItem(LANG_KEY, lang);
}

function toggleLanguage() {
  const current = localStorage.getItem(LANG_KEY) || "en";
  setLanguage(current === "en" ? "ar" : "en");
}

function setupMobileMenu() {
  const burger = $("#burger");
  const menu = $("#mobileMenu");
  if (!burger || !menu) return;

  function closeMenu() {
    menu.hidden = true;
    burger.setAttribute("aria-expanded", "false");
  }

  burger.addEventListener("click", () => {
    const open = burger.getAttribute("aria-expanded") === "true";
    burger.setAttribute("aria-expanded", String(!open));
    menu.hidden = open;
  });

  $$(".mobileLink").forEach((a) => a.addEventListener("click", closeMenu));
}

function setupContactForm() {
  const form = $("#contactForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();

    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);

    // Replace with your real email:
    const to = "you@example.com";
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
  });
}

function init() {
  // Footer year
  const y = $("#year");
  if (y) y.textContent = String(new Date().getFullYear());

  // Theme
  const savedTheme = localStorage.getItem(THEME_KEY) || "dark";
  setTheme(savedTheme);
  $("#themeToggle")?.addEventListener("click", toggleTheme);
  $("#themeToggleMobile")?.addEventListener("click", toggleTheme);

  // Language
  const savedLang = localStorage.getItem(LANG_KEY) || "en";
  setLanguage(savedLang);
  $("#langToggle")?.addEventListener("click", toggleLanguage);
  $("#langToggleMobile")?.addEventListener("click", toggleLanguage);

  setupMobileMenu();
  setupContactForm();
}

document.addEventListener("DOMContentLoaded", init);
