import type { GrammarUnit } from "@/data/grammar/types";

export const UNIT_7: GrammarUnit = {
  slug: "questions-and-amounts",
  title: "7. Questions and amounts",
  description: "Ask anything you need, count, and order politely.",
  lessons: [
    {
      slug: "question-words",
      title: "Who, what, where, when, why, how",
      goal: { en: "Ask for the information you need.", ru: "Спросить именно то, что хотите узнать.", uz: "Bilmoqchi bo‘lgan narsangizni so‘rash." },
      rule: {
        en: [
          "The question word comes first. Then am/is/are, or do/does + person + verb.\nWhere is the bank? Where do you live?",
          "who = person, what = thing, where = place, when = time, why = reason, how = way.",
          "When who or what is the person or thing that acts, there is no do: Who lives here?",
        ],
        ru: [
          "Вопросительное слово всегда первое. Дальше am, is, are:\nWhere is the bank?\n\nИли do / does + человек + глагол:\nWhere do you live?",
          "who кто, what что или какой, where где или куда, when когда, why почему, how как.\n\nНа why отвечаем с because: Because I'm tired.",
          "Если спрашиваем «кто это делает?», do не нужен:\nWho lives here? Кто здесь живёт?",
        ],
        uz: [
          "So‘roq so‘zi doim birinchi turadi. Keyin am, is, are:\nWhere is the bank?\n\nYoki do / does + odam + fe’l:\nWhere do you live?",
          "who kim, what nima yoki qanday, where qayerda yoki qayerga, when qachon, why nega, how qanday.\n\nwhy savoliga because bilan javob beramiz: Because I'm tired.",
          "«Kim qiladi?» deb so‘raganda do kerak emas:\nWho lives here? Bu yerda kim yashaydi?",
        ],
      },
      forms: [
        ["Word", "am / is / are", "do / does"],
        ["where", "Where is Ali?", "Where does Ali work?"],
        ["when", "When is the test?", "When do you get up?"],
        ["why", "Why are you sad?", "Why does she cry?"],
      ],
      examples: [
        ["Where do you live?", "Где ты живёшь?", "Qayerda yashaysan?"],
        ["When does the film start?", "Когда начинается фильм?", "Film qachon boshlanadi?"],
        ["Why are you sad?", "Почему ты грустишь?", "Nega xafasan?"],
        ["How do you spell it?", "Как это пишется?", "Bu qanday yoziladi?"],
        ["Who lives next door?", "Кто живёт рядом?", "Qo‘shni uyda kim yashaydi?"],
      ],
      mistakes: [
        ["Where he lives?", "Where does he live?", "В вопросе нужен does, а s у глагола исчезает.", "Savolda does kerak, fe’ldagi s esa tushadi."],
        ["How is called this?", "What is this called?", "По-английски спрашиваем what, а не how.", "Inglizchada how emas, what bilan so‘raladi."],
      ],
      gaps: [
        ["\"___ is that man?\" \"He's my uncle.\"", "Who", "What", "Where"],
        ["\"___ do you go to bed?\" \"At ten.\"", "When", "Where", "Who"],
        ["\"___ are you late?\" \"Because I missed the bus.\"", "Why", "When", "How"],
        ["Where ___ your brother work?", "does", "do", "is"],
        ["\"___ is my bag?\" \"Under the chair.\"", "Where", "When", "Why"],
        ["\"___ do you get to school?\" \"By bike.\"", "How", "What", "Who"],
        ["What ___ they want?", "do", "does", "are"],
        ["\"___ is your favourite colour?\" \"Green.\"", "What", "Who", "How"],
      ],
      picks: [
        ["Where do you live?", "Where you live?", "Where live you?"],
        ["Why is she angry?", "Why she is angry?", "Why does she angry?"],
        ["Who speaks English here?", "Who does speak English here?", "Who speak English here?"],
        ["What time does it open?", "What time it opens?", "What time does it opens?"],
      ],
      extra: {
        text: "Reporter: Who are you, and what do you do?\nWoman: I'm Dr Reed. I study bears.\nReporter: Where do they live?\nWoman: In these mountains.\nReporter: When do they sleep?\nWoman: From November to March.\nReporter: How do you find them?\nWoman: I look for their footprints in the mud.\nReporter: Why do you love this job?\nWoman: Because every day is different!",
        questions: [
          ["What does Dr Reed study?", "Bears", "Birds", "Mountains"],
          ["When do the bears sleep?", "In winter", "In summer", "Every afternoon"],
          ["How does she find them?", "By their footprints", "With a dog", "By plane"],
        ],
        task: { en: "You meet a famous person. Write 6 questions with different question words.", ru: "Вы встретили знаменитость. Напишите 6 вопросов с разными вопросительными словами.", uz: "Mashhur odamni uchratdingiz. Turli so‘roq so‘zlari bilan 6 ta savol yozing." },
        model: "Where do you live? What do you eat for breakfast? Who is your best friend? When do you practise? Why do you like football? How do you travel?",
      },
    },
    {
      slug: "how-much-how-many",
      title: "How much? How many?",
      goal: { en: "Ask about amounts and prices.", ru: "Спросить о количестве и цене.", uz: "Miqdor va narx haqida so‘rash." },
      rule: {
        en: [
          "How many + things you can count: How many eggs?\nHow much + things you can't count: How much water?",
          "Much and many are common in questions and with \"not\". In positive sentences say a lot of.\n\nHow much is it? asks about the price.",
        ],
        ru: [
          "How many говорим о том, что можно посчитать: How many eggs? Сколько яиц?\nHow much о том, что не считаем поштучно: How much water? Сколько воды?",
          "Без счёта в английском: water, milk, rice, bread, money, time, homework.\nMoney тоже: How much money?",
          "Much и many ставим в вопросы и отрицания. В обычном предложении лучше a lot of: I have a lot of friends.\n\nHow much is it? Сколько это стоит?",
        ],
        uz: [
          "How many sanab bo‘ladigan narsalar uchun: How many eggs? Nechta tuxum?\nHow much sanab bo‘lmaydigan narsalar uchun: How much water? Qancha suv?",
          "Inglizchada sanalmaydi: water, milk, rice, bread, money, time, homework.\nmoney ham: How much money?",
          "much va many savol va inkorda ishlatiladi. Oddiy gapda a lot of yaxshiroq: I have a lot of friends.\n\nHow much is it? Bu qancha turadi?",
        ],
      },
      forms: [
        ["You can count it", "You can't count it"],
        ["How many apples?", "How much milk?"],
        ["not many apples", "not much milk"],
        ["a lot of apples", "a lot of milk"],
      ],
      examples: [
        ["How many brothers do you have?", "Сколько у тебя братьев?", "Nechta aka-ukang bor?"],
        ["How much sugar do you want?", "Сколько сахара ты хочешь?", "Qancha shakar xohlaysan?"],
        ["How much are these shoes?", "Сколько стоят эти туфли?", "Bu tufli qancha turadi?"],
        ["There aren't many people here.", "Здесь немного людей.", "Bu yerda odam ko‘p emas."],
        ["We have a lot of time.", "У нас много времени.", "Vaqtimiz ko‘p."],
      ],
      mistakes: [
        ["How many money?", "How much money?", "Money в английском не считается поштучно.", "money inglizchada sanalmaydi."],
        ["I have a lot friends.", "I have a lot of friends.", "A lot без of перед предметом нельзя.", "Narsa oldida a lot dan keyin of kerak."],
      ],
      gaps: [
        ["How ___ students are in your class?", "many", "much", "lot"],
        ["How ___ milk do we need?", "much", "many", "lot of"],
        ["How ___ is this jacket?", "much", "many", "price"],
        ["I don't have ___ money.", "much", "many", "lot"],
        ["There aren't ___ chairs in the room.", "many", "much", "a lot"],
        ["She has ___ books.", "a lot of", "much", "a lot"],
        ["How ___ eggs are there?", "many", "much", "are"],
        ["How much ___ these apples?", "are", "is", "do"],
      ],
      picks: [
        ["How many children do they have?", "How much children do they have?", "How many childs do they have?"],
        ["How much water do you drink?", "How many water do you drink?", "How much waters do you drink?"],
        ["We don't have much time.", "We don't have many time.", "We have not time much."],
        ["How much is it?", "How many is it?", "How much does it?"],
      ],
      extra: {
        text: "Shop assistant: Hello! How many melons do you want?\nMan: Two, please. How much are they?\nShop assistant: Ten thousand each.\nMan: OK. And how much rice is there in this bag?\nShop assistant: Five kilos.\nMan: Good. I need a lot of rice. My daughter is getting married!\nShop assistant: Congratulations! How many guests are coming?\nMan: Three hundred.\nShop assistant: Then you don't need one bag. You need twenty!",
        questions: [
          ["How many melons does he buy?", "Two", "Ten", "Five"],
          ["How much rice is in one bag?", "Five kilos", "Ten kilos", "Twenty kilos"],
          ["Why does he need a lot of rice?", "His daughter is getting married.", "He has a restaurant.", "He is very hungry."],
        ],
        task: { en: "You are planning a party for ten people. Write 5 questions about food and things with how much and how many.", ru: "Вы готовите праздник на десять человек. Напишите 5 вопросов с how much и how many.", uz: "O‘n kishilik bayram tayyorlayapsiz. how much va how many bilan 5 ta savol yozing." },
        model: "How many plates do we have? How much bread do we need? How many chairs are there? How much juice do ten people drink? How much is a big cake?",
      },
    },
    {
      slug: "a-or-the",
      title: "A or the?",
      goal: { en: "Choose between a, the and nothing.", ru: "Выбрать a, the или ничего.", uz: "a, the yoki hech nima tanlash." },
      rule: {
        en: [
          "a = one, new to the listener. the = the listener knows which one.\nI have a cat. The cat is black.",
          "Use the when there is only one: the sun, the door of this room.",
          "No article for things in general: I like cats. No article with most cities, countries and meals: in London, have lunch.",
        ],
        ru: [
          "A говорим, когда называем предмет впервые: какой-то, один из многих.\nThe говорим, когда ясно, о каком предмете речь.\n\nI have a cat. The cat is black.\nУ меня есть кошка. (Эта) кошка чёрная.",
          "The нужен, когда предмет один: the sun, the moon, the kitchen (в нашем доме).",
          "Без артикля:\nо предметах вообще: I like cats.\nгорода и почти все страны: in Tashkent, in Uzbekistan.\nеда: have breakfast.\nНо the UK, the USA.",
        ],
        uz: [
          "a narsani birinchi marta aytganda ishlatiladi: qandaydir, bittasi.\nthe qaysi narsa ekani ma’lum bo‘lganda ishlatiladi.\n\nI have a cat. The cat is black.\nMening mushugim bor. (O‘sha) mushuk qora.",
          "Narsa yagona bo‘lsa, the kerak: the sun, the moon, the kitchen (uyimizdagi).",
          "Artiklsiz:\nnarsalar haqida umuman: I like cats.\nshahar va ko‘p davlatlar: in Tashkent, in Uzbekistan.\novqat vaqtlari: have breakfast.\nLekin the UK, the USA.",
        ],
      },
      forms: [
        ["a / an", "the", "no article"],
        ["first time: a dog", "known: the dog", "in general: dogs"],
        ["one of many: a city", "only one: the sun", "Paris, Japan"],
        ["a job: a doctor", "the first, the best", "have lunch, go home"],
      ],
      examples: [
        ["I can see a bird. The bird is blue.", "Я вижу птицу. Птица синяя.", "Men bir qushni ko‘ryapman. Qush ko‘k."],
        ["Close the door, please.", "Закрой дверь, пожалуйста.", "Eshikni yop, iltimos."],
        ["The sun is very hot today.", "Солнце сегодня жаркое.", "Bugun quyosh juda issiq."],
        ["I like dogs.", "Я люблю собак.", "Men itlarni yaxshi ko‘raman."],
        ["She lives in Tashkent.", "Она живёт в Ташкенте.", "U Toshkentda yashaydi."],
      ],
      mistakes: [
        ["I am student.", "I am a student.", "Перед профессией всегда a или an.", "Kasb oldida doim a yoki an."],
        ["I go to the home.", "I go home.", "С go home артикль и to не нужны.", "go home da to ham, the ham kerak emas."],
      ],
      gaps: [
        ["There is ___ man at the door. I don't know him.", "a", "the", "an"],
        ["I bought a coat. ___ coat is grey.", "The", "A", "An"],
        ["___ moon is beautiful tonight.", "The", "A", "An"],
        ["My sister is ___ engineer.", "an", "the", "a"],
        ["Where is ___ kitchen in this house?", "the", "a", "an"],
        ["He lives in ___ USA.", "the", "a", "an"],
        ["I have a son and a daughter. ___ son is five.", "The", "A", "An"],
        ["This is ___ first lesson.", "the", "a", "an"],
      ],
      picks: [
        ["I like music.", "I like an music.", "I like a music."],
        ["She lives in London.", "She lives in the London.", "She lives in a London."],
        ["I have a dog. The dog is old.", "I have the dog. A dog is old.", "I have dog. Dog is old."],
        ["Look at the sun!", "Look at a sun!", "Look at sun!"],
      ],
      extra: {
        text: "A boy finds a key in the street. The key is old and very big. He goes to a house and tries the key, but the door doesn't open. He tries a garage and a shop. Nothing! In the evening he goes home. \"Where is the key to the garden gate?\" asks his father. \"It's old and very big.\" The boy laughs and opens his hand.",
        questions: [
          ["What does the boy find?", "An old key", "A new door", "A coin"],
          ["What does he try first?", "A house", "A shop", "A garage"],
          ["What does the key open?", "The garden gate", "The shop", "The garage"],
        ],
        task: { en: "Tell a very short story about a person who finds something. Watch a and the.", ru: "Расскажите очень короткую историю о человеке, который что-то нашёл. Следите за a и the.", uz: "Biror narsa topib olgan odam haqida juda qisqa hikoya yozing. a va the ga e’tibor bering." },
        model: "A woman finds a bag on a bus. The bag is red. There is a phone in the bag. The phone rings. \"Hello, that's my bag!\" says a man. The woman gives the bag to the driver.",
      },
    },
    {
      slug: "would-like",
      title: "I'd like some tea",
      goal: { en: "Order and offer politely.", ru: "Вежливо заказать и предложить.", uz: "Muloyim buyurtma berish va taklif qilish." },
      rule: {
        en: [
          "I would like = a polite \"I want\". Short form: I'd like.\nI'd like a sandwich, please.",
          "Before a verb use to: I'd like to pay.\n\nTo offer: Would you like some tea? Yes, please. / No, thank you.",
          "Don't mix them: Do you like tea? (always) Would you like tea? (now)",
        ],
        ru: [
          "I would like это вежливое «я хочу». Коротко: I'd like.\nI'd like a sandwich, please. Мне, пожалуйста, бутерброд.",
          "Перед глаголом нужно to: I'd like to pay. Я хотел бы заплатить.",
          "Чтобы предложить: Would you like some tea?\nОтвет: Yes, please. / No, thank you.\n\nНе путайте:\nDo you like tea? Вы любите чай? (вообще)\nWould you like tea? Хотите чаю? (сейчас)",
        ],
        uz: [
          "I would like «xohlardim» degani, want dan muloyimroq. Qisqasi: I'd like.\nI'd like a sandwich, please. Menga sendvich bering, iltimos.",
          "Fe’l oldida to kerak: I'd like to pay. To‘lamoqchi edim.",
          "Taklif qilish uchun: Would you like some tea?\nJavob: Yes, please. / No, thank you.\n\nAdashtirmang:\nDo you like tea? Choyni yoqtirasizmi? (umuman)\nWould you like tea? Choy ichasizmi? (hozir)",
        ],
      },
      forms: [
        ["+ a thing", "+ to + verb", "Question"],
        ["I'd like a coffee.", "I'd like to sit here.", "Would you like a coffee?"],
        ["She'd like some rice.", "She'd like to go home.", "Would you like to come?"],
      ],
      examples: [
        ["I'd like a glass of water, please.", "Мне стакан воды, пожалуйста.", "Bir stakan suv bering, iltimos."],
        ["Would you like some cake?", "Хотите торта?", "Tort yeysizmi?"],
        ["We'd like to order now.", "Мы хотели бы сделать заказ.", "Buyurtma bermoqchimiz."],
        ["What would you like to drink?", "Что будете пить?", "Nima ichasiz?"],
        ["She'd like to be a pilot.", "Она хотела бы стать пилотом.", "U uchuvchi bo‘lishni xohlaydi."],
      ],
      mistakes: [
        ["I'd like pay.", "I'd like to pay.", "Перед глаголом нужно to.", "Fe’l oldida to kerak."],
        ["Do you like some tea now?", "Would you like some tea?", "Предлагаем с would, а не с do.", "Taklif do bilan emas, would bilan qilinadi."],
      ],
      gaps: [
        ["I'd ___ a cup of tea, please.", "like", "want", "likes"],
        ["___ you like some juice?", "Would", "Do be", "Are"],
        ["We'd like ___ a table for four.", "to book", "book", "booking"],
        ["\"Would you like some soup?\" \"Yes, ___.\"", "please", "thanks you", "I like"],
        ["What would you ___ to eat?", "like", "likes", "liking"],
        ["He'd like ___ a doctor.", "to be", "be", "is"],
        ["\"___ you like coffee?\" \"Yes, I drink it every day.\"", "Do", "Would", "Are"],
        ["\"Would you like some bread?\" \"No, ___.\"", "thank you", "please", "I would"],
      ],
      picks: [
        ["I'd like to pay, please.", "I'd like pay, please.", "I like to paying, please."],
        ["Would you like a drink?", "Would you like to a drink?", "Do you would like a drink?"],
        ["She'd like some salad.", "She'd likes some salad.", "She would likes some salad."],
        ["What would you like?", "What you would like?", "What do you would like?"],
      ],
      extra: {
        text: "Waiter: Good evening. Would you like to sit inside or outside?\nWoman: Outside, please. My son would like to see the river.\nWaiter: What would you like to eat?\nWoman: I'd like the fish. And he'd like...\nBoy: Pizza! And I'd like to feed the ducks!\nWaiter: We don't have pizza for ducks, but I have some old bread.\nBoy: Thank you! They'd like that very much.",
        questions: [
          ["Where do they sit?", "Outside", "Inside", "In a boat"],
          ["What does the woman order?", "Fish", "Pizza", "Bread"],
          ["What is the bread for?", "The ducks", "The boy", "The woman"],
        ],
        task: { en: "Write a short talk between a waiter and a guest. Use would like at least 4 times.", ru: "Напишите короткий разговор официанта и гостя. Используйте would like не меньше 4 раз.", uz: "Ofitsiant va mehmon o‘rtasida qisqa suhbat yozing. would like ni kamida 4 marta ishlating." },
        model: "Good evening. What would you like? I'd like some soup, please. Would you like bread too? Yes, please. And I'd like to try your lemon cake.",
      },
    },
  ],
};
