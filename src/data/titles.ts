/** Russian and Uzbek names of vocabulary topics, texts and speaking tasks, keyed by the English title. */
const LINES = `
Greetings|Приветствия|Salomlashish
Family|Семья|Oila
Numbers|Числа|Sonlar
Colors|Цвета|Ranglar
Days and Months|Дни и месяцы|Kunlar va oylar
Time|Время|Vaqt
Food and Drinks|Еда и напитки|Ovqat va ichimliklar
Home|Дом|Uy
Rooms and Furniture|Комнаты и мебель|Xonalar va mebel
Clothes|Одежда|Kiyim
Body|Тело|Tana
Daily Routine|Распорядок дня|Kun tartibi
School|Школа|Maktab
Jobs|Профессии|Kasblar
Places in Town|Места в городе|Shahardagi joylar
Transport|Транспорт|Transport
Weather|Погода|Ob-havo
Hobbies|Хобби|Qiziqishlar
Animals|Животные|Hayvonlar
Shopping|Покупки|Xarid
Travel|Путешествия|Sayohat
Restaurants|Рестораны|Restoranlar
Directions|Как пройти|Yo‘l ko‘rsatish
School Life|Школьная жизнь|Maktab hayoti
Work|Работа|Ish
Hobbies Advanced|Увлечения: больше слов|Qiziqishlar: ko‘proq so‘zlar
Health|Здоровье|Salomatlik
Shopping Returns|Обмен и возврат|Almashtirish va qaytarish
Technology Basics|Техника|Texnika
Sports|Спорт|Sport
Nature|Природа|Tabiat
City Life|Жизнь в городе|Shahar hayoti
Festivals|Праздники|Bayramlar
Feelings|Чувства|Tuyg‘ular
Holidays|Отпуск и каникулы|Ta’til
Plans|Планы|Rejalar
Education|Образование|Ta’lim
Career|Карьера|Martaba
Environment|Окружающая среда|Atrof-muhit
Media|СМИ|Ommaviy axborot vositalari
Relationships|Отношения|Munosabatlar
Money|Деньги|Pul
Culture|Культура|Madaniyat
Travel Experiences|Впечатления от поездок|Sayohat taassurotlari
Society|Общество|Jamiyat
Lifestyle|Образ жизни|Turmush tarzi
Technology|Технологии|Texnologiya
Opinion Language|Как выразить мнение|Fikr bildirish
Problem Solving|Решение проблем|Muammolarni hal qilish
Emotions|Эмоции|Hissiyotlar
Academic Study|Учёба в университете|Universitetda o‘qish
Business English|Деловой английский|Biznes ingliz tili
Science and Innovation|Наука и открытия|Fan va yangiliklar
Global Issues|Мировые проблемы|Global muammolar
Arts and Literature|Искусство и литература|San’at va adabiyot
Psychology Basics|Основы психологии|Psixologiya asoslari
Law and Ethics|Право и этика|Huquq va axloq
Digital Society|Цифровое общество|Raqamli jamiyat
Debate Language|Язык спора|Bahs tili
Formal Register|Официальный стиль|Rasmiy uslub
Abstract Ideas|Отвлечённые понятия|Mavhum tushunchalar
Persuasion|Как убеждать|Ishontirish
Academic Vocabulary|Академическая лексика|Akademik lug‘at
Idiomatic Expressions|Идиомы|Iboralar
Advanced Collocations|Устойчивые сочетания|Barqaror birikmalar
Politics and Policy|Политика|Siyosat
Philosophy and Ideas|Философия и идеи|Falsafa va g‘oyalar
Research Language|Язык исследований|Tadqiqot tili
Professional Communication|Общение на работе|Ishdagi muloqot
Critical Analysis Terms|Критический анализ|Tanqidiy tahlil
Nuanced Evaluation|Тонкая оценка|Nozik baholash
Complex Discourse Markers|Сложные связки|Murakkab bog‘lovchilar
Literary and Rhetorical Language|Литература и риторика|Adabiyot va notiqlik
Specialist Academic Lexicon|Научные термины|Ilmiy atamalar
Nuanced Synonyms|Оттенки синонимов|Sinonimlar farqi
Cultural References|Культурные отсылки|Madaniy ishoralar
Precision and Connotation|Точность и оттенки смысла|Aniqlik va ma’no ottenkalari
Argumentation Mastery|Мастерство аргументации|Dalillash mahorati
Stylistic Devices|Стилистические приёмы|Uslubiy vositalar
Near-native Discourse|Речь как у носителя|Ona tilidagidek nutq
My family photo|Фото моей семьи|Oilam surati
A school day|Школьный день|Maktab kuni
At the cafe|В кафе|Kafeda
Our new flat|Наша новая квартира|Yangi kvartiramiz
The weekend market|Воскресный рынок|Yakshanba bozori
A message to a friend|Сообщение другу|Do‘stga xabar
The bus driver|Водитель автобуса|Avtobus haydovchisi
Winter in the mountains|Зима в горах|Tog‘da qish
Nice to meet you|Приятно познакомиться|Tanishganimdan xursandman
What's your number?|Какой у вас номер?|Raqamingiz qanday?
Where is the bank?|Где банк?|Bank qayerda?
In the classroom|В классе|Sinfda
Buying a jacket|Покупка куртки|Kurtka xaridi
My morning|Моё утро|Mening tongim
The lost cat|Потерянная кошка|Yo‘qolgan mushuk
Today's weather|Погода сегодня|Bugungi ob-havo
The wrong train|Не тот поезд|Boshqa poyezd
A job in the library|Работа в библиотеке|Kutubxonadagi ish
Learning to swim at fifty|Научиться плавать в пятьдесят|Ellik yoshda suzishni o‘rganish
Tea around the world|Чай в разных странах|Turli mamlakatlarda choy
A week without a phone|Неделя без телефона|Telefonsiz bir hafta
The smallest restaurant|Самый маленький ресторан|Eng kichik restoran
A letter in a bottle|Письмо в бутылке|Shishadagi xat
City or village?|Город или деревня?|Shaharmi yoki qishloq?
A delayed flight|Рейс задержан|Kechikkan reys
Booking a room|Бронь номера|Xona band qilish
At the doctor's|У врача|Shifokor qabulida
Plans for Saturday|Планы на субботу|Shanba rejalari
A message from work|Сообщение из автосервиса|Avtoservisdan xabar
A cooking lesson|Урок кулинарии|Pazandalik darsi
The lost bag|Потерянная сумка|Yo‘qolgan sumka
My first job|Моя первая работа|Birinchi ishim
Say who you are|Расскажите, кто вы|O‘zingizni tanishtiring
Your family|Ваша семья|Oilangiz
Your room|Ваша комната|Xonangiz
Your day|Ваш день|Kuningiz
Food you like|Любимая еда|Sevimli taomingiz
Order in a cafe|Заказ в кафе|Kafeda buyurtma
What can you do?|Что вы умеете?|Nima qila olasiz?
Your town|Ваш город|Shahringiz
Your last weekend|Прошлые выходные|O‘tgan dam olish kuni
Plans for tomorrow|Планы на завтра|Ertangi rejalar
Describe a friend|Опишите друга|Do‘stingizni tasvirlang
Compare two places|Сравните два места|Ikki joyni solishtiring
Ask the way|Спросите дорогу|Yo‘l so‘rang
At the doctor|На приёме у врача|Shifokor huzurida
A trip to remember|Памятная поездка|Esda qolarli sayohat
How to cook it|Как это приготовить|Buni qanday pishirish
Say who you are and ask about other people.|Скажите, кто вы, и спросите о других.|O‘zingiz haqingizda ayting va boshqalar haqida so‘rang.
Name things, count them and say what you have.|Называйте и считайте предметы, говорите, что у вас есть.|Narsalarni nomlang, sanang va nimangiz borligini ayting.
Talk about your habits and your day.|Расскажите о привычках и своём дне.|Odatlaringiz va kuningiz haqida gapiring.
Say where things are, when they happen and how often.|Скажите, где, когда и как часто.|Qayerda, qachon va qanchalik tez-tez ekanini ayting.
Talk about skills, this moment, food and yesterday.|Умения, что происходит сейчас, еда и вчерашний день.|Qobiliyat, hozirgi payt, ovqat va kechagi kun.
Say who you are and how you feel.|Скажите, кто вы и как себя чувствуете.|Kimligingiz va o‘zingizni qanday his qilayotganingizni ayting.
Say that something is not true.|Скажите, что это не так.|Biror narsa unday emasligini ayting.
Ask simple questions and answer them.|Задавайте простые вопросы и отвечайте.|Oddiy savollar bering va javob qaytaring.
Say who things belong to.|Скажите, чьи это вещи.|Narsalar kimniki ekanini ayting.
Name one thing or one job.|Назовите один предмет или профессию.|Bitta narsa yoki kasbni ayting.
Talk about more than one thing.|Говорите о нескольких предметах.|Bir nechta narsa haqida gapiring.
Point to things near and far.|Покажите на близкие и далёкие предметы.|Yaqin va uzoqdagi narsalarni ko‘rsating.
Say what you have.|Скажите, что у вас есть.|Nimangiz borligini ayting.
Talk about things you do every day.|Говорите о том, что делаете каждый день.|Har kuni qiladigan ishlaringiz haqida gapiring.
Talk about another person's day.|Расскажите о дне другого человека.|Boshqa odamning kuni haqida gapiring.
Say what you do not do.|Скажите, чего вы не делаете.|Nima qilmasligingizni ayting.
Ask about habits.|Спросите о привычках.|Odatlar haqida so‘rang.
Describe a room, a street or a town.|Опишите комнату, улицу или город.|Xona, ko‘cha yoki shaharni tasvirlang.
Say where something is.|Скажите, где находится предмет.|Narsa qayerdaligini ayting.
Say when something happens.|Скажите, когда что-то происходит.|Biror narsa qachon bo‘lishini ayting.
Say how often you do something.|Скажите, как часто вы это делаете.|Biror ishni qanchalik tez-tez qilishingizni ayting.
Say what you can do and ask for help.|Скажите, что умеете, и попросите о помощи.|Nima qila olishingizni ayting va yordam so‘rang.
Say what is happening now.|Скажите, что происходит сейчас.|Hozir nima bo‘layotganini ayting.
Talk about food and shopping.|Говорите о еде и покупках.|Ovqat va xarid haqida gapiring.
Talk about yesterday.|Расскажите о вчерашнем дне.|Kecha haqida gapiring.
Give instructions, talk about other people and what you enjoy.|Просьбы, другие люди и то, что вам нравится.|Iltimos va ko‘rsatmalar, boshqalar va sizga yoqadigan ishlar.
Tell people what to do and what not to do.|Попросить или велеть что-то сделать и чего-то не делать.|Biror ishni qilishni yoki qilmaslikni aytish.
Say who something belongs to.|Сказать, чья это вещь.|Narsa kimniki ekanini aytish.
Use short words after verbs and prepositions.|Сказать «меня, ему, их» после глагола.|Fe’ldan keyin «meni, unga, ularni» deyish.
Say what you enjoy doing.|Сказать, чем вы любите заниматься.|Nima qilishni yoqtirishingizni aytish.
Ask anything you need, count, and order politely.|Задавайте любые вопросы, считайте и вежливо заказывайте.|Istagan savolingizni bering, sanang va muloyim buyurtma qiling.
Ask for the information you need.|Спросить именно то, что хотите узнать.|Bilmoqchi bo‘lgan narsangizni so‘rash.
Ask about amounts and prices.|Спросить о количестве и цене.|Miqdor va narx haqida so‘rash.
Choose between a, the and nothing.|Выбрать a, the или ничего.|a, the yoki hech nima tanlash.
Order and offer politely.|Вежливо заказать и предложить.|Muloyim buyurtma berish va taklif qilish.
Tell people what happened and ask about the past.|Рассказывайте о прошлом и спрашивайте о нём.|O‘tmish haqida gapiring va so‘rang.
Talk about finished actions with regular verbs.|Рассказать о том, что закончилось, с правильными глаголами.|Tugagan ishlar haqida to‘g‘ri fe’llar bilan gapirish.
Use the most common irregular verbs.|Пользоваться самыми частыми неправильными глаголами.|Eng ko‘p uchraydigan noto‘g‘ri fe’llarni ishlatish.
Say no and ask questions about the past.|Отрицать и спрашивать о прошлом.|O‘tmish haqida inkor va savol gaplar tuzish.
Talk about old habits that have changed.|Рассказать о прежних привычках, которых больше нет.|Endi yo‘q bo‘lgan eski odatlar haqida gapirish.
Say what is bigger, better or just the same.|Скажите, что больше, лучше или одинаково.|Nima kattaroq, yaxshiroq yoki bir xil ekanini ayting.
Compare two people, places or things.|Сравнить двух людей, два места или предмета.|Ikki odam, joy yoki narsani solishtirish.
Say what is number one in a group.|Сказать, кто или что на первом месте.|Guruhda eng birinchisi qaysiligini aytish.
Say that things are the same or not the same.|Сказать, что предметы одинаковые или нет.|Narsalar bir xil yoki bir xil emasligini aytish.
Say that something is more than you need, or just right.|Сказать «слишком» и «достаточно».|«Haddan tashqari» va «yetarli» deyish.
Describe a scene, join ideas and add detail.|Опишите сцену, соедините мысли, добавьте подробности.|Voqeani tasvirlang, fikrlarni bog‘lang, tafsilot qo‘shing.
Say what was in progress at a moment in the past.|Сказать, что происходило в какой-то момент в прошлом.|O‘tmishdagi bir paytda nima bo‘layotganini aytish.
Join a long action and a short one.|Соединить долгое действие и короткое.|Davomli va qisqa ishni bog‘lash.
Join ideas and give reasons.|Соединить мысли и объяснить причину.|Fikrlarni bog‘lash va sababni aytish.
Say exactly which person or thing you mean.|Уточнить, о ком или о чём вы говорите.|Aynan kim yoki nima haqida gapirayotganingizni aytish.
Plans, promises, guesses and conditions.|Планы, обещания, догадки и условия.|Rejalar, va’dalar, taxminlar va shartlar.
Talk about plans and things you can see coming.|Рассказать о планах и о том, что вот-вот случится.|Rejalar va endi bo‘ladigan narsalar haqida gapirish.
Make promises, offers and guesses.|Обещать, предложить и предположить.|Va’da berish, taklif qilish va taxmin qilish.
Talk about things that are already arranged.|Говорить о том, о чём уже договорились.|Kelishib qo‘yilgan narsalar haqida gapirish.
Talk about a condition and its result.|Говорить об условии и результате.|Shart va uning natijasi haqida gapirish.
Say what is necessary, allowed, wise or possible.|Скажите, что нужно, можно, разумно или возможно.|Nima shart, mumkin, to‘g‘ri yoki ehtimol ekanini ayting.
Talk about strong rules.|Говорить о строгих правилах.|Qat’iy qoidalar haqida gapirish.
Say what is necessary and what isn't.|Сказать, что нужно и что необязательно.|Nima kerak va nima shart emasligini aytish.
Give and ask for advice.|Дать совет и попросить его.|Maslahat berish va so‘rash.
Ask politely, and say that something is possible.|Вежливо попросить и сказать «возможно».|Muloyim so‘rash va «ehtimol» deyish.
Join the past to now: what you have done, seen and just finished.|Свяжите прошлое с настоящим: что вы сделали, видели и только что закончили.|O‘tmishni hozir bilan bog‘lang: nima qildingiz, ko‘rdingiz va hozirgina tugatdingiz.
Talk about experiences in your life.|Говорить о своём жизненном опыте.|Hayotingizdagi tajribalar haqida gapirish.
Give news about things you have or haven't done.|Сообщить, что уже сделано, а что ещё нет.|Nima bajarilgani va nima hali bajarilmaganini aytish.
Say how long something has continued.|Сказать, как долго что-то длится.|Biror narsa qancha vaqtdan beri davom etayotganini aytish.
Choose between the present perfect and the past simple.|Выбрать между I have done и I did.|I have done va I did dan birini tanlash.
Speak exactly: how many, who, how and whose.|Говорите точно: сколько, кто, как и чей.|Aniq gapiring: qancha, kim, qanday va kimniki.
Talk about small and large amounts.|Говорить о малом и большом количестве.|Oz va ko‘p miqdor haqida gapirish.
Talk about people, things and places without naming them.|Говорить о людях, вещах и местах, не называя их.|Odam, narsa va joylarni nomlamasdan gapirish.
Say how people do things.|Сказать, как человек что-то делает.|Odam biror ishni qanday qilishini aytish.
Avoid repeating a noun, and say "by oneself".|Не повторять слово и сказать «сам».|So‘zni takrorlamaslik va «o‘zi» deyish.
Longer, more natural sentences.|Более длинные и естественные фразы.|Uzunroq va tabiiyroq gaplar.
Join two verbs correctly.|Правильно соединить два глагола.|Ikki fe’lni to‘g‘ri bog‘lash.
Say why somebody does something.|Сказать, зачем человек что-то делает.|Odam biror ishni nima uchun qilishini aytish.
Talk about actions when the person isn't important.|Говорить о действии, когда неважно, кто его делает.|Ishni kim qilgani muhim bo‘lmaganda gapirish.
Tell somebody what another person said.|Передать чужие слова.|Boshqa odamning gapini yetkazish.
The library of things|Библиотека вещей|Buyumlar kutubxonasi
The boy who mapped the buses|Мальчик, который нарисовал карту автобусов|Avtobuslar xaritasini chizgan bola
Why we forget names|Почему мы забываем имена|Nega ismlarni unutamiz
A night in the lighthouse|Ночь на маяке|Mayoqdagi tun
Should homework be banned?|Нужно ли запретить домашние задания?|Uy vazifasini taqiqlash kerakmi?
The price of a free app|Цена бесплатного приложения|Bepul ilovaning narxi
The village that moved|Деревня, которая переехала|Ko‘chgan qishloq
Cooking for astronauts|Еда для космонавтов|Kosmonavtlar uchun taom
A job interview|Собеседование|Ish suhbati
A radio interview|Интервью на радио|Radiodagi intervyu
Changing a booking|Перенос поездки|Safar sanasini o‘zgartirish
The flatmates|Соседи по квартире|Kvartiradoshlar
How I learned to listen|Как я научился слушать|Tinglashni qanday o‘rgandim
A guided tour|Экскурсия|Ekskursiya
The neighbours' meeting|Собрание соседей|Qo‘shnilar yig‘ilishi
A wrong number|Не тот номер|Boshqa raqam
Give your opinion|Выскажите мнение|Fikringizni ayting
A problem you solved|Проблема, которую вы решили|Siz hal qilgan muammo
If you could change one thing|Если бы вы могли изменить что-то одно|Bitta narsani o‘zgartira olsangiz
Make a complaint|Пожалуйтесь вежливо|Muloyim shikoyat qiling
Describe a photo|Опишите фото|Suratni tasvirlang
A book or film to recommend|Посоветуйте книгу или фильм|Kitob yoki film tavsiya qiling
Then and now|Тогда и сейчас|O‘shanda va hozir
Plan an event|Спланируйте праздник|Tadbir rejalashtiring
Talk about long actions, earlier events and new habits.|Долгие действия, более ранние события и новые привычки.|Davomli ishlar, oldinroq bo‘lgan voqealar va yangi odatlar.
Say how long an action has been going on.|Сказать, сколько уже длится действие.|Harakat qancha vaqtdan beri davom etayotganini aytish.
Choose between the result and the process.|Выбрать: результат или процесс.|Natija yoki jarayonni tanlash.
Show which past event happened first.|Показать, какое событие в прошлом было раньше.|O‘tmishdagi qaysi voqea oldinroq bo‘lganini ko‘rsatish.
Talk about things that are normal for you now.|Сказать, к чему вы привыкли.|Nimaga o‘rganib qolganingizni aytish.
Imagine other presents, pasts and futures.|Представьте другое настоящее, прошлое и будущее.|Boshqa hozir, o‘tmish va kelajakni tasavvur qiling.
Describe a moment in the future.|Описать момент в будущем.|Kelajakdagi bir paytni tasvirlash.
Imagine something that isn't true now.|Представить то, чего сейчас нет.|Hozir yo‘q narsani tasavvur qilish.
Imagine a different past.|Представить другое прошлое.|Boshqacha o‘tmishni tasavvur qilish.
Say what you would like to be different.|Сказать, что вы хотели бы изменить.|Nima boshqacha bo‘lishini xohlashingizni aytish.
Passive forms, services, other people's questions and polite questions.|Страдательный залог, услуги, чужие и вежливые вопросы.|Majhul nisbat, xizmatlar, boshqalarning savollari va muloyim savollar.
Use the passive in every tense.|Использовать страдательный залог в любом времени.|Majhul nisbatni har bir zamonda ishlatish.
Talk about services that others do for you.|Сказать, что вам что-то сделали мастера.|Boshqalar sizga qilib bergan xizmat haqida gapirish.
Report questions, requests and orders.|Передать чужие вопросы, просьбы и приказы.|Boshqalarning savol, iltimos va buyruqlarini yetkazish.
Ask questions politely.|Задавать вопросы вежливо.|Muloyim savol berish.
Guess, regret and connect longer thoughts.|Догадки, сожаления и связь длинных мыслей.|Taxmin, afsus va uzun fikrlarni bog‘lash.
Say how sure you are.|Показать, насколько вы уверены.|Qanchalik ishonchingiz komilligini ko‘rsatish.
Talk about mistakes in the past.|Говорить об ошибках прошлого.|O‘tmishdagi xatolar haqida gapirish.
Show a contrast in different ways.|Показать противоречие разными способами.|Ziddiyatni turli yo‘llar bilan ko‘rsatish.
Make a feeling stronger and say what happened.|Усилить чувство и сказать, к чему оно привело.|Tuyg‘uni kuchaytirish va natijasini aytish.
Extra details, short checks and the verbs people really use.|Дополнительные детали, короткие уточнения и живые глаголы.|Qo‘shimcha tafsilotlar, qisqa aniqlashtirish va jonli fe’llar.
Add extra information to a sentence.|Добавить в предложение дополнительную информацию.|Gapga qo‘shimcha ma’lumot qo‘shish.
Check information and keep a conversation going.|Уточнить и поддержать разговор.|Aniqlashtirish va suhbatni davom ettirish.
Use common phrasal verbs.|Пользоваться частыми фразовыми глаголами.|Ko‘p ishlatiladigan iborali fe’llarni qo‘llash.
See how to and -ing change the meaning.|Увидеть, как to и -ing меняют смысл.|to va -ing ma’noni qanday o‘zgartirishini ko‘rish.
The man who measures silence|Человек, который измеряет тишину|Sukunatni o‘lchaydigan odam
Everything second-hand|Всё из вторых рук|Hammasi ikkinchi qo‘ldan
Music from the rubbish tip|Музыка со свалки|Chiqindixonadan musiqa
The secret life of queues|Тайная жизнь очередей|Navbatlarning yashirin hayoti
The last lamplighter|Последний фонарщик|Oxirgi chiroqchi
In praise of being bad at something|Похвала неумению|Uddalay olmaslik madhi
One Sunday a month|Одно воскресенье в месяц|Oyda bir yakshanba
A museum you can smell|Музей запахов|Hidlar muzeyi
A podcast about sleep|Подкаст о сне|Uyqu haqida podkast
A difficult phone call|Трудный звонок|Qiyin telefon suhbati
Should we buy it?|Покупать или нет?|Sotib olamizmi?
The voice of the trains|Голос поездов|Poyezdlar ovozi
A short lecture: first impressions|Мини-лекция: первое впечатление|Qisqa ma’ruza: birinchi taassurot
Planning a surprise|Готовим сюрприз|Kutilmagan sovg‘a tayyorlash
A documentary: city bees|Документальный фильм: городские пчёлы|Hujjatli film: shahar asalarilari
The apology|Извинение|Uzr
Defend an unpopular opinion|Защитите непопулярное мнение|Ommabop bo‘lmagan fikrni himoya qiling
The graph of your year|График вашего года|Yilingiz grafigi
Negotiate a deal|Договоритесь о цене|Narxni kelishing
A decision you would change|Решение, которое вы бы изменили|O‘zgartirmoqchi bo‘lgan qaroringiz
Teach us something|Научите нас чему-нибудь|Bizga biror narsa o‘rgating
React to a news story|Прокомментируйте новость|Yangilikka munosabat bildiring
How is it made?|Как это делают?|Bu qanday tayyorlanadi?
The story behind it|История за этим|Buning ortidagi hikoya
The forger who wanted to be caught|Фальсификатор, который хотел попасться|Qo‘lga tushishni istagan soxtakor
Too many jams|Слишком много варенья|Haddan ortiq murabbo
The sea that went away|Море, которое ушло|Ketib qolgan dengiz
In defence of gossip|В защиту сплетен|G‘iybat himoyasida
A memory without a door|Память без двери|Eshiksiz xotira
Who invented Saturday?|Кто придумал субботу?|Shanbani kim o‘ylab topgan?
How to translate a joke|Как перевести шутку|Hazilni qanday tarjima qilish mumkin
The last speaker|Последняя носительница языка|Tilning oxirgi egasi
A debate: will robots take our jobs?|Дебаты: отнимут ли роботы работу?|Bahs: robotlar ishimizni oladimi?
The chef who closed at the top|Шеф, который закрылся на вершине|Cho‘qqida yopgan oshpaz
Letters in the archive|Письма в архиве|Arxivdagi xatlar
The mediator|Посредник|Vositachi
A short talk: every map lies|Мини-лекция: все карты лгут|Qisqa ma’ruza: har bir xarita yolg‘on
The night nurse|Ночная медсестра|Tungi hamshira
Why we failed|Почему мы провалились|Nega muvaffaqiyatsizlikka uchradik
A lesson in acting|Урок актёрского мастерства|Aktyorlik darsi
Argue both sides|Защитите обе стороны|Ikkala tomonni himoya qiling
Say it diplomatically|Скажите дипломатично|Diplomatik ayting
A moral dilemma|Моральная дилемма|Axloqiy ikkilanish
Explain it to a child|Объясните ребёнку|Bolaga tushuntiring
Defend a lost cause|Защитите безнадёжное дело|Umidsiz ishni himoya qiling
Propose a toast|Скажите тост|Tabrik so‘zi ayting
Summarise and react|Перескажите и оцените|Qisqacha aytib, munosabat bildiring
Buy time and answer|Выиграйте время и ответьте|Vaqt yutib javob bering
A language for one|Язык на одного|Bir kishilik til
The ship that was replaced|Корабль, который заменили|Almashtirilgan kema
Against advice|Против советов|Maslahatlarga qarshi
The museum of small things|Музей мелочей|Mayda narsalar muzeyi
What it feels like to be wrong|Каково это: ошибаться|Xato qilish qanday his
Who speaks for the river?|Кто говорит за реку?|Daryo nomidan kim gapiradi?
The understudy|Дублёрша|Zaxiradagi aktrisa
The room with no sound|Комната без звука|Tovushsiz xona
The ghostwriter speaks|Говорит писатель-призрак|Soya yozuvchi gapiradi
The bench: a planning meeting|Скамейка: заседание совета|O‘rindiq: kengash yig‘ilishi
A voice message from Dad|Сообщение от папы|Otadan xabar
A lecture: every map lies|Лекция: каждая карта лжёт|Ma’ruza: har xarita aldaydi
The move nobody understood|Ход, которого никто не понял|Hech kim tushunmagan yurish
Two sisters and a house|Две сестры и дом|Ikki opa-singil va uy
The doctor who says "I don't know"|Врач, который говорит «не знаю»|«Bilmayman» deydigan shifokor
The tour guide's last tour|Последняя экскурсия|So‘nggi ekskursiya
Speak as your opponent|Говорите за оппонента|Raqibingiz nomidan gapiring
Tell it three times|Расскажите трижды|Uch marta aytib bering
The graceful refusal|Красивый отказ|Chiroyli rad javobi
Describe it without naming it|Опишите, не называя|Nomini aytmay tasvirlang
A lecture on nothing much|Лекция о пустяке|Arzimas narsa haqida ma’ruza
Mediate a quarrel|Помирите спорщиков|Urishganlarni yarashtiring
The unanswerable question|Вопрос без ответа|Javobsiz savol
Your last word|Ваше последнее слово|So‘nggi so‘zingiz
Look back from the future, and forward from the past.|Смотрим назад из будущего и вперёд из прошлого.|Kelajakdan orqaga, o‘tmishdan oldinga qaraymiz.
Conditions, wishes and preferences that are not true.|Условия, желания и предпочтения, которых на самом деле нет.|Aslida bo‘lmagan shart, istak va xohishlar.
Reports, rumours and actions without a doer.|Пересказ, слухи и действия без деятеля.|O‘zga gap, mish-mish va bajaruvchisi aytilmagan ishlar.
Shorter, clearer and with the right word in focus.|Короче, яснее и с нужным словом в центре внимания.|Qisqaroq, aniqroq va kerakli so‘z diqqat markazida.
Small words that change the meaning.|Маленькие слова, которые меняют смысл.|Ma’noni o‘zgartiradigan kichik so‘zlar.
Change the order, add weight, say it with force.|Измените порядок слов, добавьте вес, скажите сильно.|So‘z tartibini o‘zgartiring, urg‘u bering, kuchli ayting.
Say the same with fewer words.|То же самое, но меньше слов.|Xuddi shu ma’no, lekin kamroq so‘z.
Conditions and wishes without the usual words.|Условия и желания без привычных слов.|Odatiy so‘zlarsiz shart va istaklar.
Sound careful, polite, doubtful or slightly annoyed.|Звучать осторожно, вежливо, с сомнением или с лёгким раздражением.|Ehtiyotkor, muloyim, shubhali yoki biroz norozi eshitilish.
Write like someone who chooses every word.|Пишите как человек, который выбирает каждое слово.|Har bir so‘zni tanlaydigan odamdek yozing.
Decide where the weight falls.|Решайте, на какое слово падает вес.|Urg‘u qayerga tushishini o‘zingiz hal qiling.
Step back politely, give way elegantly.|Вежливо держать дистанцию и красиво уступать.|Muloyim masofa saqlash va chiroyli yon berish.
Exactly, roughly, or rather less than you'd think.|Точно, примерно или меньше, чем кажется.|Aniq, taxminan yoki o‘ylaganingizdan kamroq.
From a contract to a chat, with the same grammar.|От договора до болтовни с одной и той же грамматикой.|Shartnomadan suhbatgacha, bitta grammatika bilan.
The word that fits, and no other.|Единственное слово, которое подходит.|Aynan mos keladigan yagona so‘z.
`;

const TITLES = new Map(
  LINES.trim()
    .split("\n")
    .map((line) => line.split("|") as [string, string, string])
    .map(([en, ru, uz]) => [en, { ru, uz }]),
);

export function translateTitle(locale: string, title: string) {
  return locale === "ru" || locale === "uz" ? TITLES.get(title)?.[locale] : undefined;
}
