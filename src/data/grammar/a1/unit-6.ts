import type { GrammarUnit } from "@/data/grammar/types";

export const UNIT_6: GrammarUnit = {
  slug: "people-and-actions",
  title: "6. People and actions",
  description: "Give instructions, talk about other people and what you enjoy.",
  lessons: [
    {
      slug: "open-the-door",
      title: "Open the door! Don't run!",
      goal: { en: "Tell people what to do and what not to do.", ru: "Попросить или велеть что-то сделать и чего-то не делать.", uz: "Biror ishni qilishni yoki qilmaslikni aytish." },
      rule: {
        en: [
          "Use the verb alone, without you.\nOpen the door. Sit down. Be careful.",
          "For \"no\", put don't first.\nDon't run. Don't be late.\n\nAdd please to be polite. Let's = you and me together: Let's go!",
        ],
        ru: [
          "Чтобы попросить или велеть, берём глагол без you и без окончаний.\nOpen the door. Откройте дверь.\nBe careful. Осторожно.",
          "Чтобы запретить, ставим в начало don't.\nDon't run. Не бегай.\nDon't be late. Не опаздывай.",
          "Слово please делает просьбу вежливой.\nLet's говорим, когда зовём сделать вместе: Let's go! Пойдём!",
        ],
        uz: [
          "Iltimos yoki buyruq uchun fe’lning o‘zi olinadi, you aytilmaydi.\nOpen the door. Eshikni oching.\nBe careful. Ehtiyot bo‘ling.",
          "Taqiqlash uchun boshiga don't qo‘yiladi.\nDon't run. Yugurma.\nDon't be late. Kechikma.",
          "please so‘zi iltimosni muloyim qiladi.\nBirga qilishga chaqirganda let's deymiz: Let's go! Ketdik!",
        ],
      },
      forms: [
        ["Do", "Don't", "Together"],
        ["Open it.", "Don't open it.", "Let's open it."],
        ["Be quiet.", "Don't be sad.", "Let's be friends."],
      ],
      examples: [
        ["Sit down, please.", "Садитесь, пожалуйста.", "O‘tiring, iltimos."],
        ["Don't touch it.", "Не трогай это.", "Bunga tegma."],
        ["Be careful!", "Осторожно!", "Ehtiyot bo‘l!"],
        ["Turn left at the bank.", "У банка поверните налево.", "Bank yonida chapga buriling."],
        ["Let's play chess.", "Давай сыграем в шахматы.", "Kel, shaxmat o‘ynaymiz."],
      ],
      mistakes: [
        ["No run!", "Don't run!", "Запрет начинаем с don't, а не с no.", "Taqiq no bilan emas, don't bilan boshlanadi."],
        ["Let's to go.", "Let's go.", "После let's нет to.", "let's dan keyin to qo‘yilmaydi."],
      ],
      gaps: [
        ["___ the window, please. It's hot.", "Open", "Opens", "Opening"],
        ["___ late for the lesson!", "Don't be", "Not be", "Don't"],
        ["___ your hands before dinner.", "Wash", "Washes", "To wash"],
        ["It's a beautiful day. ___ go to the park.", "Let's", "Let", "Lets to"],
        ["Please ___ quiet. The baby is sleeping.", "be", "are", "is"],
        ["___ eat in the library.", "Don't", "Not", "Doesn't"],
        ["___ straight on and turn right.", "Go", "Goes", "You going"],
        ["Let's ___ a film tonight.", "watch", "to watch", "watching"],
      ],
      picks: [
        ["Don't open the box.", "Not open the box.", "Doesn't open the box."],
        ["Be careful!", "Are careful!", "You careful!"],
        ["Let's go home.", "Let's to go home.", "Let's going home."],
        ["Help me, please.", "Helps me, please.", "You to help me, please."],
      ],
      extra: {
        text: "How to get to my house: get off the bus at the school. Don't cross the road. Walk past the small shop and turn left. Look for a green door. Don't press the bell, because it doesn't work. Knock three times and wait. Be careful, our dog is big, but he is friendly. Let's meet at five!",
        questions: [
          ["Where do you get off the bus?", "At the school", "At the shop", "At the green door"],
          ["Why don't you press the bell?", "It doesn't work.", "The dog is asleep.", "It is new."],
          ["What is the dog like?", "Big and friendly", "Small and angry", "Big and angry"],
        ],
        task: { en: "Write 5 instructions for a guest who is coming to your home.", ru: "Напишите 5 указаний гостю, который едет к вам домой.", uz: "Uyingizga kelayotgan mehmon uchun 5 ta ko‘rsatma yozing." },
        model: "Take bus number four. Get off near the park. Turn right and find house ten. Don't call before six. Bring your children!",
      },
    },
    {
      slug: "toms-car",
      title: "Tom's car, my parents' house",
      goal: { en: "Say who something belongs to.", ru: "Сказать, чья это вещь.", uz: "Narsa kimniki ekanini aytish." },
      rule: {
        en: [
          "Add 's to a person's name: Tom's car, my sister's room.",
          "Plural words with s take only ': my parents' house.\nPlural words without s take 's: the children's toys.",
          "For things we usually use of: the end of the street.",
        ],
        ru: [
          "К имени человека добавляем 's.\nTom's car. Машина Тома.\nmy sister's room. Комната сестры.\n\nПорядок обратный русскому: сначала хозяин, потом вещь.",
          "Если слово уже во множественном числе и кончается на s, ставим только апостроф: my parents' house.\nЕсли множественное число без s, снова 's: the children's toys.",
          "Про предметы чаще говорим через of: the end of the street, конец улицы.",
        ],
        uz: [
          "Odamning ismiga 's qo‘shiladi. Bu o‘zbekcha «-ning» qo‘shimchasiga o‘xshaydi.\nTom's car. Tomning mashinasi.\nmy sister's room. Singlimning xonasi.",
          "Ko‘plikdagi so‘z s bilan tugasa, faqat ' qo‘yiladi: my parents' house.\nKo‘plik s bilan tugamasa, yana 's: the children's toys.",
          "Narsalar haqida ko‘pincha of ishlatiladi: the end of the street, ko‘chaning oxiri.",
        ],
      },
      forms: [
        ["One person", "People with -s", "People without -s"],
        ["my brother's bike", "my brothers' room", "the children's room"],
        ["Anna's phone", "the students' books", "the men's shoes"],
      ],
      examples: [
        ["This is Tom's car.", "Это машина Тома.", "Bu Tomning mashinasi."],
        ["My sister's room is small.", "Комната моей сестры маленькая.", "Singlimning xonasi kichkina."],
        ["My parents' house is old.", "Дом моих родителей старый.", "Ota-onamning uyi eski."],
        ["Where are the children's shoes?", "Где детская обувь?", "Bolalarning oyoq kiyimi qayerda?"],
        ["Whose bag is this? It's Lola's.", "Чья это сумка? Лолы.", "Bu kimning sumkasi? Lolaniki."],
      ],
      mistakes: [
        ["the car of Tom", "Tom's car", "О людях говорим с 's, а не с of.", "Odamlar haqida of emas, 's ishlatiladi."],
        ["the childrens' room", "the children's room", "Children уже множественное число, поэтому 's.", "children allaqachon ko‘plik, shuning uchun 's."],
      ],
      gaps: [
        ["This is ___ phone. (Anna)", "Anna's", "Annas", "Anna"],
        ["My two ___ room is upstairs.", "brothers'", "brother", "brothers"],
        ["The ___ toys are on the floor.", "children's", "childrens'", "children"],
        ["___ jacket is this?", "Whose", "Who's", "Who"],
        ["\"Whose book is this?\" \"It's ___.\"", "Karim's", "Karim", "Karims"],
        ["My ___ name is Rustam.", "father's", "father", "fathers"],
        ["Look at the end ___ the page.", "of", "'s", "from"],
        ["Those are the ___ bikes. There are ten boys.", "boys'", "boy's", "boy"],
      ],
      picks: [
        ["This is my friend's house.", "This is house my friend.", "This is my friend house."],
        ["Lola's hair is long.", "The hair Lola is long.", "Lolas hair is long."],
        ["Whose keys are these?", "Who keys are these?", "Who's keys are these?"],
        ["My mother's job is interesting.", "My mother job is interesting.", "The job my mother is interesting."],
      ],
      extra: {
        text: "There is only one bathroom in our flat, and in the morning it is full of things. The blue towel is my father's. The small red brush is my sister's. My grandparents' glasses are always next to the mirror. The children's toys are in the bath! But whose is the big yellow duck? It isn't the children's. It's my grandfather's!",
        questions: [
          ["What colour is the father's towel?", "Blue", "Red", "Yellow"],
          ["Whose glasses are next to the mirror?", "The grandparents'", "The father's", "The sister's"],
          ["Whose is the yellow duck?", "The grandfather's", "The children's", "The sister's"],
        ],
        task: { en: "Write 5 sentences about things in your home. Whose are they?", ru: "Напишите 5 предложений о вещах дома. Чьи они?", uz: "Uyingizdagi narsalar haqida 5 ta gap yozing. Ular kimniki?" },
        model: "My brother's bike is in the garden. My mother's books are on the shelf. The big chair is my grandfather's. My parents' room is warm. The cat's bed is under the table.",
      },
    },
    {
      slug: "me-him-them",
      title: "Me, him, her, them",
      goal: { en: "Use short words after verbs and prepositions.", ru: "Сказать «меня, ему, их» после глагола.", uz: "Fe’ldan keyin «meni, unga, ularni» deyish." },
      rule: {
        en: [
          "Before the verb: I, you, he, she, it, we, they.\nAfter the verb: me, you, him, her, it, us, them.",
          "Use the second group after for, with, to and at too: with me, for them.",
        ],
        ru: [
          "До глагола стоит тот, кто делает: I, he, she, we, they.\nПосле глагола стоит тот, на кого направлено действие: me, him, her, us, them.\n\nI love her. Я люблю её.\nShe loves me. Она любит меня.",
          "После предлогов for, with, to, at тоже нужна вторая форма.\nwith me, со мной. for them, для них.",
          "В русском у слова «её» много форм (её, ей, ней), а в английском одна: her.",
        ],
        uz: [
          "Fe’ldan oldin ishni bajaruvchi turadi: I, he, she, we, they.\nFe’ldan keyin ish kimga qaratilgani turadi: me, him, her, us, them.\n\nI love her. Men uni sevaman.\nShe loves me. U meni sevadi.",
          "for, with, to, at dan keyin ham ikkinchi shakl kerak.\nwith me, men bilan. for them, ular uchun.",
          "O‘zbekchadagi «uni, unga, undan» inglizchada erkak kishi uchun him, ayol kishi uchun her bo‘ladi.",
        ],
      },
      forms: [
        ["Before the verb", "After the verb"],
        ["I", "me"],
        ["he", "him"],
        ["she", "her"],
        ["we", "us"],
        ["they", "them"],
      ],
      examples: [
        ["Call me tomorrow.", "Позвони мне завтра.", "Menga ertaga qo‘ng‘iroq qil."],
        ["I know him well.", "Я хорошо его знаю.", "Men uni yaxshi taniyman."],
        ["This letter is for her.", "Это письмо для неё.", "Bu xat u uchun."],
        ["Come with us!", "Пойдём с нами!", "Biz bilan yur!"],
        ["I can't find my keys. Can you see them?", "Не могу найти ключи. Ты их видишь?", "Kalitlarimni topa olmayapman. Ularni ko‘ryapsanmi?"],
      ],
      mistakes: [
        ["I see he.", "I see him.", "После глагола нужна форма him.", "Fe’ldan keyin him shakli kerak."],
        ["It is for I.", "It is for me.", "После for тоже me.", "for dan keyin ham me."],
      ],
      gaps: [
        ["Anna is my friend. I like ___ very much.", "her", "she", "hers"],
        ["Where is Tom? I can't see ___.", "him", "he", "his"],
        ["My shoes are dirty. Please clean ___.", "them", "they", "it"],
        ["Can you help ___? I don't understand.", "me", "I", "my"],
        ["We are going to the lake. Come with ___!", "us", "we", "our"],
        ["___ works in a bank.", "She", "Her", "Hers"],
        ["This is a good book. Read ___!", "it", "them", "him"],
        ["The gift is for my parents. Give it to ___.", "them", "they", "their"],
      ],
      picks: [
        ["I love her.", "I love she.", "I her love."],
        ["Come with me.", "Come with I.", "Come with my."],
        ["He knows us.", "Him knows us.", "He knows we."],
        ["Listen to them.", "Listen to they.", "Listen them to."],
      ],
      extra: {
        text: "My neighbour Mrs Karimova is eighty. I visit her every Sunday. She has two cats, and I bring them fish. She tells me stories about her husband. \"I met him on a train,\" she says. Her son lives in Canada. He calls her every evening. Last week he sent us a big box of tea. It was for her and for me too!",
        questions: [
          ["When does the writer visit Mrs Karimova?", "Every Sunday", "Every evening", "Every week on Friday"],
          ["Where did she meet her husband?", "On a train", "In Canada", "In a shop"],
          ["Who sent the tea?", "Her son", "Her husband", "The writer"],
        ],
        task: { en: "Write about two people you often see. Use him, her and them.", ru: "Напишите о двух людях, которых часто видите. Используйте him, her и them.", uz: "Tez-tez ko‘radigan ikki kishi haqida yozing. him, her va them ishlating." },
        model: "My uncle lives near us. I see him every day. My cousins are small, and I play with them. My teacher is kind. I like her lessons and I often ask her questions.",
      },
    },
    {
      slug: "like-doing",
      title: "I like reading",
      goal: { en: "Say what you enjoy doing.", ru: "Сказать, чем вы любите заниматься.", uz: "Nima qilishni yoqtirishingizni aytish." },
      rule: {
        en: [
          "After like, love, enjoy and hate, use verb + ing.\nI like reading. She hates waiting.",
          "Spelling: read → reading, make → making, swim → swimming.\n\nLike + thing needs no -ing: I like tea.",
        ],
        ru: [
          "После like, love, enjoy и hate глагол получает -ing.\nI like reading. Я люблю читать.\nShe hates waiting. Она терпеть не может ждать.",
          "Как писать:\nread → reading\nmake → making (e уходит)\nswim → swimming (m удваивается)",
          "Если после like стоит предмет, -ing не нужен: I like tea.\nС he и she не забываем s: He likes cooking.",
        ],
        uz: [
          "like, love, enjoy, hate dan keyin fe’lga -ing qo‘shiladi. Bu o‘zbekcha «o‘qishni yoqtiraman»dagi «-ish»ga o‘xshaydi.\nI like reading. Men o‘qishni yoqtiraman.",
          "Yozilishi:\nread → reading\nmake → making (e tushadi)\nswim → swimming (m ikkilanadi)",
          "like dan keyin narsa kelsa, -ing kerak emas: I like tea.\nhe va she bilan s ni unutmang: He likes cooking.",
        ],
      },
      forms: [
        ["Verb", "+ ing", "Rule"],
        ["read, play", "reading, playing", "just add -ing"],
        ["dance, write", "dancing, writing", "drop -e"],
        ["run, sit", "running, sitting", "double the last letter"],
      ],
      examples: [
        ["I like reading at night.", "Я люблю читать по вечерам.", "Men kechqurun o‘qishni yoqtiraman."],
        ["She enjoys cooking.", "Ей нравится готовить.", "Unga ovqat pishirish yoqadi."],
        ["They love dancing.", "Они обожают танцевать.", "Ular raqsga tushishni juda yoqtiradi."],
        ["He hates getting up early.", "Он терпеть не может рано вставать.", "U erta turishni yomon ko‘radi."],
        ["Do you like swimming?", "Тебе нравится плавать?", "Suzishni yoqtirasanmi?"],
      ],
      mistakes: [
        ["I am like swimming.", "I like swimming.", "Like сам глагол, am перед ним не нужен.", "like o‘zi fe’l, oldiga am qo‘yilmaydi."],
        ["I very like dancing.", "I like dancing very much.", "Very much ставим в конец.", "very much gap oxiriga qo‘yiladi."],
      ],
      gaps: [
        ["I like ___ football with my friends.", "playing", "play", "plays"],
        ["My sister loves ___.", "dancing", "dance", "danceing"],
        ["He enjoys ___ in the sea.", "swimming", "swiming", "swim"],
        ["They hate ___ the dishes.", "washing", "wash", "washes"],
        ["Do you like ___ letters?", "writing", "writeing", "writting"],
        ["Aziz ___ cooking.", "likes", "like", "liking"],
        ["I don't like ___ late.", "being", "be", "am"],
        ["We love ___ photos.", "taking", "take", "takeing"],
      ],
      picks: [
        ["She likes reading books.", "She likes read books.", "She like reading books."],
        ["I enjoy running.", "I enjoy run.", "I enjoy runing."],
        ["Do you like cooking?", "Do you like cook?", "Are you like cooking?"],
        ["He doesn't like waiting.", "He doesn't likes waiting.", "He not like waiting."],
      ],
      extra: {
        text: "In our family everybody has a hobby. My father likes fishing, but he hates eating fish! My mother enjoys growing flowers. My brother Said loves repairing old radios. There are nine radios in his room. I like taking photos of my family. And my grandmother? She loves driving fast. She is seventy-two, and she has a red car.",
        questions: [
          ["What does the father hate?", "Eating fish", "Fishing", "Growing flowers"],
          ["What does Said love?", "Repairing radios", "Taking photos", "Listening to music"],
          ["What does the grandmother love?", "Driving fast", "Sleeping", "Cooking"],
        ],
        task: { en: "What do you and your family like and hate doing? Write 5 sentences.", ru: "Что вы и ваша семья любите и не любите делать? Напишите 5 предложений.", uz: "Siz va oilangiz nima qilishni yoqtirasiz va yoqtirmaysiz? 5 ta gap yozing." },
        model: "I love listening to music. I don't like washing dishes. My mother enjoys reading. My brothers like playing chess. We all hate getting up early.",
      },
    },
  ],
};
