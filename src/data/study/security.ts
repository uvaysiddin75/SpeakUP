import type { Course } from "./types";

export const SECURITY: Course = {
  slug: "security",
  title: ["Cybersecurity", "Кибербезопасность", "Kiberxavfsizlik"],
  description: [
    "How to protect your accounts, your money and your own programs. Defence only.",
    "Как защитить свои аккаунты, деньги и свои программы. Только защита.",
    "Akkauntlaringiz, pulingiz va o‘z dasturlaringizni qanday himoya qilish. Faqat himoya.",
  ],
  units: [
    {
      title: ["Protect yourself", "Защитите себя", "O‘zingizni himoya qiling"],
      lessons: [
        {
          slug: "passwords",
          title: ["Passwords that hold", "Пароли, которые держат", "Mustahkam parollar"],
          goal: ["Make a password that can't be guessed.", "Придумать пароль, который не подобрать.", "Topib bo‘lmaydigan parol o‘ylab topish."],
          blocks: [
            { p: [
              "Passwords aren't guessed by people but by programs that try billions of variants a second. They begin with what people like most: `123456`, names, birthdays, words with 1 instead of i.\nThat is why length beats cunning.",
              "Пароли подбирают не люди, а программы, которые пробуют миллиарды вариантов в секунду. Начинают с того, что люди любят: `123456`, имена, даты рождения, слова с 1 вместо i.\nПоэтому длина важнее хитрости.",
              "Parolni odamlar emas, soniyasiga milliardlab variantni sinaydigan dasturlar topadi. Ular odamlar yoqtiradiganidan boshlaydi: `123456`, ismlar, tug‘ilgan kunlar, i o‘rniga 1 yozilgan so‘zlar.\nShuning uchun uzunlik ayyorlikdan kuchli.",
            ] },
            { widget: "password" },
            { p: [
              "The best way to make one that you can remember is four or five random words that have nothing to do with each other: `lamp-seven-goat-violet`. A line from a song won't do: programs know songs too.\nDon't take this example, of course. Think of your own.",
              "Лучший способ получить пароль, который можно запомнить, это четыре-пять случайных слов, никак не связанных между собой: `lamp-seven-goat-violet`. Строчка из песни не годится: песни программы тоже знают.\nЭтот пример, конечно, не берите. Придумайте свой.",
              "Eslab qolsa bo‘ladigan parolning eng yaxshi usuli: bir-biriga aloqasi yo‘q to‘rt-besh tasodifiy so‘z: `lamp-seven-goat-violet`. Qo‘shiq satri bo‘lmaydi: dasturlar qo‘shiqni ham biladi.\nAlbatta, bu misolni olmang. O‘zingiznikini o‘ylang.",
            ] },
          ],
          checks: [
            { kind: "choice", q: ["Which password is the strongest?", "Какой пароль самый стойкий?", "Qaysi parol eng mustahkam?"], options: ["river-chess-onion-planet-blue", "P@ssw0rd2026", "Aziza2009!", "qwerty12345"], why: ["Five random words are long. The others are a known word, a name with a year and a row of keys.", "Пять случайных слов это длинно. Остальные: известное слово, имя с годом и ряд клавиш.", "Beshta tasodifiy so‘z uzun. Qolganlari: ma’lum so‘z, ism va yil, klaviatura qatori."] },
            { kind: "choice", q: ["What helps most?", "Что помогает сильнее всего?", "Nima eng ko‘p yordam beradi?"], options: [["making the password longer", "сделать пароль длиннее", "parolni uzaytirish"], ["writing @ instead of a", "писать @ вместо a", "a o‘rniga @ yozish"], ["putting 1 at the end", "поставить 1 в конце", "oxiriga 1 qo‘yish"], ["using a pet's name", "взять имя питомца", "uy hayvoni ismini olish"]], why: ["Each extra letter multiplies the work of the program; well-known swaps are tried at once.", "Каждая лишняя буква умножает работу программы, а известные замены она пробует сразу.", "Har qo‘shimcha harf dastur ishini ko‘paytiradi, ma’lum almashtirishlarni esa u darhol sinaydi."] },
          ],
        },
        {
          slug: "password-manager",
          title: ["One key for each door", "Для каждой двери свой ключ", "Har eshikka alohida kalit"],
          goal: ["Never use the same password twice.", "Никогда не повторять пароль.", "Parolni hech qachon takrorlamaslik."],
          blocks: [
            { p: [
              "Sites are broken into, and lists of passwords end up on the internet. Then programs try the same email and password everywhere: in your mail, in social networks, in your bank.\nIf the passwords are different, only one door is lost.",
              "Сайты взламывают, и списки паролей попадают в интернет. Потом программы пробуют ту же почту и пароль везде: в почте, в соцсетях, в банке.\nЕсли пароли разные, потеряна только одна дверь.",
              "Saytlar buziladi va parollar ro‘yxati internetga tushadi. Keyin dasturlar o‘sha pochta va parolni hamma joyda sinaydi: pochtada, ijtimoiy tarmoqda, bankda.\nParollar turlicha bo‘lsa, faqat bitta eshik yo‘qoladi.",
            ] },
            { p: [
              "Nobody can remember a hundred passwords, and nobody has to. A password manager keeps them locked and makes new ones. There is one in every phone and browser. You need to remember only one long password for it.\nYour email is the most important door: through it all the others can be reset. Give it the best lock.",
              "Сто паролей не запомнит никто, да и не нужно. Менеджер паролей хранит их под замком и придумывает новые. Он есть в каждом телефоне и браузере. Помнить надо только один длинный пароль от него.\nПочта это самая важная дверь: через неё сбрасываются все остальные. Поставьте на неё лучший замок.",
              "Yuzta parolni hech kim eslay olmaydi, kerak ham emas. Parol menejeri ularni qulf ostida saqlaydi va yangisini o‘ylab topadi. U har bir telefon va brauzerda bor. Faqat uning bitta uzun parolini eslash kerak.\nPochta eng muhim eshik: qolgan hammasi u orqali tiklanadi. Unga eng yaxshi qulfni qo‘ying.",
            ] },
          ],
          checks: [
            { kind: "choice", q: ["A small forum where you were registered was broken into. What is in danger?", "Взломали маленький форум, где вы были зарегистрированы. Что под угрозой?", "Siz ro‘yxatdan o‘tgan kichik forum buzildi. Nima xavf ostida?"], options: [["every account with the same password", "все аккаунты с тем же паролем", "o‘sha parolli barcha akkauntlar"], ["only the forum, always", "только форум, всегда", "faqat forum, har doim"], ["nothing, the forum was small", "ничего, форум маленький", "hech narsa, forum kichik edi"], ["only your telephone", "только телефон", "faqat telefon"]], why: ["Change the password there and wherever you used the same one.", "Смените пароль там и везде, где он был таким же.", "Parolni u yerda va xuddi shu parol bor hamma joyda almashtiring."] },
            { kind: "choice", q: ["Which account needs the strongest protection?", "Какой аккаунт защищать сильнее всего?", "Qaysi akkauntni eng kuchli himoyalash kerak?"], options: [["email", "почту", "pochta"], ["a game", "игру", "o‘yin"], ["a music service", "музыкальный сервис", "musiqa servisi"], ["a news site", "новостной сайт", "yangiliklar sayti"]], why: ["Letters for resetting other passwords arrive there.", "Туда приходят письма для сброса остальных паролей.", "Boshqa parollarni tiklash xatlari o‘sha yerga keladi."] },
          ],
        },
        {
          slug: "two-factor",
          title: ["The second lock: 2FA", "Второй замок: 2FA", "Ikkinchi qulf: 2FA"],
          goal: ["Stay safe even if the password is stolen.", "Остаться в безопасности, даже если пароль украли.", "Parol o‘g‘irlansa ham xavfsiz qolish."],
          blocks: [
            { p: [
              "With two-factor protection a password isn't enough: you also need something that you have with you, usually the phone. A thief on the other side of the world has the password but not your phone.",
              "С двухфакторной защитой одного пароля мало: нужно ещё то, что у вас с собой, обычно телефон. У вора на другом конце света есть пароль, но нет вашего телефона.",
              "Ikki bosqichli himoyada bitta parol yetmaydi: yoningizdagi narsa, odatda telefon ham kerak. Dunyoning narigi chetidagi o‘g‘rida parol bor, telefoningiz yo‘q.",
            ] },
            { p: [
              "From weaker to stronger:\n1. a code by SMS: much better than nothing;\n2. a code from an app (Google Authenticator and the like);\n3. a passkey or a hardware key: there is no code to steal.\n\nSave the recovery codes on paper. If you lose the phone, they will let you in.",
              "От слабого к сильному:\n1. код по SMS: намного лучше, чем ничего;\n2. код из приложения (Google Authenticator и похожие);\n3. ключ доступа (passkey) или аппаратный ключ: там нет кода, который можно украсть.\n\nЗапасные коды запишите на бумаге. Если потеряете телефон, они вас впустят.",
              "Kuchsizidan kuchligiga:\n1. SMS kodi: hech narsadan ancha yaxshi;\n2. ilovadagi kod (Google Authenticator va shu kabilar);\n3. passkey yoki apparat kalit: o‘g‘irlanadigan kod yo‘q.\n\nZaxira kodlarni qog‘ozga yozib qo‘ying. Telefonni yo‘qotsangiz, ular sizni kiritadi.",
            ] },
            { note: [
              "Nobody from a bank, a shop or \"support\" ever needs your code. Whoever asks for it is a thief, however politely he speaks.",
              "Ни банку, ни магазину, ни «поддержке» ваш код никогда не нужен. Кто его просит, тот вор, как бы вежливо он ни говорил.",
              "Bankka, do‘konga yoki «qo‘llab-quvvatlash»ga kodingiz hech qachon kerak emas. Kim so‘rasa, o‘g‘ri, qanchalik muloyim gapirmasin.",
            ] },
          ],
          checks: [
            { kind: "choice", q: ["\"This is your bank's security service. Someone is stealing your money! Tell me the code from the SMS to stop it.\" What do you do?", "«Это служба безопасности банка. У вас крадут деньги! Назовите код из SMS, чтобы это остановить». Что вы сделаете?", "«Bu bankingiz xavfsizlik xizmati. Pulingizni o‘g‘irlashyapti! To‘xtatish uchun SMS kodini ayting». Nima qilasiz?"], options: [["hang up and ring the number on your card", "положу трубку и позвоню по номеру на карте", "go‘shakni qo‘yib, kartadagi raqamga qo‘ng‘iroq qilaman"], ["tell the code quickly", "быстро назову код", "kodni tez aytaman"], ["tell half of the code", "назову половину кода", "kodning yarmini aytaman"], ["ask for his name and then tell the code", "спрошу имя, а потом назову код", "ismini so‘rab, keyin kodni aytaman"]], why: ["The code is exactly what the thief lacks. Haste is his tool.", "Код это именно то, чего вору не хватает. Спешка это его инструмент.", "Kod aynan o‘g‘riga yetishmayotgan narsa. Shoshiltirish uning quroli."] },
            { kind: "choice", q: ["Where should recovery codes be kept?", "Где хранить запасные коды?", "Zaxira kodlarni qayerda saqlash kerak?"], options: [["on paper at home", "дома на бумаге", "uyda qog‘ozda"], ["in a photo on the same phone only", "только на фото в том же телефоне", "faqat o‘sha telefondagi suratda"], ["in a chat with friends", "в чате с друзьями", "do‘stlar chatida"], ["nowhere", "нигде", "hech qayerda"]], why: ["They are needed exactly when the phone is gone.", "Они нужны именно тогда, когда телефона нет.", "Ular aynan telefon yo‘q paytda kerak bo‘ladi."] },
          ],
        },
        {
          slug: "phishing",
          title: ["Phishing: a letter with a hook", "Фишинг: письмо с крючком", "Fishing: ilmoqli xat"],
          goal: ["Recognise a fake before you click.", "Узнать подделку до нажатия.", "Soxtani bosishdan oldin tanish."],
          blocks: [
            { p: [
              "It is easier to ask you for the password than to break in. Phishing is a message or a page that pretends to be somebody you trust: a bank, a delivery service, a friend.",
              "Проще выпросить у вас пароль, чем взломать. Фишинг это сообщение или страница, которые притворяются кем-то знакомым: банком, доставкой, другом.",
              "Buzib kirgandan ko‘ra parolni sizdan so‘rash oson. Fishing siz ishonadigan birovga (bank, yetkazib berish, do‘st) o‘xshatilgan xabar yoki sahifa.",
            ] },
            { p: [
              "Four signs:\n• hurry: \"in 24 hours your account will be deleted\";\n• a gift or a fright;\n• a request for a password, a code or a card number;\n• an address that is almost right.\n\nIn an address read the part just before the first single `/`, from right to left. In `paypal.com.help-login.net/id` the owner is `help-login.net`, not PayPal.",
              "Четыре признака:\n• спешка: «через 24 часа аккаунт удалят»;\n• подарок или испуг;\n• просьба дать пароль, код или номер карты;\n• почти правильный адрес.\n\nВ адресе читайте часть прямо перед первым одиночным `/`, справа налево. В `paypal.com.help-login.net/id` хозяин `help-login.net`, а не PayPal.",
              "To‘rt belgi:\n• shoshiltirish: «24 soatda akkauntingiz o‘chiriladi»;\n• sovg‘a yoki qo‘rqitish;\n• parol, kod yoki karta raqamini so‘rash;\n• deyarli to‘g‘ri manzil.\n\nManzilda birinchi yakka `/` dan oldingi qismni o‘ngdan chapga o‘qing. `paypal.com.help-login.net/id` egasi PayPal emas, `help-login.net`.",
            ] },
            { note: [
              "The best habit: don't click the link in the message. Open the site yourself, from your bookmarks or by typing the address.",
              "Лучшая привычка: не нажимать ссылку в сообщении, а открыть сайт самому, из закладок или набрав адрес.",
              "Eng yaxshi odat: xabardagi havolani bosmaslik. Saytni o‘zingiz, xatcho‘pdan yoki manzilni yozib oching.",
            ] },
          ],
          checks: [
            { kind: "choice", q: ["Which address really belongs to Google?", "Какой адрес действительно принадлежит Google?", "Qaysi manzil haqiqatan Google’niki?"], options: ["https://accounts.google.com/login", "https://google.com.account-check.net/login", "https://accounts-google.com/login", "https://goog1e.com/login"], why: ["Before the first / stands google.com. In the others the owners are account-check.net, accounts-google.com and goog1e.com with a digit.", "Перед первым / стоит google.com. В остальных хозяева account-check.net, accounts-google.com и goog1e.com с цифрой.", "Birinchi / oldida google.com turibdi. Boshqalarida egasi account-check.net, accounts-google.com va raqamli goog1e.com."] },
            { kind: "choice", q: ["A friend writes in a messenger: \"Vote for my niece, here is the link\", and the page asks for your phone number and a code. What is it?", "Друг пишет в мессенджере: «Проголосуй за мою племянницу, вот ссылка», а страница просит номер телефона и код. Что это?", "Do‘stingiz messenjerda yozadi: «Jiyanimga ovoz ber, mana havola», sahifa esa telefon raqami va kod so‘raydi. Bu nima?"], options: [["The friend's account has been stolen, and now they want yours.", "Аккаунт друга украли, теперь хотят ваш.", "Do‘stingizning akkaunti o‘g‘irlangan, endi sizniki kerak."], ["An ordinary competition.", "Обычный конкурс.", "Oddiy tanlov."], ["The page wants to say thank you.", "Страница хочет поблагодарить.", "Sahifa rahmat aytmoqchi."], ["It is safe, since a friend sent it.", "Это безопасно, ведь прислал друг.", "Xavfsiz, chunki do‘st yubordi."]], why: ["Ring the friend and warn them. The code would let the thief into your account.", "Позвоните другу и предупредите. Код впустил бы вора в ваш аккаунт.", "Do‘stingizga qo‘ng‘iroq qilib ogohlantiring. Kod o‘g‘rini akkauntingizga kiritgan bo‘lardi."] },
            { kind: "choice", q: ["You have already typed your password on a fake page. What is the first thing to do?", "Вы уже ввели пароль на поддельной странице. Что сделать первым?", "Soxta sahifada parolni yozib qo‘ydingiz. Birinchi navbatda nima qilasiz?"], options: [["change the password on the real site and end all sessions", "сменить пароль на настоящем сайте и завершить все сеансы", "haqiqiy saytda parolni almashtirib, barcha seanslarni tugatish"], ["wait and see", "подождать и посмотреть", "kutib ko‘rish"], ["close the page and forget it", "закрыть страницу и забыть", "sahifani yopib unutish"], ["type it again to check", "ввести ещё раз для проверки", "tekshirish uchun yana yozish"]], why: ["Minutes matter. Then turn on 2FA and tell your parents if money is involved.", "Важны минуты. Потом включите 2FA, а если дело касается денег, скажите родителям.", "Daqiqalar muhim. Keyin 2FA ni yoqing, pulga aloqador bo‘lsa ota-onangizga ayting."] },
          ],
        },
        {
          slug: "updates-apps",
          title: ["Updates and apps", "Обновления и приложения", "Yangilanish va ilovalar"],
          goal: ["Close the holes in your phone and computer.", "Закрыть дыры в телефоне и компьютере.", "Telefon va kompyuterdagi teshiklarni yopish."],
          blocks: [
            { p: [
              "In every program there are mistakes, and some of them let strangers in. An update closes the hole, and at the same time tells everybody that it was there. So those who don't update are in the greatest danger just after an update has come out.",
              "В каждой программе есть ошибки, и некоторые впускают чужих. Обновление закрывает дыру и заодно сообщает всем, что она была. Поэтому тем, кто не обновился, опаснее всего сразу после выхода обновления.",
              "Har dasturda xato bor, ba’zilari begonani kiritadi. Yangilanish teshikni yopadi va shu bilan birga u borligini hammaga aytadi. Shuning uchun yangilamaganlar yangilanish chiqqandan keyin eng katta xavfda.",
            ] },
            { p: [
              "Apps: install them only from the official shop. Look at what they ask for. Why does a torch need your contacts? \"Hacked\" versions of paid games often come with a passenger.\nAnd make copies of what you'd be sorry to lose: photos, documents. The copy must not be on the same device.",
              "Приложения ставьте только из официального магазина. Смотрите, что они просят. Зачем фонарику ваши контакты? «Взломанные» версии платных игр часто приходят с пассажиром.\nИ делайте копии того, что жалко потерять: фото, документы. Копия должна лежать не на том же устройстве.",
              "Ilovalarni faqat rasmiy do‘kondan o‘rnating. Nima so‘rashiga qarang. Fonarga kontaktlaringiz nega kerak? Pullik o‘yinlarning «buzilgan» versiyalari ko‘pincha «yo‘lovchi» bilan keladi.\nYo‘qotsangiz achinadigan narsalardan nusxa oling: surat, hujjat. Nusxa o‘sha qurilmada bo‘lmasin.",
            ] },
          ],
          checks: [
            { kind: "choice", q: ["Why shouldn't you put off a security update?", "Почему не стоит откладывать обновление безопасности?", "Nega xavfsizlik yangilanishini kechiktirmaslik kerak?"], options: [["After it comes out, everybody knows about the hole.", "После его выхода о дыре знают все.", "Chiqqandan keyin teshikni hamma biladi."], ["The phone will become prettier.", "Телефон станет красивее.", "Telefon chiroyli bo‘ladi."], ["The old version stops working at once.", "Старая версия сразу перестанет работать.", "Eski versiya darhol ishlamay qoladi."], ["Updates cost more later.", "Потом обновления дороже.", "Keyin yangilanish qimmatlashadi."]], why: ["Attackers read the list of fixes too.", "Злоумышленники тоже читают список исправлений.", "Hujumchilar ham tuzatishlar ro‘yxatini o‘qiydi."] },
            { kind: "choice", q: ["A calculator asks for access to the microphone and SMS. What do you do?", "Калькулятор просит доступ к микрофону и SMS. Что делать?", "Kalkulyator mikrofon va SMS ga ruxsat so‘rayapti. Nima qilasiz?"], options: [["refuse and delete it", "отказать и удалить", "rad etib, o‘chirib tashlash"], ["allow, it's only a calculator", "разрешить, это же калькулятор", "ruxsat berish, bu kalkulyator-ku"], ["allow only SMS", "разрешить только SMS", "faqat SMS ga ruxsat berish"], ["send it to a friend", "отправить другу", "do‘stga yuborish"]], why: ["It needs neither to count. Codes from your bank arrive by SMS.", "Чтобы считать, ему не нужно ни то ни другое. А по SMS приходят коды банка.", "Hisoblash uchun ikkalasi ham kerak emas. SMS ga esa bank kodlari keladi."] },
          ],
        },
        {
          slug: "privacy",
          title: ["What the internet knows about you", "Что интернет знает о вас", "Internet siz haqingizda nima biladi"],
          goal: ["Decide yourself what others see.", "Самому решать, что видят другие.", "Boshqalar nimani ko‘rishini o‘zingiz hal qilish."],
          blocks: [
            { p: [
              "One photo tells little. Ten photos tell your school, your street, when you come home and when there's nobody there. Strangers put it together from small pieces.",
              "Одно фото расскажет мало. Десять фото расскажут о школе, улице, о том, когда вы приходите домой и когда там никого нет. Чужие собирают это по кусочкам.",
              "Bitta surat kam narsa aytadi. O‘nta surat maktabingizni, ko‘changizni, uyga qachon kelishingizni va qachon hech kim yo‘qligini aytadi. Begonalar buni bo‘lakchalardan yig‘adi.",
            ] },
            { p: [
              "Before you post, ask three questions:\n1. What can be seen in the background: a street name, a document, a ticket with a barcode?\n2. Would I mind if my teacher saw it in five years?\n3. Is there somebody else in the picture, and have I asked them?",
              "Перед публикацией три вопроса:\n1. Что видно на фоне: название улицы, документ, билет со штрихкодом?\n2. Не пожалею ли я, если через пять лет это увидит учитель?\n3. Есть ли на фото кто-то ещё и спросил ли я его?",
              "Joylashdan oldin uch savol:\n1. Orqa fonda nima ko‘rinadi: ko‘cha nomi, hujjat, shtrixkodli chipta?\n2. Besh yildan keyin ustozim ko‘rsa, afsuslanmaymanmi?\n3. Suratda boshqa odam bormi va undan so‘radimmi?",
            ] },
            { note: [
              "If somebody frightens you, demands photos or money, don't pay and don't delete the messages: make screenshots, block him and tell an adult whom you trust. You aren't to blame.",
              "Если кто-то пугает вас, требует фото или деньги, не платите и не удаляйте переписку: сделайте скриншоты, заблокируйте его и расскажите взрослому, которому доверяете. Вы не виноваты.",
              "Kimdir qo‘rqitsa, surat yoki pul talab qilsa, to‘lamang va yozishmani o‘chirmang: skrinshot oling, bloklang va ishongan kattangizga ayting. Sizda ayb yo‘q.",
            ] },
          ],
          checks: [
            { kind: "choice", q: ["Which post is the riskiest?", "Какая публикация самая рискованная?", "Qaysi post eng xavfli?"], options: [["\"We've left for two weeks!\" with a photo of the tickets", "«Уехали на две недели!» и фото билетов", "«Ikki haftaga ketdik!» va chiptalar surati"], ["a photo of a sunset", "фото заката", "quyosh botishi surati"], ["a review of a film", "отзыв о фильме", "film haqida fikr"], ["a recipe for soup", "рецепт супа", "sho‘rva retsepti"]], why: ["The house is empty, and a barcode on a ticket can open your booking. Post it when you're back.", "Дом пустой, а штрихкод на билете может открыть вашу бронь. Публикуйте после возвращения.", "Uy bo‘sh, chiptadagi shtrixkod esa broningizni ochishi mumkin. Qaytgach joylang."] },
            { kind: "choice", q: ["A stranger threatens to publish your chat unless you pay. What is right?", "Незнакомец грозит опубликовать вашу переписку, если не заплатите. Как правильно?", "Notanish odam pul bermasangiz yozishmangizni e’lon qilaman deb qo‘rqityapti. Nima to‘g‘ri?"], options: [["keep the proof, block him, tell an adult", "сохранить доказательства, заблокировать, рассказать взрослому", "dalilni saqlash, bloklash, kattalarga aytish"], ["pay once, quietly", "один раз тихо заплатить", "bir marta jimgina to‘lash"], ["delete everything and hope", "всё удалить и надеяться", "hammasini o‘chirib, umid qilish"], ["threaten him back", "угрожать в ответ", "javoban qo‘rqitish"]], why: ["Those who pay are asked again. With proof, grown-ups and the police can help.", "С тех, кто заплатил, требуют снова. С доказательствами помогут взрослые и полиция.", "To‘laganlardan yana so‘rashadi. Dalil bilan kattalar va politsiya yordam bera oladi."] },
          ],
        },
      ],
    },
    {
      title: ["How protection works", "Как устроена защита", "Himoya qanday ishlaydi"],
      lessons: [
        {
          slug: "encryption",
          title: ["Secret writing", "Тайнопись", "Yashirin yozuv"],
          goal: ["Understand what encryption does.", "Понять, что делает шифрование.", "Shifrlash nima qilishini tushunish."],
          blocks: [
            { p: [
              "Two thousand years ago Julius Caesar moved each letter of his letters by three places. Try it: the shift is the key.",
              "Две тысячи лет назад Юлий Цезарь сдвигал каждую букву в письмах на три места. Попробуйте: сдвиг это ключ.",
              "Ikki ming yil oldin Yuliy Sezar xatlaridagi har harfni uch o‘ringa surgan. Sinab ko‘ring: siljish kalit.",
            ] },
            { widget: "caesar" },
            { p: [
              "There are only 25 keys, so a child can try them all. Modern ciphers such as AES work with keys of 128 or 256 bits: there are more of them than grains of sand on Earth.\nThe idea is the same, though: without the key you see only nonsense. And everybody may know the method; only the key must be secret.",
              "Ключей всего 25, их переберёт и ребёнок. У современных шифров вроде AES ключи по 128 или 256 бит: их больше, чем песчинок на Земле.\nНо идея та же: без ключа видна только бессмыслица. И сам способ может знать каждый, секретным должен быть только ключ.",
              "Kalit bor-yo‘g‘i 25 ta, bola ham sinab chiqadi. AES kabi zamonaviy shifrlarda kalit 128 yoki 256 bit: ular Yerdagi qum zarralaridan ko‘p.\nG‘oya esa bir xil: kalitsiz faqat ma’nosiz belgilar ko‘rinadi. Usulni hamma bilishi mumkin, faqat kalit sir bo‘lishi kerak.",
            ] },
          ],
          checks: [
            { kind: "number", q: ["How many different shifts give a changed text in an alphabet of 26 letters?", "Сколько разных сдвигов меняют текст в алфавите из 26 букв?", "26 harfli alifboda matnni o‘zgartiradigan nechta siljish bor?"], answer: 25, why: ["From 1 to 25. A shift of 26 brings every letter back.", "От 1 до 25. Сдвиг на 26 возвращает каждую букву на место.", "1 dan 25 gacha. 26 ga surish har harfni joyiga qaytaradi."] },
            { kind: "choice", q: ["What must be kept secret in a good cipher?", "Что должно быть секретным в хорошем шифре?", "Yaxshi shifrda nima sir bo‘lishi kerak?"], options: [["only the key", "только ключ", "faqat kalit"], ["only the method", "только способ", "faqat usul"], ["the name of the author", "имя автора", "muallif ismi"], ["nothing", "ничего", "hech narsa"]], why: ["A method that thousands of specialists have tested is safer than a secret one.", "Способ, проверенный тысячами специалистов, надёжнее тайного.", "Minglab mutaxassis tekshirgan usul maxfiy usuldan ishonchli."] },
          ],
        },
        {
          slug: "https",
          title: ["The lock in the address bar", "Замок в адресной строке", "Manzil satridagi qulf"],
          goal: ["Know what HTTPS protects and what it doesn't.", "Знать, что защищает HTTPS, а что нет.", "HTTPS nimani himoya qilishini va nimani qilmasligini bilish."],
          blocks: [
            { p: [
              "A message to a site goes through many strangers' machines, like a postcard. HTTPS puts it into a sealed envelope: on the way nobody can read or change it.",
              "Сообщение сайту проходит через много чужих машин, как открытка. HTTPS кладёт его в запечатанный конверт: по дороге никто не прочитает и не подменит.",
              "Saytga xabar ko‘plab begona mashinalardan otkritka kabi o‘tadi. HTTPS uni muhrlangan konvertga soladi: yo‘lda hech kim o‘qiy yoki almashtira olmaydi.",
            ] },
            { p: [
              "But the envelope says nothing about who gets the letter. A fake shop can have HTTPS too, and most of them do. First look at the address, and only then at the lock.\nIn a café's open Wi-Fi HTTPS protects what you write, though it is still better to do your banking through the mobile internet.",
              "Но конверт ничего не говорит о том, кто получит письмо. У поддельного магазина тоже бывает HTTPS, и чаще всего он есть. Сначала смотрите на адрес, а уже потом на замок.\nВ открытом Wi-Fi кафе HTTPS защищает то, что вы пишете, но в банк всё же лучше заходить через мобильный интернет.",
              "Lekin konvert xatni kim olishini aytmaydi. Soxta do‘konda ham HTTPS bo‘ladi, ko‘pincha bor. Avval manzilga, keyin qulfga qarang.\nKafening ochiq Wi-Fi’ida HTTPS yozganingizni himoya qiladi, baribir bankka mobil internet orqali kirgan ma’qul.",
            ] },
          ],
          checks: [
            { kind: "choice", q: ["There is a lock in the address bar. What does it guarantee?", "В адресной строке есть замок. Что он гарантирует?", "Manzil satrida qulf bor. U nimani kafolatlaydi?"], options: [["nobody reads the data on the way", "по дороге данные никто не прочитает", "yo‘lda ma’lumotni hech kim o‘qimaydi"], ["the owner of the site is honest", "хозяин сайта честный", "sayt egasi halol"], ["there are no viruses on the site", "на сайте нет вирусов", "saytda virus yo‘q"], ["the prices are the lowest", "цены самые низкие", "narxlar eng past"]], why: ["The road is protected, not the person at the end of it.", "Защищена дорога, а не человек в её конце.", "Yo‘l himoyalangan, uning oxiridagi odam emas."] },
          ],
        },
        {
          slug: "hashing",
          title: ["How sites keep passwords", "Как сайты хранят пароли", "Saytlar parolni qanday saqlaydi"],
          goal: ["Understand hashes and salt.", "Понять, что такое хеш и соль.", "Xesh va tuz nima ekanini tushunish."],
          blocks: [
            { p: [
              "A good site doesn't know your password. It keeps a hash: a fingerprint of the password from which the password can't be restored. When you sign in, it takes the fingerprint again and compares.",
              "Хороший сайт не знает вашего пароля. Он хранит хеш: отпечаток, по которому сам пароль не восстановить. При входе он снова снимает отпечаток и сравнивает.",
              "Yaxshi sayt parolingizni bilmaydi. U xeshni saqlaydi: undan parolni tiklab bo‘lmaydigan barmoq izi. Kirganingizda u yana iz oladi va solishtiradi.",
            ] },
            { code: "import hashlib\n\nfor word in [\"apple\", \"apples\", \"apple\"]:\n    print(word, hashlib.sha256(word.encode()).hexdigest()[:24])\n\n# apple  3a7bd3e2360a3d29eea436fc\n# apples …  quite different, though only one letter was added\n# apple  … the same again" },
            { p: [
              "Two people with the password `apple` would have the same hash. That is why a random addition, the salt, is mixed in for each person. And for passwords special slow methods are used (bcrypt, Argon2): a person doesn't notice a tenth of a second, but a thief with a billion attempts does.",
              "У двух людей с паролем `apple` хеш был бы одинаковым. Поэтому каждому подмешивают случайную добавку, соль. А ещё для паролей берут специальные медленные способы (bcrypt, Argon2): человек не заметит десятую долю секунды, а вор с миллиардом попыток заметит.",
              "Paroli `apple` bo‘lgan ikki odamning xeshi bir xil bo‘lardi. Shuning uchun har kimga tasodifiy qo‘shimcha, tuz aralashtiriladi. Parol uchun maxsus sekin usullar (bcrypt, Argon2) olinadi: odam soniyaning o‘ndan birini sezmaydi, milliard urinishli o‘g‘ri esa sezadi.",
            ] },
            { note: [
              "If a site can send you your old password by email, it keeps it openly. Don't use that password anywhere else.",
              "Если сайт может прислать ваш старый пароль письмом, значит, он хранит его открыто. Не используйте этот пароль больше нигде.",
              "Agar sayt eski parolingizni xat bilan yubora olsa, demak uni ochiq saqlaydi. Bu parolni boshqa hech qayerda ishlatmang.",
            ] },
          ],
          checks: [
            { kind: "choice", q: ["Why is salt needed?", "Зачем нужна соль?", "Tuz nega kerak?"], options: [["so that equal passwords have different hashes", "чтобы у одинаковых паролей были разные хеши", "bir xil parollarning xeshi turlicha bo‘lishi uchun"], ["so that the site works faster", "чтобы сайт работал быстрее", "sayt tezroq ishlashi uchun"], ["so that the password can be restored", "чтобы восстановить пароль", "parolni tiklash uchun"], ["for beauty", "для красоты", "chiroy uchun"]], why: ["Then a ready table of hashes is useless.", "Тогда готовая таблица хешей бесполезна.", "Shunda tayyor xesh jadvali foydasiz bo‘ladi."] },
            { kind: "choice", q: ["How does a site check your password if it doesn't know it?", "Как сайт проверяет пароль, если не знает его?", "Sayt parolni bilmasa, uni qanday tekshiradi?"], options: [["It hashes what you typed and compares.", "Берёт хеш от введённого и сравнивает.", "Yozganingizdan xesh olib, solishtiradi."], ["It decrypts the hash.", "Расшифровывает хеш.", "Xeshni ochadi."], ["It asks an administrator.", "Спрашивает администратора.", "Administratordan so‘raydi."], ["It lets everybody in.", "Пускает всех.", "Hammani kiritadi."]], why: ["The same text always gives the same fingerprint.", "Один и тот же текст всегда даёт один отпечаток.", "Bir xil matn doim bir xil iz beradi."] },
          ],
        },
      ],
    },
    {
      title: ["Write safe programs", "Пишите безопасные программы", "Xavfsiz dastur yozing"],
      lessons: [
        {
          slug: "never-trust-input",
          title: ["Never trust what comes in", "Не доверяйте тому, что вводят", "Kiritilgan narsaga ishonmang"],
          goal: ["Protect your site from other people's code.", "Защитить свой сайт от чужого кода.", "Saytingizni begona koddan himoya qilish."],
          blocks: [
            { p: [
              "Most holes have one cause: the program takes a text from a visitor and treats it as a command. The defence is always the same: data stays data.",
              "У большинства дыр одна причина: программа берёт текст посетителя и принимает его за команду. Защита всегда одна: данные остаются данными.",
              "Ko‘p teshiklarning sababi bitta: dastur tashrifchi matnini buyruq deb qabul qiladi. Himoya ham bitta: ma’lumot ma’lumotligicha qoladi.",
            ] },
            { p: [
              "On a page: show a visitor's text with `textContent`. If you use `innerHTML`, a tag in a comment will work on the screens of all your readers. This hole is called XSS.",
              "На странице: выводите чужой текст через `textContent`. С `innerHTML` тег из комментария сработает на экранах всех ваших читателей. Эта дыра называется XSS.",
              "Sahifada: begona matnni `textContent` bilan chiqaring. `innerHTML` bo‘lsa, izohdagi teg barcha o‘quvchilaringiz ekranida ishlab ketadi. Bu teshik XSS deyiladi.",
            ] },
            { code: "// dangerous\nbox.innerHTML = comment;\n\n// safe: tags are shown as ordinary text\nbox.textContent = comment;" },
            { p: [
              "In a database: never glue a query out of pieces. Send the query and the values separately, and the database won't confuse them. The opposite mistake is called SQL injection.",
              "В базе данных: никогда не склеивайте запрос из кусков. Передавайте запрос и значения отдельно, и база их не перепутает. Обратная ошибка называется SQL-инъекцией.",
              "Ma’lumotlar bazasida: so‘rovni hech qachon bo‘laklardan yopishtirmang. So‘rov va qiymatni alohida yuboring, baza ularni adashtirmaydi. Teskari xato SQL-inyeksiya deyiladi.",
            ] },
            { code: "# dangerous\ndb.execute(\"SELECT * FROM users WHERE name = '\" + name + \"'\")\n\n# safe: the value is sent separately\ndb.execute(\"SELECT * FROM users WHERE name = ?\", (name,))" },
          ],
          checks: [
            { kind: "choice", q: ["What is common to XSS and SQL injection?", "Что общего у XSS и SQL-инъекции?", "XSS va SQL-inyeksiyaning umumiy tomoni nima?"], options: [["A visitor's text is carried out as a command.", "Текст посетителя выполняется как команда.", "Tashrifchi matni buyruq sifatida bajariladi."], ["The password is too short.", "Слишком короткий пароль.", "Parol juda qisqa."], ["There is no HTTPS.", "Нет HTTPS.", "HTTPS yo‘q."], ["The site is too slow.", "Сайт слишком медленный.", "Sayt juda sekin."]], why: ["The defence is the same too: keep data apart from commands.", "И защита одна: держать данные отдельно от команд.", "Himoya ham bitta: ma’lumotni buyruqdan ajratish."] },
            { kind: "choice", q: ["Which query is safe?", "Какой запрос безопасен?", "Qaysi so‘rov xavfsiz?"], options: ['execute("… WHERE id = ?", (id,))', 'execute("… WHERE id = " + id)', 'execute(f"… WHERE id = {id}")', 'execute("… WHERE id = %s" % id)'], why: ["The value is sent apart from the query. The other three glue a text.", "Значение передаётся отдельно от запроса. Остальные три склеивают текст.", "Qiymat so‘rovdan alohida yuboriladi. Qolgan uchtasi matnni yopishtiradi."] },
            { kind: "choice", q: ["The browser already checks the form. Must the server check it again?", "Форму уже проверяет браузер. Нужно ли проверять ещё раз на сервере?", "Formani brauzer tekshiradi. Serverda yana tekshirish kerakmi?"], options: [["yes, always", "да, всегда", "ha, doim"], ["no, once is enough", "нет, хватит одного раза", "yo‘q, bir marta yetadi"], ["only on Fridays", "только по пятницам", "faqat juma kunlari"], ["only for large sites", "только для больших сайтов", "faqat katta saytlar uchun"]], why: ["A request can be sent without your page. The check in the browser is for convenience, the one on the server for safety.", "Запрос можно отправить и без вашей страницы. Проверка в браузере для удобства, на сервере для безопасности.", "So‘rovni sahifangizsiz ham yuborish mumkin. Brauzerdagi tekshiruv qulaylik, serverdagisi xavfsizlik uchun."] },
          ],
        },
        {
          slug: "secrets-in-code",
          title: ["Keys don't belong in code", "Ключам не место в коде", "Kalitning o‘rni kodda emas"],
          goal: ["Keep API keys and passwords apart.", "Хранить ключи и пароли отдельно.", "Kalit va parollarni alohida saqlash."],
          blocks: [
            { p: [
              "Programs have passwords too: keys to databases, to mail, to payments. Put one into the code, send the code to GitHub, and within minutes robots will find it. Deleting the line doesn't help: git remembers every version.",
              "У программ тоже есть пароли: ключи от баз, почты, платежей. Впишите такой ключ в код, отправьте на GitHub, и через минуты его найдут роботы. Удалить строку не поможет: git помнит все версии.",
              "Dasturlarning ham paroli bor: baza, pochta, to‘lov kalitlari. Uni kodga yozib GitHub’ga yuborsangiz, robotlar bir necha daqiqada topadi. Qatorni o‘chirish yordam bermaydi: git barcha versiyani eslaydi.",
            ] },
            { code: "import os\n\n# bad\n# key = \"sk-93jf…\"\n\n# good: the key lives in the settings of the server\nkey = os.environ[\"API_KEY\"]" },
            { p: [
              "Three rules:\n1. keep keys in environment variables, in a file `.env` that is listed in `.gitignore`;\n2. give a key as few rights as possible;\n3. if a key has leaked, don't hide it, replace it: make a new one and switch off the old one.",
              "Три правила:\n1. ключи живут в переменных окружения, в файле `.env`, который записан в `.gitignore`;\n2. давайте ключу как можно меньше прав;\n3. если ключ утёк, не прячьте, а замените: создайте новый и отключите старый.",
              "Uch qoida:\n1. kalitlar muhit o‘zgaruvchilarida, `.gitignore` ga yozilgan `.env` faylida tursin;\n2. kalitga iloji boricha kam huquq bering;\n3. kalit sizib chiqsa, yashirmang, almashtiring: yangisini yarating, eskisini o‘chiring.",
            ] },
          ],
          checks: [
            { kind: "choice", q: ["You have sent a key to a public GitHub by mistake. What is the main thing to do?", "Вы случайно отправили ключ в открытый GitHub. Что главное?", "Kalitni xato bilan ochiq GitHub’ga yubordingiz. Asosiysi nima?"], options: [["switch off this key and make a new one", "отключить этот ключ и создать новый", "bu kalitni o‘chirib, yangisini yaratish"], ["delete the line and send again", "удалить строку и отправить снова", "qatorni o‘chirib, qayta yuborish"], ["rename the variable", "переименовать переменную", "o‘zgaruvchi nomini almashtirish"], ["hope that nobody has noticed", "надеяться, что никто не заметил", "hech kim sezmagan deb umid qilish"]], why: ["The key must be thought of as stolen from the first minute.", "Ключ с первой минуты надо считать украденным.", "Kalitni birinchi daqiqadan o‘g‘irlangan deb hisoblash kerak."] },
            { kind: "choice", q: ["What is .gitignore for?", "Для чего нужен .gitignore?", ".gitignore nima uchun kerak?"], options: [["to list files that git must not send", "перечислить файлы, которые git не должен отправлять", "git yubormasligi kerak fayllarni sanash"], ["to encrypt files", "шифровать файлы", "fayllarni shifrlash"], ["to block other people", "блокировать людей", "odamlarni bloklash"], ["to speed up the site", "ускорять сайт", "saytni tezlashtirish"]], why: ["The .env file with keys belongs there first of all.", "Файл .env с ключами должен быть там прежде всего.", "Kalitli .env fayli birinchi navbatda o‘sha yerda bo‘lishi kerak."] },
          ],
        },
        {
          slug: "ethics",
          title: ["The law and the profession", "Закон и профессия", "Qonun va kasb"],
          goal: ["Know where the line is, and how to begin a career.", "Знать, где граница и как начать карьеру.", "Chegara qayerdaligini va kasbni qanday boshlashni bilish."],
          blocks: [
            { p: [
              "The same skill protects or breaks. The difference is permission. To get into somebody else's system without the written consent of the owner is a crime in almost every country, even if you \"only looked\" and even if the door was open.",
              "Одно и то же умение защищает или ломает. Разница в разрешении. Войти в чужую систему без письменного согласия хозяина это преступление почти в каждой стране, даже если вы «только посмотрели» и даже если дверь была открыта.",
              "Bir xil mahorat himoya qiladi yoki buzadi. Farqi ruxsatda. Egasining yozma roziligisiz birovning tizimiga kirish deyarli har mamlakatda jinoyat, hatto «faqat qaragan» bo‘lsangiz ham, eshik ochiq bo‘lsa ham.",
            ] },
            { p: [
              "Where one can practise honestly:\n• on your own computer and your own sites;\n• on training platforms made for this, such as TryHackMe or picoCTF;\n• in bug bounty programs, where companies themselves invite people to look for mistakes and say what is allowed.\n\nFound a hole by chance? Don't use it and don't publish it: write to the owner.",
              "Где можно тренироваться честно:\n• на своём компьютере и своих сайтах;\n• на учебных площадках, созданных для этого, например TryHackMe или picoCTF;\n• в программах bug bounty, где компании сами зовут искать ошибки и пишут, что разрешено.\n\nНашли дыру случайно? Не пользуйтесь ею и не публикуйте: напишите владельцу.",
              "Halol mashq qiladigan joylar:\n• o‘z kompyuteringiz va o‘z saytlaringiz;\n• shu uchun yaratilgan o‘quv maydonlari, masalan TryHackMe yoki picoCTF;\n• bug bounty dasturlari: kompaniyalar xato izlashga o‘zi chaqiradi va nima mumkinligini yozadi.\n\nTeshikni tasodifan topdingizmi? Foydalanmang va e’lon qilmang: egasiga yozing.",
            ] },
            { p: [
              "The profession is large: some watch for attacks, some test systems by contract, some write safe code, some teach people. To begin, you need networks, Linux, Python and English, and you're already learning two of them.",
              "Профессия большая: одни следят за атаками, другие проверяют системы по договору, третьи пишут безопасный код, четвёртые учат людей. Для начала нужны сети, Linux, Python и английский, и два из них вы уже учите.",
              "Kasb katta: kimdir hujumlarni kuzatadi, kimdir shartnoma bilan tizimni sinaydi, kimdir xavfsiz kod yozadi, kimdir odamlarni o‘rgatadi. Boshlash uchun tarmoqlar, Linux, Python va ingliz tili kerak, ikkitasini allaqachon o‘rganyapsiz.",
            ] },
          ],
          checks: [
            { kind: "choice", q: ["You notice that by changing a number in the address of your school's site you can open other people's marks. What do you do?", "Вы заметили, что если изменить число в адресе школьного сайта, открываются чужие оценки. Что делать?", "Maktab sayti manzilidagi raqamni o‘zgartirsangiz, birovning baholari ochilishini payqadingiz. Nima qilasiz?"], options: [["stop and tell the school", "остановиться и сообщить школе", "to‘xtab, maktabga xabar berish"], ["download all the marks as proof", "скачать все оценки как доказательство", "dalil sifatida barcha bahoni yuklab olish"], ["tell your classmates", "рассказать одноклассникам", "sinfdoshlarga aytish"], ["correct your own mark", "исправить свою оценку", "o‘z bahongizni to‘g‘rilash"]], why: ["Describe how you noticed it and touch nothing else. This is how professionals behave.", "Опишите, как вы это заметили, и больше ничего не трогайте. Так поступают профессионалы.", "Qanday payqaganingizni yozing, boshqa hech narsaga tegmang. Professionallar shunday qiladi."] },
            { kind: "choice", q: ["What makes a security test legal?", "Что делает проверку защиты законной?", "Himoyani sinashni nima qonuniy qiladi?"], options: [["the owner's permission in advance", "разрешение владельца заранее", "egasining oldindan ruxsati"], ["good intentions", "добрые намерения", "yaxshi niyat"], ["the fact that nothing was broken", "то, что ничего не сломали", "hech narsa buzilmagani"], ["the age of the tester", "возраст проверяющего", "sinovchining yoshi"]], why: ["Best of all in writing, with a list of what may be touched.", "Лучше всего письменное, со списком того, что можно трогать.", "Eng yaxshisi yozma, nimaga tegish mumkinligi ro‘yxati bilan."] },
          ],
        },
      ],
    },
  ],
};
