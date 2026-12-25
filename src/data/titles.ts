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
