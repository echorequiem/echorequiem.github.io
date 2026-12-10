/* ==========================================================
   İLETİŞİM
   Üst menüdeki "İletişim" bağlantısı açık sayfanın üstünde bir
   pencere açar (sayfadan çıkılmaz). #/iletisim adresiyle doğrudan
   gelinirse ana ekranın üstünde açılır.
   E-posta adresi spam toplayıcılar düz metinde bulmasın diye parçalı yazılır.
   ========================================================== */
window.Iletisim = (() => {
  const MAIL = ["echorequiemcontact", "zohomail.eu"].join("@");
  const LINKS = [
    ["Spotify", "https://open.spotify.com/artist/1RKHAJuPPU7GUhiq7euR1i"],
    ["IMSLP", "https://imslp.org/wiki/User:Echo_Requiem"],
    ["GitHub", "https://github.com/echorequiem"],
  ];

  const T = {
    intro: { tr: "Sorular, iş birliği teklifleri, lisans izinleri ya da geri bildirimler için bana e-postayla yazabilirsin.", en: "For questions, collaboration offers, licensing requests or feedback, write to me by email.", de: "Für Fragen, Kooperationsangebote, Lizenzanfragen oder Feedback schreib mir gern eine E-Mail.", fr: "Pour toute question, proposition de collaboration, demande de licence ou retour, écris-moi par e-mail.", es: "Para preguntas, propuestas de colaboración, solicitudes de licencia o comentarios, escríbeme por correo electrónico.", it: "Per domande, proposte di collaborazione, richieste di licenza o feedback, scrivimi via e-mail.", pt: "Para perguntas, propostas de colaboração, pedidos de licença ou feedback, escreva-me por e-mail.", pl: "W sprawie pytań, propozycji współpracy, licencji lub opinii napisz do mnie e-mail.", ru: "По вопросам, предложениям о сотрудничестве, лицензиям или с отзывами пишите мне на электронную почту.", ja: "ご質問、コラボのご提案、ライセンスのご相談、ご意見などはメールでお送りください。", zh: "如有问题、合作提议、授权申请或反馈，欢迎发邮件给我。", ko: "질문, 협업 제안, 라이선스 요청 또는 의견은 이메일로 보내 주세요.", nl: "Voor vragen, samenwerkingsvoorstellen, licentieverzoeken of feedback kun je me mailen.", cs: "S dotazy, nabídkami spolupráce, žádostmi o licenci nebo zpětnou vazbou mi napište e-mail.", ro: "Pentru întrebări, propuneri de colaborare, cereri de licență sau păreri, scrie-mi pe e-mail.", hu: "Kérdésekkel, együttműködési ajánlatokkal, licenckérésekkel vagy visszajelzéssel írj nekem e-mailt.", sv: "Hör av dig via e-post om du har frågor, samarbetsförslag, licensförfrågningar eller feedback.", el: "Για ερωτήσεις, προτάσεις συνεργασίας, αιτήματα άδειας ή σχόλια, γράψε μου με e-mail.", uk: "З питаннями, пропозиціями співпраці, запитами щодо ліцензії чи відгуками пишіть мені на електронну пошту.", id: "Untuk pertanyaan, tawaran kolaborasi, permintaan lisensi, atau masukan, kirimkan email kepadaku.", da: "Skriv til mig på e-mail med spørgsmål, samarbejdstilbud, licensforespørgsler eller feedback.", nb: "Skriv til meg på e-post med spørsmål, samarbeidstilbud, lisensforespørsler eller tilbakemeldinger.", fi: "Kysymykset, yhteistyöehdotukset, lisenssipyynnöt ja palautteen voit lähettää minulle sähköpostilla.", vi: "Nếu bạn có câu hỏi, đề nghị hợp tác, yêu cầu cấp phép hay góp ý, hãy gửi email cho tôi.", ms: "Untuk soalan, tawaran kerjasama, permintaan lesen atau maklum balas, hantarkan e-mel kepada saya.", ar: "للأسئلة أو عروض التعاون أو طلبات الترخيص أو الملاحظات، راسلني عبر البريد الإلكتروني.", fa: "برای پرسش، پیشنهاد همکاری، درخواست مجوز یا بازخورد، به من ایمیل بزنید.", he: "לשאלות, הצעות לשיתוף פעולה, בקשות רישוי או משוב, כתבו לי באימייל.", hi: "सवालों, सहयोग प्रस्तावों, लाइसेंस अनुरोधों या सुझावों के लिए मुझे ईमेल करें।", th: "หากมีคำถาม ข้อเสนอร่วมงาน คำขอใช้สิทธิ์ หรือคำติชม ส่งอีเมลถึงฉันได้เลย", "zh-TW": "如有問題、合作提議、授權申請或意見回饋，歡迎寄信給我。", sk: "S otázkami, ponukami spolupráce, žiadosťami o licenciu alebo spätnou väzbou mi napíšte e-mail.", hr: "Za pitanja, prijedloge suradnje, zahtjeve za licencu ili povratne informacije pišite mi e-poštom.", sl: "Za vprašanja, predloge za sodelovanje, prošnje za licenco ali povratne informacije mi pišite po e-pošti.", bg: "За въпроси, предложения за сътрудничество, заявки за лиценз или обратна връзка ми пишете по имейл.", lt: "Klausimus, bendradarbiavimo pasiūlymus, licencijų prašymus ar atsiliepimus siųskite man el. paštu.", lv: "Ar jautājumiem, sadarbības piedāvājumiem, licenču pieprasījumiem vai atsauksmēm raksti man e-pastu." },
    mail: { tr: "E-posta", en: "Email", de: "E-Mail", fr: "E-mail", es: "Correo electrónico", it: "E-mail", pt: "E-mail", pl: "E-mail", ru: "Эл. почта", ja: "メール", zh: "电子邮件", ko: "이메일", nl: "E-mail", cs: "E-mail", ro: "E-mail", hu: "E-mail", sv: "E-post", el: "E-mail", uk: "Ел. пошта", id: "Email", da: "E-mail", nb: "E-post", fi: "Sähköposti", vi: "Email", ms: "E-mel", ar: "البريد الإلكتروني", fa: "ایمیل", he: "אימייל", hi: "ईमेल", th: "อีเมล", "zh-TW": "電子郵件", sk: "E-mail", hr: "E-pošta", sl: "E-pošta", bg: "Имейл", lt: "El. paštas", lv: "E-pasts" },
    copy: { tr: "Kopyala", en: "Copy", de: "Kopieren", fr: "Copier", es: "Copiar", it: "Copia", pt: "Copiar", pl: "Kopiuj", ru: "Копировать", ja: "コピー", zh: "复制", ko: "복사", nl: "Kopiëren", cs: "Kopírovat", ro: "Copiază", hu: "Másolás", sv: "Kopiera", el: "Αντιγραφή", uk: "Копіювати", id: "Salin", da: "Kopiér", nb: "Kopier", fi: "Kopioi", vi: "Sao chép", ms: "Salin", ar: "نسخ", fa: "کپی", he: "העתקה", hi: "कॉपी करें", th: "คัดลอก", "zh-TW": "複製", sk: "Kopírovať", hr: "Kopiraj", sl: "Kopiraj", bg: "Копирай", lt: "Kopijuoti", lv: "Kopēt" },
    copied: { tr: "Kopyalandı", en: "Copied", de: "Kopiert", fr: "Copié", es: "Copiado", it: "Copiato", pt: "Copiado", pl: "Skopiowano", ru: "Скопировано", ja: "コピーしました", zh: "已复制", ko: "복사됨", nl: "Gekopieerd", cs: "Zkopírováno", ro: "Copiat", hu: "Másolva", sv: "Kopierat", el: "Αντιγράφηκε", uk: "Скопійовано", id: "Disalin", da: "Kopieret", nb: "Kopiert", fi: "Kopioitu", vi: "Đã sao chép", ms: "Disalin", ar: "تم النسخ", fa: "کپی شد", he: "הועתק", hi: "कॉपी हो गया", th: "คัดลอกแล้ว", "zh-TW": "已複製", sk: "Skopírované", hr: "Kopirano", sl: "Kopirano", bg: "Копирано", lt: "Nukopijuota", lv: "Nokopēts" },
    reply: { tr: "Genellikle birkaç gün içinde yanıt veririm.", en: "I usually reply within a few days.", de: "Ich antworte meist innerhalb weniger Tage.", fr: "Je réponds généralement sous quelques jours.", es: "Suelo responder en unos días.", it: "Di solito rispondo entro pochi giorni.", pt: "Costumo responder em poucos dias.", pl: "Zwykle odpowiadam w ciągu kilku dni.", ru: "Обычно отвечаю в течение нескольких дней.", ja: "通常、数日以内に返信します。", zh: "我通常会在几天内回复。", ko: "보통 며칠 안에 답장합니다.", nl: "Ik antwoord meestal binnen een paar dagen.", cs: "Obvykle odpovídám do několika dnů.", ro: "De obicei răspund în câteva zile.", hu: "Általában néhány napon belül válaszolok.", sv: "Jag svarar oftast inom några dagar.", el: "Συνήθως απαντώ μέσα σε λίγες μέρες.", uk: "Зазвичай відповідаю протягом кількох днів.", id: "Biasanya aku membalas dalam beberapa hari.", da: "Jeg svarer som regel inden for få dage.", nb: "Jeg svarer vanligvis innen noen dager.", fi: "Vastaan yleensä muutaman päivän kuluessa.", vi: "Tôi thường trả lời trong vài ngày.", ms: "Saya biasanya membalas dalam beberapa hari.", ar: "عادةً أرد خلال بضعة أيام.", fa: "معمولاً ظرف چند روز پاسخ می‌دهم.", he: "בדרך כלל אני עונה תוך כמה ימים.", hi: "आमतौर पर कुछ दिनों में जवाब मिल जाता है।", th: "ปกติจะตอบกลับภายในไม่กี่วัน", "zh-TW": "我通常會在幾天內回覆。", sk: "Zvyčajne odpovedám do niekoľkých dní.", hr: "Obično odgovaram u roku od nekoliko dana.", sl: "Običajno odgovorim v nekaj dneh.", bg: "Обикновено отговарям до няколко дни.", lt: "Paprastai atsakau per kelias dienas.", lv: "Parasti atbildu dažu dienu laikā." },
    license: { tr: "Echo Requiem'in kendi eserleri CC BY-NC-ND 4.0 lisansıyla ücretsiz paylaşılır. Ticari kullanım, düzenleme ya da başka bir izin için önce e-postayla sor.", en: "Echo Requiem's own works are shared free under CC BY-NC-ND 4.0. For commercial use, adaptations or any other permission, ask by email first.", de: "Die eigenen Werke von Echo Requiem werden kostenlos unter CC BY-NC-ND 4.0 geteilt. Für kommerzielle Nutzung, Bearbeitungen oder andere Genehmigungen frag bitte zuerst per E-Mail.", fr: "Les œuvres d'Echo Requiem sont partagées gratuitement sous licence CC BY-NC-ND 4.0. Pour un usage commercial, une adaptation ou toute autre autorisation, demande d'abord par e-mail.", es: "Las obras propias de Echo Requiem se comparten gratis bajo CC BY-NC-ND 4.0. Para uso comercial, adaptaciones u otros permisos, pregunta primero por correo.", it: "Le opere di Echo Requiem sono condivise gratuitamente con licenza CC BY-NC-ND 4.0. Per uso commerciale, adattamenti o altri permessi, chiedi prima via e-mail.", pt: "As obras próprias de Echo Requiem são compartilhadas gratuitamente sob CC BY-NC-ND 4.0. Para uso comercial, adaptações ou outras permissões, pergunte antes por e-mail.", pl: "Własne utwory Echo Requiem są udostępniane bezpłatnie na licencji CC BY-NC-ND 4.0. W sprawie użytku komercyjnego, opracowań lub innych zgód najpierw napisz e-mail.", ru: "Собственные произведения Echo Requiem распространяются бесплатно по лицензии CC BY-NC-ND 4.0. Для коммерческого использования, обработок или других разрешений сначала напишите на почту.", ja: "Echo Requiem のオリジナル作品は CC BY-NC-ND 4.0 で無料公開しています。商用利用や編曲、その他の許可については、まずメールでご相談ください。", zh: "Echo Requiem 的原创作品以 CC BY-NC-ND 4.0 许可免费分享。如需商业使用、改编或其他授权，请先发邮件询问。", ko: "Echo Requiem의 자작곡은 CC BY-NC-ND 4.0 라이선스로 무료 공유됩니다. 상업적 사용, 편곡 또는 기타 허가가 필요하면 먼저 이메일로 문의하세요.", nl: "De eigen werken van Echo Requiem worden gratis gedeeld onder CC BY-NC-ND 4.0. Voor commercieel gebruik, bewerkingen of andere toestemming vraag je het eerst per e-mail.", cs: "Vlastní skladby Echo Requiem jsou zdarma sdíleny pod licencí CC BY-NC-ND 4.0. Pro komerční použití, úpravy nebo jiná svolení se nejprve zeptejte e-mailem.", ro: "Lucrările proprii ale lui Echo Requiem sunt oferite gratuit sub licența CC BY-NC-ND 4.0. Pentru utilizare comercială, adaptări sau alte permisiuni, întreabă mai întâi pe e-mail.", hu: "Echo Requiem saját művei ingyenesen, CC BY-NC-ND 4.0 licenccel érhetők el. Kereskedelmi felhasználáshoz, átdolgozáshoz vagy más engedélyhez előbb kérdezz e-mailben.", sv: "Echo Requiems egna verk delas gratis under CC BY-NC-ND 4.0. För kommersiell användning, bearbetningar eller andra tillstånd, fråga först via e-post.", el: "Τα δικά έργα του Echo Requiem διατίθενται δωρεάν με άδεια CC BY-NC-ND 4.0. Για εμπορική χρήση, διασκευές ή άλλη άδεια, ρώτα πρώτα με e-mail.", uk: "Власні твори Echo Requiem поширюються безкоштовно за ліцензією CC BY-NC-ND 4.0. Для комерційного використання, обробок чи інших дозволів спершу напишіть на пошту.", id: "Karya asli Echo Requiem dibagikan gratis dengan lisensi CC BY-NC-ND 4.0. Untuk penggunaan komersial, aransemen ulang, atau izin lainnya, tanyakan dulu lewat email.", da: "Echo Requiems egne værker deles gratis under CC BY-NC-ND 4.0. Spørg først på e-mail ved kommerciel brug, bearbejdelser eller andre tilladelser.", nb: "Echo Requiems egne verk deles gratis under CC BY-NC-ND 4.0. Spør først på e-post ved kommersiell bruk, bearbeidelser eller andre tillatelser.", fi: "Echo Requiemin omat teokset jaetaan maksutta CC BY-NC-ND 4.0 -lisenssillä. Kaupallista käyttöä, sovituksia tai muita lupia varten kysy ensin sähköpostilla.", vi: "Các tác phẩm riêng của Echo Requiem được chia sẻ miễn phí theo giấy phép CC BY-NC-ND 4.0. Để sử dụng thương mại, chuyển soạn hoặc xin phép khác, hãy hỏi qua email trước.", ms: "Karya asli Echo Requiem dikongsi secara percuma di bawah CC BY-NC-ND 4.0. Untuk kegunaan komersial, adaptasi atau kebenaran lain, tanya dahulu melalui e-mel.", ar: "تُشارك أعمال Echo Requiem الأصلية مجانًا بترخيص CC BY-NC-ND 4.0. للاستخدام التجاري أو التوزيع أو أي إذن آخر، اسأل عبر البريد الإلكتروني أولًا.", fa: "آثار خود Echo Requiem با مجوز CC BY-NC-ND 4.0 رایگان منتشر می‌شوند. برای استفاده تجاری، تنظیم دوباره یا هر مجوز دیگر، ابتدا ایمیل بزنید.", he: "היצירות המקוריות של Echo Requiem משותפות בחינם ברישיון CC BY-NC-ND 4.0. לשימוש מסחרי, לעיבודים או לכל היתר אחר, שאלו קודם באימייל.", hi: "Echo Requiem की अपनी रचनाएँ CC BY-NC-ND 4.0 लाइसेंस के तहत मुफ़्त साझा की जाती हैं। व्यावसायिक उपयोग, रूपांतरण या किसी अन्य अनुमति के लिए पहले ईमेल से पूछें।", th: "ผลงานของ Echo Requiem เผยแพร่ฟรีภายใต้สัญญาอนุญาต CC BY-NC-ND 4.0 หากต้องการใช้เชิงพาณิชย์ เรียบเรียงใหม่ หรือขออนุญาตอื่น โปรดสอบถามทางอีเมลก่อน", "zh-TW": "Echo Requiem 的原創作品以 CC BY-NC-ND 4.0 授權免費分享。如需商業使用、改編或其他授權，請先寄信詢問。", sk: "Vlastné skladby Echo Requiem sú zdarma zdieľané pod licenciou CC BY-NC-ND 4.0. Na komerčné použitie, úpravy alebo iné povolenia sa najprv opýtajte e-mailom.", hr: "Vlastita djela Echo Requiema dijele se besplatno pod licencom CC BY-NC-ND 4.0. Za komercijalnu upotrebu, prerade ili druga dopuštenja najprije pitajte e-poštom.", sl: "Lastna dela Echo Requiema so brezplačno na voljo pod licenco CC BY-NC-ND 4.0. Za komercialno rabo, priredbe ali druga dovoljenja najprej vprašajte po e-pošti.", bg: "Собствените творби на Echo Requiem се споделят безплатно под лиценз CC BY-NC-ND 4.0. За търговска употреба, преработки или друго разрешение първо попитайте по имейл.", lt: "Echo Requiem kūriniai nemokamai platinami pagal CC BY-NC-ND 4.0 licenciją. Dėl komercinio naudojimo, aranžuočių ar kitų leidimų pirmiausia paklauskite el. paštu.", lv: "Echo Requiem oriģināldarbi tiek kopīgoti bez maksas ar CC BY-NC-ND 4.0 licenci. Komerciālai izmantošanai, apdarēm vai citām atļaujām vispirms jautājiet e-pastā." },
    bugs: { tr: "Uygulamalarda bir hata bulursan, sürüm numarasını ve ne yaptığını yazman çözmemi hızlandırır.", en: "If you find a bug in an app, mentioning the version number and what you did helps me fix it faster.", de: "Wenn du in einer App einen Fehler findest, helfen mir die Versionsnummer und eine kurze Beschreibung deiner Schritte, ihn schneller zu beheben.", fr: "Si tu trouves un bug dans une application, indique le numéro de version et ce que tu faisais : cela m'aide à le corriger plus vite.", es: "Si encuentras un error en una aplicación, indicar el número de versión y lo que hiciste me ayuda a corregirlo antes.", it: "Se trovi un bug in un'app, indicare il numero di versione e cosa stavi facendo mi aiuta a correggerlo prima.", pt: "Se encontrar um erro em um aplicativo, informar o número da versão e o que você fez me ajuda a corrigi-lo mais rápido.", pl: "Jeśli znajdziesz błąd w aplikacji, podaj numer wersji i opisz kroki — to pomoże mi szybciej go naprawić.", ru: "Если найдёте ошибку в приложении, укажите номер версии и что вы делали — так я исправлю её быстрее.", ja: "アプリで不具合を見つけたら、バージョン番号と操作内容を書いていただけると早く修正できます。", zh: "如果在应用中发现错误，请写明版本号和操作步骤，这样我能更快修复。", ko: "앱에서 버그를 발견하면 버전 번호와 어떤 작업을 했는지 적어 주세요. 더 빨리 고칠 수 있습니다.", nl: "Vind je een fout in een app? Vermeld het versienummer en wat je deed, dan kan ik het sneller oplossen.", cs: "Pokud v aplikaci najdete chybu, uveďte číslo verze a postup, který k ní vedl — opravím ji rychleji.", ro: "Dacă găsești o eroare într-o aplicație, menționează numărul versiunii și pașii făcuți; așa o pot repara mai repede.", hu: "Ha hibát találsz egy alkalmazásban, írd meg a verziószámot és hogy mit csináltál, így gyorsabban kijavíthatom.", sv: "Hittar du ett fel i en app hjälper det om du anger versionsnumret och vad du gjorde, så kan jag rätta det snabbare.", el: "Αν βρεις σφάλμα σε μια εφαρμογή, γράψε τον αριθμό έκδοσης και τι έκανες, ώστε να το διορθώσω πιο γρήγορα.", uk: "Якщо знайдете помилку в застосунку, вкажіть номер версії та що ви робили — так я виправлю її швидше.", id: "Jika menemukan bug di aplikasi, sebutkan nomor versi dan apa yang kamu lakukan agar aku bisa memperbaikinya lebih cepat.", da: "Finder du en fejl i en app, så skriv versionsnummeret og hvad du gjorde, så kan jeg rette den hurtigere.", nb: "Finner du en feil i en app, skriv versjonsnummeret og hva du gjorde, så kan jeg rette den raskere.", fi: "Jos löydät sovelluksesta virheen, kerro versionumero ja mitä teit, niin voin korjata sen nopeammin.", vi: "Nếu phát hiện lỗi trong ứng dụng, hãy ghi rõ số phiên bản và các bước bạn đã làm để tôi sửa nhanh hơn.", ms: "Jika anda menemui pepijat dalam aplikasi, nyatakan nombor versi dan apa yang anda lakukan supaya saya boleh membetulkannya lebih cepat.", ar: "إذا وجدت خطأً في أحد التطبيقات، فاذكر رقم الإصدار وما الذي فعلته لأتمكن من إصلاحه أسرع.", fa: "اگر در برنامه‌ای خطایی پیدا کردید، شماره نسخه و کاری را که انجام دادید بنویسید تا سریع‌تر رفعش کنم.", he: "אם מצאתם באג באפליקציה, ציינו את מספר הגרסה ומה עשיתם, וכך אוכל לתקן אותו מהר יותר.", hi: "अगर किसी ऐप में गड़बड़ी मिले, तो संस्करण संख्या और आपने क्या किया, यह लिखें; इससे उसे जल्दी ठीक करने में मदद मिलती है।", th: "หากพบข้อผิดพลาดในแอป โปรดระบุหมายเลขเวอร์ชันและขั้นตอนที่ทำ เพื่อให้แก้ไขได้เร็วขึ้น", "zh-TW": "如果在應用程式中發現錯誤，請寫明版本號和操作步驟，這樣我能更快修正。", sk: "Ak v aplikácii nájdete chybu, uveďte číslo verzie a postup, ktorý k nej viedol — opravím ju rýchlejšie.", hr: "Ako pronađete pogrešku u aplikaciji, navedite broj verzije i korake koji su do nje doveli — tako je brže ispravljam.", sl: "Če v aplikaciji najdete napako, navedite številko različice in korake, ki so do nje pripeljali — tako jo hitreje odpravim.", bg: "Ако откриете грешка в приложение, посочете номера на версията и какво сте направили — така ще я поправя по-бързо.", lt: "Jei programėlėje radote klaidą, nurodykite versijos numerį ir veiksmus — taip greičiau ją ištaisysiu.", lv: "Ja lietotnē atrodat kļūdu, norādiet versijas numuru un veiktās darbības — tā to izlabošu ātrāk." },
    links: { tr: "Bağlantılar", en: "Links", de: "Links", fr: "Liens", es: "Enlaces", it: "Link", pt: "Links", pl: "Linki", ru: "Ссылки", ja: "リンク", zh: "链接", ko: "링크", nl: "Links", cs: "Odkazy", ro: "Linkuri", hu: "Linkek", sv: "Länkar", el: "Σύνδεσμοι", uk: "Посилання", id: "Tautan", da: "Links", nb: "Lenker", fi: "Linkit", vi: "Liên kết", ms: "Pautan", ar: "روابط", fa: "پیوندها", he: "קישורים", hi: "लिंक", th: "ลิงก์", "zh-TW": "連結", sk: "Odkazy", hr: "Poveznice", sl: "Povezave", bg: "Връзки", lt: "Nuorodos", lv: "Saites" },
  };
  const tx = (k) => Dil.tx(T[k]);

  let modal = null, lastFocus = null;
  function build() {
    modal = document.createElement("div");
    modal.className = "ct-modal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-labelledby", "ctTitle");
    modal.innerHTML = `
      <div class="ct-box glass">
        <button class="close ct-close" aria-label="×"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15" /></svg></button>
        <h2 id="ctTitle"></h2>
        <p class="ct-intro"></p>
        <div class="ct-mail">
          <small class="ct-label"></small>
          <div class="ct-mail-row">
            <a class="ct-addr"></a>
            <button class="ct-copy" type="button"></button>
          </div>
          <small class="ct-reply"></small>
        </div>
        <p class="ct-note ct-license"></p>
        <p class="ct-note ct-bugs"></p>
        <div class="ct-links"><small class="ct-label ct-links-t"></small><div class="ct-link-row"></div></div>
      </div>`;
    const row = modal.querySelector(".ct-link-row");
    LINKS.forEach(([name, url]) => {
      const a = document.createElement("a");
      a.href = url; a.target = "_blank"; a.rel = "noopener"; a.textContent = name;
      row.appendChild(a);
    });
    const addr = modal.querySelector(".ct-addr");
    addr.href = `mailto:${MAIL}`; addr.textContent = MAIL;
    modal.querySelector(".ct-copy").addEventListener("click", (e) => {
      const b = e.currentTarget;
      const done = () => { b.textContent = tx("copied"); b.classList.add("ok"); setTimeout(() => { b.textContent = tx("copy"); b.classList.remove("ok"); }, 1800); };
      if (navigator.clipboard) navigator.clipboard.writeText(MAIL).then(done, () => {});
    });
    modal.querySelector(".ct-close").addEventListener("click", close);
    modal.addEventListener("click", (e) => { if (e.target === modal) close(); });
    document.body.appendChild(modal);
    fill();
  }
  function fill() {
    if (!modal) return;
    // başlık menüdeki yazıyla aynı (main.js SHELL.contact)
    const navLabel = document.querySelector('[data-contact]');
    modal.querySelector("#ctTitle").textContent = navLabel ? navLabel.textContent : "Contact";
    modal.querySelector(".ct-intro").textContent = tx("intro");
    modal.querySelector(".ct-label").textContent = tx("mail");
    modal.querySelector(".ct-copy").textContent = tx("copy");
    modal.querySelector(".ct-reply").textContent = tx("reply");
    modal.querySelector(".ct-license").textContent = tx("license");
    modal.querySelector(".ct-bugs").textContent = tx("bugs");
    modal.querySelector(".ct-links-t").textContent = tx("links");
  }
  function open() {
    if (!modal) build(); else fill();
    lastFocus = document.activeElement;
    modal.classList.add("open");
    document.body.classList.add("ct-open");
    setTimeout(() => modal.querySelector(".ct-close").focus(), 50);
  }
  function close() {
    if (!modal || !modal.classList.contains("open")) return false;
    modal.classList.remove("open");
    document.body.classList.remove("ct-open");
    if (location.hash === "#/iletisim") history.replaceState(null, "", "#/");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
    return true;
  }

  // menüdeki bağlantı: sayfadan çıkmadan pencereyi açar
  document.addEventListener("click", (e) => {
    const a = e.target.closest && e.target.closest("[data-contact]");
    if (!a) return;
    e.preventDefault();
    open();
  });
  addEventListener("keydown", (e) => {
    if (e.key === "Escape" && close()) { e.stopPropagation(); e.preventDefault(); }
  }, true);
  // dil değişince açık pencere de çevrilir (menü yazısı önce güncellensin diye bir kare sonra)
  Dil.on(() => requestAnimationFrame(fill));
  // #/iletisim ile gelindiyse
  if (location.hash === "#/iletisim") addEventListener("load", open);

  return { open, close };
})();
