/* ==========================================================
   UYGULAMA RAFI (Echo Studio sayfası; ileride başka aileler de kullanabilir)
   Kare panellerde uygulama simgeleri. Bir panele tıklayınca
   sağdan uygulamanın kendi sayfası gelir: tanıtım, indirme
   bağlantıları, bilgiler, ekran görüntüleri ve sürüm notları.
   Adres: #/studio/<uygulama>  (paylaşılabilir, geri tuşu çalışır)
   Veri: js/uygulamalar.js (UYGULAMALARI_GUNCELLE.bat ile üretilir)
   ========================================================== */
(() => {
  const DATA = window.UYGULAMALAR || {};
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const mb = (n) => (n ? (n >= 1048576 ? `${(n / 1048576).toFixed(n >= 10485760 ? 0 : 1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`) : "");
  const P = (v) => Dil.pick(v);

  const KEYS = ["none", "download", "version", "released", "platform", "size", "req", "license", "source", "notes", "features", "shots", "noDl", "about", "sums"];
  const RAW = {
    tr: ["Henüz uygulama yok.", "İndir", "Sürüm", "Yayın tarihi", "Platform", "Boyut", "Gereksinimler", "Lisans", "Kaynak kodu", "Sürüm notları", "Özellikler", "Ekran görüntüleri", "Henüz indirilebilir bir sürüm yok.", "Hakkında", "SHA-256 sağlama toplamları"],
    en: ["No apps yet.", "Download", "Version", "Released", "Platform", "Size", "Requirements", "License", "Source code", "Release notes", "Features", "Screenshots", "No downloadable release yet.", "About", "SHA-256 checksums"],
    de: ["Noch keine Apps.", "Herunterladen", "Version", "Veröffentlicht", "Plattform", "Größe", "Systemanforderungen", "Lizenz", "Quellcode", "Versionshinweise", "Funktionen", "Screenshots", "Noch keine Version zum Herunterladen.", "Über", "SHA-256-Prüfsummen"],
    fr: ["Aucune application pour l'instant.", "Télécharger", "Version", "Publiée le", "Plateforme", "Taille", "Configuration requise", "Licence", "Code source", "Notes de version", "Fonctionnalités", "Captures d'écran", "Aucune version téléchargeable pour l'instant.", "À propos", "Sommes de contrôle SHA-256"],
    es: ["Aún no hay aplicaciones.", "Descargar", "Versión", "Publicada", "Plataforma", "Tamaño", "Requisitos", "Licencia", "Código fuente", "Notas de la versión", "Funciones", "Capturas de pantalla", "Aún no hay versión para descargar.", "Acerca de", "Sumas de verificación SHA-256"],
    it: ["Ancora nessuna app.", "Scarica", "Versione", "Pubblicata", "Piattaforma", "Dimensione", "Requisiti", "Licenza", "Codice sorgente", "Note di rilascio", "Funzionalità", "Screenshot", "Ancora nessuna versione da scaricare.", "Informazioni", "Checksum SHA-256"],
    pt: ["Ainda não há aplicativos.", "Baixar", "Versão", "Lançamento", "Plataforma", "Tamanho", "Requisitos", "Licença", "Código-fonte", "Notas da versão", "Recursos", "Capturas de tela", "Ainda não há versão para baixar.", "Sobre", "Somas de verificação SHA-256"],
    pl: ["Brak aplikacji.", "Pobierz", "Wersja", "Wydano", "Platforma", "Rozmiar", "Wymagania", "Licencja", "Kod źródłowy", "Informacje o wersji", "Funkcje", "Zrzuty ekranu", "Brak wersji do pobrania.", "O aplikacji", "Sumy kontrolne SHA-256"],
    ru: ["Пока нет приложений.", "Скачать", "Версия", "Дата выпуска", "Платформа", "Размер", "Требования", "Лицензия", "Исходный код", "Примечания к выпуску", "Возможности", "Скриншоты", "Пока нет версии для скачивания.", "О приложении", "Контрольные суммы SHA-256"],
    ja: ["まだアプリはありません。", "ダウンロード", "バージョン", "公開日", "プラットフォーム", "サイズ", "動作環境", "ライセンス", "ソースコード", "リリースノート", "機能", "スクリーンショット", "ダウンロードできるバージョンはまだありません。", "概要", "SHA-256 チェックサム"],
    zh: ["暂无应用。", "下载", "版本", "发布日期", "平台", "大小", "系统要求", "许可", "源代码", "更新说明", "功能", "截图", "暂无可下载的版本。", "简介", "SHA-256 校验和"],
    ko: ["아직 앱이 없습니다.", "다운로드", "버전", "출시일", "플랫폼", "크기", "요구 사양", "라이선스", "소스 코드", "릴리스 노트", "기능", "스크린샷", "아직 다운로드할 수 있는 버전이 없습니다.", "소개", "SHA-256 체크섬"],
    nl: ["Nog geen apps.", "Downloaden", "Versie", "Uitgebracht", "Platform", "Grootte", "Systeemvereisten", "Licentie", "Broncode", "Release-opmerkingen", "Functies", "Schermafbeeldingen", "Nog geen downloadbare versie.", "Over", "SHA-256-controlesommen"],
    cs: ["Zatím žádné aplikace.", "Stáhnout", "Verze", "Vydáno", "Platforma", "Velikost", "Požadavky", "Licence", "Zdrojový kód", "Poznámky k vydání", "Funkce", "Snímky obrazovky", "Zatím žádná verze ke stažení.", "O projektu", "Kontrolní součty SHA-256"],
    ro: ["Încă nu există aplicații.", "Descarcă", "Versiune", "Lansat", "Platformă", "Dimensiune", "Cerințe", "Licență", "Cod sursă", "Note de versiune", "Funcții", "Capturi de ecran", "Încă nu există o versiune descărcabilă.", "Despre", "Sume de control SHA-256"],
    hu: ["Még nincsenek alkalmazások.", "Letöltés", "Verzió", "Megjelent", "Platform", "Méret", "Követelmények", "Licenc", "Forráskód", "Kiadási megjegyzések", "Funkciók", "Képernyőképek", "Még nincs letölthető kiadás.", "Névjegy", "SHA-256 ellenőrzőösszegek"],
    sv: ["Inga appar ännu.", "Ladda ner", "Version", "Släppt", "Plattform", "Storlek", "Systemkrav", "Licens", "Källkod", "Versionsinformation", "Funktioner", "Skärmbilder", "Ingen nedladdningsbar version ännu.", "Om", "SHA-256-kontrollsummor"],
    el: ["Δεν υπάρχουν ακόμη εφαρμογές.", "Λήψη", "Έκδοση", "Κυκλοφορία", "Πλατφόρμα", "Μέγεθος", "Απαιτήσεις", "Άδεια", "Πηγαίος κώδικας", "Σημειώσεις έκδοσης", "Δυνατότητες", "Στιγμιότυπα οθόνης", "Δεν υπάρχει ακόμη έκδοση για λήψη.", "Σχετικά", "Αθροίσματα ελέγχου SHA-256"],
    uk: ["Застосунків поки немає.", "Завантажити", "Версія", "Випущено", "Платформа", "Розмір", "Системні вимоги", "Ліцензія", "Вихідний код", "Примітки до випуску", "Можливості", "Знімки екрана", "Версії для завантаження поки немає.", "Про проєкт", "Контрольні суми SHA-256"],
    id: ["Belum ada aplikasi.", "Unduh", "Versi", "Dirilis", "Platform", "Ukuran", "Persyaratan", "Lisensi", "Kode sumber", "Catatan rilis", "Fitur", "Tangkapan layar", "Belum ada rilis yang bisa diunduh.", "Tentang", "Checksum SHA-256"],
    da: ["Ingen apps endnu.", "Download", "Version", "Udgivet", "Platform", "Størrelse", "Systemkrav", "Licens", "Kildekode", "Udgivelsesnoter", "Funktioner", "Skærmbilleder", "Ingen version til download endnu.", "Om", "SHA-256-kontrolsummer"],
    nb: ["Ingen apper ennå.", "Last ned", "Versjon", "Utgitt", "Plattform", "Størrelse", "Systemkrav", "Lisens", "Kildekode", "Versjonsmerknader", "Funksjoner", "Skjermbilder", "Ingen nedlastbar versjon ennå.", "Om", "SHA-256-sjekksummer"],
    fi: ["Ei vielä sovelluksia.", "Lataa", "Versio", "Julkaistu", "Alusta", "Koko", "Järjestelmävaatimukset", "Lisenssi", "Lähdekoodi", "Julkaisutiedot", "Ominaisuudet", "Kuvakaappaukset", "Ladattavaa versiota ei vielä ole.", "Tietoja", "SHA-256-tarkistussummat"],
    vi: ["Chưa có ứng dụng nào.", "Tải xuống", "Phiên bản", "Phát hành", "Nền tảng", "Dung lượng", "Yêu cầu hệ thống", "Giấy phép", "Mã nguồn", "Ghi chú phát hành", "Tính năng", "Ảnh chụp màn hình", "Chưa có bản phát hành để tải xuống.", "Giới thiệu", "Mã kiểm tra SHA-256"],
    ms: ["Belum ada aplikasi.", "Muat turun", "Versi", "Dikeluarkan", "Platform", "Saiz", "Keperluan", "Lesen", "Kod sumber", "Nota keluaran", "Ciri", "Tangkapan skrin", "Belum ada keluaran untuk dimuat turun.", "Perihal", "Hasil tambah semak SHA-256"],
    ar: ["لا توجد تطبيقات بعد.", "تنزيل", "الإصدار", "تاريخ الإصدار", "المنصة", "الحجم", "المتطلبات", "الترخيص", "الشيفرة المصدرية", "ملاحظات الإصدار", "الميزات", "لقطات الشاشة", "لا يوجد إصدار قابل للتنزيل بعد.", "حول", "مجاميع التحقق SHA-256"],
    fa: ["هنوز برنامه‌ای نیست.", "دانلود", "نسخه", "تاریخ انتشار", "سکو", "حجم", "پیش‌نیازها", "مجوز", "کد منبع", "یادداشت‌های انتشار", "ویژگی‌ها", "نماگرفت‌ها", "هنوز نسخه قابل دانلودی نیست.", "درباره", "چک‌سام‌های SHA-256"],
    he: ["אין עדיין אפליקציות.", "הורדה", "גרסה", "פורסם", "פלטפורמה", "גודל", "דרישות", "רישיון", "קוד מקור", "הערות גרסה", "תכונות", "צילומי מסך", "אין עדיין גרסה להורדה.", "אודות", "סכומי ביקורת SHA-256"],
    hi: ["अभी कोई ऐप नहीं है।", "डाउनलोड करें", "संस्करण", "जारी", "प्लेटफ़ॉर्म", "आकार", "आवश्यकताएँ", "लाइसेंस", "सोर्स कोड", "रिलीज़ नोट्स", "सुविधाएँ", "स्क्रीनशॉट", "अभी कोई डाउनलोड योग्य रिलीज़ नहीं है।", "परिचय", "SHA-256 चेकसम"],
    th: ["ยังไม่มีแอป", "ดาวน์โหลด", "เวอร์ชัน", "เปิดตัว", "แพลตฟอร์ม", "ขนาด", "ความต้องการของระบบ", "สัญญาอนุญาต", "ซอร์สโค้ด", "บันทึกประจำรุ่น", "ฟีเจอร์", "ภาพหน้าจอ", "ยังไม่มีรุ่นให้ดาวน์โหลด", "เกี่ยวกับ", "เช็กซัม SHA-256"],
    "zh-TW": ["目前還沒有應用程式。", "下載", "版本", "發布日期", "平台", "大小", "系統需求", "授權", "原始碼", "版本說明", "功能", "螢幕截圖", "目前還沒有可下載的版本。", "關於", "SHA-256 校驗碼"],
    sk: ["Zatiaľ žiadne aplikácie.", "Stiahnuť", "Verzia", "Vydané", "Platforma", "Veľkosť", "Požiadavky", "Licencia", "Zdrojový kód", "Poznámky k vydaniu", "Funkcie", "Snímky obrazovky", "Zatiaľ žiadna verzia na stiahnutie.", "O projekte", "Kontrolné súčty SHA-256"],
    hr: ["Još nema aplikacija.", "Preuzmi", "Verzija", "Objavljeno", "Platforma", "Veličina", "Zahtjevi", "Licenca", "Izvorni kôd", "Bilješke o izdanju", "Značajke", "Snimke zaslona", "Još nema izdanja za preuzimanje.", "O projektu", "SHA-256 kontrolni zbrojevi"],
    sl: ["Aplikacij še ni.", "Prenesi", "Različica", "Izdano", "Platforma", "Velikost", "Zahteve", "Licenca", "Izvorna koda", "Opombe ob izdaji", "Funkcije", "Posnetki zaslona", "Različice za prenos še ni.", "O projektu", "Kontrolne vsote SHA-256"],
    bg: ["Все още няма приложения.", "Изтегляне", "Версия", "Издадено", "Платформа", "Размер", "Изисквания", "Лиценз", "Програмен код", "Бележки по изданието", "Функции", "Екранни снимки", "Все още няма версия за изтегляне.", "За проекта", "Контролни суми SHA-256"],
    lt: ["Programėlių dar nėra.", "Atsisiųsti", "Versija", "Išleista", "Platforma", "Dydis", "Reikalavimai", "Licencija", "Išeitinis kodas", "Laidos pastabos", "Funkcijos", "Ekrano nuotraukos", "Atsisiunčiamos versijos dar nėra.", "Apie", "SHA-256 kontrolinės sumos"],
    lv: ["Lietotņu vēl nav.", "Lejupielādēt", "Versija", "Izlaists", "Platforma", "Izmērs", "Prasības", "Licence", "Pirmkods", "Laidiena piezīmes", "Funkcijas", "Ekrānuzņēmumi", "Lejupielādējamas versijas vēl nav.", "Par", "SHA-256 kontrolsummas"],
  };
  const T = Object.fromEntries(Object.entries(RAW).map(([l, a]) => [l, Object.fromEntries(KEYS.map((k, i) => [k, a[i]]))]));
  const t = () => T[Dil.lang] || T.en;
  // durum (Yayında/Yakında/Beta) seçili dile js/dil.js içinde çevrilir
  const status = (s) => Dil.status(s);
  const APPS_N = {
    tr: (n) => `${n} uygulama`, en: (n) => `${n} app${n > 1 ? "s" : ""}`, de: (n) => `${n} App${n > 1 ? "s" : ""}`,
    fr: (n) => `${n} application${n > 1 ? "s" : ""}`, es: (n) => `${n} ${n > 1 ? "aplicaciones" : "aplicación"}`, it: (n) => `${n} app`,
    pt: (n) => `${n} aplicativo${n > 1 ? "s" : ""}`, pl: (n) => `Aplikacje: ${n}`, ru: (n) => `Приложений: ${n}`,
    ja: (n) => `${n} 個のアプリ`, zh: (n) => `${n} 个应用`, ko: (n) => `앱 ${n}개`,
    nl: (n) => (n === 1 ? `${n} app` : `${n} apps`),
    cs: (n) => `Aplikace: ${n}`,
    ro: (n) => (n === 1 ? `${n} aplicație` : `${n} aplicații`),
    hu: (n) => `${n} alkalmazás`,
    sv: (n) => (n === 1 ? `${n} app` : `${n} appar`),
    el: (n) => (n === 1 ? `${n} εφαρμογή` : `${n} εφαρμογές`),
    uk: (n) => `Застосунків: ${n}`,
    id: (n) => `${n} aplikasi`,
    da: (n) => (n === 1 ? `${n} app` : `${n} apps`),
    nb: (n) => (n === 1 ? `${n} app` : `${n} apper`),
    fi: (n) => (n === 1 ? `${n} sovellus` : `${n} sovellusta`),
    vi: (n) => `${n} ứng dụng`,
    ms: (n) => `${n} aplikasi`,
    ar: (n) => `التطبيقات: ${n}`,
    fa: (n) => `${n} برنامه`,
    he: (n) => `אפליקציות: ${n}`,
    hi: (n) => `${n} ऐप`,
    th: (n) => `${n} แอป`,
    "zh-TW": (n) => `${n} 個應用程式`,
    sk: (n) => `Aplikácie: ${n}`,
    hr: (n) => `Aplikacije: ${n}`,
    sl: (n) => `Aplikacije: ${n}`,
    bg: (n) => (n === 1 ? `${n} приложение` : `${n} приложения`),
    lt: (n) => `Programėlių: ${n}`,
    lv: (n) => `Lietotnes: ${n}`,
  };
  const stClass = (s) => (s === "Yayında" ? "live" : s === "Beta" ? "beta" : "soon");

  const ICON = {
    down: '<svg viewBox="0 0 24 24"><path d="M12 4v11M7 10.5l5 5 5-5M5 20h14"/></svg>',
    ext: '<svg viewBox="0 0 24 24"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
    back: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H6M11 6l-6 6 6 6" /></svg>',
    check: '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  };

  // işletim sistemleri: her uygulama sayfasında üçü de gösterilir; dosyası olmayan "Mevcut değil" olur
  // (araclar/sayfalari-uret.js içinde aynısı var)
  const OS = [
    { id: "windows", ad: "Windows", re: /windows|\.exe$|\.msi$/i,
      svg: '<svg viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="10" fill="#0078D4"/><path fill="#fff" d="M10 10h9.2v9.2H10zM20.8 10H30v9.2h-9.2zM10 20.8h9.2V30H10zM20.8 20.8H30V30h-9.2z"/></svg>' },
    { id: "macos", ad: "macOS", re: /mac|\.dmg$|\.pkg$/i,
      svg: '<svg viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="10" fill="#ECECEF"/><g fill="#1D1D1F" transform="translate(8 7.6) scale(1.02)"><path d="M16.5 12.6c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.9-3.5.9-.7 0-1.8-.8-3-.8-1.6 0-3 .9-3.8 2.3-1.6 2.8-.4 6.9 1.2 9.1.8 1.1 1.7 2.3 2.9 2.3 1.2 0 1.6-.7 3-.7s1.8.7 3 .7c1.3 0 2.1-1.1 2.8-2.2.9-1.3 1.3-2.5 1.3-2.6 0 0-2.5-1-2.5-3.7zM14.2 5.8c.6-.8 1.1-1.8 1-2.8-.9 0-2 .6-2.7 1.4-.6.7-1.1 1.7-1 2.7 1 .1 2-.5 2.7-1.3z"/></g></svg>' },
    { id: "linux", ad: "Linux", re: /linux|appimage|\.deb$|\.rpm$/i,
      svg: '<svg viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="10" fill="#FCC624"/><ellipse cx="20" cy="23.5" rx="7.6" ry="9" fill="#1D1D1F"/><circle cx="20" cy="13" r="5.4" fill="#1D1D1F"/><ellipse cx="20" cy="25" rx="4.9" ry="6.6" fill="#fff"/><circle cx="18.1" cy="12.2" r="1.35" fill="#fff"/><circle cx="21.9" cy="12.2" r="1.35" fill="#fff"/><circle cx="18.3" cy="12.4" r=".6" fill="#1D1D1F"/><circle cx="21.7" cy="12.4" r=".6" fill="#1D1D1F"/><ellipse cx="20" cy="15.4" rx="2.3" ry="1.1" fill="#F08A00"/><ellipse cx="15.4" cy="32.4" rx="3.3" ry="1.5" fill="#F08A00"/><ellipse cx="24.6" cy="32.4" rx="3.3" ry="1.5" fill="#F08A00"/></svg>' },
  ];
  const NA = { tr: "Mevcut değil", en: "Not available", de: "Nicht verfügbar", fr: "Non disponible", es: "No disponible", it: "Non disponibile",
    pt: "Indisponível", pl: "Niedostępne", ru: "Недоступно", ja: "利用不可", zh: "暂不可用", ko: "이용 불가",
  nl: "Niet beschikbaar",
  cs: "Není k dispozici",
  ro: "Indisponibil",
  hu: "Nem elérhető",
  sv: "Inte tillgänglig",
  el: "Μη διαθέσιμο",
  uk: "Недоступно",
  id: "Tidak tersedia",
  da: "Ikke tilgængelig",
  nb: "Ikke tilgjengelig",
  fi: "Ei saatavilla",
  vi: "Không khả dụng",
  ms: "Tidak tersedia",
  ar: "غير متاح",
  fa: "در دسترس نیست",
  he: "לא זמין",
  hi: "उपलब्ध नहीं",
  th: "ไม่พร้อมใช้งาน",
  "zh-TW": "無法提供",
  sk: "Nedostupné",
  hr: "Nije dostupno",
  sl: "Ni na voljo",
  bg: "Не е налично",
  lt: "Neprieinama",
  lv: "Nav pieejams", };
  const osOf = (d) => (d.os ? OS.find((o) => o.id === d.os) : OS.find((o) => o.re.test(`${P(d.ad) || ""} ${d.baglanti || ""}`)));

  let root = null, family = null, page = null, openId = "";

  /* ---------------- Raf: kare paneller ---------------- */
  function tiles() {
    const list = DATA[family.id] || [];
    if (!list.length) return `<p class="ap-empty">${esc(t().none)}</p>`;
    return list.map((a, n) => `
      <a class="ap-tile" href="#/${esc(family.id)}/${esc(a.id)}" style="--d:${(0.06 * n).toFixed(2)}s" aria-label="${esc(a.ad)}">
        <span class="ap-badge ${stClass(a.durum)}">${esc(status(a.durum))}</span>
        <span class="ap-icon">${a.simge ? `<img src="${esc(a.simge)}" alt="" loading="lazy" draggable="false">` : `<b>${esc(a.ad.slice(0, 1))}</b>`}</span>
        <span class="ap-name">${esc(a.ad)}</span>
        ${a.kisa ? `<span class="ap-sub">${esc(P(a.kisa))}</span>` : ""}
      </a>`).join("");
  }

  function render(el, app) {
    root = el; family = app;
    root.dataset.page = "Uygulamalar";
    root.setAttribute("lang", Dil.lang);
    const view = root.closest(".view-detail");
    if (view) { Dil.mount(view); mountPage(view); }
    root.innerHTML = `<section class="ap" aria-label="${esc(app.name)}"><div class="ap-grid">${tiles()}</div></section>`;
  }

  /* ---------------- Sağdan gelen uygulama sayfası ---------------- */
  function mountPage(view) {
    if (page) return;
    page = document.createElement("section");
    page.className = "ap-page";
    page.setAttribute("aria-hidden", "true");
    page.innerHTML = `
      <a class="back ap-back" data-bracket>${ICON.back}<span class="ap-back-tx"></span><span class="br" aria-hidden="true"></span></a>
      <div class="ap-scroll"><div class="ap-inner"></div></div>`;
    view.appendChild(page);
    page.addEventListener("click", (e) => { const b = e.target.closest(".ap-shot"); if (b) openLb(+b.dataset.k); });
  }

  function info(a) {
    const L = t();
    const size = (a.indirmeler.find((d) => d.boyut) || {}).boyut;
    const rows = [
      [L.version, a.surum],
      [L.released, a.tarih && Dil.date(a.tarih)],
      [L.platform, (a.platformlar || []).join(", ")],
      [L.size, mb(size)],
      [L.req, P(a.gereksinimler)],
      [L.license, a.lisans],
    ].filter(([, v]) => v).map(([k, v]) => `<div${String(v).length > 40 ? ' class="wide"' : ""}><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("");   // uzun bilgi (ör. gereksinimler) tam genişlikte
    const src = a.kaynak ? `<a class="rq-chip" href="${esc(a.kaynak)}" target="_blank" rel="noopener">${ICON.ext}<span>${esc(L.source)}</span></a>` : "";
    return rows || src ? `<div class="rq-block"><dl class="rq-info-list ap-info">${rows}</dl>${src ? `<div class="rq-chips ap-src">${src}</div>` : ""}</div>` : "";
  }

  function fill(a) {
    const L = t();
    const btn = (d, o) => `
      <a class="ap-dl${o ? ` os-${o.id}` : ""}"${o ? ` aria-label="${esc(`${L.download} · ${o.ad} · ${P(d.ad)}`)}"` : ""} href="${esc(d.baglanti)}" ${d.yerel ? `download` : `target="_blank" rel="noopener"`}>
        ${o ? `<i class="ap-os">${o.svg}</i>` : ""}<span><b>${esc(o ? o.ad : L.download)}</b><small>${esc([P(d.ad), mb(d.boyut)].filter(Boolean).join(" · "))}</small></span>${ICON.down}
      </a>`;
    const dls = OS.map((o) => {
      const ds = a.indirmeler.filter((x) => osOf(x) === o);   // aynı sistemin her paketi (ör. kurulum + taşınabilir)
      return ds.length ? ds.map((d) => btn(d, o)).join("") : `
      <div class="ap-dl off os-${o.id}" aria-disabled="true">
        <i class="ap-os">${o.svg}</i><span><b>${esc(o.ad)}</b><small>${esc(NA[Dil.lang] || NA.en)}</small></span>
      </div>`;
    }).join("") + a.indirmeler.filter((d) => !osOf(d)).map((d) => btn(d, null)).join("");
    const feats = (a.ozellikler || []).map(P).filter(Boolean);
    const notes = (a.surumNotlari || []).map((n) => {
      const items = [].concat(P(n.notlar) || []).map(P).filter(Boolean);
      return `<li><div class="ap-note-head"><b>${esc(n.surum ? `v${n.surum}` : "")}</b>${n.tarih ? `<small>${esc(Dil.date(n.tarih))}</small>` : ""}</div>
        ${items.length ? `<ul>${items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}</li>`;
    }).join("");
    const meta = [`<span class="ap-badge ${stClass(a.durum)}">${esc(status(a.durum))}</span>`,
      a.surum && `<span>v${esc(a.surum)}</span>`, ...(a.platformlar || []).map((p) => `<span>${esc(p)}</span>`)].filter(Boolean).join("");

    page.querySelector(".ap-back-tx").textContent = family.name;
    page.querySelector(".ap-back").href = `#/${family.id}`;
    page.setAttribute("lang", Dil.lang);
    page.querySelector(".ap-inner").innerHTML = `
      <header class="ap-head">
        <span class="ap-icon big">${a.simge ? `<img src="${esc(a.simge)}" alt="" draggable="false">` : `<b>${esc(a.ad.slice(0, 1))}</b>`}</span>
        <div class="ap-head-tx">
          <h1>${esc(a.ad)}</h1>
          ${a.kisa ? `<p class="ap-kisa">${esc(P(a.kisa))}</p>` : ""}
          <div class="ap-meta">${meta}</div>
        </div>
      </header>
      <div class="ap-dls">${dls}</div>
      ${a.saglama ? `<p class="ap-sums"><a href="${esc(a.saglama)}" target="_blank" rel="noopener">${esc(L.sums)}</a></p>` : ""}
      <div class="ap-cols">
        <div class="ap-col">
          ${P(a.aciklama) ? `<div class="rq-block"><h4>${esc(L.about)}</h4><p class="ap-desc">${esc(P(a.aciklama))}</p></div>` : ""}
          ${feats.length ? `<div class="rq-block"><h4>${esc(L.features)}</h4><ul class="ap-feats">${feats.map((f) => `<li>${ICON.check}<span>${esc(f)}</span></li>`).join("")}</ul></div>` : ""}
          ${a.ekranlar.length ? `<div class="rq-block"><h4>${esc(L.shots)}</h4><div class="ap-shots">${a.ekranlar.map((s, k) =>
            `<button class="ap-shot" data-k="${k}" aria-label="${esc(L.shots)} ${k + 1} / ${a.ekranlar.length}"><img src="${esc(s)}" alt="" loading="lazy"></button>`).join("")}</div></div>` : ""}
        </div>
        <aside class="ap-col">
          ${info(a)}
          ${notes ? `<div class="rq-block"><h4>${esc(L.notes)}</h4><ol class="ap-notes">${notes}</ol></div>` : ""}
        </aside>
      </div>`;
    page.querySelector(".ap-scroll").scrollTop = 0;
    shots = a.ekranlar;
  }

  /* ---------------- Ekran görüntüsü galerisi ----------------
     Resme tıklayınca sayfanın üstünde açılır. Oklar (klavye, düğmeler ya da
     parmakla kaydırma) resimler arasında gezer; Esc, ✕ ya da boşluğa
     tıklamak kapatır. Site içinde kalınır, yeni sekme açılmaz. */
  const LB = {
    close: { tr: "Kapat", en: "Close", de: "Schließen", fr: "Fermer", es: "Cerrar", it: "Chiudi", pt: "Fechar", pl: "Zamknij", ru: "Закрыть", ja: "閉じる", zh: "关闭", ko: "닫기", nl: "Sluiten", cs: "Zavřít", ro: "Închide", hu: "Bezárás", sv: "Stäng", el: "Κλείσιμο", uk: "Закрити", id: "Tutup", da: "Luk", nb: "Lukk", fi: "Sulje", vi: "Đóng", ms: "Tutup", ar: "إغلاق", fa: "بستن", he: "סגירה", hi: "बंद करें", th: "ปิด", "zh-TW": "關閉", sk: "Zavrieť", hr: "Zatvori", sl: "Zapri", bg: "Затваряне", lt: "Uždaryti", lv: "Aizvērt" },
    prev: { tr: "Önceki", en: "Previous", de: "Zurück", fr: "Précédente", es: "Anterior", it: "Precedente", pt: "Anterior", pl: "Poprzedni", ru: "Назад", ja: "前へ", zh: "上一张", ko: "이전", nl: "Vorige", cs: "Předchozí", ro: "Anterior", hu: "Előző", sv: "Föregående", el: "Προηγούμενο", uk: "Попередня", id: "Sebelumnya", da: "Forrige", nb: "Forrige", fi: "Edellinen", vi: "Trước", ms: "Sebelumnya", ar: "السابق", fa: "قبلی", he: "הקודם", hi: "पिछला", th: "ก่อนหน้า", "zh-TW": "上一張", sk: "Predchádzajúce", hr: "Prethodno", sl: "Prejšnja", bg: "Предишна", lt: "Ankstesnis", lv: "Iepriekšējais" },
    next: { tr: "Sonraki", en: "Next", de: "Weiter", fr: "Suivante", es: "Siguiente", it: "Successiva", pt: "Próxima", pl: "Następny", ru: "Далее", ja: "次へ", zh: "下一张", ko: "다음", nl: "Volgende", cs: "Další", ro: "Următor", hu: "Következő", sv: "Nästa", el: "Επόμενο", uk: "Наступна", id: "Berikutnya", da: "Næste", nb: "Neste", fi: "Seuraava", vi: "Tiếp", ms: "Seterusnya", ar: "التالي", fa: "بعدی", he: "הבא", hi: "अगला", th: "ถัดไป", "zh-TW": "下一張", sk: "Ďalšie", hr: "Sljedeće", sl: "Naslednja", bg: "Следваща", lt: "Kitas", lv: "Nākamais" },
  };
  let shots = [], at = 0, lb = null, lbFocus = null;
  function lightbox() {
    if (lb) return lb;
    lb = document.createElement("div");
    lb.className = "lb";
    lb.setAttribute("role", "dialog");
    lb.setAttribute("aria-modal", "true");
    lb.setAttribute("aria-hidden", "true");
    lb.innerHTML = `
      <figure class="lb-fig"><img class="lb-img" alt=""></figure>
      <button class="lb-btn lb-prev"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button>
      <button class="lb-btn lb-next"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button>
      <button class="lb-btn lb-x"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
      <div class="lb-count"></div>`;
    document.body.appendChild(lb);
    lb.addEventListener("click", (e) => {
      if (e.target.closest(".lb-prev")) return go(-1);
      if (e.target.closest(".lb-next")) return go(1);
      if (!e.target.closest(".lb-img")) closeLb();   // ✕ ya da boşluk
    });
    // parmakla sağa/sola kaydırma
    let x0 = null, y0 = 0;
    lb.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    lb.addEventListener("touchend", (e) => {
      if (x0 == null) return;
      const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) go(dx < 0 ? 1 : -1);
    });
    return lb;
  }
  function show() {
    const img = lb.querySelector(".lb-img");
    img.src = shots[at];
    lb.querySelector(".lb-count").textContent = `${at + 1} / ${shots.length}`;
    lb.classList.toggle("single", shots.length < 2);
    // sıradaki resim önceden yüklensin
    if (shots.length > 1) { const n = new Image(); n.src = shots[(at + 1) % shots.length]; }
  }
  function openLb(k) {
    lightbox();
    at = k;
    lb.querySelector(".lb-x").setAttribute("aria-label", Dil.tx(LB.close));
    lb.querySelector(".lb-prev").setAttribute("aria-label", Dil.tx(LB.prev));
    lb.querySelector(".lb-next").setAttribute("aria-label", Dil.tx(LB.next));
    show();
    lbFocus = document.activeElement;
    lb.classList.add("open");
    lb.setAttribute("aria-hidden", "false");
    lb.querySelector(".lb-x").focus();
  }
  function go(d) { if (shots.length > 1) { at = (at + d + shots.length) % shots.length; show(); if (window.Sfx) Sfx.flip(d); } }
  function closeLb() {
    if (!lb || !lb.classList.contains("open")) return false;
    lb.classList.remove("open");
    if (window.Sfx) Sfx.close();
    lb.setAttribute("aria-hidden", "true");
    if (lbFocus) lbFocus.focus();
    return true;
  }
  // galeri açıkken tuşlar yalnızca galeriye gider (sayfadan çıkmaz, aile değişmez)
  addEventListener("keydown", (e) => {
    if (!lb || !lb.classList.contains("open")) return;
    if (e.key === "Escape") closeLb();
    else if (e.key === "ArrowLeft") go(-1);
    else if (e.key === "ArrowRight") go(1);
    else return;
    e.preventDefault(); e.stopImmediatePropagation();
  }, true);
  addEventListener("hashchange", () => closeLb());   // tarayıcının geri tuşu da kapatsın

  // main.js her adres değişiminde çağırır: sub = uygulama kimliği ya da ""
  function route(sub) {
    if (!page || !family) return;
    const list = DATA[family.id] || [];
    const a = sub && (list.find((x) => x.id === sub) || list.find((x) => (x.eskiKimlikler || []).includes(sub)));
    if (a && a.id !== sub) { history.replaceState(null, "", `#/${family.id}/${a.id}`); }   // eski adres → yeni adres
    if (a) {
      openId = a.id;
      fill(a);
      page.classList.add("open");
      page.setAttribute("aria-hidden", "false");
      document.title = `${a.ad} · ${family.name}`;
    } else close();
  }
  function close(instant) {
    openId = "";
    if (!page) return;
    if (instant) { page.classList.add("instant"); requestAnimationFrame(() => page.classList.remove("instant")); }
    page.classList.remove("open");
    page.setAttribute("aria-hidden", "true");
    if (family) document.title = `${family.name} · Echo Masterworks`;
  }

  Dil.on(() => {
    if (!root || root.dataset.page !== "Uygulamalar") return;
    render(root, family);
    if (openId) { const a = (DATA[family.id] || []).find((x) => x.id === openId); if (a) fill(a); }
  });

  window.Uygulamalar = {
    render, route, close,
    get sub() { return openId; },
    meta: (app) => {
      const n = (DATA[(app || family || {}).id] || []).length;
      return n ? [Dil.tx(APPS_N)(n)] : [];
    },
  };
})();
