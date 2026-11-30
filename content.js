// Тексты сайта hr.superayiq.uz — узбекский, латиница. Кириллицу собирает translit.js из этих же строк.
// Баллов за ответы здесь нет: ключ теста хранится в базе (таблица hr_test_config), сайт его не видит.
// Апострофы: o‘ / g‘ — знак ‘ (U+2018), тутуқ белгиси (ma’lumot, e’tiroz) — знак ’ (U+2019).
window.HR_CONTENT = {
  vacancy: "haydovchi-menejer-fargona",
  ui: {
    brand: "SUPER AYIQ",
    tag: "Ochiq vakansiya · Farg‘ona",
    levels: ["Anketa", "Darslar", "Sinov", "Ariza"],
    stage: "{n}-bosqich",
    next: "Keyingisi",
    back: "Orqaga",
    start: "Boshlash",
    resumeTitle: "Avvalgi joyingizdan davom etasizmi?",
    resumeYes: "Davom etish",
    resumeNo: "Boshidan boshlash",
    pickOne: "Iltimos, javoblardan birini tanlang",
    fillText: "Iltimos, shu qatorni to‘ldiring",
    question: "Savol {n} / {total}",
    lesson: "Dars {n} / {total}",
    situation: "Vaziyat {n} / {total}",
    achievement: "Yutuq ochildi!",
    achievements: ["Anketa to‘ldirildi", "Darslar o‘qildi", "Sinov yakunlandi"],
    minutes: "{n} daqiqa",
    remember: "Eslab qoling:",
    privacy: "Maxfiylik siyosati",
    footer: "SUPER AYIQ · Farg‘ona"
  },
  welcome: {
    title: "Farg‘onada haydovchi-menejer kerak",
    lead: "SUPER AYIQ jamoasi Farg‘ona shahri uchun haydovchi-menejer qidirmoqda. Vazifa — shaxsiy avtomobilingizda shahar bo‘ylab bizneslarga borish va ularning egalari bilan suhbatlashish.",
    intro: "Bu sahifada ish bilan to‘liq tanishasiz va o‘zingizni sinab ko‘rasiz. Hammasi 20–25 daqiqa vaqt oladi.",
    steps: [
      { title: "Anketa", text: "Siz haqingizda 8 ta qisqa savol" },
      { title: "Darslar", text: "Ish qanday o‘tishi haqida 3 ta qisqa dars" },
      { title: "Sinov", text: "20 ta ish vaziyati: siz qanday yo‘l tutasiz?" },
      { title: "Ariza", text: "Ism va telefon raqamingiz" }
    ],
    note: "Shoshilmang va samimiy javob bering: o‘zingiz haqiqatan qanday yo‘l tutsangiz, shuni tanlang. Ism va telefon raqamingizni faqat oxirida so‘raymiz.",
    button: "Boshlash"
  },
  // Анкета: один экран — один вопрос. stop — ответ, после которого кандидат дальше не идёт (жёсткий отсев).
  anketa: [
    {
      id: "car",
      title: "Shaxsiy avtomobilingiz bormi?",
      fields: [{ id: "car", type: "choice", options: [
        { id: "own", text: "Ha, o‘zimniki" },
        { id: "family", text: "Oilamizniki, lekin doim men haydayman" },
        { id: "sometimes", text: "Yo‘q, ba’zan qarindoshlarimnikini olaman", stop: "car" },
        { id: "no", text: "Yo‘q", stop: "car" }
      ] }]
    },
    {
      id: "license",
      title: "Haydovchilik guvohnomangiz bormi?",
      fields: [{ id: "license", type: "choice", options: [
        { id: "1plus", text: "Ha, 1 yildan ko‘proq haydayman" },
        { id: "less", text: "Ha, lekin 1 yildan kam", stop: "license" },
        { id: "no", text: "Yo‘q", stop: "license" }
      ] }]
    },
    {
      id: "schedule",
      title: "Dushanbadan shanbagacha to‘liq kun ishlay olasizmi?",
      fields: [{ id: "schedule", type: "choice", options: [
        { id: "full", text: "Ha, haftasiga 5–6 kun to‘liq ishlay olaman" },
        { id: "half", text: "Faqat yarim kun", stop: "schedule" },
        { id: "weekend", text: "Faqat dam olish kunlari", stop: "schedule" },
        { id: "side", text: "Boshqa ishim bor, qo‘shimcha ish qidiryapman", stop: "schedule" }
      ] }]
    },
    {
      id: "age",
      title: "Yoshingiz nechada?",
      fields: [{ id: "age", type: "choice", grid: true, options: [
        { id: "18", text: "18–20" }, { id: "21", text: "21–25" }, { id: "26", text: "26–30" },
        { id: "31", text: "31–40" }, { id: "41", text: "41–50" }, { id: "51", text: "51 va undan katta" }
      ] }]
    },
    {
      id: "place",
      title: "Qayerda yashaysiz?",
      fields: [
        { id: "place", type: "choice", grid: true, options: [
          { id: "fargona", text: "Farg‘ona shahri" }, { id: "margilon", text: "Marg‘ilon" },
          { id: "quvasoy", text: "Quvasoy" }, { id: "fargona_t", text: "Farg‘ona tumani" },
          { id: "toshloq", text: "Toshloq tumani" }, { id: "oltiariq", text: "Oltiariq tumani" },
          { id: "qoshtepa", text: "Qo‘shtepa tumani" }, { id: "other", text: "Boshqa joy" }
        ] },
        { id: "mahalla", type: "text", optional: true, label: "Mahallangiz nomi (ixtiyoriy)", placeholder: "Masalan: Yangi hayot" }
      ]
    },
    {
      id: "carinfo",
      title: "Avtomobilingiz haqida",
      fields: [
        { id: "model", type: "text", label: "Markasi va yili", placeholder: "Masalan: Cobalt, 2021", max: 60 },
        { id: "fuel", type: "choice", label: "Qaysi yoqilg‘ida yuradi?", grid: true, options: [
          { id: "benzin", text: "Benzin" }, { id: "metan", text: "Metan" },
          { id: "propan", text: "Propan" }, { id: "elektr", text: "Elektr yoki gibrid" }
        ] }
      ]
    },
    {
      id: "exp",
      title: "Sotuv yoki mijozlar bilan ishlash tajribangiz bormi?",
      fields: [
        { id: "exp", type: "choice", options: [
          { id: "no", text: "Yo‘q, lekin o‘rganishni xohlayman" },
          { id: "lt1", text: "1 yilgacha" },
          { id: "1to3", text: "1–3 yil" },
          { id: "gt3", text: "3 yildan ko‘p" }
        ] },
        { id: "lastjob", type: "text", optional: true, label: "Oxirgi ish joyingiz va lavozimingiz (ixtiyoriy)", placeholder: "Masalan: do‘konda sotuvchi, 2 yil", max: 120 }
      ]
    },
    {
      id: "lang",
      title: "O‘zbek va rus tillarida qanday gaplashasiz?",
      fields: [
        { id: "uz", type: "choice", label: "O‘zbek tili", grid: true, options: [
          { id: "free", text: "Erkin" }, { id: "good", text: "Yaxshi" }, { id: "mid", text: "O‘rtacha" }
        ] },
        { id: "ru", type: "choice", label: "Rus tili", grid: true, options: [
          { id: "free", text: "Erkin" }, { id: "good", text: "Yaxshi" }, { id: "mid", text: "O‘rtacha" }, { id: "none", text: "Bilmayman" }
        ] }
      ]
    }
  ],
  stop: {
    title: "Rahmat, vaqt ajratganingiz uchun!",
    reasons: {
      car: "bu ishda shaxsiy avtomobil (yoki doim o‘zingiz haydaydigan oilaviy avtomobil) majburiy shart",
      license: "bu ishda kamida 1 yillik haydovchilik tajribasi kerak",
      schedule: "bu ish to‘liq kun, haftasiga 5–6 kun"
    },
    text: "Afsuski, {reason}. Shuning uchun hozircha bu vakansiya sizga mos kelmaydi. Yangi vakansiyalarimizni Instagram sahifamizda e’lon qilib boramiz.",
    change: "Javobni o‘zgartirish",
    instagram: "Instagram sahifamiz"
  },
  lessons: [
    {
      title: "Ish kuni qanday o‘tadi",
      image: "img/lesson1.jpg",
      blocks: [
        { h: "Ertalab: ro‘yxat va yo‘nalish", p: "Kun boshida sizga bugun borish kerak bo‘lgan bizneslar ro‘yxati beriladi: kafe, do‘kon, go‘zallik saloni, o‘quv markazi va boshqalar. Yo‘nalishni o‘zingiz tuzasiz: qaysi biridan boshlash, qaysi ko‘chadan o‘tish." },
        { h: "Kun davomida: tashriflar", p: "Har bir biznesga kirib, egasi yoki rahbari bilan qisqa suhbatlashasiz. Telefoningizda tayyor video namunalarimizni ko‘rsatasiz. Qiziqish bildirishsa, keyingi uchrashuv vaqtini kelishib olasiz." },
        { h: "Rejalar tez-tez o‘zgaradi", p: "Ega joyida bo‘lmasligi, uchrashuv boshqa vaqtga ko‘chishi yoki mijoz sizni kechqurun kutishi mumkin. Bunday paytda rejani tezda o‘zgartirib, kunni samarali davom ettirish kerak." },
        { h: "Kun oxirida: hisobot", p: "Har kuni qisqa hisobot yuborasiz: qayerga bordingiz, kim bilan gaplashdingiz, natija qanday va keyingi qadam nima. Hisobot halol bo‘lishi juda muhim — jamoa sizga shu asosda yordam beradi." },
        { h: "Ish tartibi", p: "Dushanbadan shanbagacha, to‘liq kun (haftasiga 5–6 kun). Uchrashuvlarga kechikmaslik — asosiy qoidamiz. Kechikayotgan bo‘lsangiz, mijozga oldindan xabar berasiz." }
      ],
      keys: ["Ertalab — ro‘yxat va yo‘nalish", "Kun davomida — tashriflar va uchrashuvlar", "Kechqurun — halol hisobot"]
    },
    {
      title: "Biznes egasi bilan qanday gaplashiladi",
      image: "img/lesson2.jpg",
      blocks: [
        { h: "Birinchi 30 soniya", p: "Salomlashing, o‘zingizni va SUPER AYIQ jamoasini tanishtiring, so‘ng ruxsat so‘rang: «Ikki daqiqa vaqtingiz bormi?» Ega band bo‘lsa, qulay vaqtni so‘rang va o‘sha vaqtda albatta qayting." },
        { h: "Avval so‘rang, keyin taklif qiling", p: "Biznes haqida savol bering: mijozlar sizni qayerdan topadi? Instagram sahifangiz bormi? Qaysi oylar sust o‘tadi? Egasini diqqat bilan tinglang — taklifni uning javoblariga qarab tanlaysiz." },
        { h: "Gapirishdan ko‘ra ko‘rsating", p: "Telefoningizda shu sohaga oid tayyor video namunalarni ko‘rsating. Bitta yaxshi misol uzoq tushuntirishdan kuchliroq." },
        { h: "E’tirozlarga javob", list: [
          "«Qimmat» — narxni darhol tushirmang. Nima bilan solishtirayotganini va qanday natija kutayotganini so‘rang.",
          "«Vaqtim yo‘q» — qulay kun va vaqtni kelishib oling, raqamingizni qoldiring.",
          "«Bizga kerak emas» — hozir mijozlarni qanday jalb qilayotganini so‘rang: ehtiyoj ko‘pincha suhbat davomida ochiladi.",
          "«O‘ylab ko‘raman» — aniq keyingi qadamni kelishib oling: qachon qo‘ng‘iroq qilasiz yoki qachon kelasiz."
        ] },
        { h: "Har xil odamlar — har xil yondashuv", p: "Yosh tadbirkor bilan ham, yoshi kattaroq ega bilan ham hurmat bilan, uning tilida — o‘zbek yoki rus tilida gaplashing. Shoshqaloq mijozga gapning qisqasini ayting, suhbatni yoqtiradigan mijoz bilan esa shoshilmang." },
        { h: "Qoidalarimiz", p: "Bosim o‘tkazmaymiz, yolg‘on va’da bermaymiz, biz qilmaydigan ishni va’da qilmaymiz. Rad javobidan keyin ham xushmuomala bo‘lamiz — bugungi «yo‘q» bir oydan keyin «ha»ga aylanishi mumkin." }
      ],
      keys: ["Avval savol, keyin taklif", "E’tirozda — aniqlashtiruvchi savol", "Har doim aniq keyingi qadam"]
    },
    {
      title: "Daromad qanday hisoblanadi",
      image: "img/lesson3.jpg",
      blocks: [
        { h: "Belgilangan oylik yo‘q", p: "Bu ishda daromadingiz to‘liq natijangizga bog‘liq. Belgilangan oylik maosh yo‘q — buni boshidan bilishingiz muhim." },
        { h: "Har bir to‘lovdan 15–20%", p: "Siz olib kelgan mijoz har safar to‘lov qilganda, shu to‘lovning 15–20 foizi sizniki. Mijoz biz bilan qancha uzoq ishlasa, daromadingiz ham shuncha uzoq davom etadi." },
        { h: "Misol", p: "Mijoz har oy 1 000 000 so‘m to‘laydi. Sizning ulushingiz — har oy 150 000–200 000 so‘m, u to‘lashda davom etar ekan. Bunday mijozlar 5 ta bo‘lsa — oyiga 750 000–1 000 000 so‘m, 10 ta bo‘lsa — 1,5–2 million so‘m. Har bir yangi mijoz bilan daromadingiz o‘sib boradi.", note: "Misoldagi summalar faqat hisoblashni tushuntirish uchun." },
        { h: "Ulush qachon hisoblanadi", p: "Ulush mijozning to‘lovi kelib tushgandan keyin hisoblanadi. Uchrashuv yoki va’da uchun emas — faqat haqiqiy to‘lov uchun." },
        { h: "Yoqilg‘i va yordam", p: "Yo‘l xarajatlari uchun yoqilg‘i kompensatsiyasi beriladi, miqdori suhbatda aytiladi. Bundan tashqari, sizga tayyor bizneslar ro‘yxati, o‘qitish, tayyor suhbat skripti va mijozga ko‘rsatish uchun video namunalar beriladi." },
        { h: "Birinchi oy", p: "Boshida mijozlar kam bo‘ladi — sabr va har kungi tashriflar kerak. Daromad mijozlar bazangiz bilan birga o‘sadi." }
      ],
      keys: ["Oylik yo‘q — har bir to‘lovdan 15–20%", "Ulush to‘lov kelib tushgach hisoblanadi", "Yoqilg‘i kompensatsiyasi bor"]
    }
  ],
  lessonNext: "Keyingi dars",
  lessonLast: "Sinovga o‘tish",
  test: {
    title: "Sinov: 20 ta ish vaziyati",
    image: "img/test.jpg",
    intro: "Har bir vaziyatda o‘zingiz haqiqatan qanday yo‘l tutishingizga eng yaqin javobni tanlang. Javob tanlangach, keyingi vaziyat ochiladi — ortga qaytib bo‘lmaydi. Taxminan 10 daqiqa.",
    button: "Sinovni boshlash",
    // Порядок вопросов общий для всех, порядок ответов перемешивается у каждого кандидата.
    questions: [
      { id: "q01", text: "Siz biznesga kirdingiz. Egasi: «Ha, nima kerak?» deb so‘radi. Birinchi gapingiz qanday bo‘ladi?", options: [
        { id: "a", text: "«Sizga reklama kerakmi? Narxlarimiz juda arzon!»" },
        { id: "b", text: "«Sizga juda foydali taklifim bor, faqat oxirigacha eshitib qo‘ying»" },
        { id: "c", text: "«Bizda uchta paket bor: birinchisi…, ikkinchisi…, uchinchisi…»" },
        { id: "d", text: "«Assalomu alaykum! Men SUPER AYIQ jamoasidanman. Bizneslarga video orqali yangi mijozlar topishda yordam beramiz. Ikki daqiqa vaqtingiz bormi?»" }
      ] },
      { id: "q02", text: "Soat 11:00 da kafe egasi bilan uchrashuvingiz bor. Soat 10:40 da u qo‘ng‘iroq qilib: «Bugun ulgurmayapman, kechqurun soat 18:00 da kela olasizmi?» deydi. Kechqurunga shaxsiy ishlaringizni rejalashtirgan edingiz. Nima qilasiz?", options: [
        { id: "a", text: "Rozi bo‘laman: shaxsiy ishimni boshqa vaqtga suraman, bo‘shab qolgan soatga esa yaqin atrofdagi boshqa biznesni qo‘shaman" },
        { id: "b", text: "Uchrashuvni o‘zi buzdi — demak, qiziqmaydi. Boshqa mijozlarga o‘taman" },
        { id: "c", text: "Kechki 18:00 ga rozi bo‘laman, kunduzgi bo‘sh vaqtda esa dam olaman" },
        { id: "d", text: "Kechqurun bora olmasligimni aytaman va ertaga ertalab kelishni taklif qilaman" }
      ] },
      { id: "q03", text: "Do‘kon egasi qo‘pol ohangda: «Reklamachilar jonga tegdi, chiqib keting!» dedi. Nima qilasiz?", options: [
        { id: "a", text: "Chiqib ketmasdan, taklifimni baribir oxirigacha aytib beraman" },
        { id: "b", text: "Xotirjam uzr so‘rayman, vizitkamni qoldirib xayrlashaman; bir-ikki oydan keyin yana kirib ko‘raman" },
        { id: "c", text: "Indamay chiqib ketaman va bu do‘konni ro‘yxatdan butunlay o‘chiraman" },
        { id: "d", text: "Unga ham xuddi shunday javob qaytaraman — men ham insonman" }
      ] },
      { id: "q04", text: "Siz 25 yoshdasiz, biznes egasi esa 60 yoshlardagi kishi. U: «Sen hali yoshsan, reklama haqida nima bilasan?» dedi. Nima qilasiz?", options: [
        { id: "a", text: "Bu odam bilan ish chiqmaydi — xayrlashib, boshqa biznesga o‘taman" },
        { id: "b", text: "Hurmat bilan uning tajribasini tan olaman, biznesi haqida savollar beraman va boshqa bizneslardagi natijalarni misol qilib ko‘rsataman" },
        { id: "c", text: "Keyingi safar tajribaliroq hamkasbim yoki rahbarim bilan birga kelishni taklif qilaman" },
        { id: "d", text: "Yoshim muhim emasligini, bilimim yetarli ekanini isbotlashga harakat qilaman" }
      ] },
      { id: "q05", text: "Birinchi haftada rahbaringiz suhbatingizni eshitib: «Siz juda ko‘p gapiryapsiz, mijozni tinglamayapsiz», dedi. Nima qilasiz?", options: [
        { id: "a", text: "Qabul qilaman, garchi bu gap meni ancha xafa qilsa ham" },
        { id: "b", text: "Rahmat aytaman, qanday qilib yaxshiroq tinglash mumkinligini so‘rayman va keyingi suhbatda sinab ko‘raman" },
        { id: "c", text: "Indamayman, lekin o‘z usulimda davom etaveraman — menga shunday qulay" },
        { id: "d", text: "Aslida mijozning o‘zi kam gapirganini tushuntiraman" }
      ] },
      { id: "q06", text: "Bu ishda daromad qanday hisoblanadi?", options: [
        { id: "a", text: "Siz olib kelgan mijozning har bir to‘lovidan 15–20%, mijoz to‘lashda davom etar ekan" },
        { id: "b", text: "Belgilangan oylik maosh va har bir uchrashuv uchun bonus" },
        { id: "c", text: "Faqat mijozning birinchi to‘lovidan 20%" },
        { id: "d", text: "Har bir tashrif buyurilgan biznes uchun alohida to‘lov" }
      ] },
      { id: "q07", text: "Go‘zallik saloni egasi: «Qimmat ekan», dedi. Eng to‘g‘ri keyingi qadam qaysi?", options: [
        { id: "a", text: "Narxlarimiz bozordagi eng arzoni ekanini aytib, ishontirishga harakat qilaman" },
        { id: "b", text: "Narxni nima bilan solishtirayotganini va qanday natija kutayotganini so‘rayman" },
        { id: "c", text: "«Unda boshqa safar», deyman va xayrlashaman" },
        { id: "d", text: "Mijozni yo‘qotmaslik uchun darhol chegirma va’da qilaman" }
      ] },
      { id: "q08", text: "Bugungi ro‘yxatdagi beshta biznesdan uchtasi yopiq bo‘lib chiqdi. Tushlikkacha hali 3 soat bor. Nima qilasiz?", options: [
        { id: "a", text: "Qolgan ikkitasiga boraman va bugun ishni ertaroq tugataman" },
        { id: "b", text: "Rahbardan yangi manzillar so‘rayman va javobini kutib turaman" },
        { id: "c", text: "Rahbarga xabar beraman va yaqin atrofdagi boshqa bizneslarga o‘zim kirib ko‘raman" },
        { id: "d", text: "Qolgan ikkitasiga boraman, yopiqlarini ertaga qayta rejalashtiraman" }
      ] },
      { id: "q09", text: "Hayotingizda biror marta va’dangizni bajara olmagan holat bo‘lganmi?", options: [
        { id: "a", text: "Ha, ba’zan bo‘ladi — bu odatiy hol" },
        { id: "b", text: "Yo‘q, men hech qachon va’damni buzmaganman" },
        { id: "c", text: "Eslay olmayman" },
        { id: "d", text: "Ha, bo‘lgan. Bunday paytda odamga oldindan aytib, uzr so‘rayman" }
      ] },
      { id: "q10", text: "Ketma-ket 8 ta biznes «yo‘q» dedi. Soat 16:00, kayfiyatingiz tushgan. Nima qilasiz?", options: [
        { id: "a", text: "Qolgan vaqtni dam olishga ajrataman, ertaga yangi kuch bilan boshlayman" },
        { id: "b", text: "Qisqa tanaffus qilaman va yana 2–3 ta biznesga kiraman — ish kuni hali tugamadi" },
        { id: "c", text: "Bugun omadim kelmadi — uyga ketaman" },
        { id: "d", text: "Qolgan vaqtda bugungi rad javoblarini tahlil qilib, ertangi suhbatlarga tayyorlanaman" }
      ] },
      { id: "q11", text: "Mijoz siz bilan faqat rus tilida gaplashmoqda, siz esa rus tilini unchalik yaxshi bilmaysiz. Nima qilasiz?", options: [
        { id: "a", text: "Suhbatni tezroq tugatib, boshqa biznesga o‘taman" },
        { id: "b", text: "O‘zbek tilida gaplashishni so‘rayman — u ham tushunadi-ku" },
        { id: "c", text: "Tushunmasam ham, tushungandek bosh irg‘ab turaman" },
        { id: "d", text: "Bilganimcha rus tilida gaplashaman, tushunmagan joyimni so‘rab olaman; kerak bo‘lsa, rus tilini yaxshi biladigan hamkasbimni jalb qilaman" }
      ] },
      { id: "q12", text: "Sizga yangi suhbat skripti berildi. U sizning odatiy gapirish uslubingizdan farq qiladi. Nima qilasiz?", options: [
        { id: "a", text: "O‘z uslubimda gapiraveraman — skriptlar sun’iy eshitiladi" },
        { id: "b", text: "Skriptdan faqat o‘zimga yoqqan qismlarini olaman" },
        { id: "c", text: "Skriptni ishlataman, lekin menga yoqmagan joylarini hech kimga aytmasdan o‘zgartiraman" },
        { id: "d", text: "Skriptni o‘rganib, bir necha kun aynan shunday ishlataman, natijani kuzataman va savollarimni rahbar bilan muhokama qilaman" }
      ] },
      { id: "q13", text: "Sizning ulushingiz qachon hisoblanadi?", options: [
        { id: "a", text: "Oy oxirida, natijadan qat’i nazar" },
        { id: "b", text: "Mijoz «roziman» deganda" },
        { id: "c", text: "Mijozning to‘lovi kelib tushgandan keyin" },
        { id: "d", text: "Mijoz bilan uchrashuvdan keyin" }
      ] },
      { id: "q14", text: "Mijoz taklifingizga qiziqdi va: «Yaxshi, o‘ylab ko‘raman», dedi. Nima qilasiz?", options: [
        { id: "a", text: "Aniq keyingi qadamni kelishaman: «Payshanba kuni soat 15:00 da qo‘ng‘iroq qilsam bo‘ladimi?»" },
        { id: "b", text: "Raqamimni qoldiraman va uning o‘zi qo‘ng‘iroq qilishini kutaman" },
        { id: "c", text: "Hozir qaror qilsa, chegirma bo‘lishini aytib, tezroq qaror qilishga undayman" },
        { id: "d", text: "Bir haftadan keyin yana kirib o‘taman, deb hech narsa kelishmay ketaman" }
      ] },
      { id: "q15", text: "Mijoz bilan uchrashuvga ketayotganingizda tirbandlikka tushib qoldingiz va 15 daqiqa kechikasiz. Nima qilasiz?", options: [
        { id: "a", text: "Hech narsa demayman, imkon qadar tezroq yetib borishga harakat qilaman" },
        { id: "b", text: "Kechikishim haqida mijozga qisqa xabar yozib qo‘yaman" },
        { id: "c", text: "Darhol mijozga qo‘ng‘iroq qilib, kechikishimni aytaman va unga noqulay bo‘lsa, boshqa vaqtni taklif qilaman" },
        { id: "d", text: "Yetib borgach, tirbandlik bo‘lganini tushuntiraman" }
      ] },
      { id: "q16", text: "Bir oy oldin «qimmat» deb rad etgan kafe egasini ko‘chada uchratib qoldingiz. Nima qilasiz?", options: [
        { id: "a", text: "Darhol o‘sha taklifni yana batafsil tushuntira boshlayman" },
        { id: "b", text: "Ko‘rmaganga olaman — u allaqachon rad etgan" },
        { id: "c", text: "Salomlashaman, lekin ish haqida gap ochmayman" },
        { id: "d", text: "Salomlashaman, ishlari qanday ketayotganini so‘rayman va yangi qulay taklifimiz bo‘lsa, aytib o‘taman" }
      ] },
      { id: "q17", text: "Ikki xil mijozingiz bor: biri juda shoshqaloq va qisqa gapiradi, ikkinchisi choy ustida uzoq suhbatlashishni yaxshi ko‘radi. Ular bilan qanday ishlaysiz?", options: [
        { id: "a", text: "Ikkalasi bilan ham qisqa gaplashaman — vaqtni tejash kerak" },
        { id: "b", text: "Ko‘proq o‘zimga yoqadigan mijoz bilan ishlayman" },
        { id: "c", text: "Har biriga moslashaman: birinchisiga asosiy gapni qisqa aytaman, ikkinchisi bilan shoshilmasdan suhbatlashaman" },
        { id: "d", text: "Ikkalasi bilan ham uzoq gaplashaman — mijozga yaqin bo‘lish muhim" }
      ] },
      { id: "q18", text: "Bir haftada 30 ta biznesga bordingiz, lekin birorta ham shartnoma bo‘lmadi. Hamkasbingiz esa shu haftada 3 ta shartnoma tuzdi. Nima qilasiz?", options: [
        { id: "a", text: "Unga omad kulib boqdi, menga esa hudud yomon tushdi, deb o‘ylayman" },
        { id: "b", text: "Xatolarimni o‘zim tahlil qilaman va keyingi haftada boshqacha urinib ko‘raman" },
        { id: "c", text: "Yanada ko‘proq bizneslarga boraman — hammasi sonda" },
        { id: "d", text: "Hamkasbimdan qanday gaplashishini so‘rayman va bir kun u bilan birga yurishni iltimos qilaman" }
      ] },
      { id: "q19", text: "Sizni tanqid qilishganda xafa bo‘lganmisiz?", options: [
        { id: "a", text: "Ha, va odatda o‘z fikrimda qolaman" },
        { id: "b", text: "Hech qachon xafa bo‘lmayman" },
        { id: "c", text: "Ha, bo‘ladi, lekin keyin o‘ylab ko‘rib, foydali xulosa chiqaraman" },
        { id: "d", text: "Meni tanqid qilishmaydi" }
      ] },
      { id: "q20", text: "Bu ishning ish tartibi qanday?", options: [
        { id: "a", text: "Haftasiga 2 kun, faqat ofisda" },
        { id: "b", text: "O‘zim xohlagan kunlari, kuniga 2–3 soat" },
        { id: "c", text: "Faqat dam olish kunlari" },
        { id: "d", text: "Dushanbadan shanbagacha, to‘liq kun (haftasiga 5–6 kun)" }
      ] }
    ]
  },
  contact: {
    title: "Oxirgi qadam: aloqa ma’lumotlari",
    lead: "Javoblaringizni ko‘rib chiqib, sizga qo‘ng‘iroq qilamiz.",
    name: "Ism va familiyangiz",
    namePlaceholder: "Masalan: Aziz Karimov",
    phone: "Telefon raqamingiz",
    phonePlaceholder: "90 123 45 67",
    time: "Qo‘ng‘iroq qilish uchun qulay vaqt",
    times: [
      { id: "morning", text: "Ertalab" }, { id: "afternoon", text: "Tushdan keyin" },
      { id: "evening", text: "Kechqurun" }, { id: "any", text: "Farqi yo‘q" }
    ],
    consent: "Ma’lumotlarim ishga qabul qilish maqsadida ishlatilishiga roziman.",
    submit: "Arizani yuborish",
    sending: "Yuborilmoqda…",
    errName: "Ism va familiyangizni yozing",
    errPhone: "Telefon raqamini to‘liq kiriting: +998 dan keyin 9 ta raqam",
    errConsent: "Roziligingizni belgilang",
    errNetwork: "Yuborib bo‘lmadi. Internetni tekshirib, qayta urinib ko‘ring.",
    errRepeat: "Bu raqam bilan ariza avval yuborilgan. Javoblaringiz bizda bor, tez orada qo‘ng‘iroq qilamiz."
  },
  done: {
    title: "Rahmat, {name}!",
    text: "Arizangiz qabul qilindi. Javoblaringizni ko‘rib chiqib, sizga qo‘ng‘iroq qilamiz. Telefoningiz yoqiq bo‘lsin.",
    image: "img/done.jpg",
    instagram: "Instagram sahifamiz: @superayiq"
  }
};
