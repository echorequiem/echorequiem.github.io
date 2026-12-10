/* ==========================================================
   ECHO AİLELERİ
   Ana ekranda yörüngede dönen aileler. Sıra = yörüngedeki sıra.
   Renkler marka klasöründeki paletle birebir aynıdır.

   Panel (bir aileye tıklayınca açılan önizleme):
     category    : logonun üstüne gelince çıkan küçük etiket
     description : panelde, ailenin içinde ne olduğunu söyleyen kısa davet
     chips       : alttaki küçük etiketler (kendi sayfası olan ailede
                   sayfanın kendisi üretir, ör. eser sayısı)
   Metinler { tr, en, de, … } biçiminde her dil için yazılır; eksik dilde İngilizcesi görünür.
   ========================================================== */
// henüz ürünü olmayan ailelerin panel açıklaması
const SOON = { tr: "Yakında...", en: "Coming soon...", de: "Demnächst...", fr: "Bientôt...", es: "Próximamente...", it: "Prossimamente...", pt: "Em breve...", pl: "Wkrótce...", ru: "Скоро...", ja: "近日公開…", zh: "即将推出……", ko: "곧 공개됩니다...", nl: "Binnenkort...", cs: "Již brzy...", ro: "În curând...", hu: "Hamarosan...", sv: "Kommer snart...", el: "Σύντομα...", uk: "Незабаром...", id: "Segera hadir...", da: "Kommer snart...", nb: "Kommer snart...", fi: "Tulossa pian...", vi: "Sắp ra mắt...", ms: "Akan datang...", ar: "قريبًا...", fa: "به‌زودی...", he: "בקרוב...", hi: "जल्द आ रहा है...", th: "เร็ว ๆ นี้...", "zh-TW": "即將推出……", sk: "Už čoskoro...", hr: "Uskoro...", sl: "Kmalu...", bg: "Очаквайте скоро...", lt: "Jau greitai...", lv: "Drīzumā..." };
window.APPS = [
  {
    id: "requiem",
    name: "Echo Requiem",
    code: "AİLE 01",
    color: "#48FCFC",
    logo: "assets/brand/echo-requiem.webp",
    category: { tr: "Besteler", en: "Compositions", de: "Kompositionen", fr: "Compositions", es: "Composiciones", it: "Composizioni", pt: "Composições", pl: "Kompozycje", ru: "Сочинения", ja: "作品", zh: "作品", ko: "작품", nl: "Composities", cs: "Skladby", ro: "Compoziții", hu: "Szerzemények", sv: "Kompositioner", el: "Συνθέσεις", uk: "Композиції", id: "Komposisi", da: "Kompositioner", nb: "Komposisjoner", fi: "Sävellykset", vi: "Sáng tác", ms: "Gubahan", ar: "المؤلفات", fa: "آهنگ‌سازی‌ها", he: "יצירות", hi: "रचनाएँ", th: "ผลงานประพันธ์", "zh-TW": "作品", sk: "Skladby", hr: "Skladbe", sl: "Skladbe", bg: "Композиции", lt: "Kompozicijos", lv: "Skaņdarbi" },
    tagline: "Klasik müzik eserleri",
    description: {
      tr: "Şarkıları, notaları ve sesleri yüksek kalitede ve tamamen ücretsiz indirmek için ayrıntılara tıklayın.",
      en: "Open the details to download the songs, scores and audio in high quality, completely free.",
      de: "Öffne die Details, um Stücke, Noten und Audiodateien in hoher Qualität völlig kostenlos herunterzuladen.",
      fr: "Ouvre les détails pour télécharger les morceaux, les partitions et l'audio en haute qualité, entièrement gratuitement.",
      es: "Abre los detalles para descargar las canciones, las partituras y el audio en alta calidad, totalmente gratis.",
      it: "Apri i dettagli per scaricare brani, spartiti e audio in alta qualità, del tutto gratis.",
      pt: "Abra os detalhes para baixar as músicas, as partituras e o áudio em alta qualidade, totalmente grátis.",
      pl: "Otwórz szczegóły, aby pobrać utwory, nuty i nagrania w wysokiej jakości, całkowicie za darmo.",
      ru: "Откройте подробности, чтобы скачать произведения, ноты и аудио в высоком качестве совершенно бесплатно.",
      ja: "詳細を開くと、楽曲・楽譜・音源を高音質で、完全無料でダウンロードできます。",
      zh: "打开详情，即可完全免费下载高品质的乐曲、乐谱和音频。",
      ko: "자세히 보기를 열어 곡, 악보, 음원을 고음질로 완전히 무료로 다운로드하세요.",
      nl: "Open de details om de nummers, partituren en audio in hoge kwaliteit te downloaden, helemaal gratis.",
      cs: "Otevřete podrobnosti a stáhněte si skladby, noty a zvuk ve vysoké kvalitě, zcela zdarma.",
      ro: "Deschide detaliile ca să descarci piesele, partiturile și audio la calitate înaltă, complet gratuit.",
      hu: "Nyisd meg a részleteket, és töltsd le a dalokat, kottákat és hangfájlokat kiváló minőségben, teljesen ingyen.",
      sv: "Öppna detaljerna för att ladda ner låtarna, noterna och ljudet i hög kvalitet, helt gratis.",
      el: "Άνοιξε τις λεπτομέρειες για να κατεβάσεις τα κομμάτια, τις παρτιτούρες και τον ήχο σε υψηλή ποιότητα, εντελώς δωρεάν.",
      uk: "Відкрийте подробиці, щоб завантажити пісні, ноти та аудіо у високій якості, абсолютно безкоштовно.",
      id: "Buka detail untuk mengunduh lagu, partitur, dan audio berkualitas tinggi, sepenuhnya gratis.",
      da: "Åbn detaljerne for at downloade numrene, noderne og lyden i høj kvalitet, helt gratis.",
      nb: "Åpne detaljene for å laste ned låtene, notene og lyden i høy kvalitet, helt gratis.",
      fi: "Avaa tiedot ladataksesi kappaleet, nuotit ja äänitiedostot korkealaatuisina, täysin ilmaiseksi.",
      vi: "Mở phần chi tiết để tải bài hát, bản nhạc và âm thanh chất lượng cao, hoàn toàn miễn phí.",
      ms: "Buka butiran untuk memuat turun lagu, skor dan audio berkualiti tinggi, percuma sepenuhnya.",
      ar: "افتح التفاصيل لتنزيل المقطوعات والنوتات والصوت بجودة عالية، مجانًا تمامًا.",
      fa: "جزئیات را باز کنید تا قطعه‌ها، نت‌ها و صدا را با کیفیت بالا و کاملاً رایگان دانلود کنید.",
      he: "פתחו את הפרטים כדי להוריד את השירים, התווים והשמע באיכות גבוהה, בחינם לגמרי.",
      hi: "गाने, स्वरलिपियाँ और ऑडियो उच्च गुणवत्ता में, पूरी तरह मुफ़्त डाउनलोड करने के लिए विवरण खोलें।",
      th: "เปิดรายละเอียดเพื่อดาวน์โหลดเพลง โน้ตเพลง และไฟล์เสียงคุณภาพสูง ฟรีทั้งหมด",
      "zh-TW": "開啟詳細資訊，即可完全免費下載高品質的歌曲、樂譜和音訊。",
      sk: "Otvorte podrobnosti a stiahnite si skladby, noty a zvuk vo vysokej kvalite, úplne zadarmo.",
      hr: "Otvorite pojedinosti i preuzmite pjesme, note i zvuk u visokoj kvaliteti, potpuno besplatno.",
      sl: "Odprite podrobnosti in prenesite skladbe, notne zapise in zvok v visoki kakovosti, povsem brezplačno.",
      bg: "Отворете подробностите, за да изтеглите песните, нотите и звука във високо качество, напълно безплатно.",
      lt: "Atidarykite išsamią informaciją ir atsisiųskite kūrinius, natas bei garso įrašus aukšta kokybe, visiškai nemokamai.",
      lv: "Atveriet sīkāku informāciju, lai lejupielādētu dziesmas, notis un audio augstā kvalitātē, pilnīgi bez maksas.",
    },
    status: "Yayında",
    page: "Requiem",       // kendi sayfası var: js/requiem.js (eserler: js/eserler.js)
  },
  {
    id: "studio",
    name: "Echo Studio",
    code: "AİLE 02",
    color: "#9A15EE",
    logo: "assets/brand/echo-studio.webp",
    category: { tr: "Müzik araçları", en: "Music tools", de: "Musikwerkzeuge", fr: "Outils musicaux", es: "Herramientas musicales", it: "Strumenti musicali", pt: "Ferramentas musicais", pl: "Narzędzia muzyczne", ru: "Инструменты для музыки", ja: "音楽ツール", zh: "音乐工具", ko: "음악 도구", nl: "Muziektools", cs: "Hudební nástroje", ro: "Instrumente muzicale", hu: "Zenei eszközök", sv: "Musikverktyg", el: "Μουσικά εργαλεία", uk: "Музичні інструменти", id: "Alat musik", da: "Musikværktøjer", nb: "Musikkverktøy", fi: "Musiikkityökalut", vi: "Công cụ âm nhạc", ms: "Alat muzik", ar: "أدوات موسيقية", fa: "ابزارهای موسیقی", he: "כלים למוזיקה", hi: "संगीत टूल", th: "เครื่องมือดนตรี", "zh-TW": "音樂工具", sk: "Hudobné nástroje", hr: "Glazbeni alati", sl: "Glasbena orodja", bg: "Музикални инструменти", lt: "Muzikos įrankiai", lv: "Mūzikas rīki" },
    tagline: "Müzik yaratma ve görselleştirme araçları",
    description: {
      tr: "Tamamen ücretsiz indirebileceğiniz tüm Studio uygulamalarını ve paketlerini görmek için tıklayın.",
      en: "Click to see all Studio apps and packages, which you can download completely free.",
      de: "Klicke hier, um alle Studio-Apps und -Pakete zu sehen, die du völlig kostenlos herunterladen kannst.",
      fr: "Clique pour voir toutes les applications et tous les paquets Studio, à télécharger entièrement gratuitement.",
      es: "Haz clic para ver todas las aplicaciones y paquetes de Studio, que puedes descargar totalmente gratis.",
      it: "Clicca per vedere tutte le app e i pacchetti Studio, da scaricare del tutto gratis.",
      pt: "Clique para ver todos os aplicativos e pacotes do Studio, que você pode baixar totalmente grátis.",
      pl: "Kliknij, aby zobaczyć wszystkie aplikacje i pakiety Studio, które możesz pobrać całkowicie za darmo.",
      ru: "Нажмите, чтобы увидеть все приложения и пакеты Studio, которые можно скачать совершенно бесплатно.",
      ja: "クリックすると、完全無料でダウンロードできる Studio のアプリとパッケージをすべて表示します。",
      zh: "点击查看所有可完全免费下载的 Studio 应用和软件包。",
      ko: "완전히 무료로 다운로드할 수 있는 모든 Studio 앱과 패키지를 보려면 클릭하세요.",
      nl: "Klik om alle Studio-apps en -pakketten te zien, die je helemaal gratis kunt downloaden.",
      cs: "Klikněte a uvidíte všechny aplikace a balíčky Studia, které si můžete stáhnout zcela zdarma.",
      ro: "Dă clic ca să vezi toate aplicațiile și pachetele Studio, pe care le poți descărca complet gratuit.",
      hu: "Kattints, és megnézheted a Studio összes alkalmazását és csomagját, amelyeket teljesen ingyen letölthetsz.",
      sv: "Klicka för att se alla Studio-appar och paket, som du kan ladda ner helt gratis.",
      el: "Κάνε κλικ για να δεις όλες τις εφαρμογές και τα πακέτα του Studio, που μπορείς να κατεβάσεις εντελώς δωρεάν.",
      uk: "Натисніть, щоб побачити всі застосунки й пакети Studio, які можна завантажити абсолютно безкоштовно.",
      id: "Klik untuk melihat semua aplikasi dan paket Studio, yang bisa kamu unduh sepenuhnya gratis.",
      da: "Klik for at se alle Studio-apps og -pakker, som du kan downloade helt gratis.",
      nb: "Klikk for å se alle Studio-apper og -pakker, som du kan laste ned helt gratis.",
      fi: "Napsauta nähdäksesi kaikki Studion sovellukset ja paketit, jotka voit ladata täysin ilmaiseksi.",
      vi: "Nhấp để xem tất cả ứng dụng và gói của Studio, bạn có thể tải xuống hoàn toàn miễn phí.",
      ms: "Klik untuk melihat semua aplikasi dan pakej Studio, yang boleh anda muat turun secara percuma sepenuhnya.",
      ar: "انقر لرؤية جميع تطبيقات وحزم Studio، التي يمكنك تنزيلها مجانًا تمامًا.",
      fa: "کلیک کنید تا همه برنامه‌ها و بسته‌های Studio را ببینید که می‌توانید کاملاً رایگان دانلود کنید.",
      he: "לחצו כדי לראות את כל האפליקציות והחבילות של Studio, שאפשר להוריד בחינם לגמרי.",
      hi: "Studio के सभी ऐप और पैकेज देखने के लिए क्लिक करें, जिन्हें आप पूरी तरह मुफ़्त डाउनलोड कर सकते हैं।",
      th: "คลิกเพื่อดูแอปและแพ็กเกจทั้งหมดของ Studio ซึ่งดาวน์โหลดได้ฟรีทั้งหมด",
      "zh-TW": "點擊查看 Studio 的所有應用程式和套件，全部可免費下載。",
      sk: "Kliknite a uvidíte všetky aplikácie a balíky Studia, ktoré si môžete stiahnuť úplne zadarmo.",
      hr: "Kliknite za prikaz svih aplikacija i paketa Studija, koje možete preuzeti potpuno besplatno.",
      sl: "Kliknite za ogled vseh aplikacij in paketov Studia, ki jih lahko prenesete povsem brezplačno.",
      bg: "Щракнете, за да видите всички приложения и пакети на Studio, които можете да изтеглите напълно безплатно.",
      lt: "Spustelėkite ir pamatysite visas Studio programėles ir paketus, kuriuos galite atsisiųsti visiškai nemokamai.",
      lv: "Noklikšķiniet, lai redzētu visas Studio lietotnes un pakotnes, ko varat lejupielādēt pilnīgi bez maksas.",
    },
    status: "Yayında",
    page: "Uygulamalar",   // kendi sayfası var: js/uygulama-raf.js (uygulamalar: js/uygulamalar.js)
  },
  {
    id: "game",
    name: "Echo Game",
    code: "AİLE 04",
    color: "#FD3D38",
    logo: "assets/brand/echo-game.webp",
    category: { tr: "Oyunlar", en: "Games", de: "Spiele", fr: "Jeux", es: "Juegos", it: "Giochi", pt: "Jogos", pl: "Gry", ru: "Игры", ja: "ゲーム", zh: "游戏", ko: "게임", nl: "Games", cs: "Hry", ro: "Jocuri", hu: "Játékok", sv: "Spel", el: "Παιχνίδια", uk: "Ігри", id: "Gim", da: "Spil", nb: "Spill", fi: "Pelit", vi: "Trò chơi", ms: "Permainan", ar: "ألعاب", fa: "بازی‌ها", he: "משחקים", hi: "गेम", th: "เกม", "zh-TW": "遊戲", sk: "Hry", hr: "Igre", sl: "Igre", bg: "Игри", lt: "Žaidimai", lv: "Spēles" },
    description: SOON,
    status: "Yakında",
  },
  {
    id: "soft",
    name: "Echo Soft",
    code: "AİLE 06",
    color: "#FFFFFF",
    logo: "assets/brand/echo-soft.webp",
    category: { tr: "İşletim sistemi", en: "Operating system", de: "Betriebssystem", fr: "Système d'exploitation", es: "Sistema operativo", it: "Sistema operativo", pt: "Sistema operacional", pl: "System operacyjny", ru: "Операционная система", ja: "オペレーティングシステム", zh: "操作系统", ko: "운영 체제", nl: "Besturingssysteem", cs: "Operační systém", ro: "Sistem de operare", hu: "Operációs rendszer", sv: "Operativsystem", el: "Λειτουργικό σύστημα", uk: "Операційна система", id: "Sistem operasi", da: "Styresystem", nb: "Operativsystem", fi: "Käyttöjärjestelmä", vi: "Hệ điều hành", ms: "Sistem pengendalian", ar: "نظام تشغيل", fa: "سیستم‌عامل", he: "מערכת הפעלה", hi: "ऑपरेटिंग सिस्टम", th: "ระบบปฏิบัติการ", "zh-TW": "作業系統", sk: "Operačný systém", hr: "Operacijski sustav", sl: "Operacijski sistem", bg: "Операционна система", lt: "Operacinė sistema", lv: "Operētājsistēma" },
    description: SOON,
    status: "Yakında",
  },
];

/* Şimdilik ana ekranda olmayan aileler. Birini geri getirmek için
   bloğu yukarıdaki listeye taşı.
  { id: "song", name: "Echo Song", code: "AİLE 03", color: "#72FA78", logo: "assets/brand/echo-song.webp",
    category: "Müzik", tagline: "Müzik dinleme ve paylaşma", description: "...", soon: "...", status: "Yakında" },
  { id: "apps", name: "Echo Apps", code: "AİLE 05", color: "#FE9154", logo: "assets/brand/echo-apps.webp",
    category: "Uygulamalar", tagline: "Günlük uygulamalar", description: "...", soon: "...", status: "Yakında" },
*/
