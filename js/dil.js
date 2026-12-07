/* ==========================================================
   DİL SEÇİMİ (Echo Requiem ve Echo Studio sayfalarında ortak)
   Sağ üstteki dil menüsü + seçili dil. Sayfalar Dil.on(fn) ile
   dil değişince haber alır. Seçim tarayıcıda hatırlanır.
   ========================================================== */
window.Dil = (() => {
  const LANGS = [
    ["tr", "Türkçe"], ["en", "English"], ["de", "Deutsch"], ["fr", "Français"], ["es", "Español"], ["it", "Italiano"],
    ["pt", "Português"], ["nl", "Nederlands"], ["pl", "Polski"], ["cs", "Čeština"], ["sk", "Slovenčina"], ["sl", "Slovenščina"],
    ["hr", "Hrvatski"], ["ro", "Română"], ["hu", "Magyar"], ["sv", "Svenska"], ["da", "Dansk"], ["nb", "Norsk bokmål"],
    ["fi", "Suomi"], ["el", "Ελληνικά"], ["bg", "Български"], ["ru", "Русский"], ["uk", "Українська"], ["lt", "Lietuvių"],
    ["lv", "Latviešu"], ["id", "Bahasa Indonesia"], ["ms", "Bahasa Melayu"], ["vi", "Tiếng Việt"], ["ar", "العربية"], ["fa", "فارسی"],
    ["he", "עברית"], ["hi", "हिन्दी"], ["th", "ไทย"], ["ja", "日本語"], ["zh", "简体中文"], ["zh-TW", "繁體中文"], ["ko", "한국어"],
  ];
  const RTL = new Set(["ar", "fa", "he"]);   // sağdan sola yazılan diller
  const BACK = { tr: "Geri", en: "Back", de: "Zurück", fr: "Retour", es: "Volver", it: "Indietro", pt: "Voltar", pl: "Wstecz", ru: "Назад", ja: "戻る", zh: "返回", ko: "뒤로", nl: "Terug", cs: "Zpět", ro: "Înapoi", hu: "Vissza", sv: "Tillbaka", el: "Πίσω", uk: "Назад", id: "Kembali", da: "Tilbage", nb: "Tilbake", fi: "Takaisin", vi: "Quay lại", ms: "Kembali", ar: "رجوع", fa: "بازگشت", he: "חזרה", hi: "वापस", th: "ย้อนกลับ", "zh-TW": "返回", sk: "Späť", hr: "Natrag", sl: "Nazaj", bg: "Назад", lt: "Atgal", lv: "Atpakaļ" };
  const LABEL = { tr: "Dil", en: "Language", de: "Sprache", fr: "Langue", es: "Idioma", it: "Lingua", pt: "Idioma", pl: "Język", ru: "Язык", ja: "言語", zh: "语言", ko: "언어", nl: "Taal", cs: "Jazyk", ro: "Limbă", hu: "Nyelv", sv: "Språk", el: "Γλώσσα", uk: "Мова", id: "Bahasa", da: "Sprog", nb: "Språk", fi: "Kieli", vi: "Ngôn ngữ", ms: "Bahasa", ar: "اللغة", fa: "زبان", he: "שפה", hi: "भाषा", th: "ภาษา", "zh-TW": "語言", sk: "Jazyk", hr: "Jezik", sl: "Jezik", bg: "Език", lt: "Kalba", lv: "Valoda" };
  const ICON = {
    globe: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.4 2.4 3.6 5.2 3.6 8.5s-1.2 6.1-3.6 8.5c-2.4-2.4-3.6-5.2-3.6-8.5s1.2-6.1 3.6-8.5z"/></svg>',
    chev: '<svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>',
    check: '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  };
  let lang = null;
  try { lang = localStorage.getItem("er-lang"); } catch {}
  // ilk ziyarette: tarayıcının dili (ör. "pt-BR" → pt); desteklenmiyorsa İngilizce
  const has = (k) => LANGS.some(([x]) => x === k);
  const norm = (l) => {
    l = String(l).toLowerCase();
    if (/^zh-(tw|hk|mo|hant)/.test(l)) return "zh-TW";
    const b = l.split("-")[0];
    return { no: "nb", nn: "nb", iw: "he", in: "id", fil: "en" }[b] || b;
  };
  if (!has(lang)) lang = (navigator.languages || [navigator.language || ""]).map(norm).find(has) || "en";
  const setDoc = (l) => { document.documentElement.lang = l; document.documentElement.dir = RTL.has(l) ? "rtl" : "ltr"; };
  setDoc(lang);
  const subs = [];
  let box = null;
  // aile/uygulama durumu: dosyalarda Türkçe yazılır, sayfada seçili dilde görünür
  const STATUS = {
    "Yayında": { en: "Available", de: "Verfügbar", fr: "Disponible", es: "Disponible", it: "Disponibile", pt: "Disponível", pl: "Dostępne", ru: "Доступно", ja: "公開中", zh: "已发布", ko: "출시됨", nl: "Beschikbaar", cs: "K dispozici", ro: "Disponibil", hu: "Elérhető", sv: "Tillgänglig", el: "Διαθέσιμο", uk: "Доступно", id: "Tersedia", da: "Tilgængelig", nb: "Tilgjengelig", fi: "Saatavilla", vi: "Đã có", ms: "Tersedia", ar: "متاح", fa: "در دسترس", he: "זמין", hi: "उपलब्ध", th: "พร้อมใช้งาน", "zh-TW": "已推出", sk: "K dispozícii", hr: "Dostupno", sl: "Na voljo", bg: "Налично", lt: "Prieinama", lv: "Pieejams" },
    "Yakında": { en: "Coming soon", de: "Demnächst", fr: "Bientôt", es: "Próximamente", it: "Prossimamente", pt: "Em breve", pl: "Wkrótce", ru: "Скоро", ja: "近日公開", zh: "即将推出", ko: "출시 예정", nl: "Binnenkort", cs: "Již brzy", ro: "În curând", hu: "Hamarosan", sv: "Kommer snart", el: "Σύντομα", uk: "Незабаром", id: "Segera hadir", da: "Kommer snart", nb: "Kommer snart", fi: "Tulossa pian", vi: "Sắp ra mắt", ms: "Akan datang", ar: "قريبًا", fa: "به‌زودی", he: "בקרוב", hi: "जल्द आ रहा है", th: "เร็ว ๆ นี้", "zh-TW": "即將推出", sk: "Už čoskoro", hr: "Uskoro", sl: "Kmalu", bg: "Очаквайте скоро", lt: "Jau greitai", lv: "Drīzumā" },
    "Beta": { ru: "Бета", ja: "ベータ", zh: "测试版", ko: "베타", el: "Έκδοση beta", bg: "Бета", uk: "Бета", ar: "تجريبي", fa: "بتا", he: "בטא", hi: "बीटा", th: "เบต้า", "zh-TW": "測試版" },
  };

  // { tr: "...", en: "..." } biçimindeki metinden seçili dili seç; düz metni olduğu gibi döndür
  const pick = (v) => (v && typeof v === "object" && !Array.isArray(v) ? v[lang] ?? v.en ?? v.tr ?? Object.values(v)[0] ?? "" : v ?? "");

  function set(l) {
    if (l === lang) return;
    lang = l;
    setDoc(l);
    try { localStorage.setItem("er-lang", l); } catch {}
    sync();
    subs.forEach((f) => f(l));
  }
  function sync() {
    if (!box) return;
    box.querySelector(".rq-lang-btn b").textContent = lang.toUpperCase();
    box.querySelector(".rq-lang-btn").setAttribute("aria-label", `${LABEL[lang]}: ${LANGS.find(([k]) => k === lang)[1]}`);
    box.querySelectorAll("[data-l]").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.l === lang)));
    const tx = document.querySelector(".view-detail .back .rq-back-tx");
    if (tx) tx.textContent = BACK[lang];
  }

  // detay sayfasının geri düğmesine dilin "Geri"si yazılır
  function mount(view) {
    const back = view.querySelector(".back");
    if (back && !back.querySelector(".rq-back-tx")) {
      const tx = document.createElement("span");
      tx.className = "rq-back-tx";
      back.insertBefore(tx, back.querySelector(".br"));
    }
    sync();
  }

  // dil menüsü: her sayfada sağ üstte (sayfa yüklenince bir kez kurulur)
  function menu() {
    if (!box) {
      box = document.createElement("div");
      box.className = "rq-lang";
      box.innerHTML = `
        <button class="rq-lang-btn glass" aria-haspopup="listbox" aria-expanded="false">${ICON.globe}<b></b>${ICON.chev}</button>
        <ul class="rq-lang-list glass" role="listbox"></ul>`;
      document.body.appendChild(box);
      const btn = box.querySelector(".rq-lang-btn"), list = box.querySelector(".rq-lang-list");
      const open = (on) => {
        if (on && !list.firstChild) {   // liste ilk açılışta kurulur
          list.innerHTML = LANGS.map(([k, n]) =>
            `<li><button role="option" data-l="${k}" lang="${k}" aria-selected="${k === lang}"><span>${n}</span><small>${k.toUpperCase()}</small>${ICON.check}</button></li>`).join("");
          void list.offsetHeight;
        }
        box.classList.toggle("open", on);
        btn.setAttribute("aria-expanded", String(on));
      };
      btn.addEventListener("click", (e) => { e.stopPropagation(); open(!box.classList.contains("open")); });
      list.addEventListener("click", (e) => { const b = e.target.closest("[data-l]"); if (b) { open(false); set(b.dataset.l); } });
      addEventListener("click", (e) => { if (!box.contains(e.target)) open(false); });
      box.close = () => { const was = box.classList.contains("open"); open(false); return was; };
    }
    sync();
  }
  menu();

  // Esc önce açık menüyü kapatsın (sayfadan çıkmasın)
  addEventListener("keydown", (e) => {
    if (e.key === "Escape" && box && box.close()) { e.stopPropagation(); e.preventDefault(); }
  }, true);

  return {
    LANGS,
    get lang() { return lang; },
    pick,
    mount,
    // { tr: "...", en: "..." } tablosundan seçili dil; yoksa İngilizce, o da yoksa Türkçe
    tx: (t) => (t && (t[lang] ?? t.en ?? t.tr)) ?? "",
    status: (s) => (STATUS[s] && STATUS[s][lang]) || s,
    on: (fn) => subs.push(fn),
    date: (s) => { const d = new Date(`${s}T12:00:00`); return isNaN(d) ? s || "" : d.toLocaleDateString(lang, { day: "numeric", month: "long", year: "numeric" }); },
  };
})();
